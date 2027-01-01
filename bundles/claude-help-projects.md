
---

SOURCE: https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects

# Retrieval augmented generation \(RAG\) for projects

RAG for projects is available on paid plans (Pro, Max, Ultra, Team, and Enterprise).

Projects can now handle much more content without running into limits, giving Claude better context to help you. As you add more files and information to your projects, Claude automatically switches to a faster mode (powered by RAG) that keeps response times quick while maintaining quality responses.

## What is RAG for projects?

RAG or retrieval augmented generation is a technology that allows your projects to store and access significantly more knowledge than before. When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses.

Previously, projects had a knowledge capacity limit based on the **[context window](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)**. Once you reached this threshold, it wasn't possible to add more content. With RAG, you can continue adding knowledge beyond these limits while maintaining full functionality.

## How RAG works

When RAG is enabled for your project, Claude uses a **project knowledge search tool** to retrieve relevant information from your uploaded documents. Instead of loading all project content into memory at once, Claude intelligently searches and retrieves only the most relevant information needed to answer your questions.

This approach allows for:

- **Enhanced capacity**: Store up to 10x more content in your projects.

- **Maintained quality**: Response accuracy remains consistent with in-context processing.

- **Faster responses**: Optimized retrieval keeps response times quick.

- **Seamless transition**: Automatic activation when needed, no setup required.

## When RAG activates

RAG automatically activates when your project approaches or exceeds the context window limits. You'll see a visual indicator showing that your project is RAG-enabled.

If your project knowledge later drops below the context window threshold, Claude can automatically convert back to context-based processing.

## Using projects with RAG

Working with RAG-enabled projects feels similar to working with regular projects. You can:

- Upload documents, images, and other files as usual

- Ask questions about your project knowledge

- Reference specific documents or information

- Add and remove content at any time

The main difference is that you'll see Claude using a **project knowledge search tool** when it needs to find relevant information from your uploaded content.

## Best practices for RAG projects

To get the most out of your RAG-enabled projects:

### Upload comprehensive content

Add all relevant documents and files to your project upfront. The more context Claude has access to, the better it can assist you.

### Use clear, descriptive filenames

Well-named files help Claude understand and retrieve the right information more effectively.

### Organize related content together

Group related documents in the same project to enable Claude to draw connections between different sources.

### Reference specific documents

When asking questions, you can reference specific documents by name to help Claude focus its search.

---

## Frequently asked questions

### Will having RAG enabled on my project affect response quality?

No. RAG maintains consistent response quality as in-context processing while enabling larger project capacity.

### Do I need to do anything to enable RAG?

No, RAG activates automatically when needed. No setup or configuration is required.

### Can I control when RAG is used?

RAG activation is handled automatically based on the size of your project knowledge. When possible, projects will use in-context processing for optimal performance.

### Will my existing projects work with RAG?

Yes. All existing projects will automatically benefit from RAG when the project knowledge exceeds context limits.

### Does RAG work with all Claude tools?

Yes. RAG works with all Claude features, including web search, extended thinking, and Research.
---

SOURCE: https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork

# Organize your tasks with projects in Claude Cowork

