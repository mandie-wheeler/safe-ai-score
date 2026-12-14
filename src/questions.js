// The ten scored questions, grouped into three areas.
// Each answer carries its points. Ten points is the safe answer.

export const AREAS = {
  tools: 'Tools',
  information: 'Information',
  people: 'People',
};

export const QUESTIONS = [
  {
    id: 'q1',
    area: 'tools',
    text: 'Do you know which AI tools your team uses for work?',
    answers: [
      { label: 'Yes, I could list them', points: 10 },
      { label: 'I know some of them', points: 5 },
      { label: 'Honestly, no idea', points: 0 },
    ],
  },
  {
    id: 'q2',
    area: 'tools',
    text: "Are those AI tools on business accounts, or people's own free ones?",
    answers: [
      { label: 'Business accounts we pay for', points: 10 },
      { label: 'A mix of both', points: 5 },
      { label: 'Mostly personal or free accounts', points: 0 },
      { label: "We don't use any AI tools", points: 10 },
    ],
  },
  {
    id: 'q3',
    area: 'tools',
    text: 'Do you know whether those tools keep or learn from what your team types in?',
    answers: [
      { label: "Yes, we've checked the settings", points: 10 },
      { label: "I think it's fine", points: 5 },
      { label: 'No idea', points: 0 },
    ],
  },
  {
    id: 'q4',
    area: 'information',
    text: 'Has anyone ever put customer or patient details into an AI tool?',
    answers: [
      { label: 'No, and they know not to', points: 10 },
      { label: 'Not that I know of', points: 4 },
      { label: 'Probably, yes', points: 0 },
    ],
  },
  {
    id: 'q5',
    area: 'information',
    text: "Do you have written rules on what can and can't go into AI?",
    answers: [
      { label: 'Yes, written down and shared', points: 10 },
      { label: "We've talked about it", points: 5 },
      { label: 'No', points: 0 },
    ],
  },
  {
    id: 'q6',
    area: 'information',
    text: 'When someone leaves, do you take away their access to AI tools and shared logins?',
    answers: [
      { label: 'Yes, every time', points: 10 },
      { label: 'Usually', points: 5 },
      { label: "We've never thought about it", points: 0 },
    ],
  },
  {
    id: 'q7',
    area: 'people',
    text: 'Does someone check AI-written work before it goes to a customer?',
    answers: [
      { label: 'Always', points: 10 },
      { label: 'Sometimes', points: 5 },
      { label: 'Not really', points: 0 },
    ],
  },
  {
    id: 'q8',
    area: 'people',
    text: 'Has your team had any training on using AI safely?',
    answers: [
      { label: 'Yes, and we keep a record', points: 10 },
      { label: 'Some tips here and there', points: 5 },
      { label: 'None yet', points: 0 },
    ],
  },
  {
    id: 'q9',
    area: 'people',
    text: 'If someone put the wrong thing into AI tomorrow, would they know who to tell?',
    answers: [
      { label: 'Yes', points: 10 },
      { label: 'Probably', points: 5 },
      { label: 'No', points: 0 },
    ],
  },
  {
    id: 'q10',
    area: 'people',
    text: 'If a customer asked how your business uses AI, could you show them?',
    answers: [
      { label: 'Yes, easily', points: 10 },
      { label: 'Roughly', points: 5 },
      { label: 'Not really', points: 0 },
    ],
  },
];

export const BANDS = [
  {
    key: 'at-risk',
    label: 'At risk',
    min: 0,
    max: 39,
    message:
      "Your team is almost certainly using AI already, without rules around it. That's normal, and it's quick to fix. Start with a written list of what never goes into AI and read it to your team this week.",
  },
  {
    key: 'getting-there',
    label: 'Getting there',
    min: 40,
    max: 74,
    message:
      "You've done some of the thinking, but it isn't written down or checked yet. Put your rules on one page, get everyone to sign it, and you'll have closed most of the gaps.",
  },
  {
    key: 'good-shape',
    label: 'In good shape',
    min: 75,
    max: 100,
    message:
      "You're ahead of most small businesses. Check nothing's missing from your written rules, and keep a signed record that everyone was briefed.",
  },
];

export const FIRST_FIX = {
  tools:
    'Make a list of every AI tool your team uses, and move work onto one business account where what you type is not used for training.',
  information:
    'Write down what never goes into AI (customer details, bank details, passwords, staff records) and share it with everyone.',
  people:
    'Have one short team chat on using AI safely, agree that a person checks anything going to a customer, and keep a record that it happened.',
};
