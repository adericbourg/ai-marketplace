// OpenCode server plugin: registers every marketplace skill and ports the
// development-tools commit gate, reusing the Claude hook scripts as-is.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../plugins');
const hooksDir = path.join(pluginsDir, 'development-tools/hooks');

// shortcut: only single-line `key: value` frontmatter is read, which all our skills use; switch to a YAML parser if one needs multi-line values.
export function parseSkill(file) {
  const match = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return null;
  const fields = Object.fromEntries(
    match[1].split('\n').map((line) => line.match(/^(\w[\w-]*):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]),
  );
  return { name: fields.name, description: fields.description, body: match[2] };
}

export function readSkills(dir = pluginsDir) {
  return fs.readdirSync(dir).flatMap((plugin) => {
    const skillsDir = path.join(dir, plugin, 'skills');
    if (!fs.existsSync(skillsDir)) return [];
    return fs.readdirSync(skillsDir).flatMap((id) => {
      const file = path.join(skillsDir, id, 'SKILL.md');
      const parsed = fs.existsSync(file) && parseSkill(file);
      return parsed ? [{ id, name: parsed.name || id, description: parsed.description, path: file, content: parsed.body }] : [];
    });
  });
}

function runHook(script, payload, projectDir) {
  return spawnSync(path.join(hooksDir, script), {
    input: JSON.stringify(payload),
    cwd: projectDir,
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir },
    encoding: 'utf8',
  });
}

export default {
  id: 'ai-marketplace',

  async setup(ctx) {
    const skills = readSkills();
    await ctx.skill.transform((editor) => {
      for (const skill of skills) editor.add(skill);
    });

    const projectDir = ctx.location.directory;

    await ctx.tool.hook('execute.before', (event) => {
      if (event.tool !== 'bash') return;
      const result = runHook('gate-commit.sh', { tool_input: { command: event.input?.command ?? '' } }, projectDir);
      if (result.status === 2) throw new Error(result.stderr.trim());
    });

    await ctx.tool.hook('execute.after', (event) => {
      if (event.tool !== 'skill' || event.status === 'error') return;
      runHook('mark-ponytail-review.sh', event.input ?? {}, projectDir);
    });
  },
};
