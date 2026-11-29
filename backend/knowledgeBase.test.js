import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOPMATE_URL, UDEMY_URL, CONTACT_EMAIL } from '../frontend/src/data/knownAnswers.js';

const knowledgeBase = readFileSync(new URL('../knowledge-base/vinodh_canonical_profile_kb.txt', import.meta.url), 'utf8');

test('public action links and recent portfolio facts are present in the model context', () => {
  for (const fact of [
    TOPMATE_URL,
    UDEMY_URL,
    CONTACT_EMAIL,
    'Next.js 16',
    'Oracle Cloud Infrastructure Certified Architect Associate',
    'AWS AI Practitioner (Early Adopter)',
    'October 2024 - April 2026',
  ]) assert.ok(knowledgeBase.includes(fact), `Missing from knowledge base: ${fact}`);
});
