
---

SOURCE: https://support.claude.com/en/articles/10280779-how-do-i-learn-more-about-amazon-and-anthropic-s-strategic-collaboration

# How do I learn more about Amazon and Anthropic’s strategic collaboration?

Learn more by viewing this [press release](https://www.aboutamazon.com/news/aws/amazon-invests-additional-4-billion-anthropic-ai).
---

SOURCE: https://support.claude.com/en/articles/10366389-how-can-i-get-higher-rate-limits-on-the-claude-api

# How can I get higher rate limits on the Claude API?

Usage tiers are assigned automatically. There's no deposit or purchase that moves you up, and you don't need to take any action.

Claude Console organizations linked to a Team plan for monthly API credits move to at least the Build tier, so the full $500 monthly credit fits under the organization’s spend limit. Claiming monthly API credits doesn’t otherwise change your usage tier. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

If you need higher limits, you can request them in the Claude Console once you're using at least 50% of your current limits. You can view your tier and current limits in the **[Claude Console](https://platform.claude.com/settings/limits)**.

For custom limits or committed capacity, **[contact our sales team](https://claude.com/contact-sales)**.

Refer to **[our Claude Platform Docs](https://docs.claude.com/en/api/rate-limits)** to read more about rate limits and usage tiers.
---

SOURCE: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work

# How do usage and length limits work?

When working with Claude, you may encounter two different types of limits that work in distinct ways: **usage limits** and **length limits**. Understanding the difference between these can help you use Claude more effectively. For more information on your plan’s usage, refer to the following resources.

- **[Free Claude](https://support.claude.com/en/articles/8114491-getting-started-with-claude#h_57262af5ae)**

- **[Pro plan](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan#h_62ccc00135)**

- **[Max plan](https://support.claude.com/en/articles/11049741-what-is-the-max-plan#h_cfd2904008)**

- **[Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)**

- **[Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan#h_b59203dff2)**

- **[Enterprise plan](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan#h_8294bce903)**

## What are usage limits?

Usage limits control how much you can interact with Claude over a specific time period. Think of this as your "conversation budget" that determines how many messages you can send to Claude, or how long you can work with Claude Code, before needing to wait for your limit to reset. Paid plans have two types of usage limits: a session limit that resets every five hours, and weekly limits that reset once every week.

Your usage is affected by several factors, including the length and complexity of your conversations, the features you use, which Claude model you're chatting with, and the effort level you've selected. Different subscription plans (Pro, Max, Ultra, Team, etc.) have different usage allowances, with paid plans offering higher limits.

Note that your usage of all different Claude product surfaces (claude.ai, Claude Code, Claude Desktop, Claude Duet) counts towards the same usage limit. Claude Duet's proactive work, like the morning brief and check-ins, counts toward your weekly limit but not your five-hour limit.

Learn more about **[changing model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.

### How does the five-hour limit work?

The five-hour limit controls how much you can use Claude within a five-hour period. The period starts when you send your first message, and your limit resets in full five hours later. If you reach the limit before then, you can use Claude again once it resets.

You can see how much you've used and the time remaining under Current session in **[Settings > Usage](https://claude.ai/settings/usage)**.

Verified Ultra accounts don't have a five-hour limit. Learn more about **[verified Ultra accounts](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan#h_ff4fcea367)**.

### How do weekly limits work?

Weekly limits apply across all models, and some plans also have a separate weekly limit for Fable. Weekly limits reset at a fixed time each week that is assigned to your account. Your reset day and time stay the same regardless of when you start using Claude or when your subscription begins, and you receive your full weekly allowance each cycle. You can see your next reset time in **[Settings > Usage](https://claude.ai/settings/usage)**.

Some Team plans also have shared daily and weekly limits on the whole team's total usage. If your team reaches one, you'll continue on usage credits if they're turned on. Otherwise, you'll need to wait until the limit resets, even if you have usage left on your own limits.

### Can usage limits change?

Yes. We may adjust usage limits at our discretion to manage capacity and ensure fair access to all users. For example, we may limit your usage with weekly and monthly caps or model and feature usage. We don't guarantee uninterrupted service.

## How can I get unlimited usage?

There are a couple of different ways to increase your usage depending on your plan:

- If you're using a paid plan, including Pro, Max, Ultra, Team, or seat-based Enterprise plans, see these articles for details about purchasing usage credits:

  - **[Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-)**

  - **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**

- If your organization has a usage-based Enterprise plan, your usage is based on consumption. See this article for additional information: **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

For strategies to maximize your message allotment, see **[Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)**.

## What are length limits?

Length limits relate to Claude's context window—the amount of information Claude can work with in a single chat. Think of the context window as Claude's working memory that determines how much content it can process and remember at once.

**Note**: The context window size depends on which model you're using. On paid plans, the newest models support up to a 1M token context window, while others support 500K or 200K tokens. A portion of the context window is always reserved for Claude's response, so the longest possible conversation is slightly smaller than the full window. For the current per-model breakdown, refer to **[How large is the context window on paid Claude plans?](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)**

## Automatic context management

For users with code execution enabled, Claude now automatically manages long conversations. When your conversation approaches the context window limit, Claude summarizes earlier messages to continue the conversation seamlessly. This means you can have longer, more natural conversations with fewer interruptions.

Your full chat history is preserved so Claude can reference it even after summarization. You may occasionally see that Claude is "organizing its thoughts" during long conversations—this indicates automatic context management is working.

Longer conversations that trigger automatic context management consume more of your usage limit. Try starting a new conversation if you're approaching your usage limit in a longer chat.

**Note:** **[Code execution must be enabled](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude#h_1c99382190)** for automatic context management. Rare edge cases (such as very large first messages) may still encounter context limits.

## How can I increase the size of Claude’s context window?

While you can't increase the fixed context window size for your plan, you can use these strategies to maximize available context space and optimize both your context window and usage limits:

- **Utilize projects effectively:** On paid plans, once a project's files near the context window, projects use retrieval-augmented generation (RAG), which allows Claude to work with larger amounts of information more efficiently by only loading relevant content into the context window.

- **Shorten project instructions:** Keep your project instructions concise and focused on essential information. Claude performs best when you use project instructions for general context around your project, key guidelines, and Claude's role. Reserve task-specific instructions for the chat itself.

- **Remove unused project files:** Regularly clean up files you're no longer actively using in your projects.

- **Turn thinking off:** On models that offer a thinking toggle, turn it off when you don’t need Claude’s enhanced reasoning. On models where thinking is always on, such as Claude Opus 5.5 and Sonnet 5.5, choose a lower effort level instead.

- **Lower the effort level:** Choose a lower effort level for routine tasks that don't need Claude's most thorough responses. Higher effort uses more tokens.

- **Turn off tools you don't need:** Turn off apps you've connected when a conversation doesn't need them, and ask Claude not to search the web when you don't need current information.

**Note:** Tools and connectors are token-intensive, so managing them helps both maximize your available context window and optimize your usage limits.

## Key differences

The main distinction is that usage limits control *how much* you can use Claude across all your conversations, while length limits control *how long* any single conversation can become. Usage limits are about quantity over time, while length limits are about the depth and complexity of individual conversations.

If you hit your session limit or weekly limit, you can wait for it to reset or upgrade your plan. If you upgrade, your new plan’s limits apply right away. With usage credits enabled, your work continues on usage credits instead of stopping. If you reach your weekly limit, Claude Duet's morning brief and check-ins pause until it resets, unless a Team plan admin lets them use usage credits. If you hit a length limit, you can start a new conversation or use **[features like projects](https://support.claude.com/en/articles/9517075-what-are-projects)** to work with larger amounts of information more efficiently.
---

SOURCE: https://support.claude.com/en/articles/12005017-using-agents-according-to-our-usage-policy

# Using Agents According to Our Usage Policy

All uses of agents and agentic features must continue to adhere to Anthropic’s Usage Policy. The following are intended to be non-exhaustive illustrations of how our Usage Policy applies to certain agentic uses. As agentic capabilities evolve, we will update this list with additional examples to help users understand what our Usage Policy covers in practice in agentic environments.

## Do Not Use Agents for Surveillance or Unauthorized Data Collection

This includes using agents to:

- Monitor or track individuals’ online activities, behaviors, or movements without notification or consent

- Collect, compile, or analyze personal information to create profiles based on individuals’ protected attributes, sensitive characteristics, or personal circumstances

- Use facial recognition or biometric identification software or websites

- Conduct mass surveillance across multiple websites or platforms to send communications or engage in any form of targeted actions

## Do Not Use Agents to Generate or Distribute Harmful Content

This includes using agents to:

- Create websites or domains that mimic legitimate webpages

- Generate content that leads to phishing, social engineering, or fraud

- Impersonate individuals (private or public) without their consent

## Do Not Use Agents to Engage in Scaled Abuse

This includes using agents to:

- Spam government services, emergency systems, or crisis helplines

- Overwhelm servers with traffic to disrupt services (e.g., DDoS attacks)

- Coordinate harassment campaigns across multiple platforms or accounts

- Manipulate online polls, voting systems, or traffic metrics

- Create or manage multiple accounts to evade detection or circumvent platform safeguards

- Engage in click farming or artificial engagement (e.g., through likes or comments) on social media

- Automate influence operations or coordinated inauthentic behavior

- Bulk report people, users, or content through abuse reporting systems

## Do Not Use Agents for Unauthorized System Access or Manipulation

This includes using agents to:

- Install malware, backdoors, or monitoring software without authorization

- Execute commands that attempt privilege escalation or system exploitation

- Perform actions that could compromise critical infrastructure or emergency services

- Engage in unauthorized, illegal, or fraudulent financial transactions (such as brokerage or investment advisory activities) or payment processing

- Access or modify another person's account using their stored credentials without authorization
---

SOURCE: https://support.claude.com/en/articles/14246112-buy-usage-bundles

# Buy usage bundles

You can pre-purchase usage credits in bundles and save compared to standard usage credit rates. Your balance works across Claude, Claude Code, Claude Cowork, and third-party products.

Usage bundles are available on Pro, Max, Ultra, and Team plans

---

## Where your balance works

Your usage bundle balance is a single pool that applies across Claude, Claude Desktop, Claude Mobile (iOS and Android), Claude Code, Cowork, and third-party products that use your Claude account.

## Available bundles

Discounts vary by bundle size and can differ between accounts. You'll see your discount before you pay. On Team plans, some setup screens show the full price, and the discount comes off when you pay.

Individual Pro, Max, and Ultra plan subscribers can purchase up to $2000 worth of discounted bundles per month. A purchase that takes you past this limit gets no discount.

On Team plans, Owners and Primary Owners can purchase up to $3000 worth of discounted bundles per month for the whole team. A purchase that takes the team past this limit gets no discount.

Price and plans are subject to change at Anthropic's discretion.

---

## How to buy usage bundles

You'll need usage credits enabled before you can purchase bundles. If you haven't set up usage credits yet, see the relevant guide for your plan:

- **[Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-manage-extra-usage-for-paid-claude-plans)** (Pro, Max, and Ultra)

- **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-manage-extra-usage-for-team-and-seat-based-enterprise-plans)** (Team)

Once usage credits are enabled:

1. Navigate to **[Settings > Usage](https://claude.ai/settings/usage)**.

2. Click "Buy usage credits."

3. Select a bundle size.

4. Confirm your purchase. The discount is applied automatically at checkout.

Your bundle balance appears in your usage dashboard and draws down as you use Claude beyond your plan's included limits.

## Expiration and refunds

Bundle purchases are non-refundable. When a bundle expires depends on your plan and where you live. For more information, see **[usage credit expiration and refunds](https://support.claude.com/en/articles/12429409)** for Pro, Max, and Ultra plans, or **[managing usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970)**.

---

## Frequently asked questions

### What happens if I reach the monthly purchase cap?

You can still buy usage credits, but a purchase that takes you past the cap gets no discount.

### Can I buy multiple bundles in the same month?

Yes. You can purchase as many bundles as you'd like up to your monthly limit ($2000 in value for Pro, Max, and Ultra plans, $3000 in value for Team plans).

### Do usage bundles replace my plan's included usage?

No. Your plan's included usage works the same as before. Bundle credits only apply after you've exceeded your plan's limits and are using usage credits.
---

SOURCE: https://support.claude.com/en/articles/14729354-use-analytics-chat-to-ask-claude-about-usage

# Use analytics chat to ask Claude about usage

Analytics chat lets you ask Claude questions about your organization’s usage in plain language. Instead of clicking through dashboard tabs or exporting data, type a question. Claude runs the right query against your organization’s data and responds with a chart and a short summary of what it found.

Analytics chat is available on the Enterprise plan. Access requires the same permissions as the rest of the analytics dashboard.

## Access analytics chat

If you can already see the **All activity** view under Analytics, you have access to analytics chat.

1. Sign in to your Claude account.

2. Click your name in the lower-left corner and select “Analytics.”

3. Click the “Analytics Chat” tab.

---

## How it works

Type a question, or select one of the suggested prompts below the input box. Claude matches your question to the closest supported query, runs it against your organization’s pre-aggregated usage data, and returns:

- A chart, table, or stat card rendered directly in the conversation, which you can expand, drill into, and export.

- A brief written summary calling out the key trend or numbers.

You can follow up in the same conversation. Claude keeps context, so you can refine a result ("what about just last week?"), drill in ("break that down by product"), or pivot to a related metric without starting over.

---

## What you can ask

Analytics chat answers questions across these areas.

### Active users and adoption

- "Show me daily, weekly, and monthly active users"

- "How did our key metrics change week over week?"

- "Is our stickiness going up or down?"

### Spend

- "Show me daily spend for the last 30 days"

- "Break down spend by model"

- "Compare spend on Claude vs Claude Code"

- "What's our cost per active user?"

- "What will we spend this month at the current rate?"

### Seats and users

- "What's our seat utilization rate?"

- "Which seats haven't been used in 30 days?"

- "Who are our top spenders?"

- "Who are our least active users?"

- "How many pending invites do we have?"

### Groups and teams

- "Which teams doubled their Claude usage this month?"

- "Where are we getting the most value per seat?"

- "Show me spend by group"

### Claude Code and Claude Cowork

- "Show me Claude Code adoption"

- "What percentage of our users are using Claude Code?"

- "Show me Cowork adoption"

- "Which connectors are Cowork users using?"

### Connectors and skills

- "Which connectors are being used?"

- "Which skills are being used most?"

By default, results cover the **last 30 days**, but you can specify a different range in your question. For example: "show me daily spend since January 1."

---

## Review the results

### The chart is the answer

It renders inline, and Claude’s summary below it calls out direction and magnitude of change—for example, "spend dropped roughly 40% starting March 12." Claude won’t judge whether a number is good or bad for your organization, but you can ask it to compare against a prior period.

### Data is refreshed daily

Analytics chat reads from tables that are typically updated within one to two days. The date shown on each result reflects the most recent data available and isn’t real-time.

### User-level results are capped

Queries that list individual users (top spenders, inactive seats, least active users) return up to 20 users at a time.

---

## Export and share results

When Claude returns a chart, hover over it and click to download it. You can share the exported file with stakeholders who don't have access to the analytics dashboard.

---

## Limitations

- **Analytics questions only.** Analytics chat is scoped to your organization’s usage data. If you ask an unrelated question, Claude will suggest starting a regular conversation instead. Web search, file uploads, and connectors aren't available here. To compare usage with data from connected tools, such as a CRM, use **[Smart Reports MCP](https://support.claude.com/en/articles/19100238)** (beta) instead.

- **Your organization only.** Results are always scoped to the organization you’re signed into. Cross-organization comparisons aren’t available.

---

## Tips

- **Start with a suggested prompt.** The chips below the input show common starting points. Selecting one is the fastest way to see what's available, and you can refine from there.

- **Ask follow-ups instead of starting over.** After any chart, "now compare that to last month" or "show me just Claude Code" will refine the result in place.

- **Be specific about dates.** "Last 30 days" is the default; say "for March" or "year to date" to change the window.

---

## Troubleshooting

### A query times out or shows raw data instead of a chart

Queries can take up to two minutes for large organizations. If one repeatedly fails, try a shorter date range, or contact support and include a screenshot of the result.

### Data looks out of date

Check the date shown on the result. The underlying data typically lags by one to two days. If it’s more than two days behind, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

### The Analytics Chat tab is missing

Confirm your organization is on the Enterprise plan and that your account has access to the analytics dashboard. If you’re an admin and still don’t see it, contact your Anthropic account team.
---

SOURCE: https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content

# How Claude marks AI-generated content

Anthropic has signed the EU AI Act's Article 50(2) Code of Practice on Transparency of AI-Generated Content, as a provider of both generative AI models and generative AI systems. This article describes how we’ve put those commitments into practice, how marking works, and its limitations. We’ll update this article and publish more detailed technical guidance as it becomes available.

**Anthropic’s commitments under the EU AI Act’s Code of Practice on Transparency of AI-Generated Content**

What our marking commitments mean for Claude:

- **New models mark AI-generated content from day one.** Claude models launched in the EU on or after August 2, 2026 support machine-readable marking at launch. Generated text carries embedded watermarks, and generated files include Content Credentials (C2PA) where supported.

- **Marking works everywhere you use Claude.** Marks apply to output from supported Claude models across Claude Platform (API), Claude, Claude Code, Claude Cowork, and Claude Tag, and wherever Claude is offered, worldwide. Some platforms or features may not support certain marking types.

- **Marking support for models launched before August 2, 2026.** The law includes a transition period for AI systems launched before August 2, 2026, and we’ve added marking support for earlier Claude models. See **[Which Claude models support watermarking](#h_569d936489)** below.

- **Watermark detection is in private preview.** Watermark detection is currently available to eligible organizations consistent with our commitments under the EU Code of Practice (such as regulators, law enforcement, media, fact-checkers, independent researchers, educational organizations, and EU civil society groups). It’s also available to select enterprises that need to check marks on their own Claude outputs to meet their obligations under the Act. We plan to expand access to the detection API over time. You can register interest in access here: **[Claude Watermark Detector Access Request Form](https://forms.gle/9tGA33hPJJwtHsMk9)**.

More details about how marking works are below.

---

## Machine-readable marks in Claude-generated content

As AI-generated content becomes commonplace, greater transparency and signals about where content comes from can give people useful context about the information they consume. To support transparency and comply with our legal obligations, Anthropic includes machine-readable marks in content that supported Claude models generate.

### What’s covered

- **Models.** Claude models launched on or after August 2, 2026 support marking at launch, and we've added marking support to other Claude models released before that date. See **[Which Claude models support watermarking](#h_569d936489)** below for the current list.

- **Products.** Claude markings cover output from supported models everywhere you use Claude, including Claude Platform (API), Claude, Claude Code, Claude Cowork, and Claude Tag. Embedded watermarks apply to all generated text by supported models. Content Credentials (C2PA) apply where Claude supports processing files.

- **Cloud partners.** When supported Claude models are accessed through AWS, Google Cloud, or Microsoft Foundry they carry watermarks. Content Credentials (C2PA) are added when Claude creates a file, so it applies only where a platform offers Claude's file generation features: in the Claude apps and the Claude Platform (API), including Claude Platform on AWS and Claude in Microsoft Foundry.

- **Regions.** Marking applies to output from supported models wherever Claude is offered, worldwide.

### Which Claude models support watermarking

| **Model**         | **Text watermarks in Claude output (first-party surfaces)** | **Text watermarks in cloud partner output (AWS, Google Cloud, Microsoft Foundry)** | **Content Credentials (C2PA) in files** |
| ----------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------- |
| Claude Fable 5.2  | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Fable 5.1  | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Fable 5    | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Mythos 5.2 | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Mythos 5.1 | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Mythos 5   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 5.6   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 5.5   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 5     | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 4.8   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 4.7   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Opus 4.6   | ✅†                                                          | ✅†                                                                                 | ✅                                       |
| Claude Opus 4.5   | ✅†                                                          | ✅†                                                                                 | ✅                                       |
| Claude Opus 3     | ✅†                                                          |                                                                                    | ✅<br>(first-party surfaces only)        |
| Claude Sonnet 5.6 | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Sonnet 5.5 | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Sonnet 5   | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Sonnet 4.6 | ✅†                                                          | ✅†                                                                                 | ✅                                       |
| Claude Sonnet 4.5 | ✅†                                                          | ✅†                                                                                 | ✅                                       |
| Claude Haiku 5.5  | ✅                                                           | ✅                                                                                  | ✅                                       |
| Claude Haiku 4.5  | ✅†                                                          | ✅†                                                                                 | ✅                                       |

† *For Opus 4.6, Opus 4.5, Opus 3, Sonnet 4.6, Sonnet 4.5, and Haiku 4.5, outputs may not reliably carry the text watermark when `temperature`, `top_p`, or `top_k` is set to a non-default value.*

## How Claude marks content

Claude uses two complementary techniques to mark content generated and processed by Claude: (1) watermarks embedded in text, and (2) Content Credentials (C2PA) attached to files.

### 1. Embedded watermarks in text

When a supported Claude model generates text, it weaves an imperceptible watermark directly into the text itself. You won’t see it, and it doesn’t change the meaning, quality, or readability of Claude’s response.

Because the watermark is part of the text, it travels with the text when it’s copied and pasted elsewhere, and may persist through some editing. Watermarking is applied at the model level, which means it's present no matter which Claude product or surface the text comes from.

### 2. Content Credentials (C2PA)

When Claude generates a supported file type such as a PNG or JPEG, it attaches signed provenance metadata. This metadata is called a Content Credential and follows the Coalition for Content Provenance and Authenticity (C2PA) open standard, which is used across the industry to record information about content provenance. If a signed metadata label is present, it signals that a file was processed by Claude.

## Detect Claude’s marks

Detection checks whether a piece of text or a file carries a supported Claude mark. If a supported mark is found, it indicates that the content may have been generated or processed by Claude.

To check whether a file contains a Claude-issued Content Credential, use the free **[Claude Content Checker](https://claude.com/check-content)**. To learn more about how Claude marks files and how to verify Claude-issued Content Credentials, see **[Content Credentials on generated files](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#content-credentials-on-generated-files)**.

Watermark detection is currently in private preview, available to eligible organizations as required under EU law (such as regulators, law enforcement, media, fact-checkers, independent researchers, educational organizations, and EU civil society groups). It is also available to select enterprises that are similarly obligated to verify watermarking for their own compliance with the Act. We plan to expand access to the detection API over time. You can register interest in access here: **[Claude Watermark Detector Access Request Form](https://forms.gle/9tGA33hPJJwtHsMk9)**.

## Limitations

Machine-readable marks provide important signals about content, but it’s worth understanding their limitations across all content types.

- **A detected mark provides a signal that content was processed by Claude, but is not fully conclusive.** Detecting a Claude mark tells you that the content may have been processed by Claude. It does not, on its own, confirm the full provenance of the content. For example:

  - Claude may not be the original author. People often use Claude to proofread, translate, summarize, or convert files. The output can carry a Claude mark even if the underlying ideas, text, or data originated from another source;

  - The content may have changed after Claude processed it. Marked content may be modified, excerpted, or combined with other material after Claude processed it.

- **Lack of a detected mark doesn’t mean the content wasn’t AI-generated or processed.** Content generated by Claude may not carry a detectable mark if, for example:

  - It was generated by a model before marking was supported for that model;

  - The text has been heavily edited, paraphrased, translated, or mixed into other writing;

  - The passage is very short, leaving too little text for a reliable signal;

  - A file’s metadata was stripped through format conversion, re-saving, screenshots, or other means;

  - It was produced through a platform, feature, or file type where a particular marking type wasn’t supported.

  - It was generated by certain models (see the table **Which Claude models support watermarking** above) with a non-default `temperature`, `top_p`, or `top_k`.

## If you build with Claude

If you deploy Claude in your own product, you should independently assess what Article 50 requires of your products and services. Consistent with our commitments under the EU Code, our goal is to support you in meeting your own transparency obligations, and we'll share technical guidance on our marking and detection approach as it becomes available.
---

SOURCE: https://support.claude.com/en/articles/17007452-what-is-a-limit-reset

# What is a limit reset?

Limit resets are given occasionally to eligible plans. When you use one, it restores your usage based on the type of reset.

## How a limit reset works

- Depending on the limit reset shown:

  - **Five-hour reset.** Your five-hour session limit goes back to full right away.

  - **Weekly reset.** Your weekly usage limit goes back to full right away.

  - **Fable limit reset.** You get back the weekly usage you’ve spent on Fable models. Usage you’ve spent on other models stays where it is. If your account has a five-hour limit, it’s fully refilled, including usage spent on other models. Learn more in **[Claude Fable 5.2 launch offers](https://support.claude.com/en/articles/17506494)**.

- Your weekly limits still reset on their usual day and time.

- Some Team plans also have shared daily and weekly limits on the whole team's total usage. A limit reset doesn't clear those limits.

- You don’t have to wait until you reach a limit to use it.

- Once you use it, you can’t undo it.

- If your limit reset has an expiry, the expiry date will be shown in **[Settings > Usage](https://claude.ai/settings/usage)**.

A reset doesn't refund extra usage you've already been billed for or change your usage credit balance. Once a cancellation or downgrade takes effect, any reset you haven't used is no longer available on the Free plan or the lower plan. If you return to the same plan or a higher one before the reset expires, we can't guarantee you'll get it back. Check **[Settings > Usage](https://claude.ai/settings/usage)**. If the reset is listed there, you can use it.

## Use your limit reset

To use your reset:

1. Go to **[Settings > Usage](https://claude.ai/settings/usage)** in Claude on the web, Claude Desktop, or Claude Mobile.

2. Click "Reset for free" in the **Limit resets** section.

3. Confirm by clicking "Reset for free."

The same "Reset for free" button appears on the message you see when you reach a limit.

**Note:** An unused reset expires on the day and time listed on the offer. The "Reset for free" button isn’t currently available in Claude Code in your terminal or IDE, so use Claude in a browser, on Claude Desktop, or on the mobile apps instead. Your usage limits are shared across your Claude account, so the usage a reset restores also applies in Claude Code.
---

SOURCE: https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion

# Holiday 2026 usage promotion

From December 21, 2026 at 11am PT to January 3, 2027 at 4pm PT, your usage goes twice as far on Pro, Max, Ultra, Team and seat-based Enterprise plans. It's a limited-time thank-you. The 2x applies by itself. Plans that started before December 21 at 10am PT also get one limit reset to use.

## Who gets it?

People on Pro, Max or Ultra whose personal Claude account was created before December 21, 2026 at 10am PT, even if they subscribe during the offer. People with a seat on a Team or seat-based Enterprise plan whose organization was created before then, even if they join during the offer. It can take a few minutes to show. App Store and Google Play subscribers are included. Free plans, usage-based Enterprise plans, HIPAA-enabled Enterprise organizations, and Enterprise plans for government agencies, public schools and public universities aren't included. We may close the offer to new subscribers early. We may leave out accounts flagged for possible abuse. If you think we got it wrong, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)**. If you switch between Pro, Max and Ultra, you keep the offer. If you move to a Team plan after that time, you may lose it.

## How does it work?

During the offer, what you use counts half as much toward your five-hour and weekly limits. Your limits don't reset automatically when it starts, but you can use your reset if you have one. What you've already used stays on your usage bar, and it fills half as fast from there. If you're at a limit, it resets as usual. The reset is only for plans that started, and seats added, before December 21 at 10am PT. If you move to or from a Team plan, or your plan ends and you buy it again, you may lose it. Use your reset by December 24 at 11:59pm PT. Find it in **Settings > Usage** on web, desktop or mobile. If you have usage credits turned on, you may not be offered your reset when you reach a limit. You can use it in **Settings > Usage**. It clears your five-hour and weekly usage, Fable's included, and your usual reset times don't change. It expires if you don't use it. HIPAA-enabled organizations don't get the reset. If you move to a smaller plan, you can't use it. Verified Ultra accounts have no five-hour limit, so the offer applies to their weekly limit.

## Where does it apply?

Everywhere your plan's limits apply, including Claude on web, desktop and mobile, and Claude Code. It doesn't apply to the API, usage credits or other credits. It also doesn't apply when you use Claude or Claude Code through Amazon Bedrock, Claude Platform on AWS, Google Cloud or Microsoft Foundry.

## What about Fable?

On Max, Ultra and premium seats on Team and seat-based Enterprise plans, Fable use counts half too. On Pro and standard seats, Fable still runs on usage credits, which this offer doesn't cover.

---

## Extra guest passes

Max subscribers get 1 extra guest pass and Ultra subscribers get 2, if they've subscribed for at least 31 days, pay on the web and aren't billed in the EU, UK, Switzerland, Norway, Iceland, Liechtenstein, South Korea, Brazil, Israel, India or Indonesia. They arrive over the first few days. If you move from Pro to Max or Ultra during the offer, you get that plan's extra passes too. If you cancel and buy again, the 31 days start over. Each gives a friend who's new to paid Claude 7 days of Pro. After that it renews at Pro's regular price where they live, unless they cancel. If your friend goes on to pay for a plan, you get $10 in usage credits, which expire one year after you get them. The **[Guest Pass Terms](https://www.anthropic.com/legal/guest-pass-terms)** apply.

### What happens when it ends?

Your usage counts at its usual rate again from January 3 at 4pm PT.

### Terms

This offer, including the reset, has no cash value, can't be transferred, and may be removed for fraud, abuse or violation of our terms. We may end or change it early. If we do, we'll tell you in the app.

---

## Claude Code holiday stickers

Claude Code's holiday letter offers a free sticker pack with Pro, Max, Ultra or Team, including trials and new subscribers. Brilliant, a separate company, takes orders and ships the stickers. You enter your address on its site, under its terms. Order by January 3, 2027.

### Terms

While supplies last, one per person. 18+. Ships only where Brilliant ships. Void where prohibited. We can end it at any time. No cash value. Recipients follow their own employer's gift rules.
---

SOURCE: https://support.claude.com/en/articles/8114527-i-m-encountering-429-errors-and-i-m-worried-my-rate-limit-is-too-low-what-should-i-do

# I’m encountering 429 errors, and I’m worried my rate limit is too low. What should I do?

Your Claude API organization's rate limit depends on your usage tier. There are three usage tiers: Start, Build, and Scale. Accounts whose limits are managed with their account team are on a separate Custom tier. You can see your tier and current limits on the **Rate limits** page (platform.claude.com/usage/limits) in the Claude Console.

If you're seeing 429 errors, you can request higher limits in the Console once you're using at least 50% of your current limits.

Refer to the **[Rate limits page in our Claude Platform Docs](https://platform.claude.com/docs/en/api/rate-limits)** for more information. For custom limits, **[contact our Sales team](https://claude.com/contact-sales)**.
---

SOURCE: https://support.claude.com/en/articles/8243635-our-approach-to-rate-limits-for-the-claude-api

# Our approach to rate limits for the Claude API

Your rate limit depends on your usage tier, and is currently measured in three key metrics:

1. Requests per minute (RPM)

2. Input tokens per minute (ITPM)

3. Output tokens per minute (OTPM)

If you exceed any of these rate limits, you'll get a 429 error describing which rate limit was exceeded, along with a `retry-after` header indicating how long to wait.

Rate limits are set at the organization level and depend on your usage tier. There are three standard usage tiers: Start, Build, and Scale. New organizations and organizations with limited usage history may start in the Evaluation tier, with limits below the standard tiers while account history is established. Accounts whose limits are managed with their account team are on a separate Custom tier. Higher tiers have higher rate limits.

You can view your organization's current tier and limits in the **[Claude Console](https://platform.claude.com)**. If you need higher limits, you can request them there once you're using at least 50% of your current limits.

For more about usage tiers and rate limits, see **[Rate limits](https://platform.claude.com/docs/en/api/rate-limits)** in Claude Platform Docs.
---

SOURCE: https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage

# How do I pay for my Claude API usage?

This article explains how billing works for the Claude API, the playground, and Claude Code when you use them through a Claude Console account. Most organizations pay with prepaid usage credits. Organizations with an invoicing arrangement are billed monthly instead.

## Prepaid usage credits

Claude API and playground usage is billed through prepaid usage credits. Buy credits before you use the API, and they're applied to your usage according to our current **[pricing](https://claude.com/pricing#api)**. Purchased credits cover API access, playground usage, and Claude Code.

You're billed only for successful API calls and completed tasks. Failed requests aren't charged.

**Note:** If your client disconnects or times out in the middle of a request that was on track to succeed, that request is still charged.

If you run out of credits, you can no longer call the API or use the playground until you add more.

## Monthly API credits for Max, Ultra, and Team plans

Claude Max, Ultra, and Team plans include monthly credits for the Claude API. To claim your credits, you link a Claude Console organization to your plan. For usage they cover, your monthly credits are spent before any credits you’ve purchased, and unused credits expire at the end of each billing cycle. Monthly API credits can’t be used in Claude Code or the Claude apps, including for extra usage. They also can’t pay for Claude usage in third-party apps that’s billed through **[linked billing](https://support.claude.com/en/articles/18467110)**.

If your organization is invoiced through Anthropic sales, usage beyond the credits is billed as usual. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

## Buy credits

1. Log in to the Console with an Admin or Billing role.

2. Go to the **Billing** page (platform.claude.com/spending/billing).

3. Click "Buy credits."

4. Enter the amount of credits you want to purchase and confirm.

Purchased credits are available immediately. Your organization's available credit balance and credit usage are shown on the same **Billing** page.

## Set up auto-reload

Auto-reload purchases additional credits automatically when your balance falls below a threshold you set.

1. Go to the **[Billing page](https://platform.claude.com/spending/billing)**.

2. In the **Credit balance** section, click “Set up auto-reload.” If auto-reload is already on, the button reads “Manage auto-reload.”

3. In **When credit balance reaches**, enter the balance that triggers a purchase.

4. In **Bring credit balance back up to**, enter the balance to reload to.

5. Click “Turn on,” or “Update” if you’re changing existing settings.

**Note:** If your balance is already at or below the minimum you set, the button reads “Turn on and purchase” or “Update and purchase,” and you’re charged right away to bring your balance up to the target, plus applicable taxes.

To turn off auto-reload, click “Manage auto-reload,” then “Turn off,” and confirm by clicking “Turn off” again.

## Credit expiration and refunds

Purchased credits are subject to our **[Credit Terms](https://www.anthropic.com/legal/credit-terms)**. Credits expire one year from the purchase date, and the expiration date can't be extended. Expired credits appear in your **Invoice history** on the Billing page. All credit purchases are non-refundable.

Learn more about how credit usage relates to rate limits in the **[Claude API docs](https://platform.claude.com/docs/en/api/rate-limits)**.

## Monthly invoicing

Some organizations are billed monthly in arrears instead of buying credits upfront. This applies to Console organizations with an invoicing arrangement set up through our Sales team.

On monthly invoicing, we aggregate your usage across API calls, Console usage, and any other services associated with your account, and bill it at our standard **[pay-as-you-go pricing](https://claude.com/pricing#api)**. At the end of each calendar month, you'll receive an invoice from Stripe. Enter your payment details in Stripe to pay it.

You can view charges for the current billing period on the **Billing** page (platform.claude.com/spending/billing) in the Claude Console.

If you need custom rate limits, monthly invoicing, or hands-on support, **[contact our Sales team](https://claude.com/contact-sales)**.

## Update your Console payment method

1. Log in to the Console with an Admin or Billing role.

2. Go to the Billing page (platform.claude.com/spending/billing).

3. Click the pencil icon next to your current payment method.

4. Enter your new card details in the **Update payment method** modal, then click "Update."
---

SOURCE: https://support.claude.com/en/articles/9301722-updates-to-our-acceptable-use-policy-now-usage-policy-consumer-terms-of-service-and-privacy-policy

# Updates to our Acceptable Use Policy \(now “Usage Policy”\), Consumer Terms of Service, and Privacy Policy

At Anthropic, we periodically review our policies and terms to ensure we’re providing the highest level of protection and clarity for our users. As our products evolve, we also want to keep you informed about our latest updates:

- Claude is now available as an iOS app via the [Apple App Store](https://apps.apple.com/app/claude/id6473753684) so you can access Claude from anywhere, any time.

- For businesses looking to increase productivity, our new [Team plan](https://www.anthropic.com/claude) offers increased usage for members and better tools for managing users and billing.

- And Claude.ai is now available to users in the EU.

This support article covers some recent changes to our Anthropic’s **[Acceptable Use Policy (now “Usage Policy”)](https://www.anthropic.com/legal/aup)**, **[Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms)**, and **[Privacy Policy](https://www.anthropic.com/legal/privacy)**.

We encourage you to read the updated documents on our website, but here is a summary of key changes:

Usage Policy

- **Policy refinements:** We’ve refined and restructured our policy to give more details about the individuals and organizations covered by our policies.

- **More specific risk levels:** We’ve broken out some specific “high-risk use cases” that have additional requirements due to posing an elevated risk of harm.

- **Disclosure requirements:** We added new disclosure requirements so that organizations who use our tools also help their own users understand they are interacting with an AI system.

Consumer Terms of Service

- **Enhanced clarity:** With some help from Claude, we simplified some terms to make them easier to understand. For example, Claude helped us simplify the provision that describes what happens if you create a Claude.ai account with an email domain that belongs to your employer or another organization.

- **Update for UK consumers.** For individuals based in the United Kingdom, our UK Consumer Terms of Service now state that the agreement is between the user and our Irish subsidiary, Anthropic Ireland, Limited, rather than Anthropic, PBC.

Privacy Policy

- **Data controller:** We’ve updated our **[Privacy Policy](https://www.anthropic.com/legal/privacy)** to reflect that the data controller for our users in the European Economic Area (EEA), UK, and Switzerland is Anthropic Ireland, Limited.

- **Data retention:** We’ve changed our [default data retention period](https://support.anthropic.com/en/articles/7996866-how-long-do-you-store-personal-data) to 30 days.

You can review our full **[Usage Policy](https://www.anthropic.com/legal/aup)**, **[Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms)**, and **[Privacy Policy](https://www.anthropic.com/legal/privacy)** on our website. If you have any questions, please contact us [here](https://support.anthropic.com).

Thanks for using Claude! We appreciate you taking the time to stay informed on these updates as we work to responsibly deploy our products more broadly.
---

SOURCE: https://support.claude.com/en/articles/9528712-exceptions-to-our-usage-policy

# Exceptions to our Usage Policy

Anthropic maintains a comprehensive Usage Policy to ensure the responsible deployment of our AI systems. Anthropic may enter into contracts with government customers that tailor use restrictions to that customer’s public mission and legal authorities if, in Anthropic’s judgment, the contractual use restrictions and applicable safeguards are adequate to mitigate the potential harms addressed by this Usage Policy.

For example, with carefully selected government entities, we may allow foreign intelligence analysis in accordance with applicable law. All other use restrictions in our Usage Policy, including those prohibiting use for disinformation campaigns, the design or use of weapons, censorship, domestic surveillance, and malicious cyber operations, remain.

At this time, this policy only applies to models that are at AI Safety Level 2 (ASL-2) under our Responsible Scaling Policy (RSP).

**What government entities are eligible for Usage Policy modifications?**

Our evaluation of whether to tailor use restrictions to the mission and legal authorities of a government entity aims to balance enabling beneficial uses of our products and services with mitigating potential harms, and includes:

- Our assessment of the models’ suitability for the proposed use cases.

- The legal authorities of the agency in question.

- The extent of the agency's willingness to engage in ongoing dialogue with Anthropic.

- The safeguards in place to prevent misuse and mitigate risks of mistakes.

- The degree of independent and democratic oversight of the organizations and their uses of AI technologies, including legislative or regulatory constraints and other relevant public commitments.
---

SOURCE: https://support.claude.com/en/articles/9534590-cost-and-usage-reporting-in-the-claude-console

# Cost and usage reporting in the Claude Console

The Claude Console provides detailed cost and usage reporting to help you effectively manage your API usage and associated costs. This guide walks you through these features and how to use them.

Usage and Cost reporting is visible to the following user roles: **Developer, Billing, and Admin**. See **[Claude Console roles and permissions](https://support.claude.com/en/articles/10186004-claude-console-roles-and-permissions)** for more information.

## Access cost and usage reports

Users with access can open these reports at the addresses below.

## Usage reporting

The **Usage** page (platform.claude.com/usage) offers a detailed breakdown of your API usage across different models and API keys.

### Key features

- **Detailed Breakdown**: View usage data by model, date/time, and API key. Click into the bars on the bar chart for hour and minute granularity.

- **Flexible Filtering**: Use selectors to choose specific models, months, or API keys

- **Visual Representation**: A chart with input and output token counts.

- **Usage Statistics**: See total input and output tokens for your selected filters.

- **Rate-Limited Requests:** Review your requests that were blocked due to hitting rate limits.

- **Rate Limit Use:** Visualizations of input and output tokens per minute compared with the overall ITPM or OTPM rate limit.

- **CSV Export**: Download your usage data for further analysis or reporting.

### How to use

1. Select the Workspace you want to view (or choose "All Workspaces").

2. Select the model you want to view (or choose "All Models").

3. Choose the month you're interested in (or narrow to a specific month/day).

4. Select an API key (or view data for all keys).

5. The chart and statistics will update based on your selections.

6. Use the export button to download a CSV of the displayed data.

### Rate limit use

The Usage page also includes a separate section displaying rate limit use per-model for input and output tokens. You can click the dropdown in the upper left corner of this section to change the model and view related rate limit metrics. These visualizations can be used to determine when you’re hitting peak use for your organization, which specific rate limits need to be increased, and how you can increase your caching rate.

**Rate Limit Use + Caching - Input Tokens:** This chart displays the hourly maximum number of uncached input tokens per minute (ITPM) alongside your cache rate (i.e. the percentage of input tokens read from the cache) and your current ITPM rate limit.

**Rate Limit Use - Output Tokens:** This chart displays the hourly maximum number of output tokens per minute (OTPM) alongside your current OTPM rate limit.

---

## Cost reporting

The **Cost** page (platform.claude.com/cost) helps you understand your spending across different models.

### Key features

- **Model-Specific Data**: View costs for individual models or all models combined.

- **Monthly Breakdown**: See costs for specific months.

- **Daily Cost Chart**: Visualize your spending over time.

- **Total Cost Statistics**: Get an overview of your total spending for the selected period, including web search and code execution costs.

- **CSV Export**: Download cost data for your records for further analysis.

### How to use

1. Choose the Workspace you want to view costs for (or select "All Workspaces").

2. Choose the model you want to view costs for (or select "All Models").

3. Select the month you're interested in.

4. You can see the chart, token cost, and tool use costs, which will update based on your selections.

5. Use the export button to download a CSV of the cost data.

**Note**: Currently, it's not possible to break down usage or cost by individual users.
---

SOURCE: https://support.claude.com/en/articles/9797557-usage-limit-best-practices

# Usage limit best practices

To learn how usage limits work, see **[How do usage and length limits work?](https://support.claude.com/en/articles/11647753)**

The number of messages you can send will vary based on your Claude plan. For more information on your plan’s usage, refer to the following resources.

- **[Free Claude](https://support.claude.com/en/articles/8114491-getting-started-with-claude#h_57262af5ae)**

- **[Pro plan](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan#h_62ccc00135)**

- **[Max plan](https://support.claude.com/en/articles/11049741-what-is-the-max-plan#h_cfd2904008)**

- **[Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)**

- **[Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan#h_b59203dff2)**

- **[Enterprise plan](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan#h_8294bce903)**

Additional factors that affect your usage limits include:

- Message length

- File attachment size

- Current conversation length

- Tool usage (e.g., Research, web search)

- Model choice

- Effort level

- Artifact creation and usage

- Multi-step tasks, like running code, creating files, or browsing websites

Our system also includes caching that helps you optimize your limits:

- Content in projects is cached and counts less against your limits when reused.

- Claude remembers context from earlier in the conversation.

---

## 1. Start by planning your conversations

Before starting a conversation with Claude, consider the following:

- What specific information or assistance do you need?

- Can you combine multiple related questions into a single message?

- Is there any background information you can provide upfront?

Planning helps reduce the number of back-and-forth messages needed.

## 2. Be specific and concise

- Provide clear, detailed instructions or questions in each message.

- Avoid vague queries that may require clarification.

- Include relevant context to help Claude understand your needs better.

## 3. Use Claude's chat search and memory capabilities

- All users can follow these guidelines to take advantage of Claude's memory within a single chat:

  - Refer back to previous information instead of repeating it.

  - Use phrases like "As mentioned earlier" to build on earlier parts of the conversation.

- Users with paid plans (Pro, Max, Ultra, Team, and Enterprise) can prompt Claude to search through previous conversations and reference relevant information in new chats. Giving Claude access to additional context prevents you from needing to provide the same information repeatedly.

  - Learn more here: **[Searching past chats with Claude](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context#h_89b670b004)**

- Users with paid plans (Pro, Max, Ultra, Team, and Enterprise) can use Claude's memory and project summaries to build context across conversations.

  - Learn more here: **[What is Claude's memory?](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context#h_c1c0b33879)**

## 4. Batch similar requests in one message

If you have multiple related tasks or questions, group them in a single message. For example, instead of sending separate messages for each math problem, send them all in one message.

## 5. Review and edit your prompt before sending

Take a moment to review your message for clarity and completeness to reduce the need for follow-up messages.

## 6. Use project knowledge bases effectively

Projects offer significant caching benefits:

- When you upload documents to a project, they're cached for future use.

- When you reference that content again while it’s still cached, cached portions count less against your limits than new content.

- This means you can work with the same documents repeatedly without using up your messages as quickly.

- Example: If you're working on a research paper and add all your reference materials to a project, you can ask multiple questions about those materials while using fewer messages than if you uploaded them each time.

- Caches expire after a period of inactivity. If you come back to a project after a long break, your first message counts that content in full again.

- Projects offer a Retrieval Augmented Generation (RAG) mode allowing for expanded project knowledge capacity.

  - Learn more here: **[Retrieval Augmented Generation (RAG) for projects](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects)**

## 7. Monitor your consumption in Usage settings

- If you're using a Pro, Max, Ultra, Team, or seat-based Enterprise plan, you can navigate to **[Settings > Usage](https://claude.ai/settings/usage)** to view progress bars showing how much of your five-hour session and weekly usage limits you’ve consumed.

  - On the Ultra plan, verified accounts won’t see a five-hour session limit. **[Learn more](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan#h_ff4fcea367)**.

- The **Plan usage limits** section at the top shows your progress towards both your session limit and weekly limits.

  - **Current session:** How much of your plan’s five-hour session limit you’ve used thus far, plus the amount of time remaining in the session.

  - **Weekly limits:** Check when your plan’s weekly usage limit resets, for all models, and for Fable (if included in your plan).

- **Usage credits:** If you are using a Pro, Max, Ultra, Team, or seat-based Enterprise plan, your usage settings page will also show how much of your plan's limit you've used. Refer to these articles for more information about enabling usage credits depending on your plan:

  - **[Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-)**

  - **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**

- If your organization is on a usage-based Enterprise plan, you won’t have specific usage limits, but will be charged based on consumption. You can also track this in **[Settings > Usage](https://claude.ai/settings/usage)**.

## 8. Quick caching tips

- Use projects for anything you'll reference multiple times.

- Upload your core working documents to the project knowledge section when starting a project.

- The more you use the same content, the more benefit you get from caching.

---

## Best practices for specific use cases

### For coding tasks

- Provide complete context about your coding environment in your initial message.

- Include entire relevant code snippets in one message for reviews or debugging.

### For writing assistance

- Outline requirements, target audience, and key points comprehensively.

- Send entire texts for editing in one message rather than breaking them up.

### For research and analysis

- Clearly define your research question and focus areas initially.

- Provide all relevant data in a single, well-structured message.

By following these best practices, you can make the most efficient use of your Claude plan's message allocation.