Projects in Claude Cowork let you group related tasks into dedicated workspaces with their own files, context, instructions, and memory. Projects work the same way in Cowork and in Claude. New projects you create in Cowork are saved to your Claude account, so you can pick them up from your other devices. Claude Desktop also moves projects you created from a folder on your computer into your Claude account, and their folders and files stay on your computer. Learn more about **[local projects moved to your Claude account](#h_6a11f1ee1d)**.

**Note:** This article describes classic projects. Learn more about **[the new version of projects](https://support.claude.com/en/articles/9517075-what-are-projects#h_e9fb2a161e)**.

## Availability

Projects in Cowork require the latest version of Claude Desktop. Download or update at **claude.com/download**.

Claude Cowork is available on desktop on all paid plans (Pro, Max, Ultra, Team, and Enterprise). On web and mobile, it's available on Pro, Max, Ultra, and Team plans (in beta on Team), and on Enterprise plans when an owner enables it.

The new Claude experience, which combines chat and Cowork, is available on Pro, Max, and Ultra plans. On Team and Enterprise plans, it's available where **Chat and Cowork unified** is turned on. If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823)**.

---

## Create a project

Find **Projects** in the left navigation panel. If you have the new look and don't see it, open your library and select the "Projects" tab. Then click the "+" button (or "New," if you see it) to see the three different ways to create a project:



### Start from scratch

Selecting “Start from scratch” allows you to set up a new folder with instructions and files:



### Import from a Claude project

After selecting “Import from project,” you’ll see a “Search projects in Chat…” field:



Clicking into the field will display a drop-down showing your recent projects, but you can also use it to search all your projects. After you select a chat project (bulk upload is not supported), you can name the new Cowork project and choose where to save it on your computer:



Clicking “Create” will transfer the files and instructions from your existing Claude project and create a new Cowork project.

### Use an existing folder on your computer

If you select “Use an existing folder,” you’ll be prompted to pick a file to use as context for the new Cowork project:



After selecting a folder, you can name the new Cowork project, choose where to save it on your computer, add instructions, and attach any additional files. Click “Create” to start using your new project:



---

## What's included in a project

Each project has its own:

- **Instructions** — Add tone, formatting, or rules to help guide how Claude works on all tasks in the project.

- **Scheduled tasks** — Set up recurring tasks that are specific to the project.

- **Context** — Add a local folder, link a chat project, or paste in a URL for Claude to reference.

- **Memory** — Claude remembers context from your work within the project.

---

## Memory in projects

Memory is enabled for Cowork projects. This means Claude can remember context from tasks you've run in a project and apply it to future tasks in the same project. What Claude learns in one project doesn’t carry over to other projects.

A project also shares memory with your chats outside of projects. To keep a project’s memory separate, turn off "Use account memory" under **Memory** on the project's page.

For more information about how memory works, see **[Use Claude’s chat search and memory to build on previous context](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context#h_4eff35bd6a)**.

---

## Share a project

Project sharing is available on Team and Enterprise plans. Projects on the new version (beta) can't be shared.

Cowork projects share the same way as projects in Claude. You can give people in your organization “Can view” or “Can edit” access, and change or remove that access later. Learn more about **[sharing projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects#h_551239a4d4)**.

Group sharing is also in beta for Enterprise plans; for more information, see **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing#h_ee7fbc143e)**.

---

## Archive a project

When you archive a project in Cowork:

- The project's metadata is removed from the UI, but is not removed locally.

- Any related files or folders stored on your computer are not affected.

---

## Local projects moved to your Claude account

Claude Desktop moves projects you created from a folder on your computer into your Claude account automatically, and each project keeps its name. On Pro, Max, and Ultra plans, this happens in Claude Desktop. On Team and Enterprise plans, it happens once **Chat and Cowork unified** is on for you.

What moves to your Claude account:

- The project’s name, description, and instructions, including any Google Drive links. If the project is linked to a project in Claude, its description and instructions go into that project instead.

- A copy of the project’s memory, if memory is on for your account.

What stays on your computer:

- The project’s folders and files. Nothing is uploaded or deleted.

- Earlier sessions on this computer, which stay listed under the project in Claude Desktop.

After the move, the original local project no longer appears in your projects list.

---

## Current limitations

- Classic projects aren't available in Claude Code. The **[new version of projects (beta)](https://support.claude.com/en/articles/9517075-what-are-projects#h_e9fb2a161e)** works in Claude Code where it's turned on.

- On Team and Enterprise plans without **Chat and Cowork unified**, projects you create from an existing folder on your computer stay on that computer and aren’t saved to your Claude account.
---

SOURCE: https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags

# Track spend by cost code with project tags

This article explains how to tag projects, chats, and sessions with the codes your organization already uses, such as a work breakdown structure (WBS) code, charge code, or client-matter number. You can then see most spend by tag, in your organization settings or through the API.

Tags on projects, chats, and sessions are available on Claude Enterprise plans. They aren't available to organizations with a HIPAA configuration, customer-managed encryption keys (CMEK), zero data retention (ZDR), including ZDR for Claude Code, minimal data retention, FERPA, Access Transparency, or data stored outside the US. They also aren't available to organizations that route Claude Desktop through their own model provider.

**Important:** Work in a project uses the project's tags. Work outside a project can be tagged on the chat or session.

## How project tags work

Project tags use two pieces:

- **Tag:** The category you report on, like `cost_code` or `client_matter`.

- **Value:** The code itself, like `CC-1042`.

An owner creates the tag and its values, and anyone who can edit a project can set the value for that project. Each tag holds one value per project, and a project can have up to 16 tags.

## Before you begin

- **Role required to create tags and manage their values:** Primary Owner, Owner, or a custom role with Owner access or with **Tags** set to "Can manage"

- **Role required to set a project's tags:** "Can edit" access to the project

- **Role required to view spend by tag:** Primary Owner, Owner, or a custom role with Analytics view and Billing view access

- **Role required to create API keys:** Primary Owner

## Where project tags apply

| **Where the work happens**                          | **Is spend reported by project?**                                                                                                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Chat in a project                                   | Yes                                                                                                                                                                                        |
| The unified chat and Cowork experience in a project | Yes                                                                                                                                                                                        |
| Cowork task on your computer                        | Yes. Update to Claude Desktop 3.6556.1 or later and pick one project for the task.                                                                                                         |
| The new version of projects (beta)                  | Yes, with limits                                                                                                                                                                           |
| Claude Code in your terminal or on desktop          | Yes, after you **[set the project for Claude Code](#h_7e7b25dba6)**. Requires Claude Code 2.1.305 or later (2.1.318 for the new version of projects), or Claude Desktop 3.6556.1 or later. |

Project tags don't apply to:

- Claude Code on the web, except in projects on the new version

- Claude for Office

- Claude in Chrome

- Claude Design

- Claude in Slack and Microsoft Teams

- Claude Meetings

- Artifacts

- Voice mode

- The Claude API or the Claude Console

- Claude Code through Amazon Bedrock, Google Cloud Vertex AI, a gateway, or an API key

## Set up project tags

Project tags are on automatically for eligible organizations, with no setting to turn on. To get started, create a tag.

## Create a tag and add its values

Owners can follow these steps to create a tag:

1. Navigate to **[Organization settings > Organization > Tags](https://claude.ai/admin-settings/tags)**.

2. Click "Create tag."

3. Enter a name, like `cost_code`. Names are lowercase with no spaces, and you can't change a name later. Claude shows `cost_code` as "Cost code," but CSV files and the APIs use the name you entered.

4. Under **Allowed values**, select "Predefined values only" to have users choose from your list, or "Any value" to let them enter their own.

5. If you selected "Predefined values only," add your list under **Values**. Enter one value per line, or add a CSV file with a single column with `value` as the header.

6. (Optional) Set **Projects** to "Required" to make users set a value on new projects.

7. (Optional) Set **Chats and sessions** to "Optional" to allow the tag on chats and sessions, or "Required" to make users set a value on new ones.

8. Click "Continue."

To add values later, open the tag on the **Tags** page and click "Add values" or "Import CSV."

**Note:** Tag names and values are visible to all users in your organization, so keep sensitive information out of them.

## Add a tag to a project

Anyone with "Can edit" access can add a tag to a project:

1. Open the project.

2. Under **Tags**, click "Add tag."

3. Select the tag, then pick or enter a value.

**Note:** Tag names and values are visible to all users in your organization, so keep sensitive information out of them.

## Tag a chat or session

To allow a tag on chats, Owners can follow these steps. It's off by default.

1. Navigate to **[Organization settings > Organization > Tags](https://claude.ai/admin-settings/tags)**.

2. Open the tag's **Tag settings**.

3. Set **Chats and sessions** to "Optional." To make users set a value on new chats and sessions, select "Required" instead. The tag must be set to "Predefined values only."

To add a tag:

1. In the message box, click "+" and select "Tags."

  1. In a chat or a new Cowork task, you can also type `/tags`.

  2. In a Cowork task that's already running, add tags from the menu on the task's name.

  3. In the Claude Code terminal or VS Code (2.1.345 or later), type `/tags`.

2. Pick a value.

A chat can have up to five tags, with one value each. A tag applies from your next message. If Claude is still working when you change a tag, the rest of that work may count under the new tag, so wait until it finishes.

In the terminal, a conversation's tags come back when you resume it on the same computer (Claude Code 2.1.346 or later). On earlier versions or in a new conversation, run `/tags` again. In VS Code, run it again after you reload the window. If `/tags` isn't available, restart Claude Code, or in VS Code, run **Developer: Reload Window**. `/tags` and `/project` need **[feature-flag fetching](https://code.claude.com/docs/en/env-vars#features-that-need-feature-flag-fetching)**, so they don't appear when telemetry is turned off.

If a tag allows any value, you can type one on web and desktop. Admins in your organization can see it, and it stays even if you remove the tag or the chat is deleted, so don't include sensitive information.

Tags work on:

- Chats outside projects on web and desktop, including Research

- Claude Code in your terminal, on the web, in VS Code (2.1.345 or later), in the desktop Code tab (sessions on your computer need Claude Desktop 19.9903.0 or later), and in routines

- Cowork, in the cloud or on your computer

Tags don't work on:

- Chats in a project, and Claude Code with a project set. These use the project's tags.

- Incognito chats and Claude Mobile

- Remote Control, self-hosted runners, and Cowork scheduled tasks in the cloud

- Everything listed under "Project tags don't apply to," other than Claude Code on the web

## Set the project for Claude Code

In Claude Code 2.1.345 or later, sign in with your Claude account on your own computer. Then, run `/project` with the project's ID or URL to set it until Claude Code restarts. In the terminal, add `--save` to keep it for that folder. A project your admin set with `attributionProject` can't be changed this way.

Claude Code and Cowork usage on your own computer only counts toward a project you can open. If a shared settings file names a private project, share the project with everyone who uses it, or use a separate project just for tracking spend. Anyone you share a project with can see its contents. If someone can't open the project, their usage shows as "Not in a project," or as "No tag" when grouped by a tag.

You can also set it in a settings file, using the steps below. If no project or tag is set, Claude Code usage isn't tagged. There's no warning unless your organization requires a tag, so let your users know.

1. Open the project in Claude and copy the ID that follows /project/ in its URL, stopping at any question mark.

2. Open `.claude/settings.json` in a repository, or `~/.claude/settings.json` to apply it across repositories.

3. Add the line below, using your project ID.

4. If you used a repository's settings file, trust the folder when Claude Code asks. The setting takes effect after that.

```
{ "attributionProject": "PROJECT_ID" }
```

**Warning:** Make sure the file stays valid JSON. A stray comma can break Claude Code on that computer.

## View spend by tag

Primary Owners, Owners, and custom roles with Analytics view and Billing view access can view spend by tag:

1. Navigate to **Organization settings > Spend > Usage > Spend by tag**.

2. Use the "Group by" menu to select your tag. Each value shows its split between projects and chats and sessions

3. Use the "Period" and "Product" menus to narrow the results.

Data runs through the end of yesterday (UTC). To download the results, click "Export CSV."

**Note:** The names of private projects are shown as “Private project” on this page and in the CSV. For classic projects, the Analytics dashboard, the Analytics API, and the Compliance API still show their real names.

Keep these points in mind when you read the numbers:

- **Add tags before work starts.** Spend only counts toward a tag from the time it's added. Earlier spend in that project doesn’t count toward it.

- **Projects with no usage won’t appear.** A project shows up after it’s been used in the dates you pick.

- **Reporting starts when project tags become available to your organization.** Don't treat earlier dates as the full history.

- **Recent usage can show under the previous tag or none**. This is usually corrected within a few days.

- **Changing a tag doesn't change past spend.** Usage stays under whatever tag the project had at the time.

- **Grouped by project, spend outside a project shows as "Not in a project."** Grouped by a tag, spend with no value shows as "No tag."

- **Amounts may not match your invoice.** They're shown after your discount and before credits. Past months can still change.

- **Usage covered by seats isn't counted.** A project used mostly on seats may show little or no spend.

## Manage tags and pull spend with the APIs

You can set tags and pull spend from your own systems. Both APIs are in beta, so paths and names may change. Your Primary Owner creates API keys in **[Organization settings > Organization > API](https://claude.ai/admin-settings/api-access)**.

### Set tags with the Admin API

Create a key with the read:project_tags and write:project_tags scopes. The Admin API can list your tags, add values to a tag's list, and set a project's tags. It can't create tags, archive values, or create projects.

```
POST /v1/organizations/apps/projects/claude_proj_.../tags

Header: anthropic-version: 2026-10-21

Header: anthropic-beta: ce-project-tags-2026-10-09

Body: {"tags": {"cost_code": "CC-1042"}}
```

The Admin API uses the `claude_proj_` ID, not the ID in the project's URL. For the new version, use the `chan_ ID` from the URL. To list IDs, call `GET /v1/organizations/analytics/apps/chat/projects?date=YYYY-MM-DD` with a date at least one day old. It only returns projects that had chat activity on that date. This call needs the `read:analytics` scope, so turn on the Analytics API and add that scope to your key. For the full guide, see **[Classify Claude Enterprise usage and cost with project tags](https://platform.claude.com/docs/en/manage-claude/project-tags)**.

### Pull spend with usage and cost reports

Turn on the Analytics API and create a key with the `read:analytics` scope. Daily buckets cover up to 31 days per call, so use them to pull a full month. For the full guide, see **[Report usage and cost by project and project tag](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api/projects-and-project-tags)**.

```
GET /v1/organizations/analytics/cost?starting_at=...&ending_at=...&time_bucket_width=1d&group_by[]=tags.claude_project[cost_code]&limit=1000

Header: anthropic-version: 2026-10-21

Header: anthropic-beta: analytics-usage-cost-2026-08-24
```

- To group by a tag across projects, chats, and sessions, use `tags.claude_apps[cost_code]`. `tags.claude_project[cost_code]` only counts projects.

- Amounts are in cents, can include fractions of a cent, and already include your discount, but may not match your invoice.

- Each call returns up to 1000 rows. If `has_more` is true, keep paging or your totals will come up short.

- Tag filter text travels in the URL, so it may appear in request logs.

## Current limitations

- **Sharing:** Tag names and values are visible to all users in your organization, so keep sensitive information out of them.

- **Editing:** Anyone who can edit a project can change its tags, and can clear one unless it's required. You can't lock a tag.

- **Required tags:** For projects, these only apply to new ones created on the web, so existing projects aren't affected. On the web, a required tag's value can be changed but not removed. The Admin API can still remove it. You can require up to five tags on chats and sessions, and each must be set to "Predefined values only." Claude asks for a value before the first message of a new chat, Cowork task, or Claude Code session (2.1.345 or later in the terminal and VS Code), or when someone creates a routine. It doesn't ask in existing chats or in projects. It's a prompt, not a block, so some work can still go untagged. This includes work in Claude Mobile, Claude for Office, Claude in Chrome, voice mode, incognito chats, the Claude API, Remote Control, background sessions, Cowork scheduled tasks, and earlier versions of Claude Code.

- **Characters:** Values can be up to 256 characters and can include spaces and commas. Values that rely on invisible characters, like combined emoji or some Persian or Sinhala words, are rejected.

- **Self-reported:** People choose the project or tag for their work. Claude doesn't check that the work belongs to it.

- **Chat tags:** Some background work isn't tagged, and organization and personal data exports may not include chat tags yet. If a tag can't be checked in time, the message still sends without it, and that usage can't be tagged later.

- **Research:** Part of each Research run's cost isn't tagged. The chat's own messages still count under its project or tags.

- **Not included:** Splitting spend across tags, renaming tags or values, and spend limits by tag.

- **The new version of projects:** Only the project's creator or an Admin API key can tag it. Upgrading a project copies its tags, but projects upgraded on or before November 30, 2026 may need them added again. They show as "Private project" in the **Spend by tag** section of **Organization settings > Spend > Usage** unless your whole organization can open them. Projects protected with trusted devices can't be tagged yet.

## Frequently asked questions

### Can a project have more than one tag?

Yes, using separate tags like `cost_center` and `client_matter`, up to 16 per project. Each tag holds one value, so a project's spend can't be split across two values of the same tag.

### Does Claude check our tag values?

No. A list limits what users can pick, but values aren't checked against your finance systems.

### How do I turn off project tags?

Project tags don't change anything until an Owner creates a tag. To turn them off, reach out to your account team.
---

SOURCE: https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization

# Turn on the new version of projects for your Team or Enterprise organization

This article explains how owners turn the new version of projects on or off for their organization, and what happens to existing projects.

Claude projects are in public beta on Team and Enterprise plans. Projects aren't available to some organizations, including those that have enabled HIPAA, use zero data retention (ZDR), including ZDR for Claude Code, use customer-managed encryption keys (CMEK), have some custom data retention settings, or use Claude through a third-party provider, such as Amazon Bedrock.

In a project, users say what needs to be done in one conversation, and Claude starts a thread for each piece, runs the threads in parallel, and reports back with what needs them.

Threads share the project's instructions, cloud threads also start with its memory, and Context keeps the files. Each new project is private to the user who creates it, and new projects aren't shared with other members.

On Enterprise plans, Owners, Primary Owners, and users whose custom role has Owner access can turn on the new version of projects.

On Team plans, Owners and Primary Owners can turn on the new version of projects. In eligible Team organizations, the new version starts turning on by default December 17, 2026, unless an Owner or Primary Owner keeps it off before then.

## Who can use it

Every Team seat works with Projects. On Enterprise plans, Premium seats, Standard seats, and usage-based seats other than Lite work.

For threads to run on a user’s own computer, Remote Control must be on in **Organization settings > Claude Code**. It's off by default on Team and Enterprise plans.

On Enterprise plans, users with custom roles need these capabilities: Projects (beta), Chat, Code execution and file creation, Chat and Cowork unified, Claude Code, and Claude Code cloud sessions.

## Before you start

Projects need Chat and Cowork unified in **Organization settings > Capabilities**, and Claude Code cloud sessions turned on. On Team plans, Chat and Cowork unified turns on by default on December 1, 2026 unless an admin chose “Keep disabled.”

Data exports don't include the new version of projects yet.

## Turn it on or keep it off

On Enterprise plans, Projects stays off during beta until an Owner, Primary Owner, or user whose custom role has Owner access turns it on. Admins and custom roles that can manage members can view the setting but can't change it.

When Projects is off, existing projects on the new version are read-only except for some early access users, and scheduled tasks in those projects stop.

To turn Projects on for your organization:

1. Navigate to **[Organization settings > Projects](http://claude.ai/admin-settings/projects)**.

2. Turn on **Project coordinator**.

Users then open Projects in the sidebar on the web, in Claude Desktop, or in Claude Mobile, and select “New project.”

On Team plans, Projects starts turning on by default December 17, 2026. To keep Projects off:

1. Navigate to **[Organization settings > Projects](http://claude.ai/admin-settings/projects)**.

2. Click "Keep disabled" before December 17, 2026.

## What happens to classic projects

Classic projects stay where they are, and both classic and new projects show in the same list. Users can still create classic projects by turning off Project coordinator in the New project dialog in chat or Cowork. It's on by default when Projects is on for your organization.

Upgrading is optional, one project at a time. When a user upgrades, the original is archived and can be restored, though work done in the new project doesn't move back.

Most projects can be upgraded by the user who created them, with some exceptions:

- Shared projects and some projects with scheduled tasks or local folders can't be upgraded.

- Organizations with custom data retention can't upgrade at launch.

- Upgrades can't be started in Claude Mobile.

These stay on the classic version, and Claude tells the user why they can't be upgraded. Tasks that ran in Claude Desktop stay on that computer after an upgrade.

## Usage

Spend limits and admin model settings apply to projects.

Use is billed by where the project was created (as Cowork from the Chat tab or as Claude Code from the Code tab), and prices don't change on either plan.
---

SOURCE: https://support.claude.com/en/articles/9517075-what-are-projects

# What are projects?

**Note:** A new version of projects is now available in beta, rolling out in stages starting with Claude Code. We've started moving existing projects for some Pro, Max, and Ultra users to the new version. See **[The new version of projects (beta)](https://support.claude.com/en/articles/9517075-what-are-projects#h_e9fb2a161e)** below.

Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases. Within each project, you can upload documents, provide context, and have focused chats with Claude.

Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects.

## The new version of projects (beta)

We're rolling out a new version of projects in stages, starting with Claude Code. In the new version, a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud. Claude tells you what's done and what's waiting on you, and if you close your laptop, the threads keep going. Every thread starts with the project's files, repositories, instructions, and memory, and the project's Library collects the files you add and the files Claude produces.

### Who has it

The new version is now available in beta to select Pro, Max, and Ultra subscribers who use Claude Code, and to some Pro, Max, and Ultra users whose existing projects we’ve moved to the new version. If you have it, you'll see "Projects" in the sidebar at **[claude.ai/code](https://claude.ai/code)** and in the Code tab of the Claude desktop app. More Claude Code users on Pro, Max, and Ultra plans will get access as the rollout expands, and chat, Cowork, Team, and Enterprise will follow. If you're on Pro, Max, or Ultra plan and don't have access yet, you can **[join the waitlist](https://claude.com/form/projects)**.

### Your existing projects

We’ve started moving existing projects for some Pro, Max, and Ultra users to the new version. Nothing is lost or deleted in the move. Everything in your project comes with it: your instructions, files, full chat history, and scheduled tasks. You’ll pick up right where you left off. If you've used an existing project within the last 30 days, we’ll email you before we move your projects. Other existing projects in chat and Cowork stay on the current version for now, and we’ll move them as the rollout expands.

### Usage

Projects draw from your plan's usage like any other use of Claude, and running several threads at once uses it faster.
​

For more on the new version, see **[Projects](https://code.claude.com/docs/en/claude-projects)** in the Claude Code docs. The rest of this article describes the current version of projects.

---

## Project knowledge

A key benefit of projects is the ability to provide context for your chats with Claude. You can upload relevant documents, text, code, or other files to a project's knowledge base, which Claude will use to better understand the context and background for your individual chats within that project.

In addition, you can define project instructions for each project to further tailor Claude's responses. For example, instructing Claude to use a more formal tone or answer questions from the perspective of a specific role or industry.

## Enhanced project knowledge with RAG

Enhanced project knowledge with RAG is only available to users with paid Claude plans (Pro, Max, Ultra, Team, or Enterprise).

When using a paid plan, your projects automatically scale to handle large amounts of content through Retrieval Augmented Generation (RAG). When your project knowledge approaches context limits, Claude seamlessly enables RAG mode to expand capacity by up to 10x while maintaining response quality.

For more information on leveraging expanded project knowledge capacity, see **[Retrieval augmented generation (RAG) for projects](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects)**.

## Collaboration and sharing (Team and Enterprise plans only)

For users on Team and Enterprise plans, projects can be shared with other members of your organization, enabling powerful collaboration and knowledge sharing capabilities. The sharing system includes:

**Permission levels:**

- **Can view:** Members can see project contents, knowledge, and instructions, and chat within the project, but cannot edit it.

- **Can edit:** Members can modify project instructions and knowledge, add/remove members, update member settings, and actively contribute to the project.

- **Project creators can:**

  - Share to specific members instead of making a project fully private or public to the entire organization.

  - Make a previously-created private project visible to the whole organization.

**Sharing options:**

- **Individual sharing:** Share projects with specific team members by email.

- **Bulk sharing:** Add multiple users at once using email lists.

- **Organization-wide sharing:** Make projects available to everyone in your organization either when creating the project or afterward.

  - **Note:** If an Owner or Primary Owner disables public projects, organization-wide sharing will be disabled both when creating the project and afterward.

- **Admin controls:** Owners can turn off project sharing for your organization, or on Enterprise plans for specific roles. Turning off **Share projects** also turns off **Public projects**. When sharing is off, users can't share projects with new users or groups, and existing shares stay in place.

**Collaboration features:**

- **Shared with me tab:** Easily find projects that others have shared with you.

- **Email notifications:** Get notified when someone shares a project with you.

- **Access management:** Project creators can modify permissions or remove access as needed.

Multiple members can contribute documents, create chats, and work together within the same project environment, making projects ideal for team collaboration.

For more information on getting started with projects, see **[How can I create and manage projects?](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)**

For more information on private projects and visibility settings on Team and Enterprise plans, see **[Project visibility and sharing](https://support.claude.com/en/articles/9519189-project-visibility-and-sharing)**.
---

SOURCE: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects

# How can I create and manage projects?

Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects.

This article describes classic projects. On Team and Enterprise plans where an owner turned on the new version of projects (beta), you can create either kind. Learn more about **[the new version of projects](https://support.claude.com/en/articles/9517075-what-are-projects#h_e9fb2a161e)**.

## How to create a project

1. Hover over the left side of your account and click “Projects,” or navigate directly to this section: **[claude.ai/projects](https://claude.ai/projects)**.

2. Click "+ New Project" in the upper right corner.

3. Give your project a name and description (note that Claude will not have access to these details). If you see **Project coordinator**, turn it off to create a classic project.

4. If you are on a Team or Enterprise plan, choose the visibility settings:

  - **Keep it private:** Only you and members you invite can view or use this project.

  - **Share with your broader organization:** Everyone in your organization can view and use this project (where enabled by administrators).

5. If you're on an Enterprise plan and your organization requires project tags, set a value for each required tag. See **[Track spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)**. Tag names and values are visible to all users in your organization, so keep sensitive information out of them.

Once your project is set up, you can initiate chats with Claude within the project. Claude Duet can also work with your projects, and you can choose which ones it sees. It can't message classic projects. Learn more about **[using Claude Duet with your projects](https://support.claude.com/en/articles/17631495#h_b19d961867)**.

## Add content to project knowledge

You'll find the project knowledge base on the right side of your project's main page. Anything you upload to this space will be used across all of your chats within that project.

### Add content to your project knowledge base

1. Click on the "+" button to add content to the project.

2. Upload relevant documents, text files, or code snippets.

3. Claude will process this information and use it as context in your chats within the project.

4. If you are using a paid Claude plan, when your project knowledge approaches the context window limit, **[Claude will automatically enable RAG mode to expand your project's capacity](https://support.anthropic.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects)**.

### Add project instructions to your project knowledge base

1. Click on "Set project instructions."

2. Add instructions for how you'd like Claude to behave and respond and click "Save instructions."

3. Claude will use these instructions for all the chats within the project.

**Note:** Context is not shared across chats within a project unless the information is added into the project knowledge base.

---

## Share projects

If you're on a Team or Enterprise plan, you can share projects with other users in your organization, unless your admin has turned off project sharing. See **[If you can't share projects](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing#h_d5a68ef397)** for what to expect. The new version of projects (beta) can't be shared.

### To share a project

1. Open the project you want to share.

2. Click the "Share project" button to the right of the project name.

3. Add individual members using their name or email address, or copy and paste a list of email addresses for bulk sharing.

4. Select the appropriate permission level for each member:

  - **Can view:** Members can see project contents, knowledge, and instructions, and chat within the project, but cannot edit it.

  - **Can edit:** Members can modify project instructions and knowledge, update member settings, add project tags on Enterprise plans, and actively contribute to the project.

5. Click "Share" to send invitations.

### Manage shared project access

- **To change permissions:** Open the sharing menu and select a new role for the member.

- **To view who has access:** The sharing menu shows all current members and their permission levels.

- **To remove access:** The project creator can click on the member's current role and select "Remove access."

### Find shared projects

Your **[Projects page](https://claude.ai/projects)** has three tabs: "Your projects," "Organization," and "Shared with you." "Your projects" lists the projects you created, and "Organization" lists projects that other members have shared with your organization. If you can't find a project, check all three tabs.

---

## Pin projects for quick access

Pinning a project allows for quick access from your projects and chats list, visible when hovering over the left side of your account. You can pin a project from two different areas:

### From the “Projects” page

1. Locate the project on the “Projects” page.

2. Click on the three dots ("..." button) on the upper right corner of the project.

3. Select "Pin" from the menu that appears.

### From the project

1. Open the relevant project.

2. Click on the pin icon in the upper right corner.

3. The project will now appear in your pinned items in the left side panel of your account.

---

## How to move chats into projects

You can move a standalone chat into a project by clicking on the three-dot menu "···" next to the chat name, then "Add to project."

Browse or search for the correct project in the **Move chat** modal that appears, then click on it to move the chat.



You can also remove chats from projects, or move them between projects, using the same dropdown menu within the chat:



---

## Manage Claude’s memory in projects

Memory is on by default for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude Mobile. On Team and Enterprise plans, owners control whether memory is available.

Each project has its own memory. While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects. New memory is saved to the project, and if you have memory turned on, Claude can reference it in chats outside of projects too. To keep a project's memory separate, turn off "Use account memory" under **Memory** on the project's page.

You can turn memory off for a single chat, inside or outside a project, by turning off "Memory" in the "+" menu before you send your first message. A project chat started this way doesn't use or add to the project's memory.

Refer to our article on chat search and memory for more information: **[What is Claude’s memory?](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context#h_82126ebcc9)**

---

## How to archive projects

Archiving is a way to organize your projects and declutter your project list. It's particularly useful for completed projects or those you're not actively working on but may need to reference in the future.

**Important:** Archiving a project doesn't reset its sharing permissions or remove members. All members, permission levels, and project knowledge are preserved, and everything is restored exactly as it was when you unarchive the project. To revoke someone's access, remove them in the project's sharing settings.

Here's what you need to know about archiving:

- Archived projects will appear at the bottom of your main projects list.

- You can still access conversations from archived projects.

- There is no way to delete archived projects at this time (you must unarchive it first).

### To archive a project, follow these steps

1. Navigate to the project you want to archive.

2. Click on the three dots ("..." button) in the upper right corner.

3. Confirm that you want to archive the project.

### How to access archived projects

You can access an archived project in the archived projects tab on the **[Projects page](https://claude.ai/projects)**.

## How to unarchive a project

There are two ways to make archived project active again:

### From the archived projects tab

1. Locate the archived project.

2. Click on the three dots ("..." button) in the upper right corner.

3. Select "Unarchive" from the menu that appears.

### From the project

1. Navigate to the archived project.

2. Click on the three dots ("..." button) in the upper right corner.

3. Confirm that you want to unarchive the project.

---

## Delete projects

**Important:** Deleting a project is permanent. You can't restore a deleted project or its chats, files, and instructions. If you might need the project again, **[archive it instead](#h_b7ab8bdcf4)**. It's not possible to delete archived projects. To see the option to delete an archived project, you must unarchive it first. If you upgraded a project, keep the original. If you delete it, its chats are permanently deleted and disappear from the new project too.

### From the “Projects” page

1. Locate the project on the **[Projects page](https://claude.ai/projects)**.

2. Click on the three dots ("..." button) on the upper right corner of the project.

3. Select "Delete" from the menu that appears.

4. Confirm deletion in the pop-up by clicking "Yes, delete."

### From the project

1. Navigate to the project

2. Click on the three dots ("..." button) next to the pin.

3. Select "Delete."

4. Confirm deletion in the pop-up by clicking "Yes, delete."
---

SOURCE: https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing

# Manage project visibility and sharing

Project visibility and sharing features are available to users on Team or Enterprise plans. This article assumes that public projects and project sharing are enabled for your organization. Admins can turn either off. For more information, see **[Control project sharing for your organization](https://support.claude.com/en/articles/9927533)**. This article covers classic projects. The new version of projects (beta) are private to the user who creates them and can't be shared.

Sharing a project with a group requires an Enterprise plan and is currently in beta.

## Understand the two project visibility options

When creating a project on a Team or Enterprise plan, you can choose between two initial visibility options:

- **Public:** Everyone in your organization can view and use the project.

- **Private:** Only invited members can view and use the project.

## What are public projects?

If you choose to share a project with the rest of your organization upon creation, this means that any other member of your team can find it by browsing or searching the **[Organization tab in the Projects section](https://claude.ai/projects?category=team)**, and use it to start a chat. Even if a project is public, your chats within that project will be private and inaccessible to other members of your organization unless you manually share them.

### Can I change a project from public to private?

Yes, you can switch the visibility of a project you created as public to private at any time by opening the project and clicking the “Share” button to the right of the project name.

Click “Everyone at [your organization]” under **General access** and select “Only people invited” to change the project from public to private.

## What are private projects?

Choosing “Only people invited” keeps your project private so that you are the only user with access by default. All content within the project (chats, project knowledge, and artifacts) remains inaccessible to other members unless they are explicitly invited.

### Can I change a project from private to public?

Yes, you can switch the visibility of a project you created as private to public at any time by opening the project and clicking the “Share” button to the right of the project name.

Click “Only people invited” under General access and select “Everyone at [your organization]” to change the project from private to public.

## Add and remove access to private projects

### To add members to a private project

1. Click the "Share" button to the right of the project name.

2. In the window that appears, add people from your organization by name or email address. On Enterprise plans, you can also add a group if its visibility settings allow project sharing. Groups appear in the results with a group icon and the label **Group**.

3. Select the appropriate permission level:

  - **Can view:** Members can see project contents, knowledge, and instructions, and chat within the project, but cannot edit it.

  - **Can edit:** Members can modify project instructions and knowledge, update member settings, add project tags on Enterprise plans, and actively contribute to the project. Tag names and values are visible to all users in your organization, so keep sensitive information out of them.

This will share the project and knowledge base with the member, but your chats will remain private unless you choose to share them.

### To remove members from a private project

1. A project member with "Can edit" permissions can open the project's "Share" menu.

2. Click on the role to the right of the member's name.

3. Select "Remove access."

4. After being removed, they will no longer be able to access this project or its content.

### Add members in bulk

You can add multiple users at once by copying and pasting a list of email addresses into the **Add people or groups** field after clicking “Share."

### Share a project with a group

Sharing a project with a group is currently in beta for Enterprise plans.

On Enterprise plans, you can share a project with a group instead of adding each member individually. Access follows group membership, so members who join the group later get access automatically, and members who leave lose it.

Before you can share with a group, an admin needs to turn on **Share resources with this group** in the group's visibility settings. See **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**.

1. Click the "Share" button to the right of the project name.

2. Type the group name in the **Add people or groups** field.

3. Select the group from the results.

4. Select "Can view" or "Can edit."

5. Click "Share."

A few things to know:

- A newly visible group can take a few minutes to appear in the picker.

- Access changes can take up to five minutes to apply.

- Group members only get access if they're also members of the organization the project belongs to. A group can span child organizations, but a shared project stays scoped to its own organization.

- Once a project is shared with a group, every member of that group can open it, even if the group isn't visible to their organization. Visibility controls who can find a group in the picker, not who can reach a project that's already shared.

- If a member leaves a group, they lose access to projects shared through it unless they have access another way.

- Deleting a group removes its access to any projects shared with it.

### Email notifications

When someone shares a project with you, you'll receive an email notification letting you know about the new shared project and your permission level.
​

### “Shared with you” tab

Projects that have been shared with you will appear in a "Shared with you" tab on your **[Projects section](https://claude.ai/projects?category=shared_with_me)**, making it easy to find and access collaborative work.

### What happens when archiving a shared project?

Archiving a project doesn't reset its sharing permissions or remove members. All members, permission levels, and project knowledge are preserved, and everything is restored exactly as it was when you unarchive the project. To revoke someone's access, remove them in the project's sharing settings before or after archiving.

## If you can't share projects

Owners can turn off project sharing for your organization. On Enterprise plans, they can also turn it off for specific roles. When sharing is off for you:

- You can still open a project's “Share” menu, but you'll see "Project sharing is turned off by your administrator." You can't add new users or groups.

- You can still change or remove existing access.

- Projects that are already shared stay shared, and users who already have access keep it.

- If sharing is off for your whole organization, public projects become private, so people who only had access because a project was public lose it. They stay private if your admin turns sharing back on.

Contact your admin if you need to share a project.

## Share and unshare chats

Chats within a project are not shared by default.

### To share a chat

1. Click the "Share" button in the upper right corner of your chat.

2. Click the "Share" button in the pop-up to create a shareable link.

The chat snapshot includes all messages that were sent prior to sharing the chat, including any artifacts. All messages sent after sharing a chat will remain private by default. However, you can choose to update the shared snapshot to include new messages.

### To update a shared chat

1. Open the "Share" menu.

2. Click “Update" next to “New messages since last shared” to include any new messages in the shared snapshot.

### To unshare a chat

1. Navigate to the "Share" menu.

2. Click the visibility dropdown.

3. Change the chat from "Shared" to "Private" to disable the direct link.
---

SOURCE: https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization

# Control project sharing for your organization

This feature is available to Primary Owners and Owners on Team and Enterprise plans. On Enterprise plans, custom roles with the **Privacy** permission set to "Can manage" can also change these settings. Setting project sharing by role is available on Enterprise plans only.

Two settings in the **Sharing** section control how users share projects in your organization:

- **Share projects** controls whether users can share projects with others in your organization.

- **Public projects** controls whether all users in your organization can see and start chats in public projects. It's a sub-setting of Share projects.

Both are on by default.

## Turn off project sharing

1. Go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

2. In the **Sharing** section, find **Share projects** and toggle it off.

Turning off **Share projects** also turns off **Public projects**.

**When you turn off project sharing**

- Users can't share projects with new users or groups.

- Projects that are already shared stay shared, and users who already have access keep it.

- Existing public projects become private, so people who only had access because a project was public lose it. Users can't create new public projects.

- Users can still open a project's “Share” menu, but they see "Project sharing is turned off by your administrator" and can't add new users or groups. They can still change or remove existing access.

**Note:** If you turn off project sharing, let your teams know. They keep their current projects but can't add new users, and public projects become private.

## Turn off public projects only

1. Go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

2. In the **Sharing** section, under **Share projects**, toggle **Public projects** off.

**When you turn off public projects:**

- All existing public projects become private.

- Users can't create new public projects.

- Users can't share a project with everyone in your organization.

- Users can still share projects with specific users and groups. Projects already shared keep their sharing settings.

## Set project sharing by role

On Enterprise plans, you can turn project sharing on or off for specific roles.

1. Go to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open a role, or click "Add role."

3. On the "Capabilities" tab, toggle **Share projects** on or off.

4. Click "Save role."

**Share projects** must be on at the organization level before roles can control it. Role changes can take up to 15 minutes to apply. See **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

## Turn project sharing back on

- Turn **Share projects** back on and users can share projects again.

- Projects that became private stay private.

- Turn **Public projects** on and users can create new public projects.

- Existing sharing settings and permissions don't change.

To learn how users share projects, see **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**.