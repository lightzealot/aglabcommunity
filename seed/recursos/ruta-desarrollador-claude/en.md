---
title: "From zero to Claude developer: the full path"
summary: "Anthropic's free courses in order, your first agent and the 8 domains of the official exam, with 3 prompts to copy. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Do you want to work with AI but have no way to prove it? This is the full path to go **from zero to Claude developer**: **free** courses from Anthropic itself, the documentation, your first agent and the 8 domains of the official exam.

> Checked in December 2026 against the official exam guide (version effective December 7, 2026), Pearson VUE, Claude Academy and freeCodeCamp. Prices and requirements may change.

=> [Start at Claude Academy](https://academy.claude.com)

## The path in 5 steps

| Step | What you do | Cost |
|---|---|---|
| 1 | Claude Academy starter courses | Free |
| 2 | API documentation and your first call | Reading is free; API usage is paid |
| 3 | Your first agent with Claude Agent SDK and MCP | API usage |
| 4 | Official exam guide and freeCodeCamp course | Free |
| 5 | Official exam (partner companies only) | 125 USD |

**Steps 1 to 4 are useful even if you never take the exam:** a working agent you can show already proves what you can do.

## Step 1. Claude Academy, from zero

Take these courses in order. You need no experience for the first one.

| Course | Lessons | Length | What for |
|---|---|---|---|
| Claude 101 | 13 | 2.5 h | Use Claude well on real tasks |
| Claude Code 101 | 12 | 1.5 h | Code with an agent in your project |
| Claude Platform 101 | 13 | 1.5 h | Connect Claude to your own apps |

If you are starting from scratch, add AI Fluency, which is also in the Academy.

Paste this into Claude to build your plan:

```
Act as my tutor so I can become a Claude developer.
My level: [zero / I know some Python / I already code].
I have [N] hours a week.
Build a 6-week plan in this order:
1. Claude Academy: Claude 101, Claude Code 101, Claude Platform 101.
2. API documentation: first call, tools and structured output.
3. My own agent with Claude Agent SDK and MCP.
4. Review of the 8 domains of the CCDV-F exam.
For each week: what I study, what I build and how I check that I understood it.
Ask me one question at a time if you are missing something.
```

## Step 2. The API documentation

This is where you go from using Claude to **putting it inside an app**. Look for these, in order: the quickstart, tool use and structured output.

=> [Open the documentation](https://platform.claude.com/docs/en/home)

- Keep your key in an **environment variable**, never in the code or in a chat.
- Set a spending limit before testing.
- Your goal: one call that takes a question and returns a useful answer.

## Step 3. Your first agent

**Claude Agent SDK** gives you the agent loop ready to use. **MCP** is the standard to connect it to other apps and data. Start small: a support agent that looks up orders.

- [Claude Agent SDK documentation](https://code.claude.com/docs/en/agent-sdk/overview)
- [MCP documentation](https://modelcontextprotocol.io)
- [Claude Code documentation](https://code.claude.com/docs/en/overview)

```
Help me build my first support agent with the Claude Agent SDK.
Goal: answer "where is my order?" using test data.
1. Create a sample database with 10 made-up orders.
2. Give the agent a single read-only tool: look up an order by number.
3. If the order does not exist, it must say so and never invent a status.
4. Write 5 tests, including one trick question.
Read the key from an environment variable and do not ask me for it in the chat.
Explain each file in two lines.
```

## Step 4. The 8 exam domains

The official guide says exactly what is assessed and how much each domain weighs.

| # | Domain | Weight |
|---|---|---|
| 1 | Agents and workflows | 17% |
| 2 | Applications and integration | 20% |
| 3 | Claude Code | 8% |
| 4 | Evaluation, testing and debugging | 10% |
| 5 | Model selection and optimization | 12% |
| 6 | Prompts and context engineering | 15% |
| 7 | Security | 8% |
| 8 | Tools and MCP | 10% |

The top three add up to **52%**: applications and integration, agents, and prompts with context. Start there.

=> [Download the official exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)

**freeCodeCamp** published a full course for this exam, about 8 hours long, with Andrew Brown. It is free and in English.

=> [Watch the course on YouTube](https://youtu.be/C_1QKZAcJjk)

Practice with a mock exam. Attach the guide PDF and paste this:

```
Give me a mock Claude Certified Developer - Foundations exam.
I am attaching the official PDF guide: use it as the only source.
Write 20 new multiple-choice questions, split by the weight of the 8 domains.
Ask them one at a time. After my answer, tell me if I was right and why.
At the end, give me my percentage per domain and the 2 I should review.
Do not claim that they are real exam questions.
```

## Step 5. The official exam

| Item | Value |
|---|---|
| Name | Claude Certified Developer - Foundations (CCDV-F) |
| Questions | 70 (60 are scored) |
| Time | 120 minutes |
| Passing score | 720 on a scale of 100 to 1,000 |
| Price | 125 USD |
| Valid for | 12 months |
| Delivery | Proctored online or at a test center |

**Who can take it today:** people from companies in the **Claude Partner Network**. I found no announced date for opening it to everyone. The training, however, is open to you right now.

- [Exam page at Pearson VUE](https://www.pearsonvue.com/us/en/anthropic.html)
- [Claude partner program](https://claude.com/partners)

The guide recommends at least six months of hands-on work with Claude and knowing Python or TypeScript. If you are starting from zero, do not rush: build first.

## If your company is not a partner

1. Finish the three Academy courses.
2. Publish your agent on GitHub with a short video of how it works.
3. Explain on LinkedIn what problem it solves and what you learned.
4. Ask your company whether it wants to join the partner program.

## Checklist

- [ ] Claude 101 finished
- [ ] Claude Code 101 finished
- [ ] Claude Platform 101 finished
- [ ] First API call
- [ ] Agent with one tool and 5 tests
- [ ] All 8 domains reviewed
- [ ] One mock exam above 80%
