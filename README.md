# Safe AI Score

**Ten questions that tell a small business owner how safely their team uses AI, and the one thing to fix first.**

Most small teams are already using AI at work, often on personal or free accounts, and often with no rules about what goes in. Owners know this is a risk but don't know where to start. A long policy document doesn't help them. A two minute quiz that names their weakest spot does.

**[Take the quiz](https://mandie-wheeler.github.io/safe-ai-score/)**

## How it works

The questions cover three areas.

| Area | What it checks |
|---|---|
| Tools | Which AI tools are in use, whether they're business or personal accounts, and whether they keep what you type |
| Information | What has gone in, whether there are written rules, and whether access is removed when people leave |
| People | Whether someone checks AI work before a customer sees it, training, and who to tell when something goes wrong |

Each answer scores 0 to 10, so the total is out of 100.

| Score | Band | What the owner is told |
|---|---|---|
| 0 to 39 | At risk | Start with a written list of what never goes into AI |
| 40 to 74 | Getting there | Put the rules on one page and get everyone to sign it |
| 75 to 100 | In good shape | Check nothing's missing and keep the signed record |

The result also names the **weakest area** (the lowest share of its possible points) with one plain first fix.

## In the real funnel

In the full funnel I designed, the same scoring feeds GoHighLevel. The answers set tags (`quiz-band-at-risk`, `quiz-weakest-people` and so on), and those tags decide which follow-up email each person gets. Someone who scored "At risk" on People gets a different first email from someone "In good shape" on Tools. Everyone gets the free one-page AI policy and staff checklist as a bonus.

This repository is the scoring and a standalone page, with nothing collected. The page doesn't send your answers anywhere.

## Run it

```bash
npm test                 # 5 tests: top and bottom scores, band edges, weakest area, missing answers
npx serve .              # then open the page in your browser
```

| Path | What it is |
|---|---|
| `src/questions.js` | The questions, points, bands and first fixes |
| `src/score.js` | Score, band, weakest area and tags |
| `index.html` | The quiz page, one question at a time |
| `test/score.test.js` | Tests |

## Why it matters

Since February 2025 the EU AI Act (Article 4) expects any business using AI to take reasonable steps so the people using it understand it. Data protection law already applies to customer details typed into an AI tool. A quiz, a one-page policy and a signed staff checklist are a sensible, affordable start for a team of five or fifty.

---

Built by [Mandie Wheeler](https://www.linkedin.com/in/mandie-wheeler/), [Optimal Operations](https://optimaloperations.ie). I implement AI using automation, agents and processes. Want this set up properly for your team? See [the free policy](https://optimaloperations.ie/safe-ai-at-work).
