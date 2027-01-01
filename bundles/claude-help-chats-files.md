
---

SOURCE: https://support.claude.com/en/articles/10593882-share-and-unshare-chats

# Share and unshare chats

Learn how to create shareable links to your chats with Claude. While chats are always private by default, you can easily create snapshots of your conversations to share via direct link. This guide walks you through the process of sharing and unsharing chats.

**Note:** Sharing a Claude Code cloud session works differently: people with the link also see messages added later and tool output, until you stop sharing. See **[Share a cloud or Remote Control session](https://code.claude.com/docs/en/share-sessions)**.

## Share chats

To share a chat:

1. Click "Share" in the upper right corner of your chat. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."

2. Click the "Copy link" button in the pop out to copy a shareable link.

If you share a chat with a public link, anyone with the link can view the chat snapshot. To invite only certain people by email, see **[Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people)**. The chat snapshot includes all messages that were sent before you shared the chat, including any artifacts. Messages you send afterward stay private unless you open the share dialog and click "Update shared chat."

For some newer chats, "Share" first makes a copy of the chat in your chat list, and you share the copy. The copy leaves out files, images, artifact content, most tool results, and sometimes long pasted text. It keeps most steps Claude took, with details such as commands, file names, file captions, and image prompts. Some chats can't be shared yet, even as a copy, or can only be shared on the web.

- **To include new messages on the web or Claude Desktop:** Click "Share" in the original chat again, click "Copy and open," then click "Update" in the copy's share dialog. If you changed the copy, this may make a new one, and the earlier link stays on.

- **To stop sharing:** Unshare each copy from the copy itself or from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. Deleting the original chat turns off its copies' links. It also deletes the copies, unless you changed them (for example, by pinning, archiving, or rating them).

**Note:** Users on Team and Enterprise plans can't share chats publicly. By default, they can share only with other members of the same organization. An admin can also allow them to invite specific people outside it. Learn more in **[Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people#h_c3551baed0)** and **[Project visibility and sharing](https://support.claude.com/en/articles/9519189-project-visibility-and-sharing)**.

### Share chats with files or MCP integrations

When sharing chats that include uploaded files or MCP (Model Context Protocol) integrations, it's important to understand what information is included in the shared snapshot.

**Attached files:** If you share a chat that contains an attached file, the file itself isn't included in the shared snapshot and remains private, with one exception: on Team and Enterprise plans, members of your organization may be able to open the chat's files and continue the chat on their own. If they continue it, they keep a copy of its files.

**MCP tool calls:** When sharing chats that use MCP integrations, the raw data retrieved from MCP tool calls remains hidden in the shared snapshot. The underlying tool call data stays private. Copies of some newer chats can show details like connector names.

This keeps raw tool data out of the snapshot.

If Claude used your linked accounts in Personal Finance, the snapshot shows your messages and Claude’s responses, including any figures from your accounts. It can also show a chart or artifact that Claude made, figures included. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.

## Unshare chats

To unshare a chat:

1. Click "Share" in the upper right corner of your chat. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."

2. Click the visibility dropdown.

3. Change the chat from "Public" to "Private" to disable the direct link.

## Manage shared chats

You can review a log of shared chats by navigating to **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. Find the **Your data** section and click “Manage” next to **Shared chats**.

This will open a **Shared chats** modal listing the title, date shared, and link to each chat, allowing you to easily review and access all your previously-shared content. From here, you also have the option to click "Unshare" next to each listed chat to revoke access to the last snapshot you shared.

If you don’t have any shared chat snapshots, the **Shared chats** modal will show "No shared content found."
---

SOURCE: https://support.claude.com/en/articles/10684626-enable-and-use-web-search

# Enable and use web search

You can have Claude search the internet to provide you with up-to-date information and insights. Web search isn't available with Claude Opus 3.

Web search expands Claude's knowledge with real-time data, helping you make better-informed decisions with current information.

**On Team and Enterprise plans:**

Web search is on by default for most new Team and Enterprise plans. On January 15, 2027, it turns on for most existing Enterprise plans where an owner hasn't saved a web search setting. To keep it off, an owner can select "Keep disabled" before that date. Organizations with HIPAA or customer-managed encryption keys (CMEK), and those on K-12 programs, aren't affected.

On older Team plans, web search stays off until an owner turns it on. Owners can turn it on or off at any time in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

Once web search is on for your organization, any member of the organization can switch it on while starting a chat by clicking the "+" button in the lower left corner of the chat window and selecting "Web search." Users can toggle this off for chats that don't require web search capabilities.

**Note:** If you have the new Claude experience, there's no web search toggle. Claude searches the web when it helps.

## Enable web search in a chat

1. Click on the “+” button in the lower left corner of the chat window.

2. Find "Web search” in the dropdown and click on it.

3. A checkmark will appear next to “Web search” when it’s enabled.

You can disable the feature at any time by clicking “Web search” again.

On Claude for iOS, turn web search on or off in **Settings > Capabilities**. On Claude for Android, tap “+” (then “More” if you don't see it) and tap “Web search.”

## How web search works

When you ask about topics that benefit from current information, Claude invokes a search tool to inform and ground its generated responses with content from the live web. Every response includes citations, so you can easily verify sources yourself.

### During a search

When Claude searches the web:

1. You'll see an indicator that Claude is searching the web.

2. Claude processes multiple sources to find relevant content.

3. Claude provides a conversational response that includes:

  - Direct citations to sources

  - Source links for further reading

  - Relevant quotes when appropriate

### Web fetch and direct links

When “Web search” is toggled on, Claude can also retrieve content directly from web pages when provided with specific URLs. This feature, called web fetch, allows Claude to access and analyze the full content of articles, blog posts, and other web pages you want to discuss.

**Important note for free Claude accounts:** When you provide Claude with a direct link to a long article or document and ask it to analyze or summarize the contents, the entire article is retrieved into Claude's context window. This can consume a significant portion of your usage limit, especially for lengthy content. For example, asking Claude to summarize a 10,000-word article will use substantially more of your context window than a regular web search query.

## Image results

When web search is enabled, Claude can also search for and display images directly in your conversation. You don't need to enable a separate setting—image results are part of web search.

For example, you might ask Claude to:

- Show you what a recipe looks like before you start cooking

- Find photos of a product you're considering

- Help identify a plant, insect, or object by searching for visual matches

- Compare what similar items look like side by side

Claude selects images from web search results, powered by Bing, and displays them alongside its text response. Each image includes a source link so you can visit the original page for more details.

Image search is powered by Bing (**[Microsoft Privacy Statement](https://www.microsoft.com/en-us/privacy/privacystatement)**).

Claude can also display interactive content in search results. For more detailed information, see here: **[Visual and interactive content](https://support.claude.com/en/articles/13641943-visual-responses-and-interactive-widgets)**.

## Manage usage on free Claude accounts

As a free user, you have usage limits that reset every five hours. Since web search and fetch both contribute to these limits, here are some tips to make the most of your capacity:

- **Be mindful of direct links:** Before asking Claude to analyze a long article via its URL, consider whether you need the full analysis or just key points.

- **Toggle web search off when not needed:** If you're having a conversation that doesn't require current information, disable web search to conserve your usage.

- **Use web search strategically:** Focus on queries where up-to-date information is essential.

To disable web search and conserve your capacity:

1. Click on the “+” button in the lower left corner of the chat window.

2. Find "Web search” in the dropdown and click on it.

3. The checkmark next to “Web search” will disappear when it’s disabled.

You can re-enable it anytime you need current information.

## Tips for effective use

1. **Ask about recent information**: If you ask questions like "Are there any upcoming meteor showers?" or "What are the latest developments in quantum computing?", Claude will search the web for current data.

2. **Specify in your prompt:**

  - If you want to ensure that Claude uses web search, include "Search the web" or "Use web search" in your prompt to Claude.

  - You can also instruct Claude not to use web search in the prompt.

3. **Request multiple sources**: Claude can gather and synthesize information from various sources to give you a comprehensive view.

4. **Verify important information**: While Claude strives for accuracy:

  - Cross-reference cited sources to understand the full picture.

  - Use authoritative sources for critical decisions.

## Limitations

- Search availability may vary based on connectivity.

- Occasionally, website links may not function.

- Claude may use your location (inferred from your IP address) when responding to a request for localized results.

- Search times may vary based on query complexity.

- Usage of web search and web fetch counts toward your usage limits.

## Support

- For web search questions or support, please visit our **[Online Safety Contacts](https://support.claude.com/en/articles/11174660-online-safety-contacts)** page.

- For content removal requests, please visit our **[Report, block, and remove content from Claude](https://support.claude.com/en/articles/10684638)** page.
---

SOURCE: https://support.claude.com/en/articles/11088861-use-research-on-claude

# Use research on Claude

With research, Claude investigates your question in depth. It runs multiple searches that build on each other and decides what to look into next based on what it finds. It explores different angles of your question and works through open questions systematically.

Research is available for users with paid Claude plans (Pro, Max, Ultra, Team, or Enterprise) using Claude on the web, Claude Desktop, or Claude Mobile.

## Enable or disable research

**Important:**  You must have **[web search](https://support.claude.com/en/articles/10684626)** turned on for research to function.

Click the “+” button on the bottom left of your chat interface, then "Research." On Claude Mobile, if you don't see it, tap “More” first. A blue indicator will appear on the bottom of the chat window. Click the indicator again to disable research.

## Use research

Once research is turned on, you can ask Claude a question. Claude researches the web and your connected tools, including **[Google Workspace](https://support.claude.com/en/articles/10166901)** (Gmail, Google Calendar, and Google Docs) and any other connectors you’ve turned on for the chat. During research, Claude can use tools from your connectors automatically, without asking for approval each time. Learn more about **[custom connectors](https://support.claude.com/en/articles/11175166)**.

**Important:** When you start research in Claude Mobile, Claude only searches the web and doesn’t use your connectors. You won’t see an error or other sign that your connectors were skipped. To include your connectors, start research in Claude on the web or in Claude Desktop. Note that research can’t use tools from local MCP servers configured in Claude Desktop.

To see an example of using Claude's research feature to plan a team offsite, watch the video here: **[Using research](https://claude.com/resources/tutorials/using-research)**.

---

## Frequently asked questions

### I enabled research, but Claude doesn’t seem to be researching. What should I do?

In this case, you can steer and prompt Claude to use Research by saying “Claude, please use the research tool to…”

### Research isn’t pulling from my connectors. What should I do?

If you started research in Claude Mobile, Claude only searches the web. Start research in Claude on the web or in Claude Desktop instead. Otherwise, steer and prompt Claude to “Pull relevant context from [relevant internal knowledge source].”

### Does research count against usage limits differently than normal conversations?

Research is subject to the same limits as standard Claude conversations. However, research sessions can use up your limits faster due to Claude retrieving multiple sources and providing comprehensive responses.

### Which model does research use?

Research runs on Claude Opus 5.5 and falls back to Claude Opus 4.8 when needed. It uses these models no matter which model you’ve selected for your chat.

On Team and Enterprise plans, if your admin has turned off both Claude Opus 5.5 and Claude Opus 4.8 for your role, research won’t work. Ask your admin to turn on at least one of these models.
---

SOURCE: https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research

# When should I use web search, extended thinking, and research?

Claude offers several powerful capabilities to help you find information and solve problems. Understanding when to use each option—web search, extended thinking, and research—can help you get the best results for your specific needs. This guide explains the ideal use cases for each feature and how they can work together to enhance your experience.

For more information on availability, enabling, and using each feature, explore the resources below:

- **[Web search](https://support.claude.com/en/articles/10684626)**

- **[Extended thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings#h_fe39272335)**

- **[Research](https://support.claude.com/en/articles/11088861)**

## Web search

Web search is best for straightforward, factual queries that can be answered with one or two tool calls, such as checking the weather, getting info about a specific company, retrieving recent news headlines, or getting up-to-date details like "who won the Lakers game last night?"

It's also helpful if you want to steer Claude more—you want to tell it generally what to search, but also want it to handle the process of actually running the web searches and analyzing the results.

## Extended thinking

Extended thinking shines when tackling complex reasoning tasks that don't require recent info from the web—like solving mathematical problems, debugging code, or analyzing philosophical concepts—allowing Claude to explore multiple angles before reaching a conclusion. For example, "optimize this algorithm for better performance," or "analyze the bioethics of organ donation from multiple perspectives."

Extended thinking on its own is best if you don't want to search the web or use integrations, but just want Claude to think harder about your query to figure out the answer.

## Research

Research is optimal for comprehensive information gathering requiring five or more tool calls over 1-3 minutes, creating in-depth reports by synthesizing information from multiple sources across the web and your integrations. It can do things like compare business competitors, update outdated internal documents with info from the web, help you prioritize or action items from your calendar and email, and more.

## Use research and extended thinking together

Combining extended thinking with research allows Claude to both plan its approach thoughtfully and execute comprehensive information gathering, as when researching emerging technologies for a business proposal or analyzing multiple scientific papers for a research project. The research feature can synthesize information across multiple sources with proper citations and produces a longer final report.
---

SOURCE: https://support.claude.com/en/articles/12260368-use-incognito-chats

# Use incognito chats

**Note:** If you have the new Claude experience, Claude can't create files or run code in incognito chats.

## What are incognito chats?

Incognito chats are temporary conversations that aren't saved to your chat history or to **[Claude’s memory](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context)**.

Incognito chats are available to all Claude users (Free, Pro, Max, Ultra, Team, and Enterprise plans).

These differ from regular chats in several ways:

- Incognito chats are not used for training. See our Privacy Center for more information:

  - **[Is my data used for model training?](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)** (for Free, Pro, Max, and Ultra plans)

  - **[Is my data used for model training?](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)** (for Team and Enterprise plans)

- While incognito chats aren't saved to your chat history, they are retained for either 30 days (default), or longer in accordance with your organization's custom data retention setting (available for Enterprise plans).

- Claude won’t pull information from incognito chats when searching previous conversations.

- If you are using Claude’s memory:

  - Starting an incognito chat won’t use Claude’s existing memory.

  - Incognito chats will not be included in future memory entries.

- **[Your monthly recap](https://support.claude.com/en/articles/15672559)** is designed to leave out incognito chats. If you have the monthly recap, we still record the time you have Claude open, in incognito chats too. The "Time spent" chart in your recap includes your time in them, and is designed to count only the time, not use what's in them.

---

## How to start an incognito chat

When starting a new chat with Claude outside of a project, you'll see a ghost icon in the upper right corner of your screen:



1. Click the ghost icon to enable incognito mode.

2. The interface will indicate you're in an incognito chat with a black border and “Incognito chat” label in the upper left corner.

3. Begin your conversation with Claude.

4. When you’re finished chatting, click the “x” in the upper right corner to close the incognito chat.

---

## Important information for Team and Enterprise plans

If you're using incognito chats on a Team or Enterprise plan:

- Incognito chats are included in organizational data exports available to account Owners.

- While incognito chats aren’t saved to your chat history, they are retained for 30 days for safety, or longer in accordance with your organization's data retention policy.

- Incognito chats are included in the **[Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)** (available for Enterprise plans).

---

## Frequently asked questions

### What's the difference between an incognito chat and a chat with memory turned off?

An incognito chat isn't saved to your chat history or to memory. If you want Claude to skip memory for one conversation but still keep the chat, turn off "Memory" in the "+" menu before you send your first message instead. Claude won't use or add to memory in that chat, and the chat stays in your chat history and Claude can still find it when searching past chats from your other conversations.

### Can Claude access my profile information (custom styles, personal preferences, etc.) in incognito chats?

Yes, Claude can access this information within an incognito chat.

### Can I convert an incognito chat to a regular chat?

No, once you start an incognito chat, it cannot be converted to a regular chat or saved to your history.

### Can I use incognito mode in projects?

Incognito mode is currently only available for chats outside of projects, so you won't see the ghost icon when starting a chat within a project. Instead, you can turn memory off for a single chat in a project by turning off "Memory" in the "+" menu before you send your first message.

### What happens if I accidentally close an incognito chat?

Once closed, incognito chats cannot be reopened. Make sure to save any important information before ending your session.
---

SOURCE: https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages

# Troubleshoot Claude error messages

This article explains common error messages and warnings you may encounter when using Claude and provides guidance on how to address them.

## Usage limit warnings and errors

Your plan has a weekly limit and, except on verified Ultra accounts, a five-hour session limit. Some plans have an additional weekly limit that applies specifically to Fable. Usage limit warnings appear when you’re approaching any of your plan's limits: *“Approaching session limit”* or "Approaching weekly limit." When the percentage is available, the warning shows how much of your limit you've used instead, for example "You've used X% of your weekly limit."

If you reach a limit and don’t have usage credits enabled, you’ll see an error message letting you know when you can use Claude again: "5-hour limit reached - resets [time]" or "You've reached your weekly limit. It resets [day] at [time]."

If you see "You've reached your team's shared daily usage limit" or "You've reached your team's shared weekly usage limit," your Team plan has a limit on the whole team's total usage. It's separate from your own limits, so you can see this even if you have usage left. You'll continue on usage credits if they're turned on. Otherwise, you'll need to wait until the limit resets.

Looking for ways to maximize your Claude usage? Refer to **[Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)**.

### Usage credits

If you’re on a paid Claude plan with usage credits enabled in Usage settings, reaching any five-hour session limit or any of your weekly limits doesn’t stop your work. Your requests switch to pay-as-you-go pricing on usage credits and keep working until you reach your monthly spend limit or your usage credit balance runs out with auto-reload off. Instead of the error above, you’ll see "5-hour limit resets [time] - continuing with usage credits" or "Now using credits. Your plan limit resets [day] at [time]".

**Note:** The warning that you’re approaching your limit may still be showing at the moment your usage switches to usage credits. It can look like you’ve been cut off, but your work continues, and the message changes to “Now using credits” once your next request goes through.

Refer to these articles for more information about this feature depending on your plan:

- **[Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-)**

- **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**

## Length limit errors

You may encounter a length limit error when your message to Claude exceeds the maximum input length allowed: "Your message will exceed the length limit for this chat. Try attaching fewer or smaller files or starting a new conversation." This error indicates that your message is too long and needs to be shortened before sending it to Claude.

For users on paid plans with code execution enabled, Claude automatically manages long conversations by summarizing earlier messages when context limits are approached. This means most users will rarely encounter length limit errors during normal use. Your full chat history is preserved so Claude can reference it even after summarization. In rare cases where you still encounter this error (such as when sending a very large first message), you can:

- Break your content into smaller chunks and process them separately

- Summarize or extract key sections before sending to Claude

- Use Claude to first identify the most relevant portions of your content

- Start a new conversation

## Login errors

If you see a generic error message when attempting to log in to your Claude account (e.g, "There was an error logging you in"), try the following troubleshooting steps:

- Ensure you’re not using a VPN when accessing Claude.

- Disable any browser extensions that you currently have active.

- Clear your browser’s cache and cookies.

If you're still seeing an error, check **[our status page](https://status.claude.com)** for active incidents.

## Capacity constraints

Capacity issues occur when Claude’s infrastructure experiences high demand system-wide. When capacity is constrained, you may see this message when chatting with Claude: *"Due to unexpected capacity constraints, Claude is unable to respond to your message. Please try again soon."*

**Important:** Capacity constraints are not outages. The system is functioning normally but managing high demand across all users. These issues are temporary and typically resolve as demand patterns shift throughout the day. If you encounter this message, try again in a few minutes.

Capacity issues will not appear on our status page because they represent normal load management rather than technical problems.

## Service incidents and outages

Service incidents are disruptions where Claude is unavailable or significantly degraded for all or most users. These represent actual technical problems with our systems. To check for confirmed incidents, visit status.claude.com, where you'll find real-time updates on scope, impact, and resolution progress for any active incidents.
---

SOURCE: https://support.claude.com/en/articles/14503520-available-beta-and-research-preview-features

# Available beta and research preview features

Claude offers some features in beta or research preview before they become generally available. This article explains what those labels mean, which features they apply to, and what to expect when you use them.

## What the labels mean

Some Claude features are marked as beta or research preview. Both labels signal that a feature is still evolving, but they describe different stages of development.

### Research preview

Research preview features are earlier in development. They give you a first look at something we're exploring, and they're more likely to change significantly before they become generally available.

### Beta

Beta features are further along in development. They're stable enough for regular use, and we're still refining how they work based on what we learn from people using them.

## What to expect

When you use a beta or research preview feature, keep the following in mind:

- **The experience may change.** We iterate on these features based on how they're used and what we hear from people using them.

- **Performance and reliability may vary.** These features haven't gone through the same level of polish as generally available features.

- **Not every feature graduates.** Some beta and research preview features become a permanent part of Claude. Others don't, and we sometimes remove features that don't work out.

---

## Current beta and research preview features

This table below lists the beta and research preview features currently available across our products; click on the feature name to learn more.

| **Feature**                                                                                                                                                      | **Category**      | **Status** |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------- |
| **[Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview)**                                                                         | API and developer | Beta       |
| **[Claude Code Security Center](https://support.claude.com/en/articles/11932705-automated-security-reviews-in-claude-code)**                                     | Claude Code       | Beta       |
| **[Explore](https://support.claude.com/en/articles/18944521)**                                                                                                   | Artifacts         | Beta       |
| **[Claude profiles](https://support.claude.com/en/articles/18519800)**                                                                                           | Artifacts         | Beta       |
| **[Install artifacts as apps](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)**                                                   | Artifacts         | Beta       |
| **[Widgets on Android](https://support.claude.com/en/articles/18999073)**                                                                                        | Artifacts         | Beta       |
| **[Widgets on iPhone and iPad](https://support.claude.com/en/articles/18999074)**                                                                                | Artifacts         | Beta       |
| **[Claude 3D Builds](https://support.claude.com/en/articles/19151300)**                                                                                          | Artifacts         | Beta       |
| **[File upload checks in inference hooks](https://support.claude.com/en/articles/16059458)**                                                                     | Enterprise admin  | Beta       |
| **[Sensitivity labels in the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-content-data#sensitivity-labels)**                     | Enterprise admin  | Beta       |
| **[Sign members out through the Admin API](https://platform.claude.com/docs/en/manage-claude/user-management#sign-a-member-out-everywhere)**                     | Enterprise admin  | Beta       |
| **[Self-serve IP allowlist](https://platform.claude.com/docs/en/manage-claude/ip-allowlist)**                                                                    | Enterprise admin  | Beta       |
| **[Claude Desktop settings in Organization settings](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop#h_21135034c8)** | Enterprise admin  | Beta       |
| **[Smart Reports MCP](https://support.claude.com/en/articles/19100238)**                                                                                         | Enterprise admin  | Beta       |
| **[Personal Finance](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**                                                         | Connectors        | Beta       |
| **[File transfers with connectors in Claude Code on the web](https://support.claude.com/en/articles/18534325)**                                                  | Connectors        | Beta       |
| **[Sign in to other apps with Claude](https://support.claude.com/en/articles/19079089)**                                                                         | Connectors        | Beta       |
| **[Projects (new version)](https://support.claude.com/en/articles/18672918)**                                                                                    | Projects          | Beta       |
| **[Claude Meetings](https://support.claude.com/en/articles/18325154-use-claude-meetings)**                                                                       | Meetings          | Beta       |
| **[Quick write](https://support.claude.com/en/articles/18981055)**                                                                                               | Claude Desktop    | Beta       |
| **[Live translation](https://support.claude.com/en/articles/19080023)**                                                                                          | Voice             | Beta       |

**Note:** Availability varies by plan. Check each linked article to confirm which plans support the feature.

---

## Share feedback

Feedback on beta and research preview features helps inform our decisions. You can share feedback with **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**.
---

SOURCE: https://support.claude.com/en/articles/15363606-why-claude-switched-models-in-your-conversation-with-fable-models

# Why Claude switched models in your conversation with Fable models

This article explains why a request might be blocked on Claude Fable models, what happens when your conversation switches to a different Claude model, which blocks don’t switch models, and how to manage automatic switching.

## Why some requests get blocked

Claude Fable 5.2, Fable 5.1, and Fable 5 are Mythos-class models, which means they perform at a very high level in areas like software engineering, knowledge work, and vision, as well as in cybersecurity and biology.

Releasing models with these capabilities comes with risks. Without strong safeguards, Fable's advanced capabilities in areas like cybersecurity and biology could be misused by users to create large-scale cyberattacks or bioweapons that could result in catastrophic damage.

Recognizing these risks, to allow general users to access the vast majority of Fable's capabilities, we've launched these models with safeguards that redirect or block their responses in some specific areas in line with our **[Terms of Service](https://www.anthropic.com/legal/commercial-terms)** and **[Usage Policy](https://www.anthropic.com/legal/aup)**. We’ve also **[been iterating](https://www.anthropic.com/news/redeploying-fable-5)** on safeguards since our first launch of Claude Fable 5.

We're working on making these safeguards more precise to help block only genuinely risky requests, with fewer false positives than there are today. Most user queries blocked by these safeguards on Fable models may instead receive a response from a less capable model (i.e., "fallback"), which can respond to these types of queries. Some requests, including those that try to extract the model's reasoning, are blocked with no fallback.

## What requests may fall back

**Claude Fable 5.2, Fable 5.1, and Fable 5 run automated safety checks, or classifiers, on every user request. These checks are intended to visibly fallback from Fable models to another Claude model when users submit requests in:**

- Offensive cybersecurity techniques, such as building exploits, malware, or attack tooling. Claude Fable 5.2, Fable 5.1, and Fable 5 can assist with routine cybersecurity tasks, but users should expect high fallback rates. The safeguards are designed to block access to Mythos-level capabilities.

- A large fraction of queries we consider dual-use in biology, such as virology, toxicology, drug design, and molecular design—so Fable models are not recommended for professional biology research and drug development at this time. (**[Classifier updated](https://www.anthropic.com/news/improving-fable-5-s-biology-safeguards)**: August 6, 2026 on Claude, Claude apps, and Claude Platform, with Amazon Bedrock, Claude Platform on AWS, Google Cloud Vertex AI, and Microsoft Foundry to follow.)

- A narrow set of frontier LLM development tasks, such as distributed training infrastructure, ML accelerator design, and kernel development for certain non-standard chips.

- Research aimed at finding new and improved ways to break widely used cryptography in real-world systems, such as attacks on today's standard algorithms, their post-quantum replacements, or secure communication protocols. The safeguards may sometimes block legitimate work, especially in mathematical domains of computational complexity theory, number theory, or other areas that sometimes intersect with cryptography, as well as the design of new cryptography (Fable 5.2 only).

These blocking safeguards are intentionally broad, and we work to continuously improve the safeguards to reduce their user-experience impact. When requests are blocked, they may fall back to another Claude model: currently Opus 5 for biology, chemistry, life sciences, and frontier LLM development requests, and Opus 4.8 for offensive cybersecurity technique requests. Cryptanalysis requests on Fable 5.2 fall back to Fable 5.1.

Requests that attempt to extract the model’s reasoning, such as attempts to expose its **[summarized thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking#summarized-thinking)**, are blocked outright. They don’t fall back to another model.

The checks also review everything the model reads, not just your latest message—including memory, content from connectors, web search results, and files, so a block can be triggered by content you didn't type.

## What happens after a fallback

Automatic model switching is active by default in Claude apps and must be configured in the API. When your request falls back, Claude re-runs your blocked Fable request on another Claude model in the same conversation. You’ll see a notice explaining that the model switched, and the response will be labeled with the model that answered.

After the switch, the model picker stays on the fallback model for the rest of the conversation. You can switch back to Fable models anytime from the model picker.

**Note:** If you switch back to Fable models after an automatic model switch, the same Fable safeguards may cause Claude to fall back again if your original request is still part of the conversation. Editing your previous message before retrying often helps.

## If the fallback request is also blocked

Opus has its own safety systems. To learn about fallbacks in Claude Opus models, see **[Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681)**.

If your request is also blocked on the less capable model, you can edit your message and retry. For cybersecurity specifically, if your use case has a legitimate defensive purpose and is being affected by these safeguards, you can apply for the Cyber Verification Program (CVP) for Opus. Learn more about the **[Cyber Verification Program](https://support.claude.com/en/articles/14604842)**.

## Manage automatic model switching

Automatic switching is enabled by default the first time you select a Claude Fable model. It stays on by default, with each category’s behavior **[as described above](#h_74dc898410)**, and you can turn it off anytime:

1. Go to **[Settings > Capabilities](https://claude.ai/settings/capabilities)** (or **Config > MODEL & OUTPUT** in Claude Code).

2. Toggle **Switch models when a message is flagged** off.

With automatic model switching off, a blocked request pauses the conversation instead of switching models. You can then:

- Edit your message and retry on  the same Fable model

- Send the same message to a less capable model manually
​

## Usage and billing

Blocked requests are billed differently depending on when the block happens:

- **Blocked before Claude responds:** To disrupt coordinated attacks on our safeguards, refusals that arrive before any output are billed when they stop or fall back due to biology, distillation, or frontier LLM development safety classifiers. These are the categories where our false positive rates are lowest as of September 2026. Requests blocked before any output in other categories are not charged.

- **Blocked after Claude starts responding:** If a request is blocked midstream, the input tokens and those streamed before the block are charged at the rates of the model that produced them.

- **Fallback requests:** If you are opted into automatic model switching, and the conversation switches to the fallback model after a block, the fallback response is charged separately, at the fallback model's rates. We provide a credit to compensate for the cache miss of the fallback request at the time of the request.

Learn more about **[refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback#how-refusals-are-billed)**.

## Give feedback

If your blocked request seems unrelated to one of the classifiers listed above, or if your legitimate work in these areas keeps getting blocked, let us know. Use "Send feedback" to report it. Reports of incorrectly blocked requests help us narrow and improve these safeguards.

## Stay tuned for updates

Moving forward, we plan to consider ways to open up allocations for dual-use cyberdefense and biology research. As our safety systems mature, we aim to support legitimate biology and defensive cybersecurity work while keeping strong protections against misuse in place.

We'll share more details about the program, including eligibility and how to apply, as they become available. Watch this Help Center for updates, or **[sign up for notifications here](https://claude.com/form/mythos-access-interest)**.

## Where automatic model switching applies

Automatic model switching works the same way everywhere you can use Claude Fable 5.2, Fable 5.1, and Fable 5:

- Claude on the web

- Claude Mobile

- Claude Desktop

- Claude Cowork

- Claude Code

- Claude Design

- Claude for Microsoft 365

- Claude Tag

**Important:** If you're using the Claude API, model switching works differently. Automatic switching isn't active by default, and API customers must opt into and configure fallbacks. Until fallbacks are configured, the model will return a 200 response with a stop reason on the API. See the **[developer documentation](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)** for details.

For more information about Fable models, refer to this page: **[Claude Fable](https://www.anthropic.com/claude/fable)**.

Our safeguards are built to match the capabilities of a model. For how safeguards work on Opus models, see **[Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681)**. For more information about safeguards on Sonnet models, see **[Why Claude switched models in your conversation with Sonnet models](https://support.claude.com/en/articles/17161993)**.
---

SOURCE: https://support.claude.com/en/articles/16049681-why-claude-switched-models-in-your-conversation-with-opus-models

# Why Claude switched models in your conversation with Opus models

This article explains why a request might fall back on Claude Opus 5.6, Opus 5.5, or Opus 5, what happens when your conversation switches to another model, and how to manage automatic switching.

## Why some requests get blocked

Claude Opus 5.6, Opus 5.5, and Opus 5 are more capable than Claude Opus 4.8 in many areas. We've set their safeguards in line with those capability gains.

Most requests sent to Opus 5.6, Opus 5.5, or Opus 5 won’t encounter fallback safety interventions. A narrow set of higher-risk requests either fall back to a less capable model or are blocked directly, so we can keep supporting everyday work while limiting the risk of misuse. We continue working to refine these safeguards so they block fewer legitimate requests. That includes fine-tuning our classifiers to reduce false positives and factoring in a range of account trust signals. Your feedback helps guide this work.

## What requests may fall back or get blocked

Claude Opus 5.6, Opus 5.5, and Opus 5 run automated safety checks, or classifiers, on every user request. The checks also review everything the model reads, not just your latest message. This includes memory, content from connectors, web search results, and files, so a fallback can be triggered by content you didn't type.

Fallbacks and blocks work differently depending on the type of classifier triggered: cybersecurity, biology, frontier LLM development, cryptanalysis, visual content, or distillation.

### Cybersecurity

Opus 5.6, Opus 5.5, or Opus 5 may fall back to Opus 4.8 when our cyber classifiers flag potentially higher-risk offensive cybersecurity requests, such as:

- Exploit generation

- Binary-based vulnerability scanning

- Penetration testing

You can still use Opus 5.6, Opus 5.5, and Opus 5 for secure coding, including scanning source code for vulnerabilities, triaging security issues, and building secure code.

### Biology

While Claude Opus 5 improves on Opus 4.8 in biology, it’s not as capable as Fable 5 at real world long-horizon tasks for novel research discoveries that could lead to significant risk. As a result, Opus 5 doesn't fall back on biology, chemistry, or life-sciences questions. It uses similar safeguards for these topics as Opus 4.8.

Opus 5.5 has similar safety classifiers to Claude Fable 5 for biology due to increases in capabilities over Opus 5. These classifiers cause Claude to fall back from Opus 5.5 to Opus 5 when you submit dual-use requests in areas like virology, toxicology, and molecular design. You can still use Opus 5.5 for everyday health and educational questions, including interpreting lab results, understanding symptoms, and learning about biology.

Opus 5.6 also has safety classifiers for biology. They cause Claude to fall back from Opus 5.6 to Opus 5 when you submit dual-use requests in areas like virology, toxicology, and molecular design. ​​You can still use Opus 5.6 for everyday health and educational questions, but our safeguards may sometimes flag harmless ones.

### Frontier LLM development (Opus 5.6 and Opus 5.5 only)

Opus 5.5 has classifiers similar to Fable models for a small set of capabilities related to the development of frontier LLMs, such as kernel development for certain ML accelerators. They shouldn't impact the vast majority of traditional AI or ML development, research, or general coding. These classifiers cause Claude to fall back from Opus 5.5 to Opus 5.

Opus 5.6 also has classifiers for requests that may involve work that could speed up frontier AI development, such as pretraining research. These requests fall back from Opus 5.6 to Opus 5.5. This shouldn't affect agentic coding or traditional AI and machine learning research.

**Note:** These frontier LLM development classifiers apply only to Opus 5.6 and Opus 5.5. Opus 5 doesn't fall back on frontier LLM development questions.

### Cryptanalysis

Research aimed at finding new and improved ways to break widely used cryptography in real-world systems, such as attacks on today's standard algorithms, their post-quantum replacements, or secure communication protocols. The safeguards may sometimes block legitimate work, especially in mathematical domains of computational complexity theory, number theory, or other areas that sometimes intersect with cryptography, as well as the design of new cryptography (Opus 5.6 and Opus 5.5 only. Opus 5.6 usually falls back to Opus 5.5, and Opus 5.5 falls back to Opus 5).

Opus 5.6 covers more cryptanalysis requests than Opus 5.5, so you may see more blocks in these areas. Its classifiers also flag most research in cryptography, number theory, complexity theory, and quantum algorithms, and some in related fields like algebraic geometry and combinatorics. Math coursework, applied math, and routine cryptography engineering should work as usual.

### Visual content (Opus 5.6 only)

Opus 5.6 has classifiers that check images and other visuals in Claude's responses. They block harmful images, such as adult content and content that endangers children. Visual content blocks don't fall back to another model. Claude stops the response, and you can edit your message and try something else. If you're blocked again, an earlier image may be the cause. Try starting a new chat without it.

These checks sometimes flag harmless images. They apply in Claude, Claude Cowork, and Claude Code on individual and Team plans.

### Distillation

Opus 5.6, Opus 5.5, and Opus 5 have classifiers that detect and directly block attempts to extract the model's internal reasoning. Distillation blocks don't fall back to another model, and the request is blocked outright.

Examples of blocked requests include prompts that ask Claude to repeat its reasoning verbatim or write its full chain of thought to an external output. You can still ask Claude to explain its reasoning, teach you a concept, or walk through a code review. Conversational requests like "why did you do that?" aren't affected.

## What happens after a fallback

Automatic model switching is active by default. When your request falls back, Claude re-runs your blocked request on a less capable model in the same conversation. When Claude switches models in your main conversation, you'll see a notice, and the response is labeled with the model that answered.

After the switch, the model picker stays on the less capable model for the rest of the conversation. You can switch back to Opus 5.6, Opus 5.5, or Opus 5 anytime from the model picker.

**Note:** If you switch back to Opus 5.6, Opus 5.5, or Opus 5 after an automatic model switch, the same safeguards may cause Claude to fall back again if your original request is still part of the conversation. Editing your previous message before retrying often helps.

## If the fallback request is also blocked

The fallback model has its own safety systems. If your request is also blocked on that model, you can edit your message and retry.

For cybersecurity specifically, if your use case has a legitimate defensive purpose and is affected by these safeguards, you can apply for the Cyber Verification Program (CVP). Learn more about **[real-time cyber safeguards on Claude Opus and Sonnet](https://support.claude.com/en/articles/14604842-real-time-cyber-safeguards-on-claude-opus-and-sonnet)**.

For biology, if your organization does legitimate life sciences research and is affected by these safeguards, you can apply for the Life Sciences Verification Program (LSVP). The LSVP gives verified life sciences organizations access to Claude's most capable models for internal research and development. Learn more in our blog: **[Introducing the Life Sciences Verification Program](https://www.anthropic.com/news/life-sciences-verification-program)**.

**Note:** Claude Opus 5 is compatible with Zero Data Retention (ZDR). Claude Opus 5.6 requires 30-day data retention by default. Eligible enterprises can use it with ZDR for their own internal use and for products whose users can't prompt Claude. Learn more in **[Covered Models](https://support.claude.com/en/articles/15425695)**.

## Manage automatic model switching

Automatic switching is enabled by default the first time you select Claude Opus 5.6, Opus 5.5, or Opus 5. It stays on by default, and you can turn it off anytime:

1. Go to **[Settings > Capabilities](https://claude.ai/settings/capabilities)** (or **Config > MODEL & OUTPUT** in Claude Code).

2. Toggle **Switch models when a message is flagged** off.

With automatic model switching off, a request that falls back pauses the conversation instead of switching models. You can then:

- Edit your message and retry on Opus 5.6, Opus 5.5, or Opus 5

- Send the same message to a less capable model manually

## Usage and billing

How a request that falls back is billed depends on when the block happens and which classifier triggered it:

- **Blocked before Claude responds:** To disrupt coordinated attacks on our safeguards, refusals that arrive before any output are billed when they stop or fall back due to biology, distillation, or frontier LLM development safety classifiers. These are the categories where our false positive rates are lowest, as of September 2026. Requests blocked before any output in other categories are not charged.

- **Blocked after Claude starts responding:** If a request is blocked midstream, the input tokens and those streamed before the block are charged at the rates of the model that produced them.

- **Fallback requests:** If you are opted into automatic model switching, and the conversation switches to another model after a block, the fallback response is charged separately, at the responding model’s rates. We provide a credit to compensate for the cache miss of the fallback request.

Learn more about **[refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback#how-refusals-are-billed)**.

## Give feedback

If your request is blocked but seems unrelated to one of the classifiers listed above, or if your legitimate security work keeps falling back, let us know. Use "Send feedback" to report it. Reports of incorrectly blocked requests help us narrow and improve these safeguards.

## Where automatic model switching applies

Automatic model switching works the same way everywhere you can use Claude Opus 5.6, Opus 5.5, or Opus 5:

- Claude on the web

- Claude Mobile

- Claude Desktop

- Claude Cowork

- Claude Code

- Claude Design

- Claude for Microsoft 365

- Claude Tag

- Claude Science

**Important:** If you're using the Claude API, model switching works differently. Automatic switching isn't active by default, and API customers must opt into and configure the fallbacks. Until fallbacks are configured, the model will return a 200 response with a stop reason on the API. See the **[developer documentation](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)** for details.

Read our blog to learn more about **[Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)**, **[Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5)**, and **[Claude Opus 5](https://www.anthropic.com/news/claude-opus-5)**.

Our safeguards are built to match the capabilities of a model. For how safeguards work on Claude Fable models, see **[Why Claude switched models in your conversation with Fable models](https://support.claude.com/en/articles/15363606)**.
---

SOURCE: https://support.claude.com/en/articles/16761192-preserved-thinking-changing-how-the-messages-api-handles-thinking-blocks-to-protect-against-distillation

# Preserved thinking: changing how the Messages API handles thinking blocks to protect against distillation

We're changing how the Messages API handles thinking blocks to protect against distillation. A thinking block is a record of the reasoning Claude may produce while working on a response. With preserved thinking, affected API accounts can no longer edit the context around a thinking block, such as the messages, tools, or system prompt, during a multi-turn conversation. Which API accounts this applies to depends on the model. See **[Who will this impact?](#h_db6dad3a6a)** for the full list.

Modifying this prior context has legitimate applications, which we continue to support using the adjustments outlined below. However, such modifications are also a common and **[publicly documented technique](https://arxiv.org/abs/2608.09867)** for industrial-scale illicit distillation, which is prohibited by our **[Usage Policy](https://www.anthropic.com/legal/aup)** and Terms of Service.

The API now verifies that a thinking block is sent back with the same system prompt, tools, and messages that produced it, and will return an error if they don't match. In order for modified requests to succeed, developers may opt-in to instead have the thinking blocks *removed* from such requests; the model will respond without seeing the thinking block.

In this article, we share details on why we're doing this and the adjustments you can make to minimize disruption.

## What are thinking blocks?

Claude produces reasoning steps before providing its final answer. On the API, these are returned to the user as encrypted "thinking blocks." In a multi-turn conversation, API users send these blocks back with each exchange (along with the system prompt, tools, and earlier messages), so that Claude has full conversational context.

## What’s changing?

For affected accounts using the models listed below, the API will return an error if the system prompt, tools, or messages preceding a prior thinking block have been modified.

To avoid an error message, you can choose to drop the affected thinking blocks (see the docs below for the header and setting). The request will then go through, but the model won’t see those blocks. This allows you to continue your conversation or task uninterrupted despite the prior turns’ thinking not being shown to the model. When this happens, the API response will tell you which blocks were dropped. Dropping blocks can significantly increase output tokens, so use it as a stopgap while you update your integration, not as a long-term setting.

## Why are we making this change?

Altering the earlier turns of a conversation is a **[common technique](https://arxiv.org/abs/2608.09867)** used in illicit distillation campaigns, which aim to extract the capabilities of advanced models—especially thinking—to train another model, without authorization. Distillation is often employed on an industrial scale, using thousands of fake accounts. We encrypt Claude's thinking blocks to prevent this, but by editing the conversation before a thinking block, a user could get Claude to decrypt and print its reasoning. Systems trained this way can inherit capabilities they wouldn’t otherwise have, *without* inheriting the safeguards that we've built to prevent a broad range of misuse like cyberattacks and weapons development.

This change aims to make distillation campaigns more difficult to execute. It builds on existing anti-distillation measures like **[enhanced distillation classifiers](https://www.anthropic.com/research/next-generation-constitutional-classifiers)** and restrictions on transferring sessions or reasoning from more advanced models to less capable models with weaker safeguards.

## What does this mean for API integrations?

Certain integrations—particularly those that involve rewriting earlier turns mid-conversation, like context compaction, injected system reminders, or changing tools mid-session—may need adjustment.

Here are the resources to help guide you through this update:

- The **[preserved thinking documentation](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking)** covers where the change applies, how to check whether your integration is affected, and **[how to make common edits](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking#replace-prefix-edits)** without breaking preserved thinking.

- **[Compaction](https://platform.claude.com/docs/en/build-with-claude/compaction)** (beta) can summarize older turns while keeping the most recent turns word for word, and can build the summary in the background while your agent keeps working. It replaces client-side compaction, which is likely the most common reason integrations need to change.

- **[Mid-conversation tool changes](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages#mid-conversation-tool-changes)** (beta) let you add or remove tools during a conversation without editing earlier turns.

- Our **[migration guides](https://platform.claude.com/docs/en/about-claude/models/migration-guide)** have a full checklist for moving to each model.

Check each page for availability on Amazon Bedrock, Google Cloud Vertex AI, and Microsoft Foundry.

There are additional benefits to keeping thinking blocks consistent: it means that the API can reuse cached prompts more often, which reduces costs and response time.

## Who will this impact?

Preserved thinking applies to these models and accounts:

| **Model**         | **API accounts created on or after August 31, 2026 (00:00 UTC)** | **Accounts created before then** |
| ----------------- | ---------------------------------------------------------------- | -------------------------------- |
| Claude Mythos 5.2 | Applies                                                          | Applies                          |
| Claude Fable 5.2  | Applies                                                          | Applies                          |
| Claude Fable 5.1  | Applies                                                          | May apply                        |
| Claude Opus 5.6   | Applies                                                          | Applies                          |
| Claude Opus 5.5   | Applies                                                          | May apply                        |
| Claude Sonnet 5.6 | Applies                                                          | Applies                          |
| Claude Sonnet 5.5 | Applies                                                          | May apply                        |
| Claude Haiku 5.5  | Applies                                                          | May apply                        |

This covers Claude Platform organizations, Amazon Bedrock accounts, Google Cloud Vertex AI projects, and Microsoft Foundry projects.

We took a phased approach to enforcement, starting with new accounts, where we see the highest concentration of distillation-related abuse. For some models, it now applies to all API accounts, as shown in the table above.

If you use Claude Code, Claude Cowork, or Claude.ai, there's nothing you need to change; those products handle thinking blocks for you.

## Thinking can only be read by the account that created it

On all models in the table above except Claude Fable 5.1 and Claude Opus 5.5, a thinking block can only be read by the account that created it, or by an account linked to it.

Thinking blocks can contain private information. Because they are encrypted, that information isn't visible when you inspect a transcript. This check helps keep a shared or leaked transcript from exposing the reasoning inside it. It also makes it harder for distillers to move harvested transcripts to new accounts after we ban the account that produced them.

If a request includes thinking from an account that isn't linked, the API drops that thinking and the request continues. It doesn't return an error. The next response may be slower and use more tokens, similar to a compaction.

Accounts in the same Claude Platform parent organization, AWS organization, or Google Cloud organization are linked automatically.

In Claude Code, switching accounts in the middle of a session has the same effect: the next response is slower and uses more tokens.
---

SOURCE: https://support.claude.com/en/articles/16762437-public-links-for-shared-chats

# Public links for shared chats

When you share a chat with a public link, anyone who has the link can view a snapshot of that chat. This article covers who can see it, what's included, and how public links interact with search engines like Google.

Public links are available on Free, Pro, Max, and Ultra plans. Team and Enterprise members can't create public links. For how to share and unshare, see **[Share and unshare chats](https://support.claude.com/en/articles/10593882)**.

## What a public link does

- It shares a snapshot of the chat as of the moment you shared it. Messages you send afterward stay private unless you update the snapshot.

- Anyone with the link can open it. No Claude account is required.

- It's view only. Viewers can't continue the chat.

- Files you attached to the chat are not included.

- If Claude used your linked accounts in Personal Finance, anyone with the link can see any figures from your accounts in your messages and Claude’s responses. They can also see a chart or artifact that Claude made, figures included. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.

- You can turn it off at any time from the "Share" menu, or from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)** under **Shared chats**. Once it's off, the link stops working.

## Can Google or other search engines index my shared chat?

We ask them not to. Every shared chat page carries a "noindex" instruction, which is the standard way to tell Google and other search engines not to show a page in search results. We also don't publish a directory or sitemap of shared chats, and each link is a long random string that can't be guessed.

There are things we can't control:

- **Where the link gets posted.** If you (or someone you sent it to) post the link on a public site like a forum, social feed, or blog, anyone who finds it there can open it.

- **Copies.** Anyone who can view the page can copy, screenshot, or repost what's in it. Third-party archive and scraping services may save their own copy, and those copies aren't governed by our noindex instruction.

- **Every search engine.** Major search engines honor noindex. We can't guarantee every crawler on the internet does.

The simple rule: treat a public link as public. If you wouldn't post the contents on the open web, don't put them behind a public link.

## Frequently asked questions

### Does someone need a Claude account to open a public link?

No. Anyone with the link can view the snapshot.

### I only sent the link to one person. Is it still public?

Yes. A link sent privately won't land in search results on its own, but whoever has it can forward or post it, and there's no way to limit a public link to specific people.

### One of my shared chats showed up in search results. What should I do?

Turn off sharing for that chat (Share menu > set to Private, or Settings > Privacy > Shared chats). The link stops working immediately, so nobody can click through and read it. Search engines drop dead and noindexed pages on their own recrawl schedule, which can take some time. For Google, you can speed this up with their **[Remove outdated content](https://support.google.com/websearch/answer/6349986)** tool. If a third-party site saved a copy, you'll need to contact that site directly.

### If I turn off a public link, are copies deleted too?

No. Turning it off disables the link on claude.ai. It can't remove copies, screenshots, or archives someone else already made.

### Can Team or Enterprise members create public links?

No. On Team and Enterprise plans, shared chats are only visible to people who are signed in: members of the same organization and, if an admin allows external sharing, people outside it who were invited by email.
---

SOURCE: https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people

# Share a chat with specific people

You can share a chat with specific people by inviting them by email. This is the default way to share a chat and keeps it private to the people you choose. Invited people can view a snapshot of the chat but can't change it.

Sharing with specific people is available on all plans (Free, Pro, Max, Ultra, Team, and Enterprise) on claude.ai. If you want anyone with the link to be able to view a chat instead, see **[Public links for shared chats](https://support.claude.com/en/articles/16762437)**.

## Invite people to a chat

1. Open the chat and click "Share" in the upper right corner. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."

2. Under **People with access**, enter one or more email addresses.

3. Click "Send."

Each person gets an email with your name and the chat title and a link to open the chat. The invite only works for the email address you entered. If someone forwards the email, the link won't open for anyone else.

**Note:** There's a limit on how many people you can invite in a day. If you hit it, you'll see a message in the share dialog and can try again later.

## What invited people can see

Sharing creates a snapshot of the chat at the moment you share it. People you invite see:

- All messages in the chat up to that point, including artifacts

- Your name as the person who shared it

They don't see:

- Messages you send after sharing (unless you update the shared chat, see below)

- Files you attached to the chat (unless sharing was done within your organization)

- Raw data from connectors or MCP tool calls

Recipients can't change a shared chat. They also can't continue it, copy it to their account, or download files from it, with one exception: on Team and Enterprise plans, members of your organization may be able to open the chat's files and continue the chat on their own. If they continue it, they keep a copy of its files.

## If the person doesn't have a Claude account

You can invite any email address. If the person doesn't have a Claude account yet, the invite email takes them to sign up with that email already filled in. A free account is enough to view the chat. Once they finish signing up, they land on the chat you shared.

A few things to know:

- The invite shows as **Pending** in your share dialog until they open it. You can remove a pending invite at any time.

- Pending invites expire after 30 days if they aren't opened.

- The person needs to sign up with the exact email you invited. If they sign in with Google or Apple using a different email, they'll see "You need access."

## Change who has access or stop sharing

To remove someone:

1. Click "Share" on the chat. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."

2. Under **People with access**, find the person and remove them.

To stop sharing the chat entirely, click "Turn off" in the share dialog. The link stops working for everyone right away.

You can also review everything you've shared from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)** under **Shared chats**. This lists each shared chat with the date and who has access, and lets you turn off sharing per chat.

## Update a shared chat

People you invite see the chat as it was when you shared it. If you keep chatting and want them to see the new messages, open the share dialog and click "Update shared chat." This replaces the old snapshot with the current one for everyone who has access.

## Sharing on Team and Enterprise plans

On Team and Enterprise plans, sharing stays inside your organization unless an admin turns on external sharing:

- You can invite members of your organization. You can invite people outside it only if an admin has turned on **Share chats externally**.

- Under **General access**, you can choose "Anyone at [your organization]" so any signed-in member with the link can view the chat, unless an admin has turned this option off.

- Public links aren't available.

- A coworker who isn't a member of your organization yet counts as outside it, so you can invite them only if an admin has turned on **Share chats externally**.

- On Enterprise plans, Owners and Primary Owners can export audit logs that include sharing activity.

Owners and Primary Owners control chat sharing in **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**, in the **Sharing** section:

- **Share chats:** Turns chat sharing on or off for your organization. The two settings below apply only while this is on. Turning it off also turns off **Share chats externally**, and people outside your organization don't get access back.

- **Share chats with everyone in your organization:** On by default. When it's off, members can share only with specific people and groups. Chats already shared with everyone open only for the people and groups they were shared with, until you turn this back on.

- **Share chats externally:** Off by default. When it's on, members can invite anyone outside your organization by email. Each person signs in with the invited email address and sees a view-only snapshot of that chat. If you turn it off, people outside your organization lose access to shared chats, and turning it back on doesn't restore their access. This setting isn't available for HIPAA-ready organizations or organizations that use customer-managed encryption keys. If you don't see this setting, it isn't available for your organization.

## Open a chat someone shared with you

Click the link in the invite email and sign in with the email address the invite was sent to. If you see "You need access," check which account you're signed into. The page shows your current account so you can switch if needed.

---

## Frequently asked questions

### Can people I invite forward the chat to someone else?

No. The link only opens for the invited email. They'd need to ask you to add the other person.

### Can I give someone edit access or let them continue the chat?

No one else can edit your chat. On Team and Enterprise plans, members of your organization may be able to continue it on their own.

### Does the person I invite know I checked whether they have an account?

We never tell you whether an email has a Claude account. Every invite looks the same on your end until it's opened.

### What happens if I delete the chat?

The shared snapshot is removed and the link stops working.

### Can I share from the mobile app?

Not yet. Sharing with specific people is available on claude.ai on the web. You can open a chat shared with you on any device.
---

SOURCE: https://support.claude.com/en/articles/17161993-why-claude-switched-models-in-your-conversation-with-sonnet-models

# Why Claude switched models in your conversation with Sonnet models

This article explains why a request might fall back to another model or be blocked on Claude Sonnet 5.6 or Sonnet 5.5, what happens when your chat switches models, and how to manage automatic switching.

## Why some requests get blocked

Because its cybersecurity capabilities are a substantial step up from Claude Sonnet 5's, Claude Sonnet 5.5 is the first Sonnet model with cyber fallbacks like those we’ve developed for our most capable models. Its biology safeguards are the same as Sonnet 5’s. Both safeguards target a narrow set of high-risk requests; routine software development and most life sciences work are unaffected.

Claude Sonnet 5.6 keeps the cybersecurity and LLM development safeguards from Sonnet 5.5. It adds safeguards for dual-use biology research, cryptanalysis, and visual content.

Most requests sent to Sonnet 5.6 or Sonnet 5.5 won't encounter these safeguards. A narrow set of higher-risk requests either fall back to another Sonnet model or are blocked directly, so we can keep supporting everyday work while limiting the risk of misuse. We continue to refine these safeguards so they block fewer legitimate requests, including fine-tuning our classifiers to reduce false positives. Your feedback helps guide this work.

## What requests may fall back or get blocked

Sonnet 5.6 and Sonnet 5.5 run automated safety checks, or classifiers, on every request. The checks also review everything the model reads, not just your latest message. This includes memory, content from connectors, web search results, and files, so a fallback or block can be triggered by content you didn't type.

Fallbacks and blocks work differently depending on the type of classifier triggered: cybersecurity, biology, LLM development, cryptanalysis, visual content, or distillation.

### Cybersecurity

Sonnet 5.6 or Sonnet 5.5 may fall back to Claude Sonnet 5 when our cyber classifiers flag potentially higher-risk offensive cybersecurity requests, such as:

- Exploit generation

- Binary-based vulnerability scanning

- Penetration testing

You can still use Sonnet 5.6 and Sonnet 5.5 for secure coding use cases, such as scanning source code for vulnerabilities.

### Biology

Sonnet 5.5 blocks requests that could help someone cause serious biological harm. On Sonnet 5.5, biology blocks don't fall back to another model, and the request is blocked outright.

Sonnet 5.5 uses the same set of biology safeguards as Sonnet 5. These target harmful requests; most research, education, and clinical work is unaffected, though some microbiology and virology requests may be flagged in error. Organizations can apply to our Life Sciences Verification Program for access to safeguards designed for the full breadth of biology-related work.

Sonnet 5.6 also has safety classifiers for dual-use biology research. They cause Claude to fall back from Sonnet 5.6 to Sonnet 5.5 when you submit dual-use requests in areas like virology, toxicology, and molecular design. You can still use Sonnet 5.6 for everyday health and educational questions, but our safeguards may sometimes flag harmless ones. Requests that could help someone cause serious biological harm are still blocked.

### Frontier LLM development

Sonnet 5.6 and Sonnet 5.5 have classifiers for a small set of capabilities related to developing the most advanced LLMs, such as kernel development for certain nonstandard ML accelerators. They shouldn't affect the vast majority of traditional AI or ML development, research, or general coding. When these classifiers flag a request, Claude falls back to Sonnet 5.

### Cryptanalysis (Sonnet 5.6 only)

Sonnet 5.6 has classifiers for research aimed at finding new and improved ways to break widely used cryptography in real-world systems, such as attacks on today's standard algorithms, their post-quantum replacements, or secure communication protocols. They also flag most research in cryptography, number theory, complexity theory, and quantum algorithms, and some in related fields like algebraic geometry and combinatorics. Math coursework, applied math, and routine cryptography engineering should work as usual. They may sometimes block legitimate work in these areas, as well as the design of new cryptography. When these classifiers flag a request, Claude falls back from Sonnet 5.6 to Sonnet 5.5.

### Visual content (Sonnet 5.6 only)

Sonnet 5.6 has classifiers that check images and other visuals in Claude's responses. They block harmful images, such as adult content and content that endangers children. Visual content blocks don't fall back to another model. Claude stops the response, and you can edit your message and try something else. If you're blocked again, an earlier image may be the cause. Try starting a new chat without it.

These checks sometimes flag harmless images. They apply in Claude, Claude Cowork, and Claude Code on individual and Team plans.

### Distillation

Sonnet 5.6 and Sonnet 5.5 have classifiers that detect and directly block attempts to extract the model's internal reasoning. Distillation blocks don't fall back to another model, and the request is blocked outright.

Examples of blocked requests include prompts that ask Claude to repeat its reasoning verbatim or write its full chain of thought to an external output. You can still ask Claude to explain its reasoning, teach you a concept, or walk through a code review. Conversational requests like "why did you do that?" aren't affected.

## What happens after a fallback

Automatic model switching is active by default. When your request falls back, Claude re-runs it on another Sonnet model in the same conversation. When Claude switches models in your main conversation, you'll see a notice, and the response is labeled with the model that answered.

After the switch, the model picker stays on the fallback model for the rest of the chat. You can switch back to Sonnet 5.6 or Sonnet 5.5 anytime from the model picker.

**Note:** If you switch back to Sonnet 5.6 or Sonnet 5.5 after an automatic model switch, the same safeguards may cause Claude to fall back again if your original request is still part of the conversation. Editing your previous message before retrying often helps.

## If the fallback request is also blocked

The fallback model has its own safety systems. If your request is also blocked on that model, you can edit your message and retry.

For biology, if your organization does legitimate life sciences research and is affected by these safeguards, you can apply for the Life Sciences Verification Program (LSVP) for expanded capabilities. On Sonnet 5.6, LSVP relaxes the safeguards for dual-use biology research. On Sonnet 5.5, LSVP relaxes biology safeguards only through the High-risk Use add-on. Learn more in our blog: **[Introducing the Life Sciences Verification Program](https://support.claude.com/en/articles/16975617)**.

**Note:** Claude Sonnet 5.6 and Sonnet 5.5 are compatible with Zero Data Retention (ZDR).

## Manage automatic model switching

Automatic switching is enabled by default for Sonnet 5.6 and Sonnet 5.5, and you can turn it off anytime:

1. Go to **Settings > Capabilities** (or **Config > MODEL & OUTPUT** in Claude Code).

2. Toggle **Switch models when a message is flagged** off.

With automatic model switching off, a request that falls back pauses the chat instead of switching models. You can then:

- Edit your message and retry on Sonnet 5.6 or Sonnet 5.5

- Send the same message to a different model manually

## Usage and billing

How a request that falls back or is blocked is billed depends on when the block happens and which classifier triggered it:

- **Blocked before Claude responds:** To disrupt coordinated attacks on our safeguards, refusals that arrive before any output are billed when they stop or fall back due to biology, distillation, or LLM development safety classifiers. Requests blocked before any output in other categories aren't charged.

- **Blocked after Claude starts responding:** If a request is blocked midstream, the input tokens and those streamed before the block are charged at the rates of the model that produced them.

- **Fallback requests:** If you're opted into automatic model switching and the chat switches to another model after a block, the fallback response is charged separately, at the responding model's rates. We provide a credit to compensate for the cache miss of the fallback request.

Learn more about **[refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback#how-refusals-are-billed)**.

## Give feedback

If your request is blocked but seems unrelated to one of the classifiers listed above, or if your legitimate work keeps falling back, let us know. Use "Send feedback" to report it. Reports of incorrectly blocked requests help us narrow and improve these safeguards.

## Where automatic model switching applies

Automatic model switching works the same way everywhere you can use Claude Sonnet 5.6 or Sonnet 5.5:

- Claude on the web

- Claude Mobile

- Claude Desktop

- Claude Cowork

- Claude Code

- Claude Design

- Claude for Microsoft 365

- Claude Tag

- Claude Science

**Important:** If you're using the Claude API, model switching works differently. Automatic switching isn't active by default, and API customers must opt into and configure fallbacks. Until fallbacks are configured, the model returns a 200 response with a stop reason on the API. See the **[developer documentation](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)** for details.

Read our blog to learn more about **[Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)** and **[Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)**.

Our safeguards are built to match the capabilities of a model. For how safeguards work on Claude Opus models, see **[Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681)**. For Claude Fable models, see **[Why Claude switched models in your conversation with Fable models](https://support.claude.com/en/articles/15363606)**.
---

SOURCE: https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation

# Delete or rename a conversation

*This article is about our consumer products (e.g. Claude Free, Claude Pro). For our commercial products (e.g. Claude for Work, Claude API), see **[here](https://privacy.claude.com/en/articles/11117329-how-can-i-delete-or-rename-a-conversation)**.*

You can delete or rename your conversations with Claude at any time. This article shows you how to delete conversations on the web and in the Claude mobile apps, and explains what happens to your data when you do.

## Delete or rename a conversation on the web

**To delete or rename an individual conversation:**

1. Open the web version of Claude (**[claude.ai](https://claude.ai)**).

2. Find the conversation in the left sidebar, or click "Chats and tasks" to see your full chat history.

3. Hover over the conversation and click the "⋮" button on the right side.

4. Select "Rename" or "Delete."

5. If deleting, click "Delete" again in the confirmation prompt.

**To delete multiple conversations at once:**

1. Click "Chats and tasks" in the left sidebar.

2. Hover over the conversation you want to delete and click the "⋮" button on the right side.

3. Click "Select."

4. Click the checkbox on the left side of additional conversations you want to delete, or click "Select all" at the top.

5. Click "Delete," then click "Delete" again in the confirmation prompt.

## Delete or rename a conversation on Claude for iOS

These steps apply to Claude for iOS, listed on the App Store as Claude by Anthropic.

**To delete or rename an individual conversation:**

1. Open your chat list. If you don't see the conversation in the side menu, tap “View all.”

2. Touch and hold the conversation.

3. Tap "Rename" or "Delete."

4. If deleting, tap "Delete" again in the confirmation prompt.





You can also delete the conversation you have open: tap the "⋯" button in the top right corner, tap "Delete," then confirm.





## Delete or rename a conversation on Claude for Android

These steps apply to the Claude for Android, listed on Google Play as Claude by Anthropic.

**To delete or rename the conversation you have open:**

1. Tap the "⋮" menu in the top right.

2. Tap "Rename" or "Delete."

3. If deleting, tap "Delete" again in the confirmation prompt.





**To delete multiple conversations at once:**

1. Open your chat list and tap the checklist icon in the top right corner.

2. Check the box next to each conversation you want to delete.

3. Tap the trash icon, then tap "Delete" in the confirmation prompt.





## What happens when you delete a conversation

When you delete a conversation, it's removed from your conversation history immediately and deleted from our back-end systems within 30 days. Other data associated with your account, like your projects and account information, is kept until you delete it or delete your account.

Learn more about **[how Anthropic deletes your data](https://privacy.claude.com/en/articles/7996878-can-you-delete-data-sent-via-claude)**.

## Delete all of your Claude data

To delete all data associated with your Claude account, delete your account. Account deletion is permanent, and you won't be able to recover your account or conversation data.

Learn more about **[deleting your Claude account](https://support.claude.com/en/articles/9028421-how-can-i-delete-my-claude-account)**.
---

SOURCE: https://support.claude.com/en/articles/8241126-upload-files-to-claude

# Upload files to Claude

This article explains how to upload documents and images to Claude, including supported file types, size limits, and how to get started.

## Supported file types

### Documents

Claude can work with the following document types:

- PDF

- DOCX

- CSV

- TXT

- HTML

- ODT

- RTF

- EPUB

- JSON

- XLSX*

**Note:** You must enable **[code execution and file creation](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude#h_1c99382190)** in your account to upload XLSX files.

### Images

Claude supports the following image formats:

- JPEG

- PNG

- GIF

- WebP

---

## How to upload files

You can upload files to Claude in several ways:

1. Click the "+" button in the lower left corner of the chat box

2. Select "Add files or photos" from the menu.

3. Choose files from your device for upload.

4. Click "Open" to attach the files, or drag and drop the files directly into the chat window.

5. You can also copy images and paste them from your clipboard into Claude.

On Claude for iOS, tap “+” and choose “Camera,” “Photos,” or “Files” (“Add files” in some versions).

On Claude for Android, tap “+” and choose “Camera,” “Photos,” or “Files.”

Files can be uploaded to individual chats or uploaded to a project's **Files** section for persistent reference across conversations.

---

## File limits

### Chat uploads

- **File size:** 500MB per file. If your Enterprise organization checks file uploads, your limit may be 30MB or lower.

- **Number of files:** Up to 20 files per chat

- **Image dimensions:** Up to 8000x8000 pixels

- **Number of pages:** PDFs are limited to 1000 pages

### Project files

These limits apply to classic projects. **[The new version of projects](https://support.claude.com/en/articles/9517075-what-are-projects#h_e9fb2a161e)** has different limits.

- **File size:** 30MB per file

- **Number of files:** Up to 2000 files stored in their original format, such as PDFs and images. Pasted text, files converted to text, and files synced from Google Drive or GitHub don't count.

- **Total file size:** Up to 10GB of stored files per project, including copies that Claude creates, such as thumbnails.

- **Total content:** Each project also has a content limit, shown in its capacity bar, which you may reach first. It's the same whichever model you select. On paid plans, a project can usually hold more than Claude's context window, because Claude automatically searches larger projects.

- **Content type:** Text extraction only (except for multimodal PDFs)

**Note:** Additional token limits may apply based on the length of extracted content.

---

## PDF processing

Claude analyzes both text and visual elements (like images, charts, and graphics) in PDFs of 100 pages or fewer. For PDFs from 101 to 1000 pages, Claude processes text only and doesn't analyze visual elements. You can't upload PDFs over 1000 pages. If you try, you'll see an "Uploaded file is too large" error.

---

## Tips for best results

**For images:** Use images that are 1000x1000 pixels or larger. Avoid small or low-resolution images where possible.

**For PDFs:** When referring to specific pages, use the PDF page numbers as shown in your PDF viewer, not the page numbers printed on the document itself.

**For large documents:** If you're working with larger files, consider dividing them into smaller sections to stay within limits.

**For non-PDF documents:** Claude extracts text only from these files. If they contain embedded images, Claude won't be able to read or interpret them.
---

SOURCE: https://support.claude.com/en/articles/9125743-what-is-the-external-researcher-access-program

# What is the External Researcher Access Program?

Our External Researcher Access Program is specifically designed to support and lower the barrier to entry for researchers working on AI safety and alignment topics that we consider high priority by providing free API credits.

If you are an alignment researcher and are interested in receiving free API credits for AI safety and alignment research purposes, you might qualify for our External Researcher Access Program.

Please complete the following application form with details about your team and research topic:

**[Application Form - Anthropic's External Researcher Access Program](https://forms.gle/pZYC8f6qYqSKvRWn9)**

**Note:** In special cases, we support API access to certain retired models (models that are no longer generally available). Users may request access via [this form](https://docs.google.com/forms/d/1O2Om9t4CQoLKHQew7XguQYKrPGS8-sCmK42KNXcwn3k/edit). This is separate from our External Researcher Access Program. Standard API pricing applies.

## About this Program

**Note:** You can access the Claude model family immediately via API by simply creating a [Claude Console](https://platform.claude.com/dashboard) account – you do not need to contact us first.

1. This program provides **free API credits** for our **standard model suite** to researchers working on AI safety and alignment topics we consider high priority.

2. Note that these credits are for **API use** and *do not* apply to the Claude web app.

3. This program does *not* provide access to **non-standard or nonpublic models.**

4. **Applicants through this program do *not* receive exemption from our [Usage Policy](https://www.anthropic.com/legal/aup).** Our Trust & Safety team will follow our standard enforcement procedures and take action whenever an organization’s prompt activity hits our violation rate thresholds.

## About our Process

1. **We evaluate submissions on the first Monday of each month**. This schedule helps us manage the program sustainably. Please note that if this timeline poses a significant obstacle for the applicant, it does not block them from simply purchasing API credits in the interim.

2. If successful, we will apply $1000 in API credits to the account. For rare special cases, we may approve a higher quantity of credit.

3. **Please note that given the substantial number of applications we receive (sometimes thousands in a single week), we regret that we cannot provide individual responses to unapproved submissions.** In addition, we reserve the right to reject submissions for any reason and will not be able to provide explanations for each individual applicant. However, we appreciate the time and effort put into each submission and will carefully review all entries. Thank you for your understanding.

If you are having an issue that requires a response urgently (e.g., you’ve suddenly run out of your credits before a major conference), please email <researcheraccess@anthropic.com>. However, please note that we will not be able to respond if your question is already addressed by the following FAQ.

---

## FAQ

### I would like access to non-standard or nonpublic models for my research. Is this possible?

We understand the potential value this could bring to your work, however, to balance supporting valuable research with maintaining the safety and integrity of our systems, we currently have the following policy in place:

- To maintain the sustainability of this free, high-volume program, we are unable to extend access to any nonpublic or experimental models through this External Researcher Access program. This non-standard or nonpublic model access is reserved for a very limited number of pre-deployment testing partnerships, which are not part of this program.

- We do not currently provide finetuning access via an API at this time. Finetuning access to Claude models is in preview mode via [AWS Bedrock](https://aws.amazon.com/about-aws/whats-new/2024/07/fine-tuning-anthropics-claude-3-haiku-bedrock-preview/) and not covered via this program.

- We continually evaluate our offerings and may consider expanding access to additional models in the future.

### I run a research program with many researchers and collaborators. What's the best way for us to apply for free API credits via this program?

For research programs with multiple researchers and collaborators, we recommend setting up a single account to represent your entire program, and submit an application through our application form: [Application Form - Anthropic's External Researcher Access Program](https://forms.gle/pZYC8f6qYqSKvRWn9)

If approved, we'll allocate credits to a single Claude Console organization ID, which you can then flexibly distribute among your researchers. This enables you to easily add or remove collaborators as needed, monitor usage across your team, and ensure compliance with our policies.

If your program's needs change significantly over time, please submit an updated application to discuss potential adjustments to your allocation.

### I am performing red-teaming or jailbreaking research. Is there a way to make sure our account does not get flagged for potentially breaking your [Usage Policy](https://www.anthropic.com/legal/aup) while our researchers are purposefully red-teaming?

We appreciate your interest in conducting red-teaming or jailbreaking research, as it plays a crucial role in improving AI safety. However, to maintain the sustainability of our External Researcher Access Program, participants *are not exempt* from our [Usage Policy](https://www.anthropic.com/legal/aup). Our Trust & Safety team will follow our standard enforcement procedures and take action whenever an organization’s prompt activity hits our violation rate thresholds.

However, to balance supporting valuable research with maintaining the safety and integrity of our systems, we have created two alternative opportunities:

1. **Close collaborators of Anthropic employees**: If you are already collaborating closely with an Anthropic employee on your research and require an exemption to our Usage Policy, please inform your Anthropic collaborator about your needs. They can initiate our internal approval process, and, *if approved via this process*, your account will be appropriately labeled.

2. **Model Safety Bug Bounty Program**: For researchers focusing specifically on jailbreaking, we encourage you to apply to our Model Safety Bug Bounty Program. This program is designed to support and reward research in this area.

### Does your Researcher Access Program provide free API credits for other areas of research?

Our Researcher Access Program is specifically designed to support and lower the barrier to entry for researchers working on AI safety and alignment topics that we consider high priority. To maintain the sustainability of this free, high-volume program, we are currently focusing our resources on these specific areas.

While we're unable to extend free API credits to other fields of research at this time, we want to emphasize that this doesn't prevent you from accessing our API for your research purposes. We welcome researchers from all disciplines to purchase API credits and conduct their studies using our platform. We value the diverse range of research being conducted with our API and are always excited to hear about the innovative ways it's being used across various fields.

### I am a researcher based in a country where Claude is currently unavailable. Can I access your API through this program?

We greatly appreciate your interest in using Claude for your research. However, we are unable to provide API access in countries where Claude is not yet officially available.

We understand this may be disappointing. In the meantime, we encourage you to stay informed about Claude's availability updates through our news updates.

### I have contacted you about free API credits through your Researcher Access Program and have not heard back about my application. Who should I contact?

Thank you for your interest in our Researcher Access Program and for taking the time to submit an application. We appreciate your patience. Here's what you need to know about our application process:

1. **High volume of applications:** We receive thousands of applications each month. To maintain the sustainability of this free, high-volume program, we are unable to provide individual responses to all applicants.

2. **Monthly evaluation schedule:** We evaluate submissions on the 1st Monday of each month. This schedule helps us manage the program sustainably and ensure fair consideration for all applicants.

3. **Other options:** If our monthly evaluation schedule poses a significant obstacle for your research timeline, please note that you're welcome to purchase API credits in the interim to begin your work immediately.

4. **Approval notifications:**

  1. If your application is approved, you will be notified promptly after the monthly evaluation.

  2. If you haven't heard back from us, it means that your application has not been approved.

5. **Reapplication:** Please note that this program was substantially revised in **July 2024**. If you contacted us before that time, or if significant time has passed since your initial application, you're welcome to submit a new application through the new application form with any updated information about your research: [Application Form - Anthropic's External Researcher Access Program](https://forms.gle/pZYC8f6qYqSKvRWn9).

​Thank you for your understanding. We're committed to supporting the AI research community to the best of our ability while maintaining a sustainable process.