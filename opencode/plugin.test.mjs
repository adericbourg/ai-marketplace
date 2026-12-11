import assert from 'node:assert/strict';
import test from 'node:test';
import { readSkills } from './plugin.mjs';

test('readSkills_registersEveryMarketplaceSkill', () => {
  // When
  const skills = readSkills();

  // Then
  assert.deepEqual(skills.map((s) => s.id).sort(), [
    'ad-commit', 'ad-plan-test', 'ad-pull-request', 'design-doc-checklist', 'low-tech-web',
    'obsidian-sheet', 'tech-writing', 'web-eco-design',
  ]);
  const commit = skills.find((s) => s.id === 'ad-commit');
  assert.equal(commit.name, 'ad-commit');
  assert.match(commit.description, /^Use when creating a git commit/);
  assert.match(commit.content, /^\n?# Commit/);
});
