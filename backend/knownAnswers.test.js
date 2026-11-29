import test from 'node:test';
import assert from 'node:assert/strict';
import { isGuidanceBookingQuestion, guidanceBookingAnswer, getKnownAnswer, TOPMATE_URL, UDEMY_URL, CONTACT_EMAIL } from '../frontend/src/data/knownAnswers.js';

test('career guidance booking questions receive the Topmate destination', () => {
  assert.equal(isGuidanceBookingQuestion('How can I book career guidance?'), true);
  assert.equal(isGuidanceBookingQuestion('Can I schedule a mock interview?'), true);
  assert.match(guidanceBookingAnswer(), /choose a session, and select an available time/i);
  assert.ok(guidanceBookingAnswer().includes(TOPMATE_URL));
});

test('unrelated portfolio questions continue to the assistant', () => {
  assert.equal(isGuidanceBookingQuestion('What did Vinodh build at Deloitte?'), false);
  assert.equal(isGuidanceBookingQuestion('What career guidance does Vinodh offer?'), false);
});

test('transactional questions route to the right verified destination', () => {
  const cases = [
    ['Where is his Topmate profile?', TOPMATE_URL],
    ['Where is his LinkedIn profile?', 'https://www.linkedin.com/in/vinodhkumar-r/'],
    ['Where can I find his GitHub code?', 'https://github.com/VinodhKumar-Offl'],
    ['How can I enroll in his Udemy courses?', UDEMY_URL],
    ['How can I hire Vinodh for a website?', CONTACT_EMAIL],
    ['What does it cost to build a web app?', CONTACT_EMAIL],
    ['How can we invite him for a guest lecture?', CONTACT_EMAIL],
    ['How can I contact Vinodh?', CONTACT_EMAIL],
    ['Where is his YouTube channel?', 'has not been provided yet'],
    ['How much does career guidance cost?', TOPMATE_URL],
    ['What are his Udemy course prices?', UDEMY_URL],
    ['Is Vinodh available for a guest lecture?', CONTACT_EMAIL],
  ];
  for (const [question, expected] of cases) {
    assert.ok(getKnownAnswer(question)?.includes(expected), question);
  }
});

test('open-ended factual questions remain grounded model questions', () => {
  for (const question of [
    'What technologies does the portfolio chatbot use?',
    'How does Vinodh validate Oracle SQL rewrites?',
    'What tools does Vinodh use for security analytics?',
    'Can you compare his Oracle and Deloitte work in detail?',
  ]) assert.equal(getKnownAnswer(question), null, question);
});

test('common portfolio questions use verified facts', () => {
  const cases = [
    ['Can Vinodh build a website or web app for me?', 'freelance website, web app, and AI projects'],
    ['What AI projects does Vinodh take on?', 'assistants, integrations, and automation'],
    ['What has Vinodh built at Oracle and Deloitte?', 'At Oracle'],
    ['Does Vinodh have Deloitte experience?', 'October 2024 to April 2026'],
    ['How many years did Vinodh work at Deloitte?', '1 year and 6 months'],
    ['What is Vinodh’s education and CGPA?', '9.37'],
    ['What career guidance does Vinodh offer?', TOPMATE_URL],
    ['Which certifications has he earned?', 'Oracle Cloud Infrastructure Certified Architect Associate'],
    ['Which certifications are on his resume?', 'Prisma Certified Cloud Security Engineer (PCCSE)'],
    ['What awards has he received?', 'Leader of Today Award'],
    ['Does Vinodh give guest lectures?', 'Dr. N.G.P. Institute of Technology'],
    ['What is his current role?', 'Associate Advanced Services Engineer'],
    ['What is his primary cloud platform?', 'AWS'],
    ['Does Vinodh have the OCI Architect Associate certification?', '2026 badge'],
  ];
  for (const [question, expected] of cases) assert.ok(getKnownAnswer(question)?.includes(expected), question);
});

test('combined questions answer both requested topics', () => {
  const cases = [
    ['How can I book career guidance and find his Udemy courses?', [TOPMATE_URL, UDEMY_URL]],
    ['Does he offer mentoring and guest lectures?', [TOPMATE_URL, CONTACT_EMAIL]],
    ['Can Vinodh build a website and mentor me?', [CONTACT_EMAIL, TOPMATE_URL]],
    ['Where are his LinkedIn and GitHub profiles?', ['linkedin.com/in/vinodhkumar-r/', 'github.com/VinodhKumar-Offl']],
    ['What certifications and awards does Vinodh have?', ['Oracle Cloud Infrastructure Certified Architect Associate', 'Leader of Today Award']],
  ];
  for (const [question, expectedParts] of cases) {
    const answer = getKnownAnswer(question);
    for (const expected of expectedParts) assert.ok(answer?.includes(expected), `${question}: missing ${expected}`);
  }
});
