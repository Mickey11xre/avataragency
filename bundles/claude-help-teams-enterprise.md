
---

SOURCE: https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning

# Important considerations before enabling single sign-on \(SSO\) and JIT/SCIM provisioning

Before setting up SSO for your Claude or Claude Console organization, review this guide to understand key concepts, plan your approach, and complete any prerequisite steps.

## Understanding parent organizations

Our single sign-on feature uses the concept of a "parent organization." This is an entity that stores SSO settings that can be shared across multiple Claude or Console organizations. Your plan type determines whether or not you have a parent organization by default:

| **Plan type**   | **Parent organization**                                                                   |
| --------------- | ----------------------------------------------------------------------------------------- |
| Enterprise plan | Created automatically when the organization is set up                                     |
| Team plan       | Created automatically the first time you start domain setup, even if you never enable SSO |
| Claude Console  | Not created automatically; requires action (see below)                                    |

### Key things to know

- **Domain verification is required before you can configure SSO.** Domains are verified at the parent organization level. Once a domain is verified, other parent organizations can't claim it.

- **Multiple organizations can be linked to the same parent organization** to share domain verification and SSO configuration. This is useful if you have both Claude (Team/Enterprise plans) and Console organizations.

- **Each parent organization can only be linked to one Identity Provider**, unless it's enrolled in Centralized Management and has a Claude Enterprise organization or an eligible Claude Platform organization. Otherwise, every organization linked to a single parent organization must be managed through the same IdP.

- **Enabling group mappings** allows you to control which users are provisioned to which organizations under your parent, and with which roles. See **[Configure groups and assign users in your IdP](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning#h_0178209cfa)** for details.

- **Parent organizations manage identity and access only**—specifically, domain verification, SSO configuration, and user provisioning. Billing, invoicing, and usage tracking are handled at the individual organization level and aren't affected by parent organization relationships.

### What this means for you

You'll need to check the parent organization dynamic depending on your plan:

- **If you have a Team or Enterprise plan:** You can proceed directly to the **[Setting up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)** guide. Your parent organization is already in place (or, for Team plans, will be created the first time you start domain setup).

- **If you have a Claude Console organization and an existing Team or Enterprise plan:** Your Console organization may already be linked to your Team or Enterprise parent organization. If it isn't linked, an Owner on your Team or Enterprise plan can initiate a merge to link your Console organization (see **[Merge organizations](#h_3bad8701c8)** below) to their parent organization and the existing SSO configuration.

- **If you have a Claude Console organization without a Team or Enterprise plan:** **[Contact our Sales team](https://claude.com/contact-sales)** to request a parent organization for your Console account. Once we create your parent organization, you'll see the SSO settings on the **[Security page](https://platform.claude.com/settings/security)** in Claude Console and can proceed with SSO setup.

---

## Merge organizations

Team or Enterprise organizations can invite other organizations to join an existing parent organization and share SSO configuration.

**Important:** The **Merge Organizations** option is only available on Claude (claude.ai). Console organizations can't initiate a merge; they must be invited by a Team or Enterprise organization.

### Requirements for merging

- The Team or Enterprise organization initiating the proposal must have verified domains in their parent organization.

- All members in the organization being invited must have email addresses matching those verified domains.

- An Admin (Console) or Owner (Claude) for the invited organization needs to approve the merge.

- The organization being invited can't already belong to another parent organization.

If an organization you want to invite doesn’t appear in the invite list, check the following:

- **The list shows a limited number of results at a time.** Search for a distinctive part of the organization’s name. Search matches organization names, not organization IDs.

- **Every member needs a verified-domain email address.** If any member has an email address outside your parent organization’s verified domains, the organization doesn’t appear.

- **The organization may already belong to another parent organization** with separate verified domains and SSO. **[Contact support](https://support.claude.com/en/articles/9015913)** to have it detached. Detaching clears that organization’s existing domain verification and SSO/SCIM configuration, so confirm its admins are aware before you request it.

### To initiate a merge proposal

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. Click "Invite" under **Merge Organizations**.

3. Search for and select the organization you want to invite, then click “Next."

4. Review the member count and click "Invite."

5. The merge proposal will be sent to the invited organization's Admins/Owners, with the email subject "Parent Organization Update: New Member Organization Proposed," and must be approved within 14 days.

**Note:** If the person initiating the merge is also an Admin/Owner in the invited organization, only one approval is required.

### To approve a merge proposal

Approving a merge takes two steps, one on each side, and completes only after both are done:

1. **Invited organization:** An organization Owner or Primary Owner needs to go to **[claude.ai/settings/join-proposal](https://claude.ai/settings/join-proposal)** to accept.

2. **Parent organization:** An Owner or Admin of an organization already under the parent approves from Organization settings > Organization and access > Pending Organizations, or from the link in the "Parent Organization Update: New Member Organization Proposed" email.

Once a Console organization is merged, its admins can configure SSO and provisioning settings on the **[Security page](https://platform.claude.com/settings/security)** in the Console.

---

## Authentication

You'll find settings you can use to configure SSO in the **Authentication** section. This is where you configure the primary SSO connection and policies that apply across multiple joined Claude or Console organizations.

---

## Restrict new organization creation

Once your organization's domains are verified, owners will see a **Restrict organization creation** toggle under **Security** on the Organization and access page. Toggle this on to prevent users from creating new Claude or Console organizations, including personal accounts, using any of your verified domains.

---

## Provisioning options

Once SSO is configured, you can choose how users are provisioned to your organization.

| **Provisioning method** | **Team plan** | **Enterprise plan** | **Console org** |
| ----------------------- | ------------- | ------------------- | --------------- |
| Invite only             | ✓             | ✓                   | ✓               |
| JIT                     | ✓             | ✓                   | ✓               |
| SCIM                    | ✗             | ✓                   | ✓\*             |

***Note:** Only Enterprise plan organizations and eligible Console organizations can enable SCIM provisioning; if a Console organization is merged with a Team plan's parent organization, it won't have access to SCIM provisioning.

For detailed information on how each provisioning method works, see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

---

## What happens to existing users when SSO is enabled

After enabling SSO for your organization, there are two distinct scenarios to consider for users who have individual accounts associated with your verified company domain:

### Users with existing Free/Pro/Team/Max/Ultra accounts who ARE added to your SSO application

These users keep access to their existing Free/Pro/Team/Max/Ultra accounts. They can toggle between the Team or Enterprise plan account and their previous accounts by clicking the profile icon with their initials in the bottom left corner. They can also close the personal account and bring what can move. Learn more in **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

On Enterprise plans, to close every personal account on your domain. Learn more in **[Claim and migrate accounts on your domain](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**.

### Users with existing Free/Pro/Team/Max/Ultra accounts who are NOT added to your SSO application

- **If "Require SSO for Claude" is NOT enabled:** These users can still access their existing accounts using the "Continue with email" option.

- **If "Require SSO for Claude" IS enabled:** These users will be unable to access their existing Free/Pro/Team/Max/Ultra accounts. Please note that these accounts are not deleted, but will be inaccessible as users are unable to log in via SSO.

---

## How to view existing Claude / Console accounts associated with your verified domain

To view or download information about your verified domains and their usage across Claude organizations:

1. Navigate to the **Organization and access** section in Claude (**[claude.ai/admin-settings/organization](https://claude.ai/admin-settings/organization)**) or the **Security** section in Console (**[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**).

2. Click “Domain memberships” in the **Domains** section.

3. Review the information or download details in CSV or JSON format.

---

## Recommended steps before implementing SSO

### Communicate clearly with your team

- Notify all employees about the upcoming migration to SSO.

- Provide a clear timeline for when the change will occur.

- Advise employees who won't be added to the SSO application to save or **[export their conversation history](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)** if SSO will be enforced.

### Plan for a smooth transition

- Schedule the SSO implementation during a time that minimizes disruption.

- Ensure your IT team is prepared to support employees with the transition.

- Have a clear process in place for granting access to authorized users.

- If possible, implement both SSO and provisioning features at the same time.

Taking time to test, communicate, and plan before enabling domain verification and SSO will help ensure a successful transition and positive experience for your organization.

---

## Next steps

Once you've reviewed these considerations and completed any necessary prerequisite steps (such as merging organizations), proceed to **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)** for detailed implementation instructions.
---

SOURCE: https://support.claude.com/en/articles/11139094-get-started-with-claude-for-education-at-your-university-for-owners-admins

# Get started with Claude for Education at your university \(for Owners/Admins\)

This guide helps Admins, Owners, and Primary Owners set up and manage Claude for Education at universities. Account users can find more information in our **[FAQs for student](https://support.claude.com/en/articles/11139144-faqs-on-using-claude-for-education-at-your-university)**[, **faculty**, **and other users**](https://support.claude.com/en/articles/11139144-faqs-on-using-claude-for-education-at-your-university).

**K-12 educator?** Claude for Teachers is built for you. **[Get started](https://claude.com/solutions/teachers)**.

---

## Get started

Before setting up your Claude for Education account, review these essential resources:

- **[Important considerations before enabling single sign-on (SSO) and JIT/SCIM provisioning](https://support.claude.com/en/articles/10276682)**

- **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**

- **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)**

Note the following information from **[Important considerations before enabling single sign-on (SSO) and JIT/SCIM provisioning](https://support.claude.com/en/articles/10276682)**:

When enforcing SSO on your Education account, there are two distinct categories to consider for existing users who are using their university email:

1. Users with existing Free/Pro/Team accounts who ARE added to your SSO application

  - These users will maintain access to their existing Free/Pro/Team accounts

  - They will have the ability to toggle between the Education account and their previous accounts by clicking the profile icon with their initials in the bottom left corner
​

2. Users with existing Free/Pro/Team accounts who are NOT added to your SSO application

  - If "Enforce SSO for Claude.ai" is NOT enabled: These users can still access their existing accounts using the "Continue with email" option

  - If "Enforce SSO for Claude.ai" IS enabled: These users will be unable to access their existing Free/Pro/Team accounts

    - Please note, these accounts are not deleted, but can no longer be accessed as the user is unable to login via SSO.

## Enable and use Education features

After getting started with your plan, choose which Education features you’d like use and configure them in your account:

- **[Project visibility and sharing](https://support.claude.com/en/articles/9519189-project-visibility-and-sharing)**

- **[Use connectors to extend Claude's capabilities](https://support.claude.com/en/articles/11176164)**

- **[Enable and use web search](https://support.claude.com/en/articles/10684626)**

Familiarize yourself with audit logs, data retention controls, and other administrative features:

- **[How to access audit logs](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs)**

- **[Purchase and manage seats on Enterprise plans](https://support.claude.com/en/articles/13393991)**

- **[Configure custom data retention controls](https://support.claude.com/en/articles/10440198)**

- **[Manage user feedback settings](https://support.claude.com/en/articles/10504844)**

- **[How can I disable public projects?](https://support.claude.com/en/articles/9927533-how-can-i-disable-public-projects)**

## Set up support paths

Anthropic Support assists Primary Owners and Owners directly. See **[How to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)** for more information on your support options.

Individual users should follow one of two paths to receive support:

1. Self-serve with our **[Help Center](https://support.claude.com/en/)**.

2. Escalate questions through university support channels.

We recommend setting up a documented support channel for any user escalations prior to going live at your university.

In addition, share the **[FAQs on using Claude for Education at your university](https://support.claude.com/en/articles/11139144-faqs-on-using-claude-for-education-at-your-university)** to help users get started successfully.

## Privacy and data retention

Visit our **[Privacy Center](https://privacy.claude.com/en/collections/10663361-commercial-customers)** for comprehensive information about your account's data retention and handling. The Privacy Center includes:

- FAQs on Anthropic's policies

- Terms of service details

- Privacy controls information
---

SOURCE: https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization

# What happens to a user's data when they are removed from a Team or Enterprise organization?

This article explains what happens to projects, chats, and skills when a member is removed from your Team or Enterprise plan organization.

## Delete individual accounts within an organization

If you are a non-Owner member of a Team or Enterprise plan, you will need to contact an organization Owner to have your account removed.

Removing a user from your organization doesn’t delete their account or data. If you’re an Owner or Primary Owner, you can ask Support to permanently delete a removed user’s account:

1. If you need a copy of the user’s data, run an organization **[data export](https://support.claude.com/en/articles/13346720)** from the Primary Owner’s account first. The export still includes a removed user’s data. It lists the user’s artifacts as links, not copies. You may not be able to open private ones, and the links stop working once the account is deleted. Data exports don't include the new version of projects (beta) yet.

2. If your organization provisions users through SCIM, remove the user in your identity provider (IdP). Otherwise, they may be provisioned again.

3. **[Contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)** from your own email address. Include the user’s email address, and confirm in writing that their account should be deleted.

**Important:** Deletion is permanent and can’t be undone. This also deletes any personal Claude account the user has with that email address, including its chats. It doesn't delete the chats and other data they created in your organization.

## Delete organization-level accounts

For help with deleting your organization’s Team or Enterprise plan, please **[reach out to our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**. Note that organization level account deletion requests must be made by your account's Primary Owner.

## Will a user’s projects still be accessible after removing them?

Once a user is removed from your Team or Enterprise organization, whether remaining members can access their projects or not depends on the project's visibility settings.

### Private projects

If the project’s visibility was set to private, other members of the organization will not be able to access it once the team member has been removed from the account. If a team member knows they're working on something in a private project they want to pass on, they will need to adjust the project’s permissions so either everyone in the organization can edit it, or invite specific users and grant them "Can edit" permissions.

In the new version of projects (beta), projects stay with the removed user's account, and other members can't open them. If the account is re-added, its projects come back.

### Shared projects

If a deleted team member shared their project with the entire organization, it will appear under the "Team" tab where remaining members can view or edit the project, depending on their permissions. If the deleted team member shared the project with specific users only, it will appear under the "Shared with me" tab for those specific users after the member is removed from the organization.

## Will a user’s chats still be accessible after removing them?

When a user is removed from your Team or Enterprise organization, remaining members will no longer be able to access their chats. This applies to chat snapshots that are shared with the organization. After the user who created the chat is removed, remaining members will see this message when they try to access any shared chat URLs: "Conversation not found. The requested conversation either doesn't exist or you don't have permission to access it."

Note that the removed user’s data will still be included in any **[data exports](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)** run by your organization’s Primary Owner. For Enterprise organizations specifically, the removed user’s data will still be subject to any configured **[custom data retention settings](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-enterprise-plans)**. Custom data retention doesn’t cover memory of members who have left your organization.

Data exports don't include the new version of projects (beta) yet.

## Will a user's skills still be accessible after removing them?

Removing a user from your Team or Enterprise organization doesn't delete the skills they uploaded to their own account. Skills the user uploaded and never shared stay on their account and remain recoverable. If the user is later added back to the organization with the same email address, those skills will reappear in **[their skills list](https://claude.ai/customize/skills/yours)**, where they can download them.

## Will a user’s artifacts still be accessible after removing them?

Artifacts shared with your organization stay shared. On Enterprise plans, they stay on Explore only if someone turned on "Show on Explore," an owner added them, or they're featured. On Team plans, they stay on Explore. An owner can remove them from Explore, stop sharing them, or delete them in **Organization settings > Artifacts**. Legacy artifacts aren’t listed there.

## What happens if a member is re-added to an organization?

If a team member is removed and later added back to the same organization using the same email address, previous chats, projects, and skills will be restored. The Primary Owner can also always export the member's project data and chats (note that customer data retention settings may impact this, and data exports don’t include the new version of projects (beta) yet).

To learn more about Anthropic’s data retention periods see **[here](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)**.
---

SOURCE: https://support.claude.com/en/articles/12489464-use-enterprise-search

# Use enterprise search

Enterprise search capabilities are available for users on Team and Enterprise plans.

Enterprise search adds a dedicated project for searching across your organization's knowledge sources with optimized instructions and seamless connector integrations.

## What is enterprise search?

We’ve added a pre-configured “Ask Your Org” **[project](https://support.claude.com/en/articles/9517075-what-are-projects)** that appears in your sidebar. This project is designed specifically for unified knowledge access across your company's tools and data sources. This dedicated workspace provides:

- **Guided setup:** Easy onboarding flow for connecting your work apps.

- **Organization-wide availability:** Available to all members of your organization after an Owner completes the initial setup process.

  - Owners can control which apps are connected to the project.

  - Users need to authenticate with the connected apps before they can start using them.

- **Optimized instructions:** Specialized system prompts maintained by Anthropic for effective searches.

- **Unified access:** Search across multiple data sources (Slack, Microsoft 365, and more) in one place.

---

## Get started

### For owners

The enterprise search project is enabled by default for all Team and Enterprise plan organizations within Admin settings, but Owners will need to complete this initial setup process before other members can use it:

1. Click “Ask Your Org” in the menu on the left of your screen.

2. Click the “Set up for your org” button to continue or “Disable” to turn the project off for your team.

3. If setting up the project, you’ll be prompted to connect some tools to the project.

  1. You are required to choose a connector for both **Documents** and **Chat**; **Email** is recommended but optional.

  2. Only enabled connectors will be available in the enterprise search project.

4. Click “+ Add more” to set up any other tools your team needs.

  1. Choose between “Select another MCP” to open the Connectors directory, or “+ Add custom connector”

5. Click “Next” when you’re finished.

6. On the last screen, you can edit the name of your project. The format will be “Ask [Name field],” so whatever you enter here will impact what shows on the left panel.

7. Enter a description, then click “Finish set up.”

If you decide to stop using the project after setting it up, an Owner will need to manually disable this feature organization-wide to remove it from users’ accounts:

1. Navigate to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

2. Locate "Ask Your Org"

3. Click the “Disable” button to turn the feature off.

### For users

The enterprise search project will be starred in your sidebar by default when the feature is enabled for your organization.

**First-time setup:**

1. Click on the "Ask {org name}" project in your sidebar.

2. Follow the guided onboarding flow to connect to recommended services.

3. Authenticate with the services you want to search (Slack, Google, Microsoft 365).

  1. The more connectors you enable, the more comprehensive your search results will be.

4. Start asking Claude questions about your organization’s knowledge.

## Customize your enterprise search project

**Connecting additional tools:**

After initial setup, you can enable additional connectors in your search project by clicking “Connect” in the **Instructions** section and allowing access to the tools and connectors shown in the modal.

**To unstar or hide the project:**

1. Click the “...” next to the project in your sidebar

2. Select "Unstar"

**To adjust connected tools:**

1. Open the search project.

2. Click "Search and tools" in the lower left.

3. Enable or disable specific connectors.

4. Changes apply to new conversations in the project.

---

## How does enterprise search work?

When you ask a question within your organization’s dedicated project, Claude searches across all your connected data sources to generate comprehensive, well-cited responses.

**Example queries:**

- "What is our company's remote work policy?"

- "Summarize discussions about the Q4 product roadmap."

- "Find information about our customer onboarding process."

- "What were the key decisions from last week's leadership meetings?"

Claude will search your connected tools—such as SharePoint documents, Slack conversations, Gmail threads, and Google Drive files—and synthesize information into a unified response with source citations.

## Compare enterprise search to standard projects

|                     | **Projects**                   | **Enterprise Search**                         |
| ------------------- | ------------------------------ | --------------------------------------------- |
| **System prompt**   | Customizable by users          | Managed by Anthropic (optimized for search)   |
| **Purpose**         | General-purpose workspace      | Specialized for organization knowledge search |
| **Connector setup** | Manual configuration each time | Guided onboarding with recommended connectors |
| **Availability**    | User-created                   | Automatically provisioned for organization    |
| **Updates**         | Static unless manually changed | Automatic improvements from Anthropic         |

## Use cases

Enterprise search is particularly valuable for:

**Executive briefings:**

- "What happened yesterday while I was out?"

- "Summarize key updates across the business"

**Project research:**

- "What are the main reasons customers cite for why they pick our competitors?"

- "What are the current blockers on the Infrastructure project?"

**Policy and process questions:**

- "What is our vacation policy?"

- "How do I submit an expense report?"

**Onboarding:**

- "How does our authentication system work?"

- "Who should I talk to, to learn about X?"

**Performance reviews:**

- "Find discussions and documents related to [employee]'s Q3 projects"

- "Summarize team contributions to the Platform initiative"

---

## Privacy and permissions

- **Permission-aware:** You only see search results from data you have permission to access in the original systems. For a custom connector that uses a shared credential, results reflect what that credential can access.

- **User-level authentication for connectors:** Each user authenticates with their own credentials to enable connectors, unless a custom connector is set up with a shared credential, such as an API key. Everyone who uses that connector reaches the service with the same credential.

- **No external indexing:** Search results are generated by making MCP calls. No data from connected services are indexed in our systems for serving queries.

- **Data security:** All data access follows your organization's existing security controls and policies.

## Best practices

**Be specific about sources:** Instead of "Find information about the product launch,” try "Search Slack and Google Drive for discussions about the Q4 product launch."

**Use date ranges:** "Summarize emails from last week about the budget review."

**Combine multiple sources:** "Compile information from SharePoint documents, Slack discussions, and meeting notes about our hiring process."

**Break complex queries into steps:** For thorough research, ask Claude to search one source at a time, then synthesize findings.

---

## Troubleshooting

### The search project isn't appearing in my sidebar

- Verify you’re using a Team or Enterprise plan.

- Have an owner check that the feature is enabled for your organization.

- Try refreshing your browser or signing out and back in.

### The search project isn't appearing in my sidebar after confirming it is enabled (Primary Owner)

1. Open claude.ai/ask-your-org directly on web or desktop. It opens the project even when it isn't pinned.

2. In the project header, click the star or pin icon (or the three-dot menu, then "Star"). The project returns to the left sidebar.

3. Hard refresh the browser if the sidebar doesn't update right away.

### I can't connect a recommended connector

- Check that an owner has enabled the connector at the organization level.

- Confirm that you have an active account with the service.

- Ensure your organization's policies don't block third-party integrations.

- Make sure you've completed the authentication flow properly.

- Contact your administrator or IT department if problems persist.

### My search results seem incomplete

- Verify you've connected the relevant services through the onboarding flow.

- Check that you've authenticated successfully with each connected service.

- Confirm you have permissions to access the content in the original systems.

- Try being more specific about which tools to search or what information you need.

- Narrow your search with date ranges or specific keywords.

- Break complex queries into smaller, focused sections.

### Connected tools aren't working

- Revisit **[Settings > Connectors](https://claude.ai/settings/connectors)** to verify authentication status.

- Try disconnecting and reconnecting the problematic connector.

- Check if the connector was recently disabled at the organization level.

### Claude is responding slowly in my search project – what should I do?

**Possible causes:**

- Searching across many large data sources takes time

- Network connectivity issues

- High load on connected services

**Try:**

- Narrowing your search scope

- Searching one tool at a time

- Being more specific about what you're looking for

### What happens if a connector stops working?

If a connector fails:

1. The dedicated project will search remaining connected tools.

2. You'll see a notice about the failed connector.

3. Try reconnecting the tool through **[Settings > Connectors](https://claude.ai/settings/connectors)**.

4. Contact an organization owner if the issue persists.

---

## Frequently asked questions

### Can I add my own custom connectors to the search project?

Yes. You can add connectors available through **[Settings > Connectors](https://claude.ai/settings/connectors)**, and you can also add custom connectors if permitted by your organization. The guided onboarding recommends a few connectors, but you're not limited to those.

For more information, refer to **[Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)**.

### Can I use enterprise search on mobile or desktop apps?

The search project is fully functional on Claude Desktop, but not available on Claude Mobile (iOS/Android).

### Will using the search project count against my usage limits?

Yes. Search queries within the project count toward your plan's standard usage limits, just like other projects and conversations.

### How is this feature different from using Research?

**Research**:

- Designed for deep, multi-step research on specific topics

- Performs extensive web and internal data searches automatically

- Takes longer and may use more messages

- Best for complex research projects

**Enterprise search:**

- Optimized for quick knowledge retrieval

- Searches internal sources you've connected

- Faster responses for finding specific information

- Best for everyday knowledge access

For more guidance, see **[When should I use web search, extended thinking, and Research?](https://support.claude.com/en/articles/11095361)**

### What data can Claude access in my search project?

Claude can only access data within the project that:

1. Comes from connectors you've individually added and authenticated to.

2. You have permission to view within the original systems.

3. Is potentially relevant based on your search queries.

### Does everyone in my organization see the same search results?

No. Search results are permission-aware. You only see data that you have permission to access in each connected system. The exception is a custom connector that uses a shared credential, such as an API key, where everyone sees what that credential can access.

### Is my search history visible to others?

No. Conversations within your search project are private to you unless you choose to manually share them, just like other conversations with Claude. However, on Enterprise plans, conversations follow your **[organization's data retention policies](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-enterprise-plans)**.

### How long are search results retained?

Search results are retained with their associated chats. You can delete search data by deleting the associated conversation. Enterprise organizations may have custom data retention policies that apply to all conversations, including those within the search project. Check with your organization owner for details.
---

SOURCE: https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso

# Set up single sign-on \(SSO\)

Single sign-on is available for Team plans, Enterprise plans, and Console organizations.

If your parent organization is enrolled in Centralized Management, parent Owners and Admins manage identity providers, SSO certificates, and verified domains at **admin.claude.com** instead. Learn more about **[getting started with Centralized Management](https://support.claude.com/en/articles/18232924)**.

This guide covers the steps to configure SSO for Team and Enterprise plans, and Claude Console organizations.

## Step 1: Review prerequisites and important considerations

Before proceeding with SSO setup, complete the following:

**Review the considerations guide:** Read **[Important considerations before enabling single sign-on (SSO) and JIT/SCIM provisioning](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)** to understand parent organizations, determine your setup path, and complete any prerequisite steps such as merging organizations.

**Confirm you have the required role:**

- For Team or Enterprise plans: You must be an Owner or Primary Owner

- For Claude Console: You must be an Admin

**Confirm you have access to the following:**

- DNS settings for your company's email address domain

- Your company's SSO Identity Provider (IdP) used to log in to third-party applications (e.g., Okta, Google Workspace, etc.)

Please contact your organization's IT Administrator if you do not have permissions to manage Claude or company DNS settings.

**Note:** WorkOS is Anthropic's provider for domain verification and SSO setup. More details can be found in **[Anthropic's Subprocessor List](https://trust.anthropic.com/subprocessors)**. You will be taken through a WorkOS setup flow when configuring SSO and provisioning features—find your Identity Provider in their **[Integration documentation](https://workos.com/docs/integrations)**.

---

## Step 2: Verify your domain(s)

Domain verification proves that you own your company's domain. Once verified, you can configure SSO for accounts with your company's domain.

You can verify multiple domains for a single organization, but all domains must be managed through a single IdP, unless your parent organization is enrolled in Centralized Management and has a Claude Enterprise organization or an eligible Claude Platform organization.

**Note:** Verifying your domain by itself will not impact existing users' ability to access our products. End users’ access is only affected once SSO is set up and explicitly enforced.

1. Navigate to your **Organization and access** settings in Claude (**[claude.ai/admin-settings/organization](https://claude.ai/admin-settings/organization)**) or your **Security** settings in Console (**[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**). SSO is only available in Console if you've worked with Sales to enable it or completed a merge proposal.

2. In the **Domains** section, click "Add or edit domains." In Console, the button is "Add domain," and it opens the domain setup page directly, so skip to step 6.

3. Enter the domain(s) you want to verify in the **Update organization email domains** modal and click the “+” button:



4. Click “Save” when you’re finished adding domains.

5. The domain(s) you added will now appear in the **Domains** section; click “Verify” to the right of the domain(s) to begin the verification process.

6. Enter your domain in the text box and click “Continue”:



7. The setup screen displays a TXT record. **Copy the full Value using the copy button**—it begins with `anthropic-domain-verification-` and is longer than what's visible in the box. In your DNS provider, add a TXT record to your domain and **Value** set to the copied string. The domain must match exactly what you entered in the previous step, including any subdomains. Add it alongside any existing TXT records; don't replace them. The value is case-sensitive, so paste it exactly. Please refer to your DNS provider's documentation on this topic.

  1. **Important:** Save the TXT value before leaving the setup screen. Once the domain shows as Pending, the admin console doesn't display the value again. If you lose it, you'll need to remove and re-add the domain, which generates a new value.

8. Wait 10 minutes for your DNS change to propagate.

  - **Note:** *DNS changes can take 24-48 hours to propagate globally.*

9. When you see the green "Verified" badge, you can close the instructions page.

10. If your domain shows as "Pending," use the "Refresh" button.

### If your domain stays Pending

Clicking "Refresh" re-checks your DNS; it won't show Verified until the published TXT record exactly matches the expected value. If it stays Pending after DNS has propagated, check the following:

- **The record exists at the root.** Look up your domain's TXT records with a tool such as **[DNSChecker](https://dnschecker.org/#TXT)** and confirm a record beginning with `anthropic-domain-verification-` appears for `yourdomain.com` (not `www.yourdomain.com` or another subdomain). If it doesn't appear, the record may have been added at the wrong host or hasn't propagated yet.

- **The value matches exactly.** The check is case-sensitive and requires the full string including the `anthropic-domain-verification-…=` prefix. A single character difference will keep it Pending.

- **You haven't removed and re-added the domain.** Each re-add generates a new verification value. If you re-added the domain after publishing the TXT record, the published value no longer matches—you'll need to update the DNS record with the new value.

If the record is correct and propagated but the status still shows Pending, contact Support.



**Note:** Once your domain is verified, you'll see a **Restrict organization creation** toggle under **Security** on the Organization and access organization settings page. Enable this if you want to prevent users from creating new Claude or Console organizations—including personal accounts—using your verified domains.

---

## Step 3: Set up SSO with your Identity Provider

1. Navigate to your **Organization and access** settings in Claude (**[claude.ai/admin-settings/organization](https://claude.ai/admin-settings/organization)**) or your **Security** settings in Console (**[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**).

2. In the **Authentication** section, click “Setup SSO” (or “Manage SSO”).

3. Follow the setup guide provided for your Identity Provider (see below for additional guides).

4. At the end of these steps, you’ll be prompted to Test Single Sign-on to confirm there are no errors and the configuration is successful.

5. Once complete, navigate back to the **Organization and access** settings page for further configuration options.

**Important:** SSO enforcement might result in users being unable to log in if they are not correctly assigned to the Anthropic app in the IdP. If you have more than one Claude/Console org connected to your “parent org,” you will want to consider creating a unique IdP Group for each. For more information, see **[enable group mappings](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning#h_adee31eeba)**.

For IdP-specific setup instructions, see:

- **[Okta SAML](https://workos.com/docs/integrations/okta-saml)**

- **[Entra ID SAML (formerly Azure AD)](https://workos.com/docs/integrations/entra-id-saml)**

- **[Google SAML](https://workos.com/docs/integrations/google-saml)**

- **[OneLogin SAML](https://workos.com/docs/integrations/onelogin-saml)**

- **[JumpCloud SAML](https://workos.com/docs/integrations/jumpcloud-saml)**

- **[Duo SAML](https://workos.com/docs/integrations/duo-saml/4-enter-duo-saml-settings-in-your-workos-dashboard)**

---

## Step 4: Choose to require SSO

You can now choose to toggle on **Require SSO for Console** and/or **Require SSO for Claude,** on the **Organization and access** page, under the **Authentication** section:



When SSO is required, users must use the “Continue with SSO” option to log in to their Claude/Console accounts. When SSO is not required, they will have the option to choose “Continue with SSO” or “Continue with email.”

Before you decide, review **[What happens to existing users when SSO is enabled](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning#h_644f467167)**.

---

## Step 5: Choose your provisioning approach

Once SSO is enabled, you need to decide how users will be added to your organization by choosing an option within the **User provisioning** section of your **Organization and access** settings.

**Invite only** is the default. Users are added and removed directly in your Claude or Console settings. Please see **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)**.

**Just-in-Time (JIT) provisioning** can be enabled to automatically provision users when they first log in. By default, users assigned to your Anthropic IdP app first login, they will receive the User role. This is the simplest automated option and requires no additional configuration beyond selecting "Just-in-Time (JIT)" as your provisioning mode.

### Enable group mappings - when to configure additional provisioning features

For more control over provisioning, see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)**. You'll want to review this guide if you need to:

- Automatically assign roles or seat tiers based on IdP group membership.

- Use SCIM directory sync for automatic provisioning and deprovisioning.

- Manage access across multiple organizations (e.g., if you have both a Team/Enterprise organization and a Console organization linked to the same parent and need to control which users are provisioned to each).

**Note:** We don't currently support IdP-initiated login for Claude Console organizations that share SSO settings with a Team or Enterprise plan organization. Users will be redirected to claude.ai with IdP-initiated login. As a workaround, if possible in your IdP, create a bookmark called "Claude Console" that links to platform.claude.com/login?sso=true to redirect users to Console for SP-initiated login.

---

## Update your SSO certificate or client secret

When your Identity Provider’s X.509 signing certificate (SAML) or client secret (OpenID Connect) expires or is rotated, you’ll need to update it in Claude or Console to maintain SSO functionality.

1. Navigate to your settings:

  - For Team and Enterprise plans: **[claude.ai/admin-settings/organization](https://claude.ai/admin-settings/organization)**

  - For Claude Console: **[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**

2. In the **Authentication** section, click “Manage SSO.”

3. Update the credential for your connection type:

  1. **SAML:** Find the **Metadata configuration** section, click “Edit,” and update your certificate information.

  2. **OpenID Connect:** Replace the expired client secret with the new one from your Identity Provider. OpenID Connect connections don’t use a certificate.

4. Save your changes.

5. Click "Test sign-in" on the same page to confirm everything is working.

**Important:** If **Require SSO** is turned on and your certificate or client secret has already expired, no one in your organization can sign in to update it, because every sign-in option routes through SSO. **[Contact Support](https://support.claude.com/en/articles/9015913)** from an Owner’s or Primary Owner’s email address and we’ll help you regain access so an Owner can update it. To avoid this, note the expiry date of your certificate or client secret in your Identity Provider and rotate it ahead of time.

---

## Turn off SSO

You can toggle **Require SSO for Claude** or **Require SSO for Console** off at any time. This will make SSO optional for all users.

**Warning:** Deleting the SSO connection can’t be undone. It signs out everyone with an email address on your verified domains, and they sign back in with an email login link.

To fully disconnect SSO:

1. Turn off **Require SSO for Claude** and **Require SSO for Console** if they’re on. Otherwise, people can be blocked from signing in until the change takes effect.

2. Click “Manage SSO.”

3. Under **Danger zone**, select “Delete connection.”

4. Type `DELETE CONNECTION` to confirm.

## Locked out of admin access?

If none of your Owners or Admins can sign in (for example, after a certificate or client secret expiry, an Identity Provider change, or a group mapping that removed your administrators), contact Support from an Owner’s or Primary Owner’s email address. We’ll verify your ownership of the organization and help you regain access so you can correct the configuration.
---

SOURCE: https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning

# Set up JIT or SCIM provisioning

This guide covers how to configure user provisioning and role assignment for your Claude or Claude Console organization.

JIT provisioning is available for Team plans, Enterprise plans, and Console organizations. SCIM provisioning is available for Enterprise plans and eligible Console organizations only.

**Before you begin:** This guide assumes you have already completed the steps in **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)**, including domain verification and SSO configuration with your Identity Provider (IdP), and you have an Admin (Console) or Owner (Claude) role.

---

## Step 1: Choose your provisioning mode

Once SSO is configured, you need to decide how users will be provisioned to your organization. This is controlled via the **User provisioning** section in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

### Provisioning options

**Invite only** is the default. Users are added and removed directly in Claude or Console settings.

**Just-in-time (JIT):** Users assigned to your Anthropic IdP app are automatically provisioned when they first log in. This option is available to all plans.

**SCIM directory sync:** Users are automatically provisioned and deprovisioned based on assignments in your IdP, without requiring them to log in first. SCIM is available for Enterprise plans and eligible Console organizations. SCIM is not available for Team plans or Console organizations joined to a Team plan's parent organization.

When SCIM directory sync is on, Claude sends each newly provisioned member a welcome email. To turn this off, Owners and Primary Owners can navigate to **Organization settings > Organization and access > User provisioning**, find **SCIM directory sync**, and turn off "Send a welcome email to new members."

**Note:** Claude doesn't send this welcome email to organizations with additional data-handling or compliance requirements such as customer-managed encryption keys (CMEK), HIPAA, or FERPA, so the setting isn't shown for those organizations. Changes apply to members provisioned after you save, and emails already sent stay delivered.

### Provisioning behavior overview

Use this table to help decide which provisioning mode is right for your organization:

| **Mode**              | **Provisioning**                                                                                                                                                | **Role and seat type changes**                                                                                   | **Removal**                                                                                                                                                                                                                                                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Invite only           | Users are manually added                                                                                                                                        | Roles and seat types are manually changed                                                                        | Users are manually removed                                                                                                                                                                                                                                                                                                                                        |
| Just-in-time (JIT)    | Users assigned to your IdP app are provisioned at login with the User role                                                                                      | Roles and seat types are manually changed                                                                        | Manual removal required. JIT never removes members automatically. If you unassign someone from your IdP app, they can no longer log in with SSO, but they stay in your member list and keep their seat until an admin removes them.                                                                                                                               |
| JIT + group mappings  | Users in at least one mapped group are provisioned at login with the highest-permissioned role from their group memberships                                     | Roles and seat types update on next SSO login based on group membership. The Primary Owner’s role isn’t changed. | Mostly manual. A user who is removed from all of your mapped groups (but still assigned to the app) is removed from the org the next time they log in with SSO. This doesn’t apply to the Primary Owner. A user you unassign from the app entirely can no longer log in with SSO, but stays in your member list and keeps their seat until an admin removes them. |
| SCIM directory sync   | Users assigned to your IdP app are automatically provisioned to all organizations joined to your parent org that are set to SCIM directory sync.                | Roles and seat types are manually changed                                                                        | Users removed from your IdP app are automatically removed                                                                                                                                                                                                                                                                                                         |
| SCIM + group mappings | Users in at least one mapped group are automatically provisioned, with appropriate role, to just the org(s) joined to the parent org where that group is added. | Role and seat types changes automatically propagate based on group membership                                    | Automatic removal when group access is revoked                                                                                                                                                                                                                                                                                                                    |

**Note:** To remove a JIT user permanently, remove them in Claude and unassign them in your IdP. A user you remove only in Claude will be re-added the next time they log in with SSO. A user you unassign only in your IdP can still log in with "Continue with email" unless **Require SSO** is turned on.

Both JIT and SCIM can be combined with **Enable group mappings** to control role or seat tier assignment based on IdP group membership. If you select either of these options for your provisioning mode, **Enable group mappings** will appear within the **User provisioning** section:



**Important:** Group mappings set a user’s role type and seat tier only. Users with the Custom role get their permissions from groups in Claude, and those groups sync from your IdP only when your provisioning mode is SCIM directory sync. With JIT, you need to create groups and add users to them manually in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. If you map an IdP group to the Custom role under JIT without doing this, those users have no permissions when they log in. Learn more about **[managing groups on Enterprise plans](https://support.claude.com/en/articles/13799932)**.

### Available roles and seat tiers

| **Product**                                       | **Roles**                                                            | **Seat types**           |
| ------------------------------------------------- | -------------------------------------------------------------------- | ------------------------ |
| Team plan                                         | Owner, Admin, User                                                   | Premium, Standard        |
| Seat-based Enterprise plan                        | Owner, Admin, User, Custom                                           | Premium, Standard        |
| Usage-based Enterprise plan (with two seat types) | Owner, Admin, User, Custom                                           | Chat, Chat + Claude Code |
| Usage-based Enterprise plan (single seat type)    | Owner, Admin, User, Custom                                           | Enterprise               |
| Console                                           | Admin, Developer, Limited Developer, Billing, Claude Code User, User | —                        |

For information on purchasing seats or adjusting your plan's seat allocation, see our guides for **[Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)** and **[Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**.

---

## Step 2: Set up SCIM directory sync (if using SCIM)

**Note:** Skip this step if you're using Invite only or JIT provisioning.

If you chose SCIM as your provisioning mode, you need to establish the connection between your Identity Provider and Anthropic before enabling it.

1. Navigate to your **Organization and access** settings in Claude (**[claude.ai/admin-settings/organization](https://claude.ai/admin-settings/organization)**) or your **Security** settings in Console (**[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**).

2. In the **User provisioning** section, click “Setup SCIM” (or “Manage SCIM”) next to **SCIM directory sync**.

3. Follow the WorkOS setup guide to configure SCIM in your Identity Provider. You'll need to copy values from WorkOS into your IdP's Anthropic application.

**‼️ When you reach the IdP Group step, pause to review Steps 3 and 4 of this guide, alongside the other guides.**

For IdP-specific JIT / SCIM setup instructions, see:

- **[Okta SAML](https://workos.com/docs/integrations/okta-saml)** / **[OKTA SCIM](https://workos.com/docs/integrations/okta-scim)**

- **[Entra ID SAML](https://workos.com/docs/integrations/entra-id-saml)** / **[Entra ID SCIM](https://workos.com/docs/integrations/entra-id-scim)**

- **[Google SAML](https://workos.com/docs/integrations/google-saml)** / **[Directory Sync](https://workos.com/docs/integrations/google-directory-sync)**

- **[OneLogin SAML](https://workos.com/docs/integrations/onelogin-saml)** / **[OneLogin SCIM](https://workos.com/docs/integrations/onelogin-scim)**

- **[JumpCloud SAML](https://workos.com/docs/integrations/jumpcloud-saml)** / **[JumpCloud SCIM](https://workos.com/docs/integrations/jumpcloud-scim)**

- See additional IdPs **[here](https://workos.com/docs/integrations)**

Once your IdP is connected, continue to Step 3.

---

## Step 3: Configure provisioning mode and enable group mappings

1. Find the **User provisioning** section of your settings.

2. Select your chosen option:

  1. **Invite only**: New members can only join if manually invited by an existing member. SSO access alone won't add them to your org.

  2. **Just-in-time (JIT)**: Allow people with SSO access to join when they first log in. Each new member uses one of your available seats.

  3. **SCIM directory sync**: Add or remove members automatically as your directory changes. Your org always stays current.

3. If you selected “Just-in-time (JIT)” or “SCIM directory sync,” don’t click “Save changes” yet. First, make sure all users are assigned to your Anthropic application in your IdP. With SCIM directory sync, any users who aren’t assigned when you save, or whose email isn't on a verified domain, will be deprovisioned from the organization. With JIT, unassigned users stay in your member list but can't log in with SSO.

4. Once you’ve confirmed all users are assigned in your IdP, choose one:

  1. Click "Save changes" to complete the setup and trigger the initial provisioning. If you selected "SCIM directory sync" with **Enable group mappings** off, this sync adds every user assigned to your Anthropic application in your IdP to this organization, and to any other organization under the same parent that uses SCIM directory sync with group mappings off, as long as their email is on a verified domain and, if the organization has a seat limit, a seat is available. Later syncs add users the same way. In Claude organizations, each new member also gets the welcome email described in Step 1, unless you turn it off first in each organization the sync affects. Where it's available, the admin console shows a preview of what the sync will change before it applies, including how many users will be added and removed. Review it before you confirm, and cancel if either count is higher than you expect. Learn more about **[how SCIM sync works](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**.

  2. Turn on **Enable group mappings** and move to Step 4. If you’re on an Enterprise plan and plan to map any IdP group to the “Custom” role with SCIM, follow the steps in the next section first.

### Use custom roles with SCIM group mappings (Enterprise plans)

Your IdP groups appear in Claude only after the first SCIM sync runs, so you can’t assign them to custom roles ahead of time. Until a synced group is assigned to a custom role, users in a group mapped to “Custom” have no permissions: features that require permissions are greyed out or hidden, and Claude Code sign-in fails. To avoid this, set up SCIM in two passes:

1. Click "Save changes" with **Enable group mappings** off, and let the initial sync finish. This sync adds users as described earlier in Step 3. Where the admin console shows a preview, review it before you confirm.

2. Go to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)** and assign the synced groups to your custom roles. If the groups aren't listed yet, click "Check for updates" in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. This sync covers members as well as groups. Where the admin console shows a preview, review it before you confirm. The preview shows changes to members but not groups.

3. Return to **User provisioning**, turn on **Enable group mappings**, and move to Step 4.

Learn more about **[setting up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**.

---

## Step 4: Configure groups in your Identity Provider and map groups to roles and seat types

1. Create groups in your IdP for each role you want to assign. Unless you're on the single-seat Enterprise plan, create groups for each seat type as well.

  1. While there are no longer naming requirements for these groups, we recommend including something in the group name (e.g., `anthropic-claude-` or `anthropic-console-`) to make them easier to identify.

2. Add users to the groups you created, ensuring at least one user (including yourself) is in a group that will be mapped to an Admin (Console) or Owner (Claude) role.

3. Return to your **Organization and access** settings in Claude or your **Security** settings in Console, and find **User provisioning**.

4. Toggle **Enable group mappings** on (if it’s not already):

  

5. In the **Enable group mappings** section, click “Add” next to each role and select the corresponding group from your IdP in the dropdown.

  1. When using group mappings, you *must* assign all users to a role-based group in order to ensure they’re provisioned an account. Assigning users to seat-tier based groups is optional.

  2. You can map an IdP group to the “Custom” role. Users assigned this role have no default permissions; their access is determined entirely by the custom roles assigned to their groups in Claude. If you use JIT, add these users to groups manually in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)** before they log in, since JIT doesn't sync group memberships from your IdP.

6. **For all plans except single-seat Enterprise:** In the **Assign seat tiers to IdP groups** section (optional), click "Add" next to each seat type and select the corresponding group from your IdP. Users who aren’t in any seat tier group aren’t removed. Existing users keep their current seat type. New users receive the highest seat type that still has an unassigned purchased seat (for example, Premium while unassigned Premium seats remain, then Standard). If no seat is available, new users on self-serve Team plans are added with no seat, and new users on sales-assisted plans and plans purchased through AWS Marketplace aren't added.

  1. **For single-seat Enterprise:** Seat type mapping does not apply. All provisioned users are automatically assigned an Enterprise seat, provided one is available in your organization.

7. Verify all necessary groups are mapped to the appropriate roles and seat types.

8. Click “Save changes.”

  1. **Note:** Microsoft Entra only pushes SCIM changes every 40 minutes, so there may be a delay before changes appear. You can check which users are synced from your IdP by clicking "Manage SCIM" and viewing the Directory. Those users in the Directory will be provisioned to Claude / Console.

**Important:** All users who need access must be assigned to the appropriate groups before you save your group mappings configuration. These users should already be assigned to your Anthropic application in your IdP from when you enabled SSO.

### How the Primary Owner role works with JIT and SCIM

- Your organization's Primary Owner is exempt from SCIM reconciliation. If the Primary Owner account is not present in the IdP directory, or is not a member of any group mapped to a role, it will be skipped when SCIM syncs. With JIT and group mappings, the Primary Owner’s role isn’t changed when they log in, and they aren’t removed if they’re not in any mapped group. The Primary Owner’s membership and role are preserved.

- This exemption applies only to the single Primary Owner role. Owner and Admin roles are **not** exempt and **must** be in a group mapped to a role, or they will be removed when SCIM group mappings are enabled. With JIT and group mappings, they’re removed the next time they log in.

- The Primary Owner role cannot be assigned through group mappings. It can only be transferred manually from **[Organization settings > Members](https://claude.ai/admin-settings/members)**. Set your intended Primary Owner before enabling SCIM or group mappings.

- The Primary Owner is not exempt from SSO sign-in enforcement. SSO enforcement is applied by email domain; if the Primary Owner's email is on an enforced domain, they must authenticate through SSO.

---

## Troubleshooting

### Users assigned correctly and showing in the directory but aren’t being added to the Claude as members?

Verify you have enough seats purchased and available to add members to your org.

1. Check the number of available seats shown in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)** and purchase additional seats if needed (see our guides for **[Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)** and **[Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**).

2. Once you have available seats, go back to the Organization and access page and click “Sync now,” next to **Directory sync (SCIM)**. This will trigger a sync to provision accounts for those users not yet added as members.

### Users aren't being provisioned with the correct role

1. Verify the user is assigned to the correct group in your IdP.

2. Verify the group is mapped to the correct role in your **Organization and access** settings.

3. **For JIT:** The user needs to log out and log back in for role changes to take effect.

4. **For SCIM:** Click "Sync" to prompt an immediate sync, or wait for the automatic sync cycle:

  

### Users mapped to the Custom role can't access anything after logging in

This happens when your provisioning mode is JIT and an IdP group is mapped to the Custom role. JIT assigns the role type but doesn't sync group memberships from your IdP, so these users aren't in any group with a custom role attached and have no permissions.

To fix this, do one of the following:

1. Add the affected users to the appropriate groups manually in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. Learn more about **[managing groups on Enterprise plans](https://support.claude.com/en/articles/13799932)**.

2. Switch your provisioning mode to SCIM directory sync, which syncs groups and their memberships from your IdP. Learn more about **[how SCIM sync works](https://support.claude.com/en/articles/14499648)**.

### I lost Admin/Owner access after enabling group mappings

This happens when the person configuring group mappings isn’t assigned to a group mapped to an Admin or Owner role, causing their permissions to be downgraded to User. Someone who isn’t in any mapped group is removed from the organization instead (with JIT, the next time they log in; with SCIM, at the next sync) and needs to be added again. This doesn’t affect the Primary Owner.

While **Enable group mappings** is on, no one can manually assign the Admin or Owner role. Those roles come only from your identity provider's groups. To fix this, use your identity provider.

In your IdP, assign yourself to a group with the correct prefix that maps to an Admin or Owner role.

- **For JIT:** Log out and log back in to regain access.

- **For SCIM:** Ask another Admin or Owner to click "Sync" in the **Organization and access** settings, or wait for the automatic sync cycle.
---

SOURCE: https://support.claude.com/en/articles/13346720-export-your-organization-s-data

# Export your organization's data

Organization data exports are only available to Team and Enterprise plan Primary Owners and, on Enterprise plans, to users with a **[custom role](https://support.claude.com/en/articles/13930452)** that has the Privacy permission set to "Can manage." Data exports include conversation data and the user data for your organization. Exports list artifacts as links. If your organization uses Claude Meetings (beta), exports can also include meeting summaries, transcripts, and attendee lists, and each user's Claude Meetings settings. Learn more in the **[Claude Meetings in your export](#h_c81f1f77d0)** section below.

Primary Owners and Owners can also let users export their own data. Learn more in the **[Let users export their own data](#h_68f7c2a1e0)** section below.

If you're an individual Claude user on a Free, Pro, Max, or Ultra plan looking to export your data, see **[Export your Claude data](https://support.claude.com/en/articles/9450526)**.

Follow these steps to export your organization's data in Claude on the web or Claude Desktop:

1. Click on your initials in the lower left corner of your account.

2. Go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

3. Click on the "Export Data" button.

Once the export has been processed, you will receive a download link via email.

**Important:** Messages, files, and projects deleted from your account, either manually by individual users or via enterprise retention settings, will not be included in data exports initiated after the deletion. Some Claude Meetings records work differently. Learn more in the **[Claude Meetings in your export](#h_c81f1f77d0)** section below.

On Team plans, exports include members' Claude Duet chats, working notes, and scheduled tasks. This is rolling out on Team plans, so your export might not include them yet. On Enterprise plans, they might not include Claude Duet data yet.

Please note:

- There may be a small delay while the export is generated.

- The email will be sent to the address associated with your account.

- You must be signed in to your account to download your data using this link.

- The download link will expire 24 hours after it's created, and it may work only once, so download the file right away.

- If only a small file called `manifest.json` downloads, open it to find the links to your data. While you're signed in to the same account and organization, open one link at a time and let each file finish downloading.

- If your link expires or won't open, you can request a new one by repeating the export process.

If you're an Enterprise Primary Owner looking to export audit logs, see **[How to access audit logs](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs)**.

**Important:** Data exports don’t include the Word, Excel, PowerPoint, or PDF files that Claude creates. Users can download these files from the chat while they’re available. Enterprise organizations using the Compliance API may also be able to retrieve them. Exports also don’t include security center attestation data.

---

## Artifacts in your export

**Note:** We’re removing artifacts’ saved data from exports. Until this change reaches you, your export may still include it.

Your export includes a list of artifacts with a link to each one. The list can also include details such as title, description, type, dates, view counts, and how many people each artifact is shared with.

The export also includes each shared artifact's Explore status and labels, what your organization features, and hearts users gave, without names. Claude profiles aren't included. They're in each person's own export.

The export doesn’t include artifacts' text, files, saved data, comments, or earlier versions. It also doesn’t include files uploaded to artifacts. The list doesn’t include deleted artifacts or legacy artifacts (made in a chat before September 16, 2026). The text of a legacy artifact is usually in its chat.

To open a link, sign in with an active Claude account that has access to the artifact. A link won’t open if the artifact is no longer available. To keep your own copy, open the artifact, then export or download it, if that’s available. A download or export may not include the artifact’s saved data. Learn more about **[viewing and exporting artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them#h_1403132eb8)**.

A large export may split the list across several ZIP files. Unzip each file into its own folder, because the parts may overwrite each other.

**Important:** The list includes users’ private artifacts, but the links don’t give you access to them. You may not be able to open private artifacts that belong to current or former users.

**Note:** Links don’t open while artifacts are turned off or unavailable for your organization.

---

## Claude Meetings in your export

**Note:** Claude Meetings data is being added to exports gradually. Until all of it reaches your organization, your export may be missing some of the folders described here.

If your organization uses Claude Meetings, your export usually has a `claude_meetings` folder. It holds meeting records, a history of the meetings Claude was scheduled to join, and each user's Claude Meetings settings.

Every file except `organization.json` is named with a user's account ID. To see whose file it is, find the same ID under `uuid` in `users.json`. Users who have left your organization aren't listed there, but any files for them may still be included. Times are in UTC.

A large export may split a file across several ZIP files. Unzip each ZIP file into its own folder, because the parts may overwrite each other.

### Meeting records

Each kind of record has its own folder. A meeting's records are usually in the file of the user who added Claude to the meeting or first opened its meeting page. Entries for one meeting share a `meeting_id`.

- `meeting_details`: One entry per meeting, with its title, summary, platform, how Claude captured it, meeting link, Google Calendar event IDs, start and end times, and status.

- `meeting_attendees`: Each attendee's name, how Claude Meetings learned of them (for example, from the calendar invitation or the call's participant list), when they were first and last seen, and whether they're outside the host's domain.

- `meeting_transcripts`: The transcript, one entry per line, with the time, the speaker's name, and the text. Lines include what people said, chat messages, and Claude's descriptions of shared screens.

- `meeting_page_claude_answers`: What Claude answered on the meeting page while it wasn't in the call, without the questions.

- `meeting_artifacts`: The title, type, and link of each artifact attached to the meeting, such as a doc, a whiteboard, or the meeting's live notes doc. A deleted item stays in this list, with the time it was deleted. This list is separate from the artifact list described above.

For older meetings, your export may also have `meeting_action_items` and `meeting_action_item_drafts` (action items and the Slack messages Claude drafted for them) and `meeting_people_named` (people named in a meeting).

A folder may also have an `organization.json` file, for records with no known owner.

A few things to know:

- The text of a meeting's live notes isn't in this folder, and the `notes` field in `meeting_details` is usually empty. If the meeting has a live notes doc, `meeting_artifacts` usually has its link.

- In text that Claude wrote, such as summaries and Claude's lines in the transcript, a web link that starts with `https://` or a similar prefix is shortened to the site's address or removed. What people said or typed keeps its links.

- Some meetings' records usually aren't included, such as those of a deleted meeting or a meeting whose creator's account was deleted. Their scheduled meeting and session entries may still appear.

- This folder doesn't include what people typed to Claude on the meeting page while Claude wasn't in the call, or requests to access a meeting.

### Scheduled meetings and sessions

The files directly inside `claude_meetings` list each user's scheduled meetings and meeting sessions:

- **Scheduled meetings:** Each time Claude was scheduled to join a meeting. An entry has the meeting's Google Meet code, how Claude was scheduled (for example, from a calendar invitation or the user's auto-join setting), the status, and the meeting's start and end times. If Claude didn't join, the entry may say why. If the status is "sent to the meeting," look for a meeting session entry with the same Meet code and a similar time. It shows whether Claude joined. If someone else had already added Claude, the session entry is in their file.

- **Meeting sessions:** Each time Claude was sent to a meeting. An entry has the meeting's Google Meet code, the status, and the times when Claude was requested, when it joined, and when the session ended.

For a meeting that isn't on Google Meet, the entry names the platform in place of a Meet code.

### Settings

Each user's Claude Meetings settings are in three folders:

- `settings`: The user's Claude Meetings preferences, including when they acknowledged the notice about transcribing meetings and whether Claude can use their connectors in meetings.

- `recurring_meetings`: Their choices for all their meetings and for individual meetings, such as auto-join and sharing.

- `always_add_claude`: Each saved auto-join choice, on or off, for all their meetings or for one meeting or series, with the time it last changed. One more entry may show whether they chose auto-join for any single events.

---

## Let users export their own data

Owners and Primary Owners can let users in your organization export their own chats without exporting the whole organization.

To turn this on:

1. Navigate to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

2. In the “Data management” section, turn on “Allow members to export their own data."

Once the setting is on, users export their data from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)** in Claude on the web or Claude Desktop. Exports aren’t available in Claude for iOS or Claude for Android. Each export covers the user’s own chats and links to artifacts they own. It doesn’t include the contents of uploaded files. It doesn't have a separate Claude Meetings folder yet. Learn more about **[exporting your Claude data](https://support.claude.com/en/articles/9450526)**.

**Note:** Primary Owners don’t see the personal "Export data" button, even when this setting is on. They export the whole organization's data using the steps above.
---

SOURCE: https://support.claude.com/en/articles/13566435-find-and-join-a-team-or-enterprise-organization

# Find and join a Team or Enterprise organization

Organization discovery allows you to find and join your company's existing Team or Enterprise plan organization when you start the sign-up flow with a work email address. Instead of creating a separate personal account, you can request to join—or be added automatically—depending on your organization's configuration.

Organization discovery must be enabled by an Owner or Primary Owner before the capability is available. It’s unavailable for organizations that have **[single sign-on (SSO) enabled](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)**. If your organization uses SSO, your existing provisioning settings remain in effect.

---

## Admin setup

### Enable discoverability

Owners and Primary Owners can manage organization discovery from **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

- **New organizations:**

  - **Team plans:** Discoverability is on by default. Admins see the option during plan onboarding with it pre-selected.

  - **Enterprise plans:** Discoverability is off by default. Owners and Primary Owners will see the option disabled on the Organization and access page.

- **Existing organizations:** Discoverability is off by default. Owners and Primary Owners can turn it on from settings at any time.

To enable discoverability:

1. Log in as an Owner or Primary Owner.

2. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

3. Your organization’s domains are listed at the top of the page.

4. Find the domain you want users to search for and click the toggle under **Discoverable**.

5. Find **New member approval** under **User provisioning** and choose either “Approve automatically” or “Require admin approval.”

### Configure allowed domains

Owners and Primary Owners can specify which email domains are allowed to discover and join the organization by clicking "Add or edit domains" under **Domains** on the Organization and access page. The organization owner’s domain will appear on the **Domains** list automatically, but Owners and Primary Owners can configure additional allowed domains by adding them here, verifying them, and toggling **Discoverable** on. Personal email domains (like Gmail) and domains ending in .edu can't be made discoverable, but owners can still add them as allowed domains so people who use them can be invited by email. Learn more about **[adding allowed email domains](https://support.claude.com/en/articles/13325567-account-management-faqs#h_b54c41c86c)**.

### Choose an approval mode

Owners and Primary Owners select how join requests are handled:

**Approve automatically:** Users are added to the organization’s lowest available seat tier automatically when they ask to join. Billing begins as soon as a user joins. If no seats are available on a self-serve Team or Enterprise plan, a seat is purchased automatically and charged to your organization. On sales-assisted plans and plans purchased through AWS Marketplace, no seat is purchased, and the person's request waits for an admin to review it.

**Require admin approval:** The admin reviews and approves each join request individually. Users aren't added to the organization until the admin approves. Billing begins when the request is approved. If no seats are available, the admin is prompted to purchase one when they click "Approve," or to contact an Owner if they don't have billing access.

This approval mode also applies to invitations sent by existing members of your organization. For additional details, see **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)**.

---

## How to find and join an organization

When someone signs up for Claude with a work email address that matches a discoverable organization, they'll see the option to join during the signup flow. They can choose to join or continue with a personal account.

- If the organization uses **instant approval**, they're added right away.

- If the organization uses **request + approve**, a request is sent to the admin. The requester can choose to continue with a personal account (as long as "Restrict organization creation" is disabled) until the request is approved or denied.

If multiple organizations share the same email domain and are all discoverable, users will see all of them and can choose which one to join. You can be a member of multiple Team or Enterprise organizations at the same time.

---

## Join when you already have a personal Claude account

If you have a Free, Pro, Max, or Ultra account on the same email address as the organization you're joining, you can choose what to do with it:

- **Keep both accounts.** Your personal account stays active, and you switch between it and your organization account from your account menu.

- **Use your organization only.** You choose "Bring what you can" or "Start fresh" (nothing moves). Then your personal account closes and will be deleted, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

Even with "Bring what you can," not everything moves. For example, custom skills, Claude Sheets, and your connected apps don't. Before you choose, review **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

On Team plans, you're prompted when you accept the invite. On Team and Enterprise plans, you can start the migration from **[Settings > Account](https://claude.ai/settings/account)** at any time after joining. Start from your organization account rather than your personal one—if you're signed in to the personal account, switch first by clicking your initials or name in the lower left corner.

---

## Other ways to join an organization

In addition to organization discovery, there are a few other ways to join a Team or Enterprise organization:

- **Invite link:** Your admin may share an invite link that lets you join directly. See **[Join an organization via invite link](https://support.claude.com/en/articles/13776697-join-an-organization-via-invite-link#h_af9f6b7825)**.

  - **Note:** If the invite link has been disabled or regenerated by your admin, it will no longer work. Ask your admin to share a new link.

- **Email invitation:** An admin or existing member of the organization may send you an email invitation to join.

- **Admin invitation:** An admin can add you directly from admin settings. See **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)**.

---

## SSO and organization discovery

Organization discovery is not available for organizations with single sign-on enabled. If your organization uses SSO, the feature doesn't apply—your existing provisioning settings (including any just-in-time provisioning) remain unchanged.

If you'd like to enable organization discovery, SSO must be turned off first.
---

SOURCE: https://support.claude.com/en/articles/13776697-join-an-organization-via-invite-link

# Join an organization via invite link

Admins on Team and Enterprise plans can share an invite link that lets teammates join the organization directly—without requiring individual email invitations.

## For admins: Set up and share an invite link

### Who can manage invite links

Admins and above can generate, copy, disable, and regenerate the invite link for their organization.

### Availability

- **Team plans:** Invite links are enabled by default for new organizations.

- **Enterprise plans (non-SSO):** Invite links are disabled by default. To enable them, Admins can navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, click "Add member," and turn on Invite link in the "By invite link" tab. Owners and Primary Owners can also enable them in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

- **SSO organizations:** Invite links are not available.

### Find and share your invite link

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)** and click "Add member."

2. Select the "By invite link" tab. If the **Invite link** toggle is off, turn it on.

3. Click the button to the right of the link to copy it.

4. Share the link with the teammates you'd like to add—for example, in a Slack channel, email thread, or team wiki.

**Important:** Invite links expire automatically 90 days after creation, so you’ll need to regenerate the link when this happens so prospective members can use it.

### Manage your invite link

| **Action**          | **What it does**                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------- |
| Disable the link    | Immediately invalidates all existing links. No one can join via link until it's re-enabled. |
| Regenerate the link | Creates a new link and immediately invalidates the previous one.                            |

### How seat assignment works

Members who join via link are assigned to the lowest available seat tier. If no seats are available on a self-serve Team or Enterprise plan, a seat is purchased automatically and charged to your organization. On sales-assisted plans and plans purchased through AWS Marketplace, no seat is purchased, and the person's request waits for an admin to review it.

### Security

Invite link joins respect your organization's existing security controls:

- **Allowed domains:** Only users with an email address on your organization's **[allowed domains list](https://support.claude.com/en/articles/13325567-account-management-faqs#h_b54c41c86c)** can join. Anyone else will see an error.

- **Seat limits:** If your organization has reached its seat limit, link joiners aren't added. They see a message that their request was sent to their admin, and an admin can approve it once a seat is free. On self-serve Team plans, the seat limit is the maximum number of seats the plan allows, not the number of seats you've purchased. On sales-assisted plans and plans purchased through AWS Marketplace, it's the number of seats you've purchased. Self-serve Enterprise plans have no seat limit once the plan is purchased.

**Note:** Members who join via invite link are added automatically, regardless of your organization's new member approval setting. Two exceptions: On some plans, people with a university email address (such as .edu or .ac.uk) follow that setting, so they may need admin approval first. And if your organization has reached its seat limit, requests from anyone who uses the link wait for an admin (see "Seat limits"). If you need to review members before they join, share individual email invitations instead of the invite link.

---

## For members: Join via an invite link

1. Click the invite link your admin shared.

2. If you're not already logged in, you'll be prompted to sign up or log in.

3. After authenticating, your email domain will be checked against your organization's allowed domains.

  - If your domain matches, you can proceed to join.

  - If your domain doesn't match, you'll see an error. Contact your admin if you believe this is incorrect.

4. After your domain is verified, you'll be added to the organization automatically and assigned to the lowest available seat tier.

If you're already a member of the organization, you'll be redirected to the chat interface automatically.

If you already have a personal account on the same email address, you can keep both accounts (unless your organization has claimed your account) or close the personal one. See **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

**Note:** If the link has been disabled or regenerated by your admin, it will no longer work. Ask your admin to share a new link.
---

SOURCE: https://support.claude.com/en/articles/13779868-migrate-your-organization-from-team-to-enterprise

# Migrate your organization from Team to Enterprise

When upgrading from a Team plan to an Enterprise plan, we recommend you keep the same Team organization and follow the upgrade path to change it to Enterprise. This will allow you to preserve your data (memberships/roles, conversations, and projects) and some of the settings from your Team plan organization. If you create a brand new Enterprise organization, then you'll need to set up everything from scratch.

There are two ways to upgrade: upgrade using the self-serve flow, or follow the sales-assisted flow if you’re working with an Anthropic account executive on an invoiced or contracted agreement. The steps and timing differ, so use the section that matches your situation.

## What's retained (same organization upgrade)

- All chat history and conversations

- Projects and shared content

- User memberships and roles

## Before you migrate

If you previously set a spend limit on your Team plan, consider increasing it before your go-live date so users aren’t locked out. Once the org-level spend limit is reached, all users lose access immediately until the spend limit is raised or the new month begins.

## Migrate from Team to self-serve Enterprise

You can migrate from a Team plan to a self-serve Enterprise plan by following these steps:

1. Navigate to **[claude.ai/upgrade](https://claude.ai/upgrade)** and click "Get Enterprise plan."

2. When prompted, choose "Upgrade an existing organization" and select your Team plan organization.

3. Add the number of seats needed for all your team members (Enterprise organizations have a 20 seat minimum).

4. Set a per-user spend limit and a starting usage balance for the whole team.

5. Your payment information will be saved from previous Team plan payments, but you can click the pencil icon to change it if needed.

  1. When you migrate from a Team to a self-serve Enterprise plan, we only support credit card payments. After you migrate to a self-serve Enterprise plan, you can choose to use a credit card, debit card, or bank transfer. For more information, see **[Self-serve vs. sales-assisted Enterprise](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan#h_3058c781c5)**.

6. Review your order summary and click "Confirm upgrade."

**Important:** Migrating an organization from Team to Enterprise via this pathway is not reversible. Please ensure that an Enterprise plan is the right fit for your organization before initiating this change.

## Migrate from Team to sales-assisted Enterprise

You can migrate from a Team plan to a sales-assisted Enterprise plan through the Anthropic **[sales team](https://claude.com/contact-sales?utm_source=support&utm_medium=article&utm_content=enterprise-plan_contact-sales_intro)**. If your organization is migrating to a sales-assisted Enterprise plan, review the following before your go-live date:

- **Plan your activation timing:** Work with your account executive to agree on a go-live time before your contract is countersigned. Once your agreement is countersigned, your organization is provisioned on your contracted start date. Activation may not complete until later that day, so plan your internal rollout for the next business morning to avoid disruption mid-workday.

- **Expect a brief disruption at cutover:** Your users won’t be able to access Claude while provisioning is in progress. After the migration is complete, all users, including admins and standard users, should log out and log back in to refresh their session and clear any cached legacy settings.

## Upgrade through AWS Marketplace

The public Claude Enterprise listing on AWS Marketplace doesn't upgrade an existing Team organization. To upgrade through AWS, **[contact sales](https://claude.com/contact-sales)** and ask for a private offer. Not every organization qualifies.

With a private offer, your organization keeps its conversations, projects, members, and permissions. You'll need to turn some settings back on, such as skills.

**Important:** After you accept the private offer, don't click "Set up product" or "Set up your account" in AWS Marketplace. Either one creates a new organization without your Team plan data.

## After you migrate

After your self-serve or sales-assisted migration is complete, we recommend reviewing the following settings.

### Capabilities

Some features that are turned on by default on Team plans may be turned off by default on Enterprise plans, so it's worth checking that your configuration matches your preferences.

Your underlying data is preserved even when a capability is turned off. For example, if your Team plan had skills enabled and members had created custom skills, those skills are not deleted during the migration—they're retained in your organization. When an admin re-enables skills on the Enterprise plan, any previously created custom skills will be available again. The same applies to other default-off capabilities: turning the setting back on restores access to existing content rather than starting from scratch.

The following capabilities are default-off for Enterprise plans:

- Code execution and file creation (only for organizations created before April 3, 2026)

- Explore (in **Organization settings > Artifacts**)

- **Claude Design [standalone]** (in **Organization settings > Claude Design**). Users need it on to move or download projects from the standalone version, which closed on December 14, 2026.

### Per-user spend limits

Go to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)** and review per-user spend limits for all members. Clear or adjust any that are no longer appropriate for your Enterprise plan configuration.

### Seat assignments

During migration, some users may appear as **No seat assigned** rather than being automatically mapped to seat tiers. Admins should verify all users have correct seat assignments after the cutover. Pay attention to your highest-usage members, and note that users without a seat won't have access until an admin corrects their seat assignment.

For detailed guidance, refer to **[Purchase and manage seats on Enterprise plans](https://support.claude.com/en/articles/13393991)**.

### Role-based access controls

After migrating your organization from a Team plan to an Enterprise plan, an Owner or Primary Owner can follow the instructions to configure custom roles, groups, and group spend limits: **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**.

Read more about groups, group spend limits, and custom roles:

- **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**

- **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**

---

## Additional information

### SSO and identity setup timeline

- **Domain verification (DNS):** Allow 24–48 hours for DNS changes to propagate globally, though many changes take effect within 10 minutes.

- **SCIM provisioning sync:** Microsoft Entra ID pushes changes approximately every 40 minutes. Okta syncs more frequently.

For detailed setup instructions, refer to **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885)** and **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195).**

**Note:** Turning on SSO doesn't log anyone out. If you turn on **Require SSO for Claude**, it applies the next time each user logs in.

### Billing and usage configuration

For usage-based Enterprise plans, usage is billed based on actual consumption. For more detailed information, refer to **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

If you had purchased usage credits for your Team plan, any unused balance will roll over and become available on your new usage-based Enterprise plan.

**Note:** Enterprise plans aren’t eligible for monthly API credits. If your team has claimed them, new credits stop when you migrate. Credits you already have stay usable until they expire.

### Provisioning process

On the start date, you'll be provisioned and able to use the new features by the end of the day. After initial setup, Owners and Primary Owners can self-serve additional seats by navigating to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)** and clicking "Manage" under **Total seats**.

---

## Helpful resources

- **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**

- **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**

- **[Purchase and manage seats on Enterprise plans](https://support.claude.com/en/articles/13393991-purchase-and-manage-seats-on-enterprise-plans)**

- **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans)**

- **[Enterprise billing information](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

- **[Use Claude Code with your Team or Enterprise plan](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan)**
---

SOURCE: https://support.claude.com/en/articles/13837433-manage-plugins-for-your-organization

# Manage plugins for your organization

Plugin marketplaces let Team and Enterprise plan owners distribute curated plugins to everyone in their organization. You create a marketplace, add plugins to it, and control exactly which plugins your team members can see and use. Plugins you distribute appear in chat (on the web and the Chat tab in Claude Desktop), in Claude Cowork, and in Claude Code sessions where members sign in with the same Claude account.

Owners and Primary Owners of Team and Enterprise plans can manage organization plugins in **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)**. On Enterprise plans, members with a custom role that includes managing the organization's libraries can too.

**Requirements:** To use plugin marketplaces, turn on **Plugins and skills** (previously **Skills**) for your organization. To use plugins in chat, also turn on **Cloud code execution and file creation**. Cowork doesn't need to be on, including in organizations that use **Chat and Cowork unified**. It's only needed to use plugins in separate Cowork tasks.

For a reference version of these controls, see **[Manage plugins for your organization](https://code.claude.com/docs/en/plugins/org)** in the Claude Code docs.

**Note:** Turning off Skills for your organization also stops skills and plugins from syncing to Claude Code, and removes the ones that already synced there. Turning off Cowork doesn't affect the sync to Claude Code. To keep skills and plugins in Claude but stop only the sync, set `syncClaudeAiSkills` and `syncClaudeAiPlugins` to `false` in Claude Code managed settings. Learn more about **[Claude Code admin setup](https://code.claude.com/docs/en/setup#advanced-setup)**.

**Note:** Marketplaces are how owners distribute plugins to their organization. Users can also share a plugin they built with specific colleagues or groups, or submit it to be published to your organization's library. Sharing and publishing are controlled by the settings in **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** in the “Policy” tab, and plugin submissions are reviewed there on the "Requests" tab. Learn more about **[using plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)** and **[letting users publish skills and plugins to your organization](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization#h_1abc45a27c)**[.](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization#h_1abc45a27c)

---

## See what's in your organization

The “Inventory” tab lists every skill and plugin your organization governs, including the ones users created for themselves. Skills and plugins now live on the same page, so you don't need to switch between settings.

For each item, the table shows its source, version, capabilities, audience, and how many people used it in the last 30 days.

To find an item, search by name or use the filters:

- **Source:** Your organization, Organization library, or a specific marketplace

- **Audience:** Who can use the item

- **Type:** Skills or plugins

Skills your organization manages appear under **Organization library**. You manage plugin marketplaces in the **Marketplaces** tab.

To act on an item, click the menu button at the end of its row. You can view details and files, see version history, and change default and group access.

For skills and plugins that users created, the Inventory tab shows metadata and sharing status. It doesn't show the files themselves.

---

## Use Anthropic-built marketplaces

Anthropic provides built-in marketplaces of plugins for different functions, such as legal and finance. A Knowledge Work marketplace is added to your organization by default.

To add an Anthropic-built marketplace:

1. Go to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the “Marketplaces” tab.

2. Click “Add,” then select “Add marketplace.”

3. Select "Browse Anthropic sources."

4. Click "Add" on each one you want to appear for everyone in your organization.

To remove the Knowledge Work marketplace if it isn't relevant to your teams:

1. Go to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the “Marketplaces” tab.

2. Find **Knowledge Work**.

3. Click the menu button in the upper right corner.

4. Select "Remove."

Anthropic-built marketplaces show readable names, like "Knowledge Work," instead of the underlying repository slug.

---

## Create your own marketplace

Beyond the Anthropic-built marketplaces, you can create your own. There are two ways to add plugins to a marketplace you create:

- **Manual upload:** Upload individual plugin ZIP files through the admin UI. Best for quick iteration, one-off tools, or teams that don't keep plugins in a Git repository.

- **Repository syncing:** Connect a private GitHub or GitLab repository and Claude syncs plugins from it. Best when multiple developers collaborate on plugins or you want version-controlled updates.

You can use both approaches in parallel. For example, run a GitHub-synced marketplace for your core plugins and a separate manual marketplace for ad-hoc tools.

### Set up a manual marketplace

1. Go to[https://claude.ai/admin-settings/plugins](https://claude.ai/admin-settings/plugins)**[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)**.

2. Click “Add,” then select “Upload a plugin.”

3. If this is your first time setting up a marketplace, "Upload to a new marketplace" is auto-selected. You'll be able to choose "Add to an existing marketplace" when uploading plugins later.

4. Enter a name for your marketplace.

5. Either drag your files in, or click the upload prompt and select your file. The file must be a valid .zip under 200 MB.

6. Repeat for each plugin you want to add.

7. Click "Upload" to add your plugins to a new marketplace.

If you upload a plugin with the same name as an existing one, it's saved as a new version. You don't need to delete the old one first, and earlier versions aren't deleted. See **[Update and remove plugins](#h_e557580d6c)**.

### Set up a GitHub-synced marketplace

GitHub syncing lets you manage plugins as code in a repository. When you push changes, you can trigger a sync to update your marketplace, either manually or automatically.

**Prepare your repository**

You can connect a repo hosted on github.com or on your organization's GitHub Enterprise host. On github.com, your repository must be **private or internal**—public repos aren't allowed for organization marketplaces. To sync from GitLab, see **[Set up a GitLab-synced marketplace](#h_6be3dfbfbc)**.

GitHub-synced marketplaces support a narrower set of `source` types in `marketplace.json` than Claude Code does. Relative paths to plugin folders inside the marketplace repository (for example, `"source": "./plugins/my-plugin"`) are fully supported, and are the simplest option. The `github`, `url`, and `git-subdir` source types are also supported. The `npm`, `archive`, and `command` source types are not supported.

A plugin source can be private in three cases:

- A github.com source that shares your marketplace repository's owner, which organization sync fetches through the Claude GitHub App. If that owner is a personal GitHub account and the marketplace was added on or after December 10, 2026, the source must also be in the marketplace repository itself.

- A source on your organization's GitHub Enterprise host with your organization's GitHub Enterprise App installed on that repository.

- A url or git-subdir source on the same GitLab host as your marketplace repository. On gitlab.com, the source must also be under the same top-level group or user namespace as the marketplace repository.

Every other source is fetched without credentials, so it must be a public repository on github.com, gitlab.com, or bitbucket.org. Sources on any other host are rejected.

If your plugin code lives in a private repository that doesn't meet the criteria above, copy those plugin folders into the marketplace repository and change each plugin's source to a relative path (a git subtree or a CI step that vendors the files works well).

For details on plugin structure and formatting, see the **[plugin manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference)**.

Additional resources:

- **[Create a marketplace](https://code.claude.com/docs/en/plugins/create-marketplace)**

- **[Create a plugin](https://code.claude.com/docs/en/plugins/create)**

- **[Creating a new GitHub repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)**

**Connect the repository**

1. Make sure **Plugins and skills** (previously **Skills**) is on for your organization. To use plugins in chat, **Cloud code execution and file creation** must be on too.

2. Go to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the “Marketplaces” tab.

3. Click “Add plugins,” then select “Sync from GitHub.”

4. Enter the repository in `owner/repo` format (for example, `acme-corp/claude-plugins`).

Your personal GitHub token is verified to confirm you have access, then Cowork uses its GitHub App installation token for sync operations.

**Can't see your repo?** Make sure the Claude GitHub App is installed in that repository.

**How syncing works**

An initial sync runs automatically when you connect a repository. In the GitHub creation flow, you can also turn off "Sync automatically," which is on by default. With it on, a sync runs when a pull request is merged into the branch the marketplace follows, or when someone pushes to that branch directly.

The person turning automatic sync on or off must have admin-level access to that repository on GitHub. This is checked through their personal GitHub connection, which is separate from the Claude GitHub App installation. Without admin access, the page shows "Cannot access repository. Ensure the repository exists and the Claude GitHub App is installed," even when the App is installed correctly and manual updates work.

The Claude GitHub App's **Webhooks (Read & Write)** permission must also be approved on the installation. On installations created before this permission was introduced, GitHub shows a "Claude is requesting updated permissions" prompt that a repository or organization admin needs to approve.

Once enabled, automatic sync for a GitHub repository runs whenever a pull request is merged into the repository's default branch, with or without a plugin version bump. A direct push to the default branch also triggers a sync once the repository's webhook is set up. If the marketplace still offers "Configure webhook," the webhook isn't set up yet. Changes pushed to other branches don't trigger a sync. You can always trigger a sync manually by clicking "Re-sync" on the marketplace.

During a sync, Cowork compares the latest commit in your repo against the last-synced commit. If nothing has changed, the sync is skipped. If there are changes, Cowork reads the manifest, validates each plugin, and updates the plugins in the marketplace to match the current state of the repo. Most syncs finish within 30 minutes. Larger ones can take longer and continue automatically.

**Important:** If a sync fails, members keep the last synced version of each plugin. Check the failure message, fix the repo, and re-sync.

### Set up a GitLab-synced marketplace

You can sync an organization marketplace from a repository on gitlab.com or on a self-managed GitLab instance. For supported plugin source types and which sources can be private, see **Prepare your repository** above.

GitLab support is in beta and applies to plugin marketplace sync only. Claude Code cloud sessions don't support GitLab repositories yet.

**Before you start**

- **Role.** You need the Owner or Primary Owner role to add a GitLab configuration.

- **Project visibility.** On gitlab.com, the marketplace project must be private or internal. On a self-managed instance, any visibility works.

- **Access token.** Create a GitLab access token for Claude to read the marketplace project and any plugin source projects on the same host. Personal, group, and project access tokens all work. The token's user needs at least the Reporter role on those projects.

  - Legacy (scoped) token: at least the `read_api` scope.

  - Fine-grained personal access token: the Project: Read, Branch: Read, and Repository: Read permissions.

  - Optional, for automatic webhook setup (step 3): the Maintainer role on the marketplace project plus the `api` scope (legacy) or the Webhook: Create and Delete permission (fine-grained). Without these, you add the webhook by hand once (step 4).

- **Self-managed instances only.**

  - The instance's hostname must resolve to a public IP address, and the instance must accept HTTPS connections from **[Anthropic's outbound IP addresses](https://platform.claude.com/docs/en/api/ip-addresses#outbound-ip-addresses)**.

  - If a private certificate authority issued its TLS certificate, have the CA certificate (PEM) ready.

  - Webhook deliveries for automatic sync come from your instance to api.anthropic.com, so the instance must be able to make outbound HTTPS requests to that host.

**Step 1: Add a GitLab configuration**

To add a GitLab configuration:

1. Go to **[Organization settings > Git providers](https://claude.ai/admin-settings/source-control)**.

2. Find **GitLab** and click "Connect." If your organization already has a GitLab instance, click "Add instance."

3. Enter a display name, the hostname (gitlab.com, or your instance's hostname such as gitlab.example.com), the access token, and, for a self-managed instance with a private CA, the CA certificate.

4. Click "Add configuration." Claude runs a connection test right away and shows the results in a **GitLab connection test** dialog.

5. (Optional) To check that the token can read your marketplace project, enter its path (for example, `platform/claude-plugins`) under **Project path** and click "Test sync access."

You can re-run the test at any time from the configuration's menu with **Test connection**. The hostname can't be changed later. If it changes, delete the configuration and add a new one.

**Step 2: Add the marketplace**

To add the marketplace:

1. Go to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the "Marketplaces" tab.

2. Click "Add," then select "Sync from GitLab."

3. In **GitLab repository URL**, enter the project's HTTPS URL, for example `https://gitlab.example.com/platform/claude-plugins`. Projects in nested subgroups work.

4. Leave **Sync automatically** on if you want pushes to trigger a sync (see **Step 3**).

5. Choose the **Default access** for the plugins the marketplace contains.

6. Click "Create."

Claude reads the project's default branch and validates the marketplace file before creating the marketplace, which is named after the project path.

**Step 3: Automatic sync**

With **Sync automatically** on, every push to the project's default branch triggers a sync through a webhook on the GitLab project. If your token can manage webhooks (see **Before you start**), Claude creates the webhook for you and there's nothing else to do.

You can turn **Sync automatically** on or off later from the marketplace's menu. Turning it on sets up the webhook the same way.

**Step 4: If Claude can't create the webhook**

If the token can't manage webhooks, Claude shows a **Finish webhook setup in GitLab** message on screen with a **Webhook URL** and a token. The token is shown only once, so finish this step before closing the message.

1. In your GitLab project, open **Settings > Webhooks** and add a new webhook with the URL from the message.

2. Paste the token into the field.

  1. If the message shows a **Secret token**, paste it into GitLab's Secret token field.

  2. If the message shows a **Signing token** (gitlab.com and self-managed versions 19.1 or later), select "Generate signing token" in GitLab and replace the generated value with the one from Claude.

3. Enable **Push events** and save.

4. (Optional) Use **Test > Push events** on the new webhook in GitLab and confirm it reports HTTP 200.

If you lose the token, open **Configure webhook** from the marketplace's menu, click "Remove webhook," then "Enable webhook" to get a new one. The old token will stop working.

### Choose between manual upload and repository sync

| **Scenario**                                         | **Recommended approach** |
| ---------------------------------------------------- | ------------------------ |
| Plugins are maintained in version control with CI/CD | GitHub or GitLab sync    |
| Multiple developers collaborate on plugins           | GitHub or GitLab sync    |
| You want automatic update propagation                | GitHub or GitLab sync    |
| Quick prototyping or one-off tools                   | Manual upload            |
| Plugins built by non-engineering teams               | Manual upload            |
| Environments without GitHub or GitLab access         | Manual upload            |
| Testing a plugin before adding it to a synced repo   | Manual upload            |

---

## Control plugin distribution

Once your marketplace has plugins, you control how they're distributed using installation preferences. For each plugin, you can set one of four options:

| **Preference**       | **What it does**                                                            | **What members see**                                                                                                                                                                                                               |
| -------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Installed by default | Pre-installs the plugin for all org members                                 | The plugin appears in their list without any action. Members can turn it off if they choose.                                                                                                                                       |
| Available to install | Listed on the **Discover** tab                                              | Users see it on the **Discover** tab and can add it themselves.                                                                                                                                                                    |
| Not available        | Hidden entirely                                                             | Users can't see or add the plugin. Useful for staging or deprecating plugins.                                                                                                                                                      |
| Required             | Pre-installs the plugin for all org members without the option to remove it | The plugin appears in their list without any action, marked "This plugin is required by your organization." Users can't turn it off or remove it. It also stays on in Claude Code sessions that sync the member's account plugins. |

These settings apply to the whole plugin, not to one version. When you change a plugin from "Not available" to another setting, or give more groups access, the members who gain access can also open its earlier versions, including versions added while it was hidden.

**Important:** Plugins set to "Installed by default" or "Required" also install in Claude Code for users who sign in with their Claude account. In Claude Code, the plugin's hooks, sub-agents, and MCP servers run on the user's computer, and a "Required" plugin can't be disabled there. Review a plugin's hooks before you set it to "Required." Learn more about **[synced plugins](https://code.claude.com/docs/en/plugins-reference#synced-plugins)** in the Claude Code docs.

### Set preferences

1. In **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)**, click the “Inventory” tab.

2. Find the plugin and click the menu button at the end of its row.

3. Click “Default access,” then select an option under **Install**.

4. Changes take effect on each member's next session or plugin refresh.

### What members experience

Members browse available plugins on the **Discover** tab in **Customize > Plugins**. Plugins you set to "Installed by default" or "Required" appear in their list automatically. Plugins you set to "Available to install" show up on **Discover** for members to add themselves.

Members can't edit organization-managed plugins, which prevents conflicting changes to shared tooling.

---

## Customize plugin access by group

Enterprise admins can override a plugin's organization-wide installation preference for specific groups. For example, you can auto-install a plugin for the Engineering group, make it available for Legal to install on their own, and hide it from everyone else.

Group-level plugin access is available on Enterprise plans. You set it on the same **Organization settings > Plugins & skills** page, which requires an Owner or a custom role that includes managing the organization's libraries.

### How group overrides work

Each plugin in your marketplace has an organization-wide installation preference (Installed by default, Available to install, Required, or Not available). By default, every group inherits that organization-wide setting.

When you set a group-level override for a plugin, it replaces the org-wide setting for members of that group. The resolution order is: group setting, then org-wide setting, then marketplace default.

### Set plugin access for a group

1. In[https://claude.ai/admin-settings/plugins](https://claude.ai/admin-settings/plugins)**[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)**[,](https://claude.ai/admin-settings/skills)click the “Inventory” tab.

2. Find the plugin you want to customize and click the menu button at the end of its row.

3. Click “Group access…”.

4. Click “Add groups” next to **Install targeting**.

5. Select the group and choose one of the installation preferences listed above.

Both manually created groups and SCIM-provisioned groups from your identity provider appear in the group picker and work the same way.

### What happens when a member is in multiple groups

If a member belongs to two or more groups with different settings for the same plugin, the **most permissive** setting applies. The order from most to least permissive is: Required > Installed by default > Available to install > Not available.

For example, if Group A sets a plugin to "Not available" and Group B sets it to "Installed by default," a member in both groups gets the plugin installed by default.

**Note:** This differs from how group spend limits resolve. Spend limits apply either the highest or lowest group value depending on your **When members have more than one limit** setting (previously **Member limit from groups**). Plugin access applies the most permissive value, because groups here are meant to enable access for teams that need a tool, not to act as a security boundary. If you need to hard-block a plugin, set its org-wide preference to "Not available" and only grant access to the groups that should have it.

### What happens when a group is deleted

If a group is removed (for example, deleted from your identity provider), its overrides are removed from every plugin. People who were in the group go back to the org-wide setting, unless another of their groups has its own.

### Do group settings persist across marketplace re-syncs?

Yes. Group-level overrides persist when you re-sync a GitHub- or GitLab-connected marketplace. They're kept even when a sync removes the plugin, and they apply again if a plugin with the same name is later added to that marketplace.

---

## Restrict which marketplaces users can add

An Owner or Primary Owner can limit which plugin marketplaces people in your organization can add, using an allow list, a block list, or both. You set these lists in Claude Code managed settings, but they also apply in Claude and Claude Cowork.

To set an allow list or block list:

1. Go to **[Organization settings > Claude Code](https://claude.ai/admin-settings/claude-code)**.

2. Find **Managed settings**.

3. Click “Manage.”

4. Add strictKnownMarketplaces (an allow list), blockedMarketplaces (a block list), or both to the JSON.

5. Click “Add settings” or “Update settings.”

Enter your GitHub organization name exactly as GitHub shows it, because allow list matching is case-sensitive. If a source is on both lists, it’s blocked.

Once the lists are set, Claude checks them whenever someone in your organization adds a marketplace from a Git repository in Claude, Claude Desktop, or Cowork. This covers marketplaces users add for themselves in Customize and marketplaces added for the whole organization in **Organization settings > Plugins & skills**. Claude refuses any repository the lists don’t permit, except Anthropic-built marketplaces.

Keep in mind:

- Set the lists in Organization settings. A managed-settings.json file or MDM policy deployed to computers applies only to Claude Code on those computers.

- Existing marketplaces aren’t re-checked. Marketplaces added before you set the lists stay until someone removes them.

- Uploaded plugins aren’t checked. To stop users from uploading plugin files, turn off **User-created skills** in **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** on the “Policy” tab.

For every source type the lists accept, see **[Restrict what users can install](https://code.claude.com/docs/en/plugins/org#restrict-what-users-can-install)** in the Claude Code docs.

---

## Update and remove plugins

### Manual marketplaces

To update a plugin, upload a new ZIP file with the same plugin name. It's saved as a new version. Members get it automatically, unless it hasn't passed your organization's security scan or someone already chose a specific version. Plugin names are the unique identifier, so uploading `legal` always updates `legal`.

**Important:** Uploading a new version doesn't delete the earlier ones. Members who can see the plugin can still open them and read their files. To take something out of every version, see **[Remove a file or sensitive information from all versions](#h_2526c8c07a)**.

To change which version members get, open the plugin's version history and select "Revert to this version" or "Make this the current version." Neither one deletes anything, and you can't delete a single version. After you revert, members stay on the earlier version until you make another one current, even if you upload a new version.

To remove a plugin, delete it from your marketplace in **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** under the “Inventory” tab.

### GitHub-synced marketplaces

Push your changes to the connected repository, then go to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the “Marketplaces” tab, find your marketplace, and click "Update" to trigger a sync. Each sync updates the plugins to match the current state of the repo. A changed plugin is saved as a new version, and earlier versions stay in its version history. If an owner has enabled "Sync automatically" for the marketplace, a sync also runs whenever a pull request is merged into the repository's default branch. With "Sync automatically" on, a direct push to that branch also triggers a sync once the repository's webhook is set up.

For GitLab-synced marketplaces, see **[Set up a GitLab-synced marketplace](#h_6be3dfbfbc)**.

To remove a plugin, remove its entry from `marketplace.json` and trigger a sync. If it's the only plugin in the marketplace, the sync removes nothing. See **[Remove a file or sensitive information from all versions](#h_2526c8c07a)**.

### Remove a file or sensitive information from all versions

Uploading a fix or reverting doesn't remove a file, because every version is kept. To remove it, delete the plugin and add it again. If it contained a password or key, change that first, since people may already have a copy.

To replace a plugin in a manual marketplace:

1. In **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)**, delete the plugin from the "Inventory" tab.

2. Upload the fixed plugin.

3. Set its access again. Until you do, it uses the marketplace's default access.

To replace a plugin in a synced marketplace:

1. Remove the plugin's entry from `marketplace.json` and sync.

2. Check that it's gone from the "Inventory" tab.

3. Add the fixed plugin back and sync again.

If it's the only plugin in the marketplace, select "Delete source" instead, then connect the fixed repository and set access again.

If you can't delete it yet, set it to "Not available" for everyone, including groups with their own setting. This hides it from members but doesn't delete anything.

---

## Limits

| **Limit**                                           | **Value**                                             | **Notes**                                                                                                                                                                                                                                                                                               |
| --------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Max plugin ZIP size (upload)                        | 200 MB                                                | Enforced both client-side and server-side                                                                                                                                                                                                                                                               |
| Max plugins per marketplace (manual)                | 1000                                                  | Per marketplace                                                                                                                                                                                                                                                                                         |
| Max plugins per marketplace (GitHub or GitLab sync) | 5000                                                  | Per marketplace                                                                                                                                                                                                                                                                                         |
| Max plugin name length                              | 64 characters                                         | Must use lowercase words separated by hyphens                                                                                                                                                                                                                                                           |
| Synced repository visibility                        | Private or internal only on github.com and gitlab.com | Hosted on github.com, GitHub Enterprise Server, gitlab.com, or a self-managed GitLab instance. GitLab hosts (including gitlab.com) require a GitLab configuration in **[Organization settings > Git providers](https://claude.ai/admin-settings/source-control)**.
​
Public repos aren't supported. |

---

## Naming rules

Plugin names must use **lowercase words separated by hyphens** (for example, `deployment-tools`, not `Deployment Tools`). The following marketplace names are reserved and can't be used:

- `claude-code-marketplace`

- `claude-code-plugins`

- `claude-plugins-official`

- `anthropic-marketplace`

- `anthropic-plugins`

- `agent-skills`

- `life-sciences`

Names that impersonate official Anthropic marketplaces are also blocked.

**Note:** Plugin authors can set a `displayName` so a plugin shows a readable name in the catalog instead of its slug. If an author doesn't set one, the plugin shows its slug (for example, `deployment-tools`).

---

## Troubleshooting

### Upload rejected

Common causes: the file exceeds 200 MB, it isn't a valid ZIP file, or the marketplace has reached the 1000-plugin limit. Check the file size and format, and remove unused plugins if you're at capacity. If skill and plugin scanning is on, a plugin can also be rejected because it was flagged for malicious content. Review the reason, fix the issue, and upload the plugin again.

### Plugin not appearing for members

Check the plugin's installation preference in your marketplace settings. If it's set to **Not available**, members won't see it. Also confirm that **Plugins and skills** (previously **Skills**) is on for your organization. If the plugin is missing only in chat, check that **Cloud code execution and file creation** is on too.

### Updated plugin not reflecting for members

Changes take effect on each member's next session or plugin refresh. In Claude Code, users get the change the next time they start Claude Code. If the update still isn't showing, confirm the upload succeeded by checking the plugin version in your marketplace.

### GitHub sync fails with a content error

One or more plugins in your repo is likely formatted incorrectly. Fix the formatting issue, push the update to GitHub, and trigger the sync again. For plugin structure requirements, see the **[plugin manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference)**.

### Sync fails with "External plugin source type is not supported. Supported types: git-subdir, github, url" or plugins are skipped with "Repository not found on gitlab.com. Check the URL and make sure the repository is public."

One or more plugin entries in your `marketplace.json` use a `source` that points outside the connected repository (a `github`, `url`, or `git-subdir` source), and organization sync can't fetch it. A private source only works in three cases: a github.com repository shares your marketplace repository's owner, a repository on your organization's GitHub Enterprise host with your GitHub Enterprise App installed on it, or a url or git-subdir source on the same GitLab host as your marketplace repository (on gitlab.com, also under the same top-level group or user namespace). If your marketplace is on a personal GitHub account and was added on or after December 10, 2026, a private github.com source must also be in the marketplace repository itself. Otherwise, the plugin is skipped with an error that begins "This plugin is in a private repository of a personal GitHub account."

For any other private source, move the plugin folders into the marketplace repository and change each entry's `source` to a relative path (for example, `"./plugins/my-plugin"`), then push and re-sync. Alternatively, upload the affected plugins individually via **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** Click “Add,” “Upload a plugin,” then select "Add to an existing marketplace." Plugins uploaded through a member's own Customize menu are installed only for that member and aren't distributed to your organization, although members can share plugins with specific colleagues or groups if sharing is turned on.

### Can't see a GitHub repo when connecting

Make sure the Claude GitHub App is installed in that repository. Your personal GitHub token is checked first to confirm access, but the sync itself uses the GitHub App installation token.

### "Cannot access repository" when turning on "Sync automatically"

If manual updates work but turning on "Sync automatically" shows "Cannot access repository. Ensure the repository exists and the Claude GitHub App is installed," there are two likely causes:

- **You don't have admin access to the repository.** Turning on automatic sync creates a webhook, which requires admin-level access to the repo through your personal GitHub connection. Ask a repository admin to enable the toggle, or have your GitHub access upgraded.

- **The Claude GitHub App's Webhooks permission hasn't been approved.** On older installations, GitHub shows a "Claude is requesting updated permissions" prompt. A repository or organization admin needs to approve the **Webhooks (Read & Write)** permission on the installation.

### "No GitLab instance is configured for your organization yet. Add one in Organization settings > Git providers, then come back here" when adding a marketplace

If you see this message when adding a marketplace in GitLab, make sure you’ve added the GitLab configuration first. See **Step 1: Add a GitLab configuration** under **[Set up a GitLab-synced marketplace](#h_6be3dfbfbc)**.

### "This URL isn’t on a configured GitLab instance"

Make sure the URL's hostname matches a configured GitLab hostname exactly.

### Adding a gitlab.com project fails with "Failed to create marketplace. Try again."

Check that the project's visibility is private or internal. Public gitlab.com projects can't be used as organization marketplaces.

### The connection test fails at Reach host (for example "The hostname couldn’t be resolved," "The connection was refused," or "GitLab didn’t respond in time"), or adding a marketplace on a self-managed instance fails with a generic error

Confirm the instance is reachable from the public internet over HTTPS and that Anthropic's outbound IP addresses are allowed through your firewall. "A secure connection couldn’t be established" usually means the CA certificate is missing or wrong.

### Errors that start with "Authentication to … failed" or "Access denied"

The token is expired, revoked, or missing a scope or role listed in the **Before you start** section under **[Set up a GitLab-synced marketplace](#h_6be3dfbfbc)**. Create a new token and paste it into the configuration (**Edit > Access token**).
---

SOURCE: https://support.claude.com/en/articles/13917829-microsoft-entra-id-sso-scim-email-mismatch

# Microsoft Entra ID SSO/SCIM email mismatch

Claude uses email as the primary identifier to match SSO logins to provisioned seats. In Microsoft Entra ID, SCIM provisioning and SSO authentication are configured in *separate places* and can pull email from different user attributes—causing a mismatch that blocks access. This guide walks through how to identify the problem, fix the attribute mapping, and clean up any side effects.

**Applies to:** Enterprise plans and Console organizations using SCIM provisioning. Team plans don't have SCIM provisioning, so this mismatch scenario doesn't apply — see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)** for what's available on each plan.

---

## Symptoms

People may experience one or more of the following when attempting to access your organization via SSO:

- **"Account creation is blocked"** — The person authenticates via SSO but Claude cannot find a matching provisioned account. If organization creation is restricted (recommended), the person is blocked entirely.

- **Landing on a free personal account** — If organization creation is not restricted, the person bypasses your organization and creates or lands on a free personal account.

- **"Check which account you're signed in to" mismatch** — The SSO callback shows a different email than the one the person entered at login.

- **Claude Code authentication failure** — The Claude Code CLI shows an email mismatch error during the authentication flow.

---

## How this happens

Microsoft Entra ID user accounts have multiple email-like attributes that can hold *different values*. SCIM provisioning and SSO authentication are configured in separate admin areas and each can pull from a different attribute:

| **Entra attribute** | **Typical value**                                   | **Commonly used by**            |
| ------------------- | --------------------------------------------------- | ------------------------------- |
| `userPrincipalName` | `testuser1@example.com` (may be employee ID format) | Default SCIM userName mapping   |
| `mail`              | `test.user.one@example.com` (standard email)        | OIDC / SAML email claim         |
| `proxyAddresses`    | `SMTP:test.user.one@example.com`                    | Exchange / M365 primary address |
| `otherMails`        | May contain aliases or secondary addresses          | Alternative contact emails      |

The mismatch occurs when SCIM pulls email from one attribute while SSO sends the email from another. Even a subtle difference blocks access—Claude requires an **exact string match**.

**Common confusion:** Entra has two separate admin areas. The **SCIM provisioning app** lives under **Enterprise applications** (Microsoft's term for integrated apps—unrelated to your Claude plan). The **SSO/OIDC app** lives under **App registrations**. IT admins frequently navigate to the wrong location.

---

## Diagnostic steps

### Step 1 — Confirm the mismatch

1. **Check the SCIM email:** In Entra Admin Center → **Enterprise applications → [Claude SCIM app] → Provisioning → Provisioning logs**, find a recently provisioned person and inspect **Modified attributes**. The value mapped to emails[type eq "work"].value is what SCIM sent to Claude.

2. **Check the SSO email:** In **Enterprise applications → [Claude app] → Single sign-on → Attributes & Claims**, find the email claim. For OIDC apps, check **App registrations → [Claude app] → Token configuration**.

3. If the two source attributes point to **different fields**, you've confirmed the mismatch.

### Step 2 — Identify the scope

- If **most or all** provisioned people share the same format mismatch, this is a **systemic attribute mapping problem**. The fix is in the SCIM attribute mapping config.

- If only **one or two people** are affected, check their user profile directly in Entra.

### Step 3 — Check the OIDC token claims (OIDC apps only)

1. In Entra Admin Center, go to **App registrations** (not Enterprise applications).

2. Find the Claude OIDC app and click "Token configuration."

3. Check the email optional claim.

4. Cross-reference with your SCIM attribute mapping to confirm whether they match.

---

## Resolution

### Fix the SCIM attribute mapping

Navigate to the **SCIM provisioning app** — not the SSO/OIDC app:

1. Go to **Entra Admin Center → Enterprise applications**.

2. Search for the Claude SCIM app. Look for the app with a **Provisioning** section.

3. Click **Provisioning → Edit provisioning → Attribute mappings**.

4. Find the row where the SCIM attribute is emails[type eq "work"].value. Click it to edit.

5. Change the **Source attribute** to match what SSO sends — typically mail.

6. Also check the userName mapping and update if needed.

7. Click "Save."

### Trigger a full provisioning sync

**Full sync required — incremental won't work.** You must trigger a **full restart** of the provisioning cycle.

1. Go to the **Provisioning** overview page.

2. Click **Restart provisioning**.

3. Wait for the sync to complete.

4. Verify in provisioning logs that emails have updated to the correct format.

---

## Post-fix cleanup

After correcting the attribute mapping and completing the full sync:

- **Rogue free accounts:** If organization creation wasn't restricted before the fix, some people may have created free personal Claude accounts. Contact **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** for removal.

- **Ghost accounts (wrong-email seats):** The originally provisioned accounts with the incorrect email may still exist in your organization, occupying seats that can never be used. Contact our Support team to deprovision these.

- **Seat availability:** If ghost accounts are occupying all contracted seats, new logins will fail with an out-of-seats error even after the mapping is fixed.

- **Re-adding affected people:** After ghost accounts are removed, people with the corrected email may need to be re-invited or re-provisioned.

- **Prevent future occurrences:** Enable "Restrict organization creation" in your organization's Identity and access settings.

---

## Verification

1. Check a sample of provisioned people—confirm their email in the provisioning log matches the email format that SSO sends.

2. Ask an affected person to clear browser cookies for claude.ai, then log in via SSO. They should land directly in your organization's workspace.

3. Confirm people aren't creating free accounts—with organization creation restricted, blocked people see a clear error instead of landing on a personal account.

4. If Claude Code was affected, have the person re-run `claude auth login --sso` (or, for a Console organization, `claude auth login --console --sso`) and confirm the email matches their provisioned seat.

---

## Common issues

| **Issue**                                                      | **Solution**                                                                                                                                                                           |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SCIM mapping updated but SSO claim not checked (or vice versa) | Both must be updated. SCIM under **Enterprise applications → Provisioning**; SSO claims under **Single sign-on → Attributes & Claims** or **App registrations → Token configuration**. |
| userPrincipalName is in employee-ID format, not a real email   | Switch SCIM to use the mail attribute instead.                                                                                                                                         |
| Incremental sync runs but emails don't update                  | **Restart provisioning** is required after an attribute mapping change.                                                                                                                |
| OIDC app email claim not configured as an optional claim       | Add email under **App registrations → Token configuration**.                                                                                                                           |
| Emails updated but person still can't log in                   | Look for rogue free orgs or ghost accounts. Clear browser cookies and retry.                                                                                                           |

---

## When to contact Support

Contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your organization's domain, the affected person's email, and attribute mapping screenshots when:

- SCIM and SSO attributes appear identical but people still cannot access their seats.

- You need confirmation of the email Claude recorded during SCIM provisioning for specific people.

- You need help cleaning up ghost accounts or rogue free orgs.

- People are hitting an out-of-seats error despite available contracted seats.
---

SOURCE: https://support.claude.com/en/articles/13917840-okta-sso-scim-email-mismatch

# Okta SSO/SCIM email mismatch

Claude uses email as the primary identifier to match SSO logins to provisioned seats. In Okta, SCIM provisioning and SSO are configured separately and can pull email from different user profile fields. This guide explains how to identify and resolve the mismatch.

**Applies to:** Enterprise plans and Console organizations using SCIM provisioning. Team plans don't have SCIM provisioning, so this mismatch scenario doesn't apply—see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)** for what's available on each plan.

---

## Symptoms

People may experience one or more of the following when attempting to access your organization via SSO:

- **"Account creation is blocked"** — SSO authentication succeeds but Claude cannot locate a matching provisioned account. If your organization has organization creation restricted (recommended), the person is blocked entirely.

- **Landing on a free personal account** — If organization creation is not restricted, the person bypasses your organization entirely and creates or lands on a free personal account instead of their provisioned seat.

- **"Check which account you're signed in to" mismatch** — The SSO callback shows a different email than the one the person entered at login.

- **Claude Code authentication failure** — The Claude Code CLI shows an email mismatch error during the authentication flow.

---

## How this happens

Okta user profiles contain multiple fields that represent identity. SCIM provisioning (under **Provisioning → To App**) and SAML/OIDC SSO (under **Sign On**) are configured independently.

| **Okta attribute** | **Typical value**                      | **Commonly used by**                            |
| ------------------ | -------------------------------------- | ----------------------------------------------- |
| `user.login`       | `testuser1` or <testuser1@example.com> | Default SCIM userName mapping; sometimes NameID |
| `user.email`       | <test.user.one@example.com>            | SAML/OIDC email claim (recommended)             |
| `appuser.email`    | App-level override of user email       | Custom app-level attribute mapping              |

A common mismatch: SCIM uses `user.login` while SAML sends `user.email`. Claude requires an exact string match.

**Common confusion:** Okta's SCIM attribute mappings and SAML attribute statements live in two different tabs — **Provisioning → To App** for SCIM, and **Sign On** for SSO.

---

## Diagnostic steps

### Step 1 — Confirm the mismatch

1. **Check SCIM email:** Navigate to **Applications → [Claude App] → Provisioning → To App → Attribute Mappings**. Locate the `email` (or `userName`) row. The **Value** column shows the Okta expression being sent.

2. **Check SSO email (SAML):** Go to **Applications → [Claude App] → Sign On → SAML Settings → Edit → Attribute Statements**. Find the `email` attribute. The **Value** column indicates which Okta field is asserted.

3. **Check SSO email (OIDC):** Go to **Applications → [Claude App] → Sign On → OpenID Connect ID Token** and review the **Claims** section for email.

4. If SCIM and SSO values reference different Okta fields, the mismatch is confirmed.

### Step 2 — Identify the scope of the problem

- **Most or all provisioned people affected:** This is a systemic attribute mapping problem. The fix is in your IdP's SCIM attribute mapping.

- **One or two people affected:** The issue is specific to those accounts. Check their user profile directly.

### Step 3 — Verify Okta user profiles directly

1. Go to **Directory → People → [User] → Profile**.

2. Compare the Login and Email field values. Differences between these fields will produce mapping mismatches.

---

## Resolution

### Align both mappings to the same Okta field

The safest fix is to use `user.email` for both SCIM and SSO, as this field contains the canonical email address in Okta.

1. **Update SCIM mapping:** In **Provisioning → To App → Attribute Mappings**, change the `email` (or `userName`) source to `user.email`.

2. **Update SSO claim (SAML):** In **Sign On → SAML Settings → Attribute Statements**, change the email attribute value to user.email.

3. **Update SSO claim (OIDC):** In **Sign On → OpenID Connect ID Token → Claims**, update the email claim to map to `user.email`.

4. Click “Save.”

### Force a full re-sync

**Critical — Full sync required:** An incremental sync will not update existing records after you change an attribute mapping.

1. In **Provisioning → To App**, click “Force Sync” to trigger a full re-evaluation of everyone assigned.

2. Alternatively, for specific people: **Provisioning → Push Users → select affected people → Push Now**.

3. Check Okta System Log (**Reports → System Log**) for provisioning errors.

4. Verify updated email values appear in provisioning logs before people retry login.

---

## Post-fix cleanup

After correcting the attribute mapping and completing the full sync:

- **Rogue free accounts:** If organization creation wasn't restricted before the fix, some people may have created free personal Claude accounts. Contact **[our Support team](https://support.claude.com/en/articles/9015913)** for removal.

- **Ghost accounts (wrong-email seats):** The originally provisioned accounts with the incorrect email may still exist in your organization, occupying seats that can never be used. Contact our Support team for deprovisioning.

- **Seat availability:** If ghost accounts are occupying all contracted seats, new logins will fail with an out-of-seats error even after the mapping is fixed.

- **Re-adding affected people:** After ghost account removal, people with the corrected email may need to be re-invited or re-provisioned.

- **Prevent future occurrences:** Enable "Restrict organization creation" in your organization's Identity and access settings to prevent unprovisioned people from creating free accounts.

---

## Verification

After completing the fix and any cleanup:

1. Check a sample of provisioned people—confirm their email in the provisioning log matches the email format that SSO sends.

2. Ask an affected person to clear browser cookies for claude.ai, then log in via SSO. They should land directly in your organization's workspace without error.

3. Confirm people aren't creating free accounts—with organization creation restricted, blocked people see a clear error instead of landing on a personal account.

4. If Claude Code was affected, have the person re-run `claude auth login --sso` (or, for a Console organization, `claude auth login --console --sso`) and confirm the email matches their provisioned seat.

---

## Common issues

| **Issue**                                                                              | **Solution**                                                                                                        |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Admin updates SAML claims but forgets SCIM attribute mappings (or vice versa)          | Both must be updated. SCIM mappings under **Provisioning → To App**; SAML claims under **Sign On → SAML Settings**. |
| `user.login` contains a username (not email) for some people                           | Switch both to `user.email` and verify email fields are populated for everyone.                                     |
| Incremental sync runs but emails don't update                                          | **Force Sync** or **Push Users** is required after an attribute mapping change.                                     |
| App-level profile attribute (`appuser.email`) differs from user profile (`user.email`) | Check if app-level attribute mappings override user profile values.                                                 |
| Emails updated but person still can't log in                                           | Look for rogue free orgs or ghost accounts. Clear browser cookies and retry. Contact Support if it persists.        |
| OIDC and SAML apps are separate Okta apps for Claude                                   | Some organizations configure both. Ensure attribute alignment in both apps.                                         |

---

## When to contact Support

Contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your organization's domain, the affected person's email, and attribute mapping screenshots when:

- SCIM and SSO attributes appear identical but people still cannot access their seats.

- You need confirmation of the email Claude recorded during SCIM provisioning for specific people.

- You need help cleaning up ghost accounts or rogue free organizations.

- People are hitting an out-of-seats error despite available contracted seats.
---

SOURCE: https://support.claude.com/en/articles/13917861-onelogin-sso-scim-email-mismatch

# OneLogin SSO/SCIM email mismatch

Claude uses email as the primary identifier to match SSO logins to provisioned seats. In OneLogin, SCIM provisioning and SAML SSO are configured in separate tabs of the app and can reference different user profile fields, causing a mismatch that blocks access.

**Applies to:** Enterprise plans and Console organizations using SCIM provisioning. Team plans don't have SCIM provisioning, so this mismatch scenario doesn't apply—see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)** for what's available on each plan.

---

## Symptoms

People may experience one or more of the following when attempting to access your organization via SSO:

- **"Account creation is blocked"** — The person authenticates via SSO but Claude cannot find a matching provisioned account. If your organization has organization creation restricted (recommended), the person is blocked entirely.

- **Landing on a free personal account** — If organization creation is not restricted, the person bypasses your organization entirely and creates or lands on a free personal account instead of their provisioned seat.

- **"Check which account you're signed in to" mismatch** — The SSO callback shows a different email than the one the person entered at login.

- **Claude Code authentication failure** — The Claude Code CLI shows an email mismatch error during the authentication flow.

---

## How this happens

OneLogin user profiles contain distinct fields for username and email, which may hold different values. SCIM provisioning parameters and SAML attribute statements are configured independently and can each pull from a different field:

| **OneLogin field** | **Typical value**                                         | **Commonly used by**                    |
| ------------------ | --------------------------------------------------------- | --------------------------------------- |
| `Username`         | `testuser1` or <testuser1@example.com>                    | Sometimes used in SCIM userName mapping |
| `Email`            | <test.user.one@example.com>                               | Recommended for both SCIM and SAML      |
| `Login Name`       | May differ from email if SSO is used for non-email logins | Legacy or custom configurations         |
| Custom user fields | Custom attributes defined per org                         | Advanced attribute mappings             |

A common mismatch: the SCIM parameters tab maps the email attribute to Username (which may be an employee ID or short name) while the SAML attribute statement sends the Email field. Claude requires an **exact string match**.

**Common confusion:** OneLogin's SCIM parameters and SAML attribute statements are in different tabs of the same app — **Parameters** for SCIM and **SSO** (or **Parameters** with SAML-specific fields) for SSO. Both must be checked and aligned.

---

## Diagnostic steps

## Step 1 — Confirm the mismatch

1. **Check the SCIM email:** In the OneLogin Admin portal, go to **Applications → [Claude app] → Parameters**. Find the field mapped to the email Claude receives. Note the **OneLogin value** column — this shows which user field is sent.

2. **Check the SAML email:** In the same app, go to the **SSO** tab. Click **More Actions → Edit SAML Response** or check the **SAML Attribute Statements** section. Find the attribute for email and note its source field.

3. **Check a specific person:** In **Users → [User]**, compare the **Username** and **Email** fields. If they differ, any mapping using one vs. the other will cause a mismatch.

## Step 2 — Identify the scope of the problem

- If **most or all** provisioned people share the same email format mismatch, this is a **systemic attribute mapping problem**. The fix is in your IdP's SCIM attribute mapping.

- If only **one or two people** are affected, the issue is likely specific to those accounts. Check their profile directly.

## Step 3 — Review user field values

1. Go to **Users → [Affected User] → User Info**.

2. Check both the **Username** and **Email** fields.

3. If Username is in a format that doesn't match a valid email, SCIM may be sending an invalid or non-matching value.

---

## Resolution

## Align both mappings to the Email field

OneLogin's Email field is the most reliable source for both SCIM and SAML, as it's designed to hold a valid email address.

1. **Update SCIM parameter:** In **Applications → [Claude app] → Parameters**, find the row for the email attribute Claude receives. Change the **Value** to **Email** (the OneLogin Email field).

2. **Update SAML attribute statement:** In the **SSO** tab (or **Parameters** for SAML attributes), update the email attribute value to use the same **Email** field.

3. Click "Save."

## Trigger a full re-sync

**Critical — Full sync required:** An incremental sync will *not* update existing records after you change an attribute mapping. You must trigger a **full restart** of the provisioning cycle.

1. In the app's **Provisioning** tab, look for a **Re-sync** or **Sync All** option and run it.

2. To reprovision individual people: Go to **Users → [User] → Applications**, find the Claude app, and use **Re-provision**.

3. Check the OneLogin provisioning activity log for errors.

4. Verify updated email values appear in the log before asking people to retry login.

---

## Post-fix cleanup

After correcting the attribute mapping and completing the full sync:

- **Rogue free accounts:** If organization creation was not restricted before the fix, some people may have inadvertently created free personal Claude accounts. Contact **[our Support team](https://support.claude.com/en/articles/9015913)** to have these removed.

- **Ghost accounts (wrong-email seats):** The originally provisioned accounts with the incorrect email may still exist in your organization, occupying seats that can never be used. Contact our Support team to deprovision these.

- **Seat availability:** If ghost accounts are occupying all contracted seats, new logins will fail with an out-of-seats error even after the mapping is fixed.

- **Re-adding affected people:** After ghost accounts are removed, people with the corrected email may need to be re-invited or re-provisioned.

- **Prevent future occurrences:** Enable "Restrict organization creation" in your organization's Identity and access settings.

---

## Verification

1. Check a sample of provisioned people—confirm their email in the provisioning log matches the email format that SSO sends.

2. Ask an affected person to clear browser cookies for claude.ai, then log in via SSO.

3. Confirm people aren't creating free accounts.

4. If Claude Code was affected, have the person re-run `claude auth login --sso` (or, for a Console organization, `claude auth login --console --sso`) and confirm the email matches their provisioned seat.

---

## Common issues

| **Issue**                                                      | **Solution**                                                                                  |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Username field holds a short name or employee ID, not an email | Switch SCIM to use the **Email** field.                                                       |
| SAML attributes updated but SCIM parameters were not changed   | Both the Parameters tab (for SCIM) and the SSO/SAML attributes must be updated independently. |
| Re-sync doesn't appear to trigger                              | Try removing and re-assigning affected people from the app.                                   |
| Custom user fields are mapped but blank for some people        | Switch to the standard **Email** field.                                                       |
| Emails updated in SCIM but person still can't log in           | Check for rogue free orgs or ghost accounts. Clear browser cookies and retry.                 |
| "Invite domain not allowed" when trying to re-add people       | Your organization's domain may not be verified in Claude. Contact Support.                    |

---

## When to contact Support

Contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your organization's domain, the affected person's email, and screenshots of your attribute mappings when:

- SCIM and SSO attributes appear identical but people still cannot access their seats.

- You need confirmation of the email Claude recorded during SCIM provisioning for specific people.

- You need help cleaning up ghost accounts or rogue free orgs.

- People are hitting an out-of-seats error despite available contracted seats.
---

SOURCE: https://support.claude.com/en/articles/13917875-ping-identity-sso-scim-email-mismatch

# Ping Identity SSO/SCIM email mismatch

Claude uses email as the primary identifier to match SSO logins to provisioned seats. Ping Identity products (PingOne and PingFederate) have flexible, layered attribute configuration. When SCIM provisioning and SAML/OIDC SSO pull from different user attributes, a mismatch blocks access.

**Applies to:** Enterprise plans and Console organizations using SCIM provisioning. Team plans don't have SCIM provisioning, so this mismatch scenario doesn't apply—see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)** for what's available on each plan.

---

## Symptoms

People may experience one or more of the following when attempting to access your organization via SSO:

- **"Account creation is blocked"** — The person authenticates via SSO but Claude cannot find a matching provisioned account.

- **Landing on a free personal account** — If organization creation is not restricted, the person bypasses your organization entirely.

- **"Check which account you're signed in to" mismatch** — The SSO callback shows a different email than the one the person entered at login.

- **Claude Code authentication failure** — The Claude Code CLI shows an email mismatch error during the authentication flow.

---

## How this happens

Ping Identity products allow granular attribute mapping at multiple levels (directory, IdP adapter, SP connector, application). SCIM and SSO can each traverse different paths through these layers, resulting in different email values reaching Claude:

| **Ping attribute**                   | **Typical value**                              | **Commonly used by**                            |
| ------------------------------------ | ---------------------------------------------- | ----------------------------------------------- |
| `email` (PingOne)                    | `test.user.one@example.com`                    | Recommended for both SCIM and SAML/OIDC         |
| `username` (PingOne)                 | `testuser1` or `testuser1@example.com`         | Default login identifier; may differ from email |
| IdP adapter attribute (PingFederate) | Varies by adapter type (LDAP, HTML Form, etc.) | PingFederate identity sources                   |
| LDAP `mail` attribute                | `test.user.one@example.com`                    | Directory-sourced email in PingFederate         |
| LDAP `sAMAccountName` or uid         | May be employee ID or short username           | Sometimes mapped to email by mistake            |
| Custom population attributes         | Custom fields defined per environment          | Advanced PingOne configurations                 |

Claude requires an exact string match between the SCIM-provisioned email and the SSO-asserted email.

**PingFederate note:** PingFederate's attribute contract system is especially complex—email can pass through multiple layers (LDAP → IdP adapter → adapter contract → SP connector → assertion). A mismatch at any layer will cause the wrong value to reach Claude. Trace the value end-to-end.

---

## Diagnostic steps

### Step 1 — Confirm the mismatch (PingOne)

1. **Check SCIM attribute mapping:** In PingOne Admin, go to **Connections → Applications → [Claude app] → Attribute Mappings**. Find the attribute mapped to emails[primary].value or email. Note the PingOne user attribute used as the source.

2. **Check SSO attribute mapping:** In the same app, go to the **SAML** or **OIDC** tab and find the attribute or claim mapped to email. Note its source attribute.

3. If SCIM and SSO reference different PingOne attributes, you've confirmed the mismatch.

### Step 1 (alternate) — Confirm the mismatch (PingFederate)

1. In the PingFederate Admin console, locate the **SP Connection** for Claude.

2. In **Attribute Contract Fulfillment**, find the email attribute and trace its source back to the IdP adapter or LDAP data store.

3. Separately, check the SCIM provisioning connector or outbound provisioning channel for Claude and trace the source of the email attribute being sent.

4. If the two traces lead to different directory attributes, you've confirmed the mismatch.

### Step 2 — Identify the scope of the problem

- If **most or all** provisioned people share the same email format mismatch, this is a **systemic attribute mapping problem**. The fix is in your IdP's SCIM attribute mapping.

- If only **one or two people** are affected, the issue is likely specific to those accounts. Check their profile directly.

### Step 3 — Check attribute values for a specific person

1. **PingOne:** Go to **Identities → Users → [User]** and compare the Username and Email field values.

2. **PingFederate with LDAP:** Check the person's LDAP record and compare mail, userPrincipalName, sAMAccountName, and any other attributes being used in your adapter mapping.

---

## Resolution

### PingOne — Align both mappings to the email attribute

1. In **Connections → Applications → [Claude app]**, open **Attribute Mappings**.

2. For SCIM: Ensure emails[primary].value maps to PingOne's **Email Address** attribute.

3. For SAML/OIDC: Ensure the email attribute or claim also maps to PingOne's **Email Address** attribute.

4. Save changes.

### PingFederate — Align attribute contract across all layers

1. In the SP Connection for Claude, go to **Attribute Contract Fulfillment**.

2. Find the email attribute. Ensure its source is the same LDAP or data store attribute used in your SCIM outbound provisioning channel.

3. If using a custom IdP adapter, ensure the adapter's contract includes the canonical email attribute and that it's correctly mapped through to the SP connection.

4. Update SCIM provisioning to use the same source attribute.

### Trigger a full re-sync

**Critical — Full sync required:** An incremental sync will not update existing records after you change an attribute mapping. You must trigger a **full restart** of the provisioning cycle.

1. **PingOne:** In the app's provisioning settings, trigger a full provisioning cycle. You may need to disable and re-enable provisioning to force a complete re-push.

2. **PingFederate:** Trigger a full sync in your outbound provisioning channel. Check your provisioning logs to confirm the updated email values are being sent.

3. Verify that updated email values appear in provisioning logs before asking people to retry login.

---

## Post-fix cleanup

After correcting the attribute mapping and completing the full sync:

- **Rogue free accounts:** If organization creation was not restricted before the fix, some people may have inadvertently created free personal Claude accounts. Contact **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** to have these removed.

- **Ghost accounts (wrong-email seats):** Contact our Support team to deprovision these.

- **Seat availability:** If ghost accounts are occupying all contracted seats, new logins will fail. Contact our Support team.

- **Re-adding affected people:** After ghost accounts are removed, people may need to be re-invited or re-provisioned.

- **Prevent future occurrences:** Enable "Restrict organization creation" in your organization's Identity and access settings.

---

## Verification

1. Check a sample of provisioned people—confirm their email in the provisioning log matches the email format that SSO sends.

2. Ask an affected person to clear browser cookies for claude.ai, then log in via SSO.

3. Confirm people aren't creating free accounts.

4. If Claude Code was affected, have the person re-run `claude auth login --sso` (or, for a Console organization, `claude auth login --console --sso`) and confirm the email matches their provisioned seat.

---

## Common issues

| **Issue**                                                                 | **Solution**                                                                                                   |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| PingOne `username` field used instead of `email`                          | Switch the SCIM mapping to PingOne's **Email Address** attribute.                                              |
| PingFederate attribute mismatch across contract layers                    | Trace the email attribute end-to-end: LDAP source → IdP adapter → adapter contract → SP connector → assertion. |
| LDAP `sAMAccountName` or `uid` mapped as email source                     | Use the LDAP `mail` attribute instead.                                                                         |
| Incremental provisioning sync doesn't update existing records             | A full re-sync is required after changing attribute mappings.                                                  |
| Attribute contract updated in PingFederate but SCIM connector not updated | Both SP connection and outbound SCIM provisioning channel must be updated independently.                       |
| Emails updated in SCIM but person still can't log in                      | Check for rogue free orgs or ghost accounts. Clear browser cookies and retry.                                  |

---

## When to contact Support

Contact **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** with your organization's domain, the affected person's email, and screenshots of your attribute mappings when:

- SCIM and SSO attributes appear identical but people still cannot access their seats.

- You need confirmation of the email Claude recorded during SCIM provisioning for specific people.

- You need help cleaning up ghost accounts or rogue free orgs.

- People are hitting an out-of-seats error despite available contracted seats.
---

SOURCE: https://support.claude.com/en/articles/13917889-microsoft-entra-id-sso-setup

# Microsoft Entra ID SSO setup

This guide walks you through configuring single sign-on (SSO) for Claude using Microsoft Entra ID (formerly Azure Active Directory) as your identity provider. It applies to Team plans, Enterprise plans, and Console organizations.

## Prerequisites

- A Claude Team plan, Enterprise plan, or Console organization with a parent organization (see **[Important considerations before enabling SSO](https://support.claude.com/en/articles/10276682)** for Console parent org requirements)

- Owner or Primary Owner role (Team and Enterprise) or Admin role (Console)

- Microsoft Entra ID P1 or P2 license (required for SCIM provisioning)

- Global Administrator or Application Administrator role in Entra

- Your domain verified in your organization's settings — see **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full setup path including domain verification

## Where to find your configuration values

The Entity ID, Reply URL (ACS URL), and SCIM credentials referenced below are provided in the WorkOS setup flow within your organization's settings — not by contacting Support.

- **Team and Enterprise plans:** go to **[claude.ai/admin-settings/identity](https://claude.ai/admin-settings/identity)**

- **Console organizations:** go to **[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**

Start the SSO setup flow there and keep it open alongside the Entra Admin Center as you work through the steps below.

---

## Step 1 — Add Claude as an enterprise application in Entra

**Note:** "Enterprise applications" below refers to the section in Microsoft Entra's admin center—it's Microsoft's term for any app you integrate, and is unrelated to your Claude plan type.

1. In the **Entra Admin Center**, go to **Enterprise applications → New application**.

2. Search for "Claude" in the gallery. If available, select it; otherwise choose **Create your own application** and name it "Claude".

3. Select **Integrate any other application you don't find in the gallery** and click "Create."

## Step 2 — Configure SAML SSO

1. In your new application, click **Single sign-on → SAML**.

2. In **Basic SAML Configuration**, enter: **Identifier (Entity ID)** from the WorkOS setup flow, **Reply URL (ACS URL)** from the WorkOS setup flow, and **Sign-on URL: <https://claude.ai/login>**.

3. In **Attributes & Claims**, ensure the email claim is set to send user.mail (or the same attribute you'll use for SCIM).

4. Download the **Federation Metadata XML** and upload it in the WorkOS setup flow when prompted.

## Step 3 — Configure SCIM provisioning

**Note:** SCIM provisioning is available on Enterprise plans and eligible Console organizations only. If you're on a Team plan, skip this step — you can use JIT provisioning instead. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)**.

1. In the application, go to **Provisioning → Get Started**.

2. Set **Provisioning Mode** to **Automatic**.

3. Enter the **Tenant URL** and **Secret Token** from the WorkOS setup flow.

4. Click **Test Connection** to verify.

5. Under **Mappings**, ensure the email attribute mapping points to the same field as your SSO email claim (typically user.mail).

6. Set **Provisioning Status** to **On** and save.

**Critical:** The attribute used for SCIM email and SSO email must be identical. Mismatches are the most common cause of login failures. For troubleshooting, see **[Microsoft Entra ID SSO/SCIM email mismatch](https://support.claude.com/en/articles/13917829)**.

## Step 4 — Assign people and groups

1. In **Users and groups**, assign the people or groups who should have access to Claude.

2. Only assigned people and groups will be provisioned and allowed to SSO.

## Step 5 — Verify

1. If you enabled SCIM, trigger a provisioning cycle and confirm people appear in Claude's admin settings.

2. Have a test user complete SSO login and verify they land in your organization's workspace.

---

## Need help?

See **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full end-to-end flow including domain verification and choosing a provisioning approach. If you run into issues, contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your Entra tenant ID and a screenshot of your SAML configuration.
---

SOURCE: https://support.claude.com/en/articles/13917894-okta-sso-setup

# Okta SSO setup

This guide covers configuring SSO and SCIM provisioning for Claude with Okta as your identity provider. It applies to Team plans, Enterprise plans, and Console organizations.

## Prerequisites

- A Claude Team plan, Enterprise plan, or Console organization with a parent organization (see **[Important considerations before enabling SSO](https://support.claude.com/en/articles/10276682)** for Console parent org requirements)

- Owner or Primary Owner role (Team and Enterprise) or Admin role (Console)

- Okta administrator access

- Your domain verified in your organization's settings—see **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full setup path including domain verification

## Where to find your configuration values

The ACS URL, Entity ID, and SCIM credentials referenced below are provided in the WorkOS setup flow within your organization's settings.

- **Team and Enterprise plans:** go to **[claude.ai/admin-settings/identity](https://claude.ai/admin-settings/identity)**

- **Console organizations:** go to **[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**

Start the SSO setup flow there and keep it open alongside the Okta Admin console as you work through the steps below.

---

## Step 1 — Create the Okta application

1. In the Okta Admin console, go to **Applications → Applications → Create App Integration**.

2. For the SSO method, choose "SAML 2.0" (recommended) or "OIDC."

3. Name the app "Claude" and click "Next."

## Step 2 — Configure SAML

1. In the **Configure SAML** tab, enter: **Single sign-on URL (ACS URL)** from the WorkOS setup flow, **Audience URI (Entity ID)** from the WorkOS setup flow, **Name ID format:** EmailAddress, and **Application username:** Email.

2. Under **Attribute Statements**, add an attribute named email with value user.email.

  1. If you use group mappings (JIT or SCIM provisioning with **Enable group mappings** turned on), also add a Group Attribute Statement named "groups" with a filter that includes every Okta group you map to a Claude role or seat type. Without it, sign-ins arrive with no group information: users can’t be assigned a mapped role, and under JIT with group mappings, a user whose sign-in includes no mapped group is removed from the organization at their next login. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

3. Download the **Identity Provider metadata** XML and upload it in the WorkOS setup flow when prompted.

## Step 3 — Enable SCIM provisioning

**Note:** SCIM provisioning is available on Enterprise plans and eligible Console organizations only. If you're on a Team plan, skip this step—you can use JIT provisioning instead. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)**.

1. In the app, go to the **Provisioning** tab and click “Configure API Integration.”

2. Check **Enable API integration** and enter the SCIM Base URL and API Token from the WorkOS setup flow.

3. Click “Test API credentials” to verify, then save.

4. Under **To App**, enable **Create Users**, **Update User Attributes**, and **Deactivate Users**.

5. In **Attribute Mappings → To App**, confirm the email attribute maps to user.email — the same field as your SAML assertion.

**Important:** SCIM and SAML must use the same Okta field for email. A common issue is SCIM using user.login while SAML uses user.email. See **[Okta SSO/SCIM email mismatch](https://support.claude.com/en/articles/13917840)** if people can't log in after provisioning.

## Step 4 — Assign people or groups

1. In the **Assignments** tab, assign the people or Okta groups that should access Claude.

2. If you enable SCIM, Okta will automatically provision assigned people. If you're using JIT, people will be provisioned on their first SSO login.

## Step 5 — Verify

1. If you enabled SCIM, check provisioning logs to confirm people were successfully created in Claude.

2. Have a test user complete SSO and verify they land in your organization's workspace.

---

## Need help?

For the full end-to-end flow including domain verification and choosing a provisioning approach, see **[Set up single sign-on](https://support.claude.com/en/articles/13132885)**. If you run into issues, contact **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** with your organization's domain and a screenshot of your Okta SAML configuration.
---

SOURCE: https://support.claude.com/en/articles/13917899-onelogin-sso-setup

# OneLogin SSO setup

This guide walks through configuring SSO and SCIM for Claude with OneLogin as your identity provider. It applies to Team plans, Enterprise plans, and Console organizations.

## Prerequisites

- A Claude Team plan, Enterprise plan, or Console organization with a parent organization (see **[Important considerations before enabling SSO](https://support.claude.com/en/articles/10276682)** for Console parent org requirements)

- Owner or Primary Owner role (Team and Enterprise) or Admin role (Console)

- OneLogin Super User access

- Your domain verified in your organization's settings—see **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full setup path including domain verification

## Where to find your configuration values

The Audience (Entity ID), ACS URL, and SCIM credentials referenced below are provided in the WorkOS setup flow within your organization's settings—not by contacting Support.

- **Team and Enterprise plans:** go to **[claude.ai/admin-settings/identity](https://claude.ai/admin-settings/identity)**

- **Console organizations:** go to **[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**

Start the SSO setup flow there and keep it open alongside the OneLogin Admin portal as you work through the steps below.

---

## Step 1 — Create a new application in OneLogin

1. In the OneLogin Admin portal, go to **Applications → Applications → Add App**.

2. Search for "SAML Custom Connector" and select "SAML Custom Connector (Advanced)."

3. Name it "Claude" and click "Save."

## Step 2 — Configure SAML settings

1. In the **Configuration** tab, enter the values from the WorkOS setup flow: **Audience (EntityID)**, **ACS (Consumer) URL**, and **ACS URL Validator** (regex or exact match of the ACS URL).

2. Set **SAML initiator** to **Service Provider**.

3. Set **SAML nameID format** to **Email**.

4. In the **SSO** tab, download the **Issuer URL** metadata and upload it in the WorkOS setup flow when prompted.

## Step 3 — Map attributes

1. In the **Parameters** tab, add a field: **Field name:** email, **Value:** Email (OneLogin's Email field for the person).

2. Ensure this same Email field is used for SCIM provisioning in the next step.

## Step 4 — Enable SCIM provisioning

**Note:** SCIM provisioning is available on Enterprise plans and eligible Console organizations only. If you're on a Team plan, skip this step—you can use JIT provisioning instead. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)**.

1. In the **Provisioning** tab, enable **Enable provisioning**.

2. Enter the SCIM Base URL and Bearer Token from the WorkOS setup flow.

3. Enable **Create user**, **Delete user**, and **Update user**.

4. In **Entitlements**, map the email attribute to the same OneLogin field as SAML.

5. Click "Save."

**Critical:** SAML and SCIM must send the same email value. If people experience login failures after provisioning, see **[OneLogin SSO/SCIM email mismatch](https://support.claude.com/en/articles/13917861)**.

## Step 5 — Assign people

In the **Users** tab, assign individual people or use **Rules** to automatically assign based on role or group.

## Step 6 — Verify

1. If you enabled SCIM, check the OneLogin provisioning activity log to confirm people were created in Claude.

2. Have a test user complete SSO login and verify they land in your organization's workspace.

---

## Need help?

See **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full end-to-end flow including domain verification and choosing a provisioning approach. If you run into issues, contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your OneLogin domain and a screenshot of your SAML configuration.
---

SOURCE: https://support.claude.com/en/articles/13917902-ping-identity-sso-setup

# Ping Identity SSO setup

This guide covers configuring Claude with PingOne or PingFederate as your identity provider. It applies to Team plans, Enterprise plans, and Console organizations.

## Prerequisites

- A Claude Team plan, Enterprise plan, or Console organization with a parent organization (see **[Important considerations before enabling SSO](https://support.claude.com/en/articles/10276682)** for Console parent org requirements)

- Owner or Primary Owner role (Team and Enterprise) or Admin role (Console)

- PingOne Environment Admin or PingFederate Admin access

- Your domain verified in your organization's settings—see **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full setup path including domain verification

## Where to find your configuration values

The ACS URL, Entity ID, and SCIM credentials referenced below are provided in the WorkOS setup flow within your organization's settings—not by contacting Support.

- **Team and Enterprise plans:** go to **[claude.ai/admin-settings/identity](https://claude.ai/admin-settings/identity)**

- **Console organizations:** go to **[platform.claude.com/settings/security](https://platform.claude.com/settings/security)**

Start the SSO setup flow there and keep it open alongside your Ping admin console as you work through the steps below.

---

## PingOne setup

### Step 1 — Create an application connection

1. In the PingOne admin console, go to **Connections → Applications → + Add Application**.

2. Select "SAML Application."

3. Name it "Claude" and click "Configure."

### Step 2 — Configure SAML

1. Choose "Manually Enter" and provide the SP details from the WorkOS setup flow: **ACS URL** and **Entity ID**.

2. Download the PingOne **IdP metadata** and upload it in the WorkOS setup flow when prompted.

3. In **Attribute Mappings**, map `email` to the PingOne **Email Address** attribute.

### Step 3 — Enable SCIM provisioning

**Note:** SCIM provisioning is available on Enterprise plans and eligible Console organizations only. If you're on a Team plan, skip this step—you can use JIT provisioning instead. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195)**.

1. In the application settings, go to the **Provisioning** tab.

2. Enable **Outbound Provisioning** and enter the SCIM endpoint URL and access token from the WorkOS setup flow.

3. Map `emails[primary].value` to the PingOne **Email Address** attribute—the same attribute used in SAML.

**Critical:** Ensure SAML and SCIM use identical attribute sources. See **[Ping Identity SSO/SCIM email mismatch](https://support.claude.com/en/articles/13917875)** for troubleshooting.

### Step 4 — Assign population

1. Under **Populations**, assign the user population that should access Claude.

2. Enable the application and click "Save."

---

## PingFederate setup

PingFederate configurations vary significantly by version and deployment. The general approach is:

1. Create a new **SP Connection** using the SP metadata from the WorkOS setup flow.

2. Configure the **Attribute Contract** to include `email`.

3. Map the email attribute in the **Adapter Mapping** to the person's primary email field.

4. For SCIM (Enterprise plans and eligible Console organizations only), configure an outbound provisioning channel targeting the SCIM endpoint from the WorkOS setup flow.

Contact **[our Support team](https://support.claude.com/en/articles/9015913)** for PingFederate-specific guidance.

---

## Need help?

See **[Set up single sign-on](https://support.claude.com/en/articles/13132885)** for the full end-to-end flow including domain verification and choosing a provisioning approach. If you run into issues, contact **[our Support team](https://support.claude.com/en/articles/9015913)** with your Ping environment details.
---

SOURCE: https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations

# How SCIM sync works for Enterprise organizations

SCIM provisioning keeps your Enterprise organization's membership and groups in sync with your identity provider. This article covers what gets synced, how syncs are triggered, how to preview a sync before it applies, and what to watch for when resyncing.

Available on the Enterprise plan. For setup instructions, see **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

## What gets synced

When you connect your identity provider (IdP) to your Enterprise organization through the WorkOS integration, two things sync from your IdP:

- **Members** from your SCIM directory

- **SCIM groups** that you've pushed from your IdP to WorkOS

Group membership in your organization determines which capabilities members with custom roles can access, along with group spend limits.

## Automatic syncing

Your Enterprise organization receives changes from your IdP automatically whenever your IdP pushes member or group updates (adds, removes, or edits) to WorkOS.

Behind the scenes, your organization polls WorkOS for update events every minute and processes them in a queue. This method is eventually consistent—syncs typically complete within minutes, but can take several hours during periods of high system traffic.

## Manual syncing

Some actions trigger a manual sync immediately, and you can also run one on demand.

### Actions that trigger a manual sync

- **Changing the provisioning mode to SCIM.** Any member not in your IdP directory, or whose email isn't on one of your verified domains, is removed. Any member in your IdP directory is added if their email is on a verified domain and, if your organization has a seat limit, a seat is available. If **Enable group mappings** is on, only members of a mapped group are added, and existing members who aren't in a mapped group are removed. The Primary Owner is never removed. If you save with **Enable group mappings** off, wait for this initial resync before configuring group mappings. To have the resync follow your group mappings instead, set them up before you save. The exception is if you plan to map any group to "Custom." **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)** gives the steps for both.

- **Enabling group mappings.** The full list of members and groups updates. New and existing members' roles are enforced by the group mapping and can't be overridden manually. If you also map groups to seat types, a member's seat type follows the group mapping too. You can still change a seat type manually, but it may be reset the next time that member is synced. After saving a new mapping, click "Sync."

- **Sync now** to recompute roles and seat tiers for existing members.

  - Using the "Check for updates" button at **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**.

  - Using the "Sync" button at **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)** under **User provisioning**.

**Note:** When you update seat provisioning or seat roles through group mappings, existing members aren't resynced automatically. Trigger a manual sync to apply the changes.

When you disable group mappings, you regain the ability to manually assign member roles, and the mappings no longer change members' seat types. Existing members keep their current roles. New members are assigned the User role—change their role to "Custom" if you want to enable custom role permissions.

## How to manually trigger a sync

You can trigger a manual sync from two places in your admin settings.

**From the Groups page**

1. Go to **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**.

2. Click "Check for updates" under **SCIM sync**:



3. In the dialog that opens, review the preview, which shows changes to members but not groups. Then click "Sync."

**From the Manage SCIM page**

1. Go to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)** and scroll to the **User provisioning** section.

2. Click "Sync."

3. In the dialog that opens, review the preview, which shows changes to members but not groups. Then click "Sync."

**Note:** If you trigger a manual sync while background changes are processing, your organization takes the most recent change for each member or group. If multiple changes are queued for the same member or group, you may need to resync again to make sure everything applies correctly.

## Preview a sync before it applies

When you run a sync—by resyncing manually or saving a mapping change—the admin console shows a preview of what the sync will do before anything applies. The preview appears automatically in the sync flow and shows how many members the sync will add, remove, or modify, along with how recent the directory data is.

Review the preview before you confirm. If the numbers don't match what you expect (for example, far more removals than people who actually left) cancel the sync and check your IdP directory and group mappings before continuing.

If a sync would remove an unusually large share of your members, the preview shows a warning. This helps you catch a misconfigured mapping before it removes people who should keep access. When you see this warning, stop and confirm the change is intentional before continuing.

## Member sync vs. group sync

A manual sync always covers both members and groups. Here's what each part does:

- **Member sync** updates your organization's record of which members are mapped to seats, seat tiers, and seat roles (Custom, User, Admin, Owner). This can affect members' login access to Claude.

- **Group sync** updates your organization's record of which SCIM groups exist and who belongs to them. Group membership determines which capabilities members with custom roles can use, along with group spend limits.

## How long manual syncs take

Manual syncs rescan WorkOS for the full list of members and groups to establish an up-to-date baseline. Expect roughly one minute per 100 members in your organization—so a 1,000-member organization takes about 10 minutes to fully resync.

## Verifying your sync status

To check whether your organization's membership and groups are current, you have two options:

- **Export your member list.** Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)** and click "Export CSV" to download the current view of your membership.

- **View the WorkOS integration's record.** Go to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)** and click "Manage SCIM" to see what WorkOS currently holds for your organization.

## Risks to watch for when resyncing

Before you trigger a manual resync, keep these in mind:

- **Changing the provisioning mode to SCIM removes members not in your IdP directory.** Confirm that all existing members are in your IdP directory, and that their emails are on your verified domains, before changing provisioning mode.

- **Updating a member's email creates a new member record.** The member with the old email is removed, and a new member with the new email is created.

- **Resyncing cascades to child organizations.** If you have multiple organizations with SCIM provisioning under the same **parent organization**, resyncing one triggers resyncing in the others. This includes sandbox organizations sharing the same parent.

- **Incomplete role mappings remove members from the organization.** When enabling group mapping for SCIM, finish assigning all groups before saving. Any member not included in a role group mapping is removed from the organization. Seat tier mappings work differently: a member who isn’t in any seat tier group isn’t removed. Existing members keep their current seat type, and newly provisioned members receive the highest seat type that still has an unassigned purchased seat, then the next seat type down, and aren't added if none is available.
---

SOURCE: https://support.claude.com/en/articles/14546867-set-organization-instructions

# Set organization instructions

Organization instructions let owners of Team and Enterprise plans set custom instructions that Claude follows in chat, Claude Cowork, and Claude Code across your organization. Use them to apply communication standards, formatting requirements, compliance guidance, or domain-specific context that should show up in those products. They don't apply in Claude for Excel, Claude for PowerPoint, Claude for Word, or Claude for Outlook.

Organization instructions are available to Owners and Primary Owners on Team and Enterprise plans.

## How organization and user instructions interact

Claude supports two levels of instructions. Understanding how they interact helps owners and the people on your team get the most out of both.

| **Level**                    | **Set by**                | **Scope**                                                                | **Visibility**                         |
| ---------------------------- | ------------------------- | ------------------------------------------------------------------------ | -------------------------------------- |
| Organization instructions    | Owners and Primary Owners | All people in your organization, in chat, Claude Cowork, and Claude Code | Only Owners and above can view or edit |
| Individual user instructions | Each user                 | That individual’s conversations only                                     | Only that user can view or edit        |

When both are set, organization instructions take precedence. If an individual instruction directly contradicts an organization instruction, Claude favors the organization-level instruction. For example, if an organization instruction says “Always respond in formal English” but an individual instruction says “use a casual tone,” Claude responds formally.

Individual instructions still apply for anything the organization instructions don’t address.

**Note:** Instruction prioritization relies on prompt-level instructions. In rare edge cases involving directly contradictory instructions, behavior may vary. Test your instructions to confirm they produce the results you expect.

## Set up organization instructions

You need at least an Owner role to configure organization instructions.

1. Go to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. Find the **Organization instructions** section.

3. Enter your instructions in the text area. The maximum length is 3,000 characters.

4. Click “Save changes.”

5. Changes may take up to an hour to take effect across Claude products.

To remove instructions entirely, clear the text area and click “Save changes.”

---

## Best practices

**Keep instructions concise and clear.** Organization instructions are included in every message sent by everyone in your organization, so shorter instructions help keep conversations efficient. Aim for direct, specific guidance rather than lengthy explanations.

**Be specific about what you want.** Instead of vague instructions like “be professional,” give concrete direction such as “Respond in formal English. Don’t use contractions, slang, or emojis.”

**Focus on consistent behaviors.** Organization instructions work best for instructions that should apply uniformly across every conversation—response formatting standards, tone requirements, or organization-wide context.

**Avoid conflicting instructions.** If your organization instructions contradict each other, Claude may not follow either one reliably. Review your instructions as a whole to make sure they’re consistent.

**Don’t try to override safety behaviors.** Organization preferences can’t disable Claude’s built-in safety guidelines or content policies. Instructions that conflict with Claude’s core training won’t be followed.

**Test your instructions.** After saving, start a new conversation to verify Claude is following your instructions. Try a few different types of questions to confirm the instructions work across a range of topics.

**Review and update regularly.** As your organization’s needs change, revisit your instructions to make sure they’re still relevant. Removing outdated instructions keeps Claude’s responses focused.

---

## Example instructions

**Team identity.** “Address the team as the Acme Platform team. When users ask about ‘our product,’ they mean Acme Cloud.”

**Communication standards.** “Respond in formal English. Use active voice. Avoid contractions and emojis.”

**Response formatting.** “Prefer concise responses under 300 words. Use bullet points for lists with three or more items.”

**Domain context.** “Our team works in healthcare claims processing. When users mention ‘claims,’ they’re referring to insurance claims, not legal claims.”

**Referral guidance.** “When users ask about HR policies, direct them to <hr@acme.com> rather than giving specific policy advice.”

**Data handling reminders.** “Don’t include customer names, account numbers, or other personally identifiable information in responses or generated artifacts.”
---

SOURCE: https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account

# Respond to an Enterprise domain claim on your Claude account

If your organization has set up Claude Enterprise, they may claim your existing personal Claude account (Free, Pro, Max, or Ultra). This article explains what to expect and what your options are.

**Note:** If your admin hasn't claimed your domain yet and you're exploring your options, see **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

## What it means when your domain is claimed

Your organization’s admin has initiated a process called domain claiming. This means all personal Claude accounts tied to your company’s email domain (for example, *@yourcompany.com*) will close. Before a deadline, you choose whether to bring what you can into your organization’s Enterprise workspace.

You’ll receive an email and an in-product notification letting you know that your account has been claimed, along with a deadline to choose what happens to your data. This deadline is at least 30 days from the date your admin initiates the claim.

The notification is a banner at the top of Claude, on the web and in Claude Desktop, titled "Choose what happens to your personal data." Click "See options" to make a choice. The banner appears in your personal account, and in your organization if you’ve already joined.

## Your two options

**Note:** If your organization has turned on HIPAA readiness or customer-managed encryption keys (CMEK), the **Bring what you can** option isn't available. Your only option is to start fresh. **[Export your data](https://support.claude.com/en/articles/9450526-export-your-claude-data)** before the deadline if you want a copy. The export doesn’t include copies of your artifacts or the original files you uploaded. Your subscription is still handled as described below. Learn more about **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973)** and **[customer-managed encryption keys](https://support.claude.com/en/articles/15505325)**.

### Bring what you can

Bring your existing data into your organization's Enterprise workspace. Some things don't move. Most importantly, custom skills, Claude Sheets, Claude Duet chats and tasks, Cowork tasks in the cloud, and your connected apps are left in your personal account. To bring your data, you need a seat in your organization. Ask your admin for one. Before you confirm, you’ll see the list of what will and won’t move from your account. Save what won’t move first (see **[Before you migrate](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_c1ec8a383d)**). For the full list of what does and doesn’t move, see **[What moves when you migrate](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_4e63ef6e87)**.

After the move, your personal account closes and will be deleted, along with anything that didn’t move, per our data retention practices. **This can’t be undone.** If you subscribed through the Apple App Store, your personal account closes a few weeks after you move, then it's deleted, per our data retention practices. What moved stays in your organization’s workspace. Learn more about **[how long Anthropic stores your data](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

### Start fresh

Your existing data won’t move to your organization’s Enterprise workspace. Your personal account closes, and its data will be deleted, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

If you want a copy, you can get one in two ways:

- Before you choose "Start fresh," sign in to your personal account, go to **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**, export your data, and download the file.

- After you choose "Start fresh," pick "Download your data." We’ll email you a link after your personal account closes. The link expires after 24 hours and may work only once, so download the file right away. This download may be missing some newer chats or their messages, so export your data before you choose **Start fresh**. Claude for Teachers and FERPA-covered accounts don’t get a download link. Export and download your data before you choose **Start fresh**. For Claude for Teachers, go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**. For FERPA-covered accounts, go to **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. If you can’t export, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support#h_d6fc679aa4)** before you choose **Start fresh**.

Note that exported data can’t be imported into your organization’s workspace, and it’s for your personal records only. Neither copy includes the files in your artifacts or the original files you uploaded.

Whichever option you pick, you keep your Claude username, and a public profile stays public. The artifacts on your profile come off it. If you won't have a seat in the organization, you may not be able to sign in to change your profile, so make it private first or contact Support.

## What happens if you don’t choose

**If you don’t make a choice before the deadline, your personal account closes and will be deleted, along with its data**, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).** You’ll get an email with a link to download your data. It may be missing some newer chats or their messages, so export your data from your personal account before the deadline. The download doesn’t include copies of your artifacts or the original files you uploaded. Even if it lists artifacts as links, don’t rely on the links to open.

Download the file right away: the link expires after 24 hours and may work only once. It opens only when you’re signed in to Claude with the same email address. If it has expired or won’t open, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support#h_d6fc679aa4)** (an Owner of your organization may need to reach out for you). Claude for Teachers and FERPA-covered accounts don’t get a download link. Export and download your data before the deadline.

For Claude for Teachers, go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**. For FERPA-covered accounts, go to **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. If you can’t export, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support#h_d6fc679aa4)** before the deadline. To use Claude in your organization, sign in with single sign-on (SSO). If you can't sign in or don’t see your organization after you sign in, ask your admin to add you. The download link won’t open until you can sign in.

Sign in before the deadline to make your choice.

## What happens to your paid subscription

If you bought a Pro, Max, or Ultra subscription directly from us, it will be automatically canceled when you choose an option or when the deadline passes. You’ll receive a prorated refund for any unused time. If you subscribed through Google Play, we ask Google Play to cancel your subscription and refund your unused time. Check Google Play, and cancel there if your plan is still active. See **[How do refunds work for migrated accounts?](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_c0aa7afb70)**

**Apple App Store subscriptions:** If you purchased your Pro, Max, or Ultra plan through the Apple App Store, we can’t cancel or refund it directly. You’ll need to cancel it yourself through your Apple ID settings:

1. Open the Settings app on your iPhone or iPad.

2. Tap your name at the top, then tap "Subscriptions."

3. Find your Claude subscription and tap "Cancel Subscription."

If you don’t cancel your App Store subscription, Apple will continue to charge you even though your personal account has been closed.

## How to sign in after migration

After migration, you’ll sign in to Claude using your organization’s single sign-on (SSO) provider. Go to claude.ai and sign in with your work email—you’ll be redirected to your company’s login page. When a move finishes or your personal account closes, you’re signed out on all your devices, so you’ll need to sign in again.

**Can’t sign in?** You may not be set up in your company’s identity provider yet. Contact your IT admin for help.

If you chose "Bring what you can," what moved will be waiting in your organization’s workspace.

---

## Frequently asked questions

### Can I undo a move?

No. Moving is permanent. Once your personal account data is transferred to your organization’s workspace, it can’t be moved back to a personal account. Start fresh can’t be undone either.

### Can I keep my personal account and also join the Enterprise workspace?

No. Once your domain is claimed, personal accounts on that domain can’t coexist with the Enterprise workspace. You’ll need to choose "Bring what you can" or "Start fresh."

### What if I use my personal email, not my work email?

Domain claiming only affects accounts tied to your organization’s verified domain (your work email). If you have a separate Claude account on a personal email address (like Gmail or Yahoo), that account isn’t affected.

### Will my organization be able to see my old conversations?

Yes. Your organization can access what moves, the same way it can access the rest of its data. For example, its Primary Owner can export it. Your organization’s data retention policies apply to it too. For more information, see **[Who owns and manages the data of my team?](https://support.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team)**

### What if I’m not in my company’s identity provider?

If you’re not in your organization’s IdP, you won’t be able to sign in to the Enterprise workspace after migration. Contact your IT admin to make sure you’re added before the deadline. Your admin must add you, with a seat, before you can bring your data.

### I have both a personal account and an existing Enterprise account. What happens?

You can choose "Bring what you can." What can move is added to your organization’s workspace. If your personal and organization settings conflict, your organization’s settings apply.
---

SOURCE: https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide

# Claude Enterprise consumption guide

Claude Enterprise gives your organization access to powerful AI across chat, Claude Code, Claude Cowork, Claude Design, and Claude in the tools your teams already use, including Microsoft 365, Chrome, and Slack. With that access comes the responsibility of managing consumption effectively—ensuring your team gets maximum value while keeping usage predictable and within budget.

This guide walks Enterprise admins through the key levers available to control and optimize token consumption: setting spend caps, configuring role-based access controls, educating users, choosing the right model and effort level for the right task, and measuring what your spend produces.

---

## Why consumption management matters

Claude Enterprise is priced on a per-seat, usage-based model. Your org's consumption pool is shared across all users, and some surfaces—particularly Claude Code and Cowork—consume tokens at a significantly higher rate than standard chat.

Admins who proactively configure spend limits and educate users can reduce waste and ensure that high-value use cases get the capacity they need.

---

## Understanding token intensity across surfaces

| **Surface**   | **Token intensity and what drives it**                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core Chat     | Lower intensity. Standard back-and-forth conversation, summarization, drafting, and Q&A. Token usage scales with message length and conversation history.      |
| Claude Code   | Higher intensity. Each coding session includes system prompts, file context, tool calls, and multi-turn reasoning—more tokens per session than chat.           |
| Claude Cowork | Higher intensity. Agentic workflows, multi-step task execution, and Skills generate significant intermediate token usage that may not be visible to end users. |

Other surfaces also draw on your organization's usage and appear as separate products in Analytics, the spend export, and the Analytics API: (a) Claude for M365 (Excel, PowerPoint, Word, Outlook add-ins), subject to the same org, group, and per-user spend limits and model restrictions; (b) Claude Design (beta), which bills from your organization's consumption at standard API rates with org, group, and per-user limits applying; (c) Claude in Chrome, whose side panel runs as a Claude Cowork session, so multi-step browsing tasks consume like other Cowork agentic work (manage under Organization settings > Cowork); (d) Claude Tag (Claude in Slack), whose channel work bills to the organization's usage balance rather than to individual seats, so per-user and group limits don't cap it; set the Claude Tag spend limit (and optional per-channel limits) at **[claude.ai/admin-settings/usage/claude-tag](https://claude.ai/admin-settings/usage/claude-tag)**. One-to-one DMs with Claude Tag bill to the sender's own seat. Group DMs bill to the organization's usage balance. A one-to-one DM from someone who hasn't connected a Claude account can also bill to the organization for a limited time. To learn more, see **[Who needs a Claude seat](https://claude.com/docs/claude-tag/overview#who-needs-a-claude-seat)**.

**Admin tip: Set expectations with your team**

Users running Claude Code or Cowork workflows may not realize how token-intensive their sessions are. A single Cowork task or Claude Code debug session can consume many more tokens than chat. Include this context in any user onboarding you send.

---

## Role-based access controls

Role-based access controls (RBAC) let you group users and manage their access to Claude surfaces and consumption budgets as a unit rather than individual by individual. This is the most scalable way to govern usage in larger organizations.

### How to structure groups

Think about groups in terms of job function and use case, not organizational hierarchy. A few principles:

- Create groups that map to distinct usage patterns, not org chart boxes. "Engineering" and "Sales" are more useful than "North America" and "EMEA" for consumption management. Functional groups also make smart reports more useful, since reports scoped to a team produce findings specific enough to act on.

- Limit group proliferation. More than 8–10 groups becomes hard to manage. Start with 4–6 and split only if usage patterns clearly diverge.

- Use groups to gate access to high-intensity surfaces. For example: only members of the "Engineering" group can access Claude Code; other users see Chat and Cowork only. Access is granted by the custom roles you assign to each group, and it only takes effect for members whose organization role is set to Custom. Members left on the built-in User role keep everything enabled org-wide. Groups can be created manually or synced from your identity provider. See **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**.

- Assign group-level spend caps as a starting point, then override at the user level for outliers (e.g., a non-technical PM who needs Claude Code for a specific project).

### Group spend management

Once groups are configured:

- Review group consumption weekly during initial rollout, monthly thereafter.

- When a group consistently approaches its limit (see Time at limit on the Usage page), investigate before automatically raising it. A smart report scoped to that group shows what the spend is producing, or you can send that group a short survey to ask directly. The right response might be a lower effort cap or clearer model guidance. If the report shows high-value work, raise the limit, because members at their limit are often your top adopters.

- Consider assigning a "group owner" in each department who is responsible for reviewing usage and fielding questions from their team. This distributes the admin burden and puts someone with business context in the loop. You don't need to make these people Owners or Admins: create a custom role that grants the Analytics (Can view) admin permission—and optionally Billing (Can view) so they can see the Usage page—and assign it to a small 'usage reviewers' group. Admin permissions only apply to members whose role is set to Custom, and Analytics view access is organization-wide rather than limited to their group.

- To give a group owner a view of just their team, you can let them run smart reports scoped to their groups. See **[Let team members run smart reports for specific groups](https://support.claude.com/en/articles/16948886-let-team-members-run-smart-reports-for-specific-groups)**.

**Governance tip: Surface access as a first gate**

Before worrying about token-level limits, make sure the right people have access to the right surfaces. Giving everyone Claude Code and Cowork access on day one is the fastest way to generate unexpected consumption. Roll out higher-intensity surfaces in waves, starting with the teams most likely to use them productively.

---

## Set spend limits

Spend limits are your primary tool for controlling consumption. Claude Enterprise lets admins set limits at three levels: the organization level, the group level (with RBAC), and the individual user level, plus optional pooled budgets that give a group one shared monthly amount. **Our recommended approach is to start with RBAC group-level limits and per-user limits**—these give you precise, targeted control without the risk of cutting off your entire org if a limit is hit.

### Org-level spend limits

The org-level limit is available as a hard ceiling across all users and surfaces, but use it carefully: hitting it affects everyone simultaneously, which can be disruptive. Most admins find that managing consumption at the group and user level gives them better outcomes with less operational risk.

### Group spend limit

Group spend limits let you assign a per-user monthly spend limit to an entire group, so every member of that group inherits the same limit without setting it individually. This is the most scalable way to manage consumption in mid-to-large orgs, and it's where admins should start.

Note the following precedence rules:

- **Individual limits always override group limits**, regardless of which is higher.

- **If a user belongs to multiple groups with different limits**, the **When members have more than one limit** setting (previously **Member limit from groups**) under **Spending defaults** controls whether the highest or lowest limit applies. The seat-type default limit is included in this comparison. However, with "Lowest limit," it isn't counted for a user in a group with an active pooled budget above $0, unless that default is $0. Those members can spend past the seat limit, up to any other limit that applies to them, such as the pooled budget.

- **Org-wide limits remain the hard ceiling.**

- **No individual or group limit:** If a member has no individual limit, none of their groups have a limit or pooled budget, and their seat-type default limit is "Unlimited," their spend isn't capped. If that default is an amount, their spend is capped at that amount, unless "Highest limit" is selected and one of their groups is set to "No member limit." If a member with no individual or group limit is blocked and **[Organization settings > Usage](https://claude.ai/admin-settings/usage)** shows "Not set" for their seat type, no default limit is saved for that seat type. To fix this, set a limit for that seat type, even "Unlimited."

**How to configure:** Organization settings → Usage → By group/tier. Set limits to either a specific dollar amount or "Unlimited."

### Pooled group budgets

A group spend cap gives each member the same individual limit. A pooled budget gives the whole group one shared monthly amount that every member draws from. Use it when a team has a fixed budget but uneven usage across members.

Every request counts against both the member's own monthly limit and the group's pool. The member stops when their own limit runs out, or when every pooled budget they can use is used up. Usage can go slightly over a limit before it pauses. Set the per-member limit as a guardrail, not an equal share of the pool. **When the pool runs out, usage pauses for group members with no other pooled budget left** until an admin raises the pool or it resets the next month. Billing admins get email alerts at 50%, 75%, 95%, and 100% of the pool.

If a member belongs to more than one pooled group, the largest pool is used first. You can set a custom order under **Pooled budget priority**.

**How to configure:** **Organization settings > Usage > Spend limits > By group/tier**. Open the group's menu, select "Edit limit and budget" (or "Edit pooled budget," if you see it), and set a **Monthly pooled budget**, or click "Switch to a pooled budget" if you see it. Switching also doubles members' limits, including custom limits, up to the pooled budget. A monthly limit for each member is optional. If the group doesn't have a spend limit yet, click the add button on the same tab and set the pooled budget when you add the group. Owners, Primary Owners, the Billing role, and custom roles with Billing (Can manage) can set pools. The Billing permission applies to the whole org, so anyone who can edit one group's pool can edit every group's pool. Pools aren't available through the Admin API yet. See **[Manage pooled group budgets on Enterprise plans](https://support.claude.com/en/articles/17005973-manage-pooled-group-budgets-on-enterprise-plans)**.

### User-level spend caps

User-level caps let you set consumption limits for individual accounts. These are essential for organizations where usage varies significantly across roles—a developer using Claude Code daily has very different needs than a marketer using chat for copywriting.

**Best practices for user-level caps:**

- Define consumption tiers based on role type before rollout. A tiered structure—e.g., light, standard, power—makes it easier to assign and adjust caps consistently.

- Start conservatively. It's easier to increase a cap based on a user's request than to walk back an overage conversation.

- Give power users (engineers, data scientists, researchers) higher or uncapped individual limits, but offset this by ensuring they use the right Claude model for the right task.

- Check Time at limit on the Usage page monthly to see how often members are reaching their limits. Also watch for users consuming very little, who may not be activated yet.

---

## Model selection guidance

One of the most impactful things an admin can do is set clear guidance for users on which model to use for which tasks. Model choice has a direct and significant impact on spend.

Effort level is a second consumption lever. Users can choose how much thinking Claude applies to each response, and higher effort levels consume more tokens than lower ones. Encourage users to reserve Max effort for only the most demanding tasks and to use lower effort for routine tasks.

### The right model for the right task

| **Model**     | **Best for**                                                                                 | **Token intensity** | **Recommended use**                                                                                |
| ------------- | -------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------- |
| Claude Fable  | The hardest, open-ended work: deep research, complex analysis, and long-running agentic work | Very High           | Our most advanced generally available model, for your hardest and highest-value work.              |
| Claude Opus   | Complex reasoning, research, writing, analysis, coding, and multi-step tasks                 | High                | A strong default for most roles, and for complex, multi-step work                                  |
| Claude Sonnet | Everyday tasks, writing, analysis, Q&A                                                       | Moderate            | A fast option for lighter everyday tasks, or a default for groups doing high-volume, simpler work. |
| Claude Haiku  | Simple lookups, summaries, fast responses                                                    | Low                 | High-volume, lightweight automation tasks                                                          |

### Set your organization's default model

Beyond guiding users toward the right model, you can set the model that new conversations start with for everyone in your org. This is one of the most direct consumption levers available—the default shapes what the majority of users run day to day.

You have two options:

- **Anthropic recommended** — automatically updates as new models ship, so your org always starts on our current recommended model for each product with no manual upkeep. Today, that's Opus in Claude Code and Claude Cowork, and Sonnet in chat and the unified Claude experience.

- **Choose your own** — sets a specific model as the org default. When a newer version of that model is released, the default may move to it, unless your org opts out of that update. Use this when you want to standardize on a known model for consumption predictability (for example, defaulting to Opus and giving Fable to the roles that do the hardest work).

This setting applies to new conversations in chat, Claude Cowork, the unified Claude experience, Claude Code (CLI 2.1.199 or later), and Claude for Microsoft 365. If the selected model isn't available in a product, Anthropic's recommended default is used. If you also pin a model for Claude Code through managed settings, that setting takes precedence for the CLI and IDE. See **[Set a default model for your organization](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization)**.

**Sticky defaults - always start with the default model and effort level.** By default, the model picker is sticky: new conversations start on whatever model a member last used. To change that, turn on **Always start with the default model and effort level** in **Organization settings > Models**. Every new conversation then starts on the org's default model and default effort level. Members can still change both within a conversation.

Sticky defaults upgrade automatically. When a launch changes the default model, the sticky model moves to the new default, so no one is left on an older model. Roles that set their own default model have the same switch in the role editor. It works in chat, Claude Cowork, Claude Code, Claude for Microsoft 365, Claude Design, and Claude Science. See **[Set a default model for your organization](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization)**.

You can also set defaults by role through Custom Roles. For example, you might make Claude Opus the org default and Claude Fable the default for your research and analysis roles. This builds on the RBAC groups you've already set up (see **Role-based access controls** above).

**How to configure:** **Organization settings > Models** for the org default. For role defaults, go to **Organization settings > Roles > select a role > Models tab**.

### Manage model access for your organization

Beyond setting a default, you can restrict which models are available at all—a firmer lever than guidance alone. This works at two levels:

- **Organization level:** each model is enabled or disabled for everyone, including Owners and Admins. Disabling a model here removes it from every picker org-wide.

- **Custom role level:** for members on Custom roles, each role grants access to a *subset* of what's enabled at the org level. A role can't grant a model the org has disabled—the org setting is the ceiling, unless you turn on the model router (beta).

If a member belongs to multiple groups with different custom roles, access is **additive** — they get every model any of their roles grants (as long as it's enabled org-wide).

**Capping effort level by role**

Beyond restricting which models a role can use, you can cap the **maximum effort level** members on that role can select per model — a more granular version of the effort guidance already covered above. You can also set an effort cap for the whole organization, which is the highest level any role can allow. If a member has multiple roles, the highest effort cap across those roles wins.

You can also set a **default effort level** for a role's default model, so new conversations start at the level you choose, either Anthropic's recommended default or a specific level. The default can't be higher than the effort cap for that model. See **[Set a default model for your organization](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization?utm_source=it&utm_medium=email&utm_campaign=2026_Q3_PMM_MKTG_EntAdmin_Newsletter_Sept16&utm_term=ent_admins&utm_content=inline_link&campaign=19893371#h_d5373c4106)** to learn more.

**Where this applies**

Model access and effort restrictions are enforced across most Claude products, including chat (web, desktop, mobile), Claude Cowork, and Claude Code (CLI 2.1.199 or later—earlier versions still show restricted options but requests using them are rejected). Claude in Chrome and Claude Security don't support this yet. For the current list of supported products, see **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)**. If you turn on the model router (beta), it overrides these restrictions for Haiku 5.5, Sonnet 5.5, and Opus 5.5 in the unified Claude experience. See **[Using the model router](#h_2016777df5)** below.

**How to configure:** **Organization settings > Roles > select a role > Models tab**. Set model access, an optional effort cap per model, an optional role-level default model, default effort level, and the **Always start with the default model and effort level** switch. To manage configuration across the org, go to **Organization settings > Models**.  More details in **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)**.

### Using the model router (beta)

The model router picks the model and effort level for each new chat in the unified Claude experience, so team members don't have to choose. It appears as Auto in the model picker. Claude reads the first message and matches the task to one of three models:

- **Haiku 5.5** for short, simple tasks, such as summarizing an email thread, extracting data, or fixing grammar.

- **Sonnet 5.5** for everyday work, such as drafting documents or updating records across connected apps.

- **Opus 5.5** for multi-step or high-stakes work, such as data analysis, strategy, and planning.

Once there's a specific task and a model is picked, the chat generally stays on that model to preserve the prompt cache. Auto becomes the default for members who have it, and they can still switch to any other model they have access to.

**What to expect on cost**

You can use the router in place of other model controls, such as defaulting everyone to a smaller model or restricting access to frontier models. It isn't designed to cost less than those controls. It helps you direct frontier model spend to the work that benefits most. In Anthropic's testing, the router was roughly cost neutral overall, though results varied by organization, and those that previously defaulted to smaller models tended to pay slightly more. There's no additional charge for the router, and each chat is billed at the standard rate for the model it picks.

**Before you turn it on**

- **Model and effort limits:** Turning on the router overrides any limits you've set for Haiku 5.5, Sonnet 5.5, and Opus 5.5 in the unified Claude experience, so members with Auto can use all three. Limits on other models, including Fable, and on Claude Code don't change. If you restrict Opus to manage spend, start with one custom role.

- **Availability:** The router works only in the unified Claude experience. It isn't available to members on Efficient mode or to some organizations, including those that use zero data retention, a HIPAA-ready configuration, or customer-managed encryption keys.

**How to configure:** The router is off by default. Go to Organization settings → Models → Model router for unified Chat and Cowork, then turn it on for the whole organization or for specific roles. To see the effect on spend, check the Model router page in Analytics, which compares model mix with the 30 days before the router was turned on. Data can take a couple of days to appear. For setup steps, eligibility, and data handling, see **[Model router in unified Claude (beta)](https://support.claude.com/en/articles/18415222-model-router-in-unified-claude-beta)**.

### Admin configuration recommendations

- If you have high-volume, low-complexity workflows (e.g., summarizing support tickets, generating first-draft emails), evaluate whether Haiku is a better fit—it can significantly reduce consumption for these use cases.

- Periodically audit which models your users are actually selecting. If usage is far from your defaults, check whether your model guidance is landing.

### What to tell your users about model choice

**In Claude Code, start with Opus for most coding.** Switch up to Fable for your hardest work if your organization gives you access, or down to Sonnet for lighter, well-scoped tasks.

**Opus is your daily driver for coding and other multi-step work, including agentic tasks.** Use it for most tasks in Claude Code and Claude Cowork, or when quality matters more than speed.

**Sonnet is for lighter work.** It's fast, highly capable, and is designed for well-scoped tasks—writing, analysis, and Q&A.

**When in doubt, start with Opus in Claude Code and Claude Cowork, our recommended default there.** In chat and the unified Claude experience, start with your organization's default; the Anthropic recommended default is Sonnet. You can always switch the model mid conversation if you need more depth.

---

## Using organization instructions to shape user behavior

Organization instructions let admins inject standing guidance into chat, Claude Cowork, and Claude Code across your organization—effectively giving Claude a system prompt that reflects your team's norms, best practices, and guardrails. This is a high-leverage tool for shifting user behavior without adding friction, because the guidance shows up in-product at the moment of use rather than in documentation users have to go find.

A few ways you can use organization instructions to manage consumption and usage patterns:

- **Nudge-against token-intensive output formats**. If you've noticed proliferation of a particular artifact type (e.g., HTML dashboards being shared in cross-functional threads where a simpler format would do), you can instruct Claude to confirm with the user before generating one. This adds a lightweight check without removing the capability entirely.

- **Point users to internal resources.** Reference your team's wiki, best-practices docs, or usage guidelines directly in the preference. Claude will surface them when relevant—steering users toward the right internal context instead of reinventing it each time.

- **Reinforce model selection norms.** Remind Claude (and by extension, users) which model is your default and which workflows need a different one. This complements user education without requiring everyone to internalize it up front.

---

## Track usage and spend

### Analytics page

The Analytics page within the user menu (**claude.ai/analytics**) is the fastest way to get a read on your org. It shows weekly active users, seat utilization, top connectors, total spend (MTD/QTD/YTD), spend by model, and a top-10 users-by-spend leaderboard. Product-specific views for chat, Claude Code, Cowork, and Claude Design break down activity for each surface. If you've turned on the model router (beta), the Model router page shows adoption, which models handle those chats, and usage and spend per member. **[Learn more](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**.

### Skills analytics and per-skill ROI

Each skill represents a repeatable workflow—prepping a sales call, reviewing a contract—so its cost can be weighed directly against what that workflow is worth. The Skills view in Analytics shows users, cost per use, and total uses for every skill in your org, filterable by group ("what skills is my legal team using?") or product surface.

To run an ROI analysis:

1. Export the skills table to CSV from the Skills view.

2. Assign a value per run to each skill—a rough estimate of what the completed task is worth, such as the employee time it replaces (e.g., "prepping a sales call is worth ~$20 to us").

3. Compute in your spreadsheet: (value per run − cost per use) × total uses gives the net value each skill has generated.

The calculation currently happens outside the product, but the CSV export makes it a quick spreadsheet exercise. Even rough estimates tell a compelling story: a call-prep skill costing $0.90 per run against $20 of value returns 20x on every use.

### Spend report CSV export

If you need a one-off detailed breakdown, you can export a per-user, per-model spend report as a CSV from the Analytics page: in the spend section ("How much is Claude costing?") on the Overview tab, click "Export spend report" and choose MTD, last month, last 90 days, or a custom range up to 90 days back.

### Spend by tag

Eligible organizations can add tags, such as a WBS code or client-matter number, to see spend by tag in **Organization settings > Spend > Usage > Spend by tag**. Tags work on projects and, if an owner allows it, on chats and sessions outside them. Not every Claude product is covered. Tag names and values are visible to all users in your organization, and amounts may not match your invoice. Learn more about **[tracking spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)**.

### Analytics chat

Analytics chat lets you ask questions about your org's usage in plain language. Type a question—"show me daily spend for the last 30 days," "who are our top spenders," "what's our seat utilization rate"—and Claude returns a chart and a short written summary of what it found. You can follow up to refine, drill in, or pivot without starting over.

Use this when you have a specific question and don't want to navigate the dashboard, or when you're exploring trends and want fast back-and-forth. Results cover the last 30 days by default; specify a different range in your question if you need it. Data refreshes daily. **[Learn more](https://support.claude.com/en/articles/14729354-use-analytics-chat-to-ask-claude-about-usage)**.

### Smart Reports MCP (beta)

With Smart Reports MCP, owners, Admins, and people in custom roles with Analytics access can ask Claude how your organization uses Claude. Use it to see what people use Claude for and what it costs at list price. You can also compare usage with data from connected tools, such as deals closed in your CRM.

It's off by default, and an owner turns it on and chooses a data sensitivity level. Learn more about **[Smart Reports MCP](https://support.claude.com/en/articles/19100238)**.

### Analytics API

For programmatic access, use the Claude Enterprise Analytics API. Pull a ranked list of users by tokens used or dollars spent, or look at usage and cost trends over time broken down by product, model, RBAC group, context window, region, or service tier (standard vs. fast). Grouping the cost report by RBAC group gives per-department spend for chargeback without exporting per-user rows. Each request is capped at 31 days wide, starting within the last 365 days, and no earlier than January 1, 2026.

Your Primary Owner can create a key with the read:analytics scope under **Organization settings > API**. Cost and usage data typically lands within about four hours (occasionally up to 24) and past months can still be revised. Engagement endpoints such as users, skills, plugins, and connectors update daily with roughly a one-day lag. **[Learn more](https://platform.claude.com/docs/en/manage-claude/analytics-api)** and review the **[API reference guide](https://platform.claude.com/docs/en/api/admin/analytics)**.

### Per-user skills, plugin, and connector usage

The Analytics API also breaks skill, plugin, and connector usage down per user. The `skills`, `plugins`, and `connectors` endpoints each support a `group_by[]=user_id` parameter, turning the org-wide totals you see in the dashboard into one row per user per skill (or plugin, or connector)—so you can see exactly who is running a given skill, how often, and which team members have actually invoked a plugin you rolled out. You can also group by RBAC group or product surface, or filter down to a single skill, plugin, or connector by name.

This is useful for the same per-skill ROI questions above, just broken down by individual user instead of exported to a spreadsheet—for example, confirming a plugin rollout actually landed with the team it was distributed to, rather than just checking that it was installed. Learn more in the API reference: **[skills](https://platform.claude.com/docs/en/api/admin/analytics/skills/list)**, **[plugins](https://platform.claude.com/docs/en/api/admin/analytics/plugins/list)**, **[connectors](https://platform.claude.com/docs/en/api/admin/analytics/connectors/list)**.

### Admin API

For organizations managing limits across many groups, the **[Admin API](https://support.claude.com/en/articles/15330651-claude-enterprise-admin-api-reference-guide)** moves cost-control workflows into scripts — automating increase-request reviews, flagging members near their limits, and surfacing rapidly changing usage at scale. The API reads every member's effective limit and month-to-date spend and sets or clears per-user overrides. Group, seat-type, org-level limits, and pooled group budgets are still configured in Organization settings. The Admin API's user-management endpoints (currently in beta for Enterprise organizations) also let you create groups, add or remove members, and read your custom roles programmatically. See **[User management](https://platform.claude.com/docs/en/manage-claude/user-management)**.

The Admin API can also list project tags, add values to a tag's list, and set a project's tags. These endpoints are in beta. Learn more about **[tracking spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)**.

### Spend-threshold alerts

Spend-threshold alerts notify admins at 75% and 90% of an org-level spend limit, giving you time to raise the cap before anyone is blocked mid-task. Pooled group budgets send their own alerts to billing admins at 50%, 75%, 95%, and 100% of the pool.

### In-product surveys

The analytics above tell you how much your team uses Claude; surveys tell you what they're doing with it and what's getting in their way. From **[Analytics > Surveys](https://claude.ai/analytics/surveys)**, admins can send users a short survey that appears in Cowork or chat at a natural break in their work. Pick the audience by group, set a window, and review aggregated results in the console, including response rate, a breakdown by surface and group, and a feed of written answers, with a CSV export per survey. Learn more about **[creating surveys for your organization](https://support.claude.com/en/articles/16764057)**.

### Time at limit (Usage page)

The Usage page in **Organization settings > Usage** opens with a view of how often members are reaching their spend limits. It shows time at limit per active seat this month, for all members and for your power users (the top 10% by spend), plotted against prior months with a forecast. It also calls out which group or limit type accounts for the most time at limit, so you know where to look first.

Use this view as your check on whether limits fit how people work. Rising time at limit means members are getting blocked mid-task. You can adjust limits from the same page: raise a default, or increase the limits of the members who reached them.

### Smart reports

Analytics shows how much each team spends. Smart reports show what that spend is producing. Scope a report to a team, a date range, and the products you want to include. Claude reviews a sample of transcripts and breaks down spend, at list price, by workstream and output type.

For consumption management, focus on these sections:

- **Cost per session by type of output.** See which kinds of work are expensive to produce, and whether that cost matches their value.

- **Most common frictions** and **Inefficiencies.** Rework loops and sessions with no usable output are spend with no return. Repeated friction often points to a connector or setting you can turn on in minutes.

- **Recommendations.** See the recurring workflows you can turn into skills. Packaging repeated work as a shared skill gets the whole team a consistent result faster. Once it's rolled out, track its cost and ROI in the Skills view.

- **Most expensive sessions.** See where spend concentrates.

Smart reports are designed to help you understand adoption and plan investment, not to evaluate individual performance. For availability, setup, and how to create and share reports, see **[Get started with smart reports](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports)**.

### Surveys

You can run a short survey inside Claude to learn what people use Claude for, what it's worth to them, and where they're stuck. Then compare their answers with your spend data.

Surveys show up as a card between tasks in Claude Cowork, or after a reply in chat, and never interrupt a running task. You can send one to all members or to specific groups, pick Cowork, chat or both, and set start and end dates. Each user sees a survey only once. Results update while the survey is live: response rate, bar charts for multiple-choice questions, and a feed of written answers you can filter by group. You can also export them to CSV.

For consumption management, surveys are useful for:

- **Checking value behind high spend.** When a group is often at its limit, ask what it's using Claude for before you raise or lower the cap.

- **Filling in your ROI numbers.** Ask how much time Claude saves on key workflows, and use the answers as your value-per-run estimates in the Skills ROI analysis.

- **Finding friction.** Ask where Claude isn't helping. Answers often point to a connector, skill, or model setting to change.

**How to configure:** **Analytics > Surveys > New survey**. Primary Owners, Owners, Admins, and custom roles with Analytics view access can create surveys and see results. Responses go to your org's admins, and Anthropic accesses them only as needed to run the service. Don't put regulated data such as PHI in responses. Responses aren't anonymous: the export includes each respondent's email. See **[Create surveys for your organization](https://support.claude.com/en/articles/16764057-create-surveys-for-your-organization)**.

---

## End user education

Technology controls will get you most of the way, but user behavior drives the rest. A team that understands how consumption works will make better choices independently—and surface fewer edge cases for you to troubleshoot.

### What to communicate to end users

When you onboard users, share the following:

**How Claude is billed**

- Usage is measured in tokens. Long prompts and long conversations consume more tokens.

- Claude Code and Cowork sessions are significantly more token-intensive than chat. A single long coding session can use many more tokens than a typical chat session.

- Check your usage in settings by toggling to **Settings → Usage**.

**How to choose a model**

- Start with Opus for most coding and other multi-step work. Sonnet handles most everyday chat tasks well.

- Your org has a default model set for new conversations; you can still pick a different model. Choose it at the start of a task.

- The model selector is visible in the interface—remind users to check it, especially if they're running complex tasks.

- Unless your admin has turned on Always start with the default model, the model selector remembers your last choice, so check it before you start a task.

- The effort level appears next to the model name. Higher effort means more thorough responses but higher token consumption, so match it to the task.

**What happens when they hit a cap**

- Users are notified in-product as they approach their spend limit and, once they hit it, can click "Request more usage" to send an increase request to admins without leaving Claude. Tell users who their approver is and your expected turnaround.

- Nothing they've already produced is lost. The request that's already in flight completes, but further requests are blocked, so a multi-step Claude Code or Claude Cowork task may pause before it finishes. They can pick the work back up as soon as an admin raises the limit, or when limits reset at 00:00 UTC on the 1st of the month.

- If your group uses a pooled budget, usage can pause when the shared pool runs out, even if you haven't reached your own limit.

**Resources to share with users**

- **[Anthropic Academy](https://www.anthropic.com/learn)**

- **[Change the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)**
---

SOURCE: https://support.claude.com/en/articles/14793921-find-and-join-a-console-organization

# Find and join a Console organization

Organization discovery lets you find and join your company’s existing Console organization when you start the sign-up flow with a business email address. Instead of creating a personal account, you can request to join—or be added automatically—depending on your organization’s configuration.

**Note:** Organization discovery only applies to organization accounts on the Console, not individual accounts, and must be enabled by an Admin before the capability is available. It’s unavailable for organizations that have single sign-on (SSO) enabled. If your organization uses SSO, your existing provisioning settings remain in effect.

## Admin setup

### Enable discoverability

Admins can manage organization discovery from the **Security** page.

**To enable discoverability:**

1. Log in as an Admin.

2. Go to the **[Security](https://platform.claude.com/settings/security)** page.

3. Your organization’s domains are listed at the top of the page.

4. Find the domain you want people to search for and click the toggle under **Discoverable**.

5. Find **New member approval** under **User provisioning** and choose either "Approve automatically" or "Require admin approval."

### Configure allowed domains

Admins can specify which email domains are allowed to discover and join the organization by clicking “Add domain” under **Domains** on the **Security** page. The organization owner’s domain appears on the **Domains** list automatically. Admins can configure additional allowed domains by adding them to the list, verifying them, and toggling **Discoverable** on. Personal email domains (like Gmail) and .edu domains can’t be added to the list.

### Choose an approval mode

Admins select how join requests are handled:

- **Approve automatically:** People are added to the organization automatically when they ask to join. They can immediately access the workspaces and resources their role permits.

- **Require admin approval:** An admin reviews and approves each join request individually. People aren’t added to the organization until an admin approves the request.

---

## How to find and join an organization

When someone signs up for the Console with a business email address that matches a discoverable organization, they’ll see the option to join during the signup flow. They can choose to join or continue with a personal account.

- If the organization uses “Approve automatically” to handle join requests, they’re added to the Console organization immediately.

- If the organization uses “Require admin approval” for join requests, a request is sent to the admin for review. The requester can choose to continue with a personal account until the request is approved or denied.

If multiple organizations share the same email domain and are all discoverable, the requester sees all of them and can choose which one to join.

---

## Other ways to join an organization

In addition to organization discovery, there are a few other ways to join a Console organization:

- **Email invitation:** An Admin or existing member of the organization may send you an email invitation to join.

- **Admin invitation:** An Admin can add you directly from the **Members** page (platform.claude.com/settings/members).

---

## SSO and organization discovery

Organization discovery isn’t available for Console organizations with single sign-on enabled. If your organization uses SSO, the feature doesn’t apply—your existing provisioning settings (including any just-in-time provisioning) remain unchanged. To enable organization discovery, SSO must be turned off first.
---

SOURCE: https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization

# Set a default model for your organization

This guide explains how to choose the Claude model that new conversations start on across your organization. You can set one default for your whole organization, or set different defaults for specific custom roles. You can also make every new conversation start on your default model and effort level, even after users pick a different model.

Default model settings are available for Enterprise plan organizations. Primary Owners, Owners, and members whose custom role grants the Identity & Access permission can manage them in **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

You can also set the default effort level that new conversations start on, or leave it on Anthropic's recommended default effort. To control which models members can use and cap the effort level they can select, see **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)**.

---

## How default models work

When you set or change a default model, it replaces the model currently selected in each member’s model picker. New conversations in chat, Cowork, Claude Code, Claude for Office, Claude Design, and Claude Science then start on the model you’ve chosen.

**Note:** Not all models are available in every product. If the selected model is not available in the product, Anthropic’s recommendation is used as default.

Users can still select a different model for any conversation. By default, Claude remembers each user's last selection, so their next conversation starts on whichever model they last used. When you update the default again, the new default replaces their selection. To have every new conversation start on the default instead, see **[Always start new chats on the default model](#h_bc399beba0)** below.

For example: you set the organization default to Claude Sonnet 4.6, and every member’s new conversations start on Sonnet 4.6. A member switches a conversation to Claude Opus 4.7, so their next conversations start on Opus 4.7. When you later change the organization default, the new default replaces their selection again. If you turn on **Always start with the default model and effort level**, their next chat starts on Sonnet 4.6 no matter which model they used last.

You can set a default at two levels:

- Organization default: applies to every member of your organization.

- Custom role default: applies to members assigned to that role and takes precedence over the organization default.

If you turn on the **[model router (beta)](https://support.claude.com/en/articles/18415222)**, Auto becomes the default in the unified Claude experience for members who have it, in place of the organization or custom role default. Your default model still applies in other products, such as Claude Code.

Alongside the default model, you can set a default effort level. New conversations on the default model start at that effort level. Members can still change the effort level for any conversation, within the organization's effort cap for that model and any cap set by their custom role. If the default effort is higher than a cap that applies to a member, their conversations start at the highest level they're allowed.

**Note:** Members on Claude Code CLI versions earlier than 2.1.199 won't pick up the organization default. Versions 2.1.196 through 2.1.198 also had a bug where setting a specific organization default caused other enabled models to disappear from the model picker in the CLI and VS Code extension; updating to 2.1.199 or later resolves both.

For member-facing CLI instructions, see **[Claude Code model configuration](https://support.claude.com/en/articles/11940350)**.

For member-facing instructions on switching models, see **[Change the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)**.

---

## Set the organization default model

The organization default applies to every member. To set it:

1. Navigate to **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

2. Under **Default model**, select an option under the model dropdown list:

  1. "Use Anthropic’s recommended default": Anthropic’s recommended model that updates automatically when new models are released.

  2. "Choose a specific model": a specific model. When a newer version of that model is released, the default may move to it. The Models page shows the date ahead of time, and your organization can opt out of that update.

3. If you select "Choose a specific model," choose a model from the list. Only models enabled under **Model access** on the same page can be selected.

4. Click "Save changes."

---

## Set the default effort level

The default effort level applies to new conversations on the organization default model. To set it:

1. Navigate to **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

2. Under **Default model**, select an option under the effort level dropdown list:

  1. "Use Anthropic's recommended default effort": Anthropic's recommended effort level for the default model, which updates automatically when recommendations change.

  2. Choose a level from the list. Available effort levels differ depending on the model, and some models don't support effort level settings at all.

3. Click "Save changes."

The default effort level can't be higher than the organization's effort cap for the default model. If you lower that cap below the current default effort, the default effort is lowered to match.

---

## Always start new chats on the default model

By default, each user's next conversation starts on the model they last used. Turn on this setting to have every new conversation start on your organization's default model and default effort level instead.

1. Navigate to **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

2. Under **Default model**, select "Choose a specific model," then choose a model. This setting isn't available with Anthropic's recommended default.

3. Turn on **Always start with the default model and effort level**.

4. Click "Save."

With this setting on:

- Every new conversation starts on the default model at the default effort level. The exception is members who have Auto through the **[model router (beta)](https://support.claude.com/en/articles/18415222)**: on web and desktop, their new chats in the unified Claude experience start on Auto, even if they switched models in their last chat.

- Users can still change the model and effort level within a conversation. Their next conversation starts on the default again.

- When the default model changes, new conversations move to the new default. For example, if your default moves to a newer version of the model you chose, every user's next conversation starts on the newer version.

This setting applies in chat, Cowork, Claude Code, Claude for Office, Claude Design, and Claude Science.

### In projects

Projects keep their own model selection. Claude remembers the model each user last picked in each project, and this setting doesn’t override that choice in existing chat projects. With **Always start with the default model and effort level** turned on:

- New projects start on the default model.

- Existing chat projects start on the model the user last selected in that project.

- New Cowork tasks in a project start on the default model.

### For a custom role

Custom roles that set their own default model have the same switch in the role editor.

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit.

3. Select the “Models” tab and choose a default model for the role.

4. Turn on **Always start with the default model and effort level**.

5. Click "Save role."

---

## Set a default model for a custom role

Custom role defaults let you set different starting models for different teams. For example, you can keep most of your organization on the recommended default while a specific group starts on a different model.

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit, or create a new role.

3. Select the **Models** tab, then under **Default model**, select a model. Roles are set to "Organization default" unless you choose a specific model. Only models the role has access to can be selected.

4. Click "Save role" to save your changes.

A role’s default model takes precedence over the organization default for members assigned to that role.

If a member belongs to multiple groups whose custom roles set different default models, the most capable model will be the default. Capability is determined first by model family (Haiku, Sonnet, Opus), then release date, so more capable model families take precedence, and newer models within the same family take precedence.

The role's effort cap for the default model, if any, still applies. A role can't set an effort cap higher than the organization's cap for that model. For details, see **[Limit the maximum effort level for a custom role](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization#h_e693614582)**.

**Note:** Custom roles only affect members whose role is set to "Custom." Members with the User, Admin, or Owner roles get the default model from the organization setting, not from custom roles.

For details on creating roles and assigning them to groups, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)**.

---

## Set the default effort level for a custom role

The default effort level applies to new conversations on the role's default model. To set it:

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit, or create a new role.

3. Select the **Models** tab, then under **Default model**, select a model. Roles are set to "Organization default" unless you choose a specific model. Only models the role has access to can be selected.

4. Under **Default model**, select an option under the effort level dropdown list:

  1. **Use Anthropic's recommended default effort:** Anthropic's recommended effort level for the default model, which updates automatically when recommendations change.

  2. **Choose a level from the list.** Available effort levels differ depending on the model, and some models don't support effort level settings at all.

5. Click "Save changes."

The default effort level can't be higher than the organization's effort cap for the default model. If you lower that cap below the current default effort, the default effort is lowered to match.

---

## Default model and Claude Code managed settings

If your organization also configures Claude Code through `managed-settings.json`, the model setting there takes precedence. When model is set in managed settings, Claude Code CLI and IDE start on that model and ignore the default you set in **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

If `managed-settings.json` specifies `availableModels` that doesn't contain the default model, Claude CLI bypasses `availableModels` and starts on the selected default model unless `enforceAvailableModels` is set.

A `managed-settings.json` file applies only to sessions that run on the device that has the file, including local Cowork tasks. An `availableModels` list that you set in **[Organization settings > Claude Code > Managed settings](https://claude.ai/admin-settings/claude-code)** also applies to Claude Code cloud sessions, but not to Cowork or the unified Claude experience. To control which models are available there, use **[Organization settings > Models](https://claude.ai/admin-settings/models)**. For details on each surface, see **[Surface coverage](https://code.claude.com/docs/en/model-config#surface-coverage)** in the Claude Code docs. For consistent behavior across all Claude Code surfaces, we recommend setting the default here alone. For more on managed settings, see **[Claude Code settings](https://code.claude.com/docs/en/settings#settings-files)**.
---

SOURCE: https://support.claude.com/en/articles/15330651-claude-enterprise-admin-api-reference-guide

# Claude Enterprise Admin API reference guide

This guide covers **spend limits** and **spend limit increase requests** for your Claude Enterprise organization using the Claude Enterprise Admin API. Spend limits let you cap each member's usage credit spending over a recurring period, see where each member's limit is inherited from, and review or act on members' requests for a higher limit.

For per-user and time-bucketed usage and cost reporting, see the **[Analytics API reference guide](https://platform.claude.com/docs/en/api/admin/analytics)**. To set project tags with the Admin API (in beta), see **[Track spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)**.

Claude Enterprise Admin API is currently in public beta and available to organizations on Enterprise plans with usage credits enabled.

## Overview

There are eight endpoints across two resources:

| **Resource**                      | **Endpoints**                                                                                                                                                                                                                                                  | **Use for**                                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Spend limits**                  | `GET /v1/organizations/spend_limits/effective`<br>`GET /v1/organizations/spend_limits/{spend_limit_id}`<br>`POST /v1/organizations/spend_limits`<br>`DELETE /v1/organizations/spend_limits/{spend_limit_id}`                                                   | Read each member's effective limit and period-to-date spend; set or clear a per-user override.              |
| **Spend limit increase requests** | `GET /v1/organizations/spend_limit_increase_requests`<br>`GET /v1/organizations/spend_limit_increase_requests/{id}`<br>`POST /v1/organizations/spend_limit_increase_requests/{id}/approve`<br>`POST /v1/organizations/spend_limit_increase_requests/{id}/deny` | List members' requests for a higher limit, with the context needed to decide; approve or deny each request. |

Use the **spend limits** endpoints to answer, “What limit applies to each member, where does it come from, and how close are they to it?" and to set a per-user override. Use the **spend limit increase requests** endpoints to work the queue of member-submitted requests.

## Prerequisites and authentication

- Your organization must be on a Claude Enterprise plan.

- Usage credits must be enabled for your organization. Your Primary Owner can enable this under **Billing settings** in Claude.

- The Primary Owner needs to mint an Admin API key with one or both of the following scopes:

  - **`read:spend_limits`** (required for all `GET` endpoints)

  - **`write:spend_limits`** (required for `POST` and `DELETE` endpoints)

Pass the key in the **`x-api-key`** header on every request.

**Important:** Don't share API keys publicly or check them into source control.

## Create an Admin API key for your Claude Enterprise organization

1. **Sign in as the Primary Owner**—Only your organization's own Primary Owner can create these keys, even if your organization is linked to a parent organization.

2. **Open API settings**—Go to **[Organization settings > API](https://claude.ai/admin-settings/api-access)** and find the **Keys** section.

3. **Click and create key**—Name the key and select the scopes you need from the **[scopes table](https://platform.claude.com/docs/en/manage-claude/admin-api-keys#choose-scopes-for-a-claude-enterprise-key)**. You can combine scopes from different APIs (for example, `read:analytics` and `read:spend_limits`) on a single key.

4. **Copy and store the secret**—Copy the displayed secret (starting with `sk-ant-api01-`) and store it in your secrets manager. The full secret is shown only once.

## Base URL

```
https://api.anthropic.com
```

## Rate limiting

All eight endpoints share a single per-organization limit of **60 requests per minute**. Requests over the limit return **429 Too Many Requests**.

## Pagination

`GET /v1/organizations/spend_limits/effective` and `GET /v1/organizations/spend_limit_increase_requests` are paginated with an **opaque cursor**. The first request returns up to `limit` rows plus a `next_page` cursor. Pass that cursor unchanged as the `page` parameter on the next request, and repeat until `next_page` is `null`.

**Important:** Don’t change query parameters mid-sequence. Cursors are bound to the filters that issued them. If you change `user_ids[]`, `status[]`, or `actor_ids[]` and pass an old cursor, you'll get a 400 with "cursor does not match current query parameters". Start a new sequence from the first page instead.

Treat the cursor string as opaque: don't parse, modify, or construct it yourself.

## Serializing list parameters

List parameters use bracket notation: repeat the parameter name with `[]` for each value.

```
user_ids[]=user_01AbCdEfGh&user_ids[]=user_01JkLmNoPq
```

## Error responses

| **Status** | **Meaning**                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400        | Invalid input, unsupported parameter value, page cursor does not match current parameters, or a precondition is not met (see per-endpoint Validations). |
| 401        | Missing `x-api-key` header.                                                                                                                             |
| 403        | API key is missing the required scope (`read:spend_limits` or `write:spend_limits`).                                                                    |
| 404        | Resource not found, or API key is unknown, expired, or revoked.                                                                                         |
| 429        | Rate limit exceeded.                                                                                                                                    |
| 500        | Internal error.                                                                                                                                         |

Error bodies have the shape:

```
{"type": "error", "error": {"type": "<error_type>", "message": "..."}, "request_id": "req_..."}
```

`error.type` is a status-dependent discriminator: `invalid_request_error` (400), `authentication_error` (401), `permission_error` (403), `not_found_error` (404), `rate_limit_error` (429), `api_error` (500). `request_id` is always present and is the value to quote when contacting support. The Validations table under each endpoint lists the specific messages.

---

## Concepts

### The spend limit hierarchy

Each member's usage credit spending is capped by an **effective spend limit**, resolved from a hierarchy of scope levels. When a member has no per-user override, they inherit the limit configured for their seat tier, their group (if your organization uses group-based limits), or the organization-wide default.

Reading `GET /v1/organizations/spend_limits/effective` returns every current member with their resolved effective limit, where that limit was resolved from (`source`), and their period-to-date spend. Setting a per-user override via `POST /v1/organizations/spend_limits` pins a member to a specific limit regardless of what they would otherwise inherit. Deleting the override returns them to the inherited limit.

### Scope

A scope identifies the level a spend limit is written or resolved at:

| **Type**       | **Fields**      | **Meaning**                                                                                                                                                   |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user`         | `user_id`       | A specific member. `user_id` matches the IDs returned by the Admin API users endpoints.                                                                       |
| `seat_tier`    | `seat_tier`     | A seat tier default. `seat_tier` values are fully-qualified identifiers such as `enterprise_standard` or `enterprise_tier_1`; additional values may be added. |
| `rbac_group`   | `rbac_group_id` | A group default, when your organization manages limits by group.                                                                                              |
| `organization` | —               | The organization-wide default.                                                                                                                                |

`scope.type` is an open string. Clients should treat unknown values as opaque and fall through rather than fail. Additional scope types may be added in future.

### Period

`period` is the recurring window over which the limit is enforced and spend resets. The only value today is `"monthly"`.

`period` is an open string. Clients should treat unknown values as opaque and fall through rather than fail. Additional period values may be added in the future.

### Amounts and currency

All monetary values are strings in **minor units of the organization's billing currency** (cents, for USD). For example, `"50000"` represents 500.00 USD. Parse as a decimal and divide by 100 to display dollars. Avoid binary floating-point for large values.

`amount` is **nullable**: `null` means **unlimited** (no limit). `"0"` means usage credits are **disabled** for that member.

`period_to_date_spend` is the member's usage credit accrued since the start of the current `period`, in the same minor-unit format. It may include a fractional part (for example, `"41280.125"`).

### Increase request lifecycle

A **spend limit increase request** is created when a member clicks "request more usage" in claude.ai. Requests are not created via this API.

| **Status** | **Meaning**                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pending`  | Awaiting admin action. The request normally carries a live `spend_summary` so you can see the member's current effective limit and period-to-date spend while deciding. `spend_summary` may be `null` if it couldn’t be computed, so handle that case.                                                                                                                                                     |
| `approved` | The request was resolved with approval: either an admin approved it explicitly (writing a per-user spend limit at the admin-supplied amount), another admin action made usage credits available to the member (for example, raising a seat-tier limit or enabling usage credit billing for the organization), or Anthropic support raised a limit on the organization's behalf. `spend_summary` is `null`. |
| `denied`   | An admin declined. `spend_summary` is `null`. The member can send a new request right away. An admin can still raise the member's limit directly at any time.                                                                                                                                                                                                                                              |

Both `approved` and `denied` are terminal. A member has at most one `pending` request at a time.

Approving via `POST …/approve` writes the same per-user spend limit row that `POST /v1/organizations/spend_limits` writes. Setting a spend limit directly does *not* transition a pending request. Use the approve endpoint to resolve a request.

By default, Anthropic emails the member when their request is approved or denied. Pass `suppress_notification: true` on approve or deny to suppress that email (for example, when your own system notifies the member).

---

## The SpendLimit object

A configured limit at one scope level.

```
{
  "type": "spend_limit",
  "id": "spl_01AbCdEfGhIjKlMnOpQrSt",
  "created_at": "2026-05-01T12:00:00Z",
  "updated_at": "2026-05-03T09:14:11Z",
  "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
  "amount": "50000",
  "currency": "USD",
  "period": "monthly"
}
```

| **Field**    | **Type**          | **Description**                                                                 |
| ------------ | ----------------- | ------------------------------------------------------------------------------- |
| `type`       | string            | Always `"spend_limit"`.                                                         |
| `id`         | string            | Prefixed `spl_`.                                                                |
| `created_at` | string (RFC 3339) | When this limit was first set.                                                  |
| `updated_at` | string (RFC 3339) | When this limit was last changed.                                               |
| `scope`      | Scope             | The level this limit is written at. See the "Scope" section.                    |
| `amount`     | string or null    | Limit for the `period`, in minor units. `null` means unlimited.                 |
| `currency`   | string            | ISO 4217. The organization's billing currency.                                  |
| `period`     | string            | The recurring window over which `amount` is enforced. See the "Period" section. |

## The SpendSummary object

A computed per-member report row: the member's effective limit, where it came from, and their period-to-date spend. Not an addressable resource (no `id`).

```
{
  "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
  "amount": "50000",
  "currency": "USD",
  "period": "monthly",
  "source": { "type": "seat_tier", "seat_tier": "enterprise_standard" },
  "spend_limit_id": "spl_01XyZaBcDeFgHiJkLmNoPq",
  "period_to_date_spend": "31402.5"
}
```

| **Field**              | **Type**               | **Description**                                                                                                        |
| ---------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `scope`                | Scope (`type: "user"`) | The member this row is for.                                                                                            |
| `amount`               | string or null         | The effective limit for the `period`, in minor units. `null` means unlimited; `"0"` means usage credits are disabled.  |
| `currency`             | string                 | ISO 4217.                                                                                                              |
| `period`               | string                 | The period of the spend limit that `source` resolved to. See the "Period" section.                                     |
| `source`               | Scope                  | Where `amount` was resolved from in the hierarchy. Equals `scope` when the member has a per-user override.             |
| `spend_limit_id`       | string                 | ID of the `SpendLimit` that `source` resolved to. Fetch it with `GET /v1/organizations/spend_limits/{spend_limit_id}`. |
| `period_to_date_spend` | string                 | The member's usage credits accrued since the start of the current `period`, in minor units.                            |

## The SpendLimitIncreaseRequest object

```
{
  "type": "spend_limit_increase_request",
  "id": "slir_01AbCdEfGhIjKlMnOpQrSt",
  "created_at": "2026-05-04T16:22:09Z",
  "status": "pending",
  "resolved_at": null,
  "resolved_by": null,
  "actor": {
    "type": "user_actor",
    "user_id": "user_01AbCdEfGh",
    "name": "Jane Smith",
    "email_address": "jane@example.com"
  },
  "spend_summary": {
    "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
    "amount": "50000",
    "currency": "USD",
    "period": "monthly",
    "source": { "type": "seat_tier", "seat_tier": "enterprise_standard" },
    "spend_limit_id": "spl_01XyZaBcDeFgHiJkLmNoPq",
    "period_to_date_spend": "48900"
  }
}
```

| **Field**       | **Type**                  | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`          | string                    | Always `"spend_limit_increase_request"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `id`            | string                    | Prefixed `slir_`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `created_at`    | string (RFC 3339)         | When the member submitted the request.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `status`        | string                    | `pending`, `approved`, or `denied`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `resolved_at`   | string (RFC 3339) or null | When the request was approved or denied. `null` while pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `resolved_by`   | Actor or null             | Who approved or denied the request: either a `user_actor` (an admin acted in claude.ai) or a `scoped_api_key_actor` (resolved via this API). When a request is auto-resolved by an admin action in claude.ai (for example, raising a seat-tier limit, enabling usage credit billing for the organization, or raising the member's limit), `resolved_by` is the acting admin's `user_actor`. `null` while pending, when the resolving admin's account has since been deleted, or when the request was resolved by Anthropic support. A `scoped_api_key_actor` may reference a key that has since been deleted or revoked. Treat `scoped_api_key_id` as a historical reference and tolerate lookup failures. |
| `actor`         | Actor (`user_actor`)      | The member who submitted the request.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `spend_summary` | SpendSummary or null      | Live decision context for the requester: their effective limit and period-to-date spend. Present while `status` is pending (may be `null` if the summary couldn’t be computed); always `null` once resolved.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

### Actor

| **Field**           | **Type**       | **Description**                                                                                                  |
| ------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------- |
| `type`              | string         | `user_actor` or `scoped_api_key_actor`.                                                                          |
| `user_id`           | string         | Present on `user_actor`. The user's ID; same value accepted by `actor_ids[]`.                                    |
| `name`              | string or null | Present on `user_actor`. The user's name; `null` if the account has been deleted or the user has not set a name. |
| `email_address`     | string or null | Present on `user_actor`. The user's email; `null` if the account has been deleted.                               |
| `scoped_api_key_id` | string         | Present on `scoped_api_key_actor`. Prefixed `apikey_`.                                                           |

---

## Spend limits

### 1. List effective spend limits

```
GET /v1/organizations/spend_limits/effective
```

Returns **every current member** of the organization with their resolved effective limit and period-to-date spend. Members without a per-user override appear with `source.type` of `seat_tier`, `rbac_group`, or `organization`. Ex-members aren’t listed.

Requires scope: `read:spend_limits.`

#### Query parameters

| **Field**    | **Type**                | **Required** | **Default** | **Description**                                                                                                           |
| ------------ | ----------------------- | ------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| `user_ids[]` | string, max 100 entries | No           | all members | Narrow to specific members. Accepts `user_...` IDs. An entry that isn’t a current member is silently omitted from `data`. |
| `limit`      | integer 1–1000          | No           | 20          | Rows per page.                                                                                                            |
| `page`       | opaque cursor string    | No           | —           | The `next_page` value from a previous response.                                                                           |

#### Response fields

| **Field**   | **Type**              | **Description**                                                                          |
| ----------- | --------------------- | ---------------------------------------------------------------------------------------- |
| `data`      | array of SpendSummary | One entry per member, ordered by when the member joined the organization (newest first). |
| `next_page` | string or null        | Opaque cursor for the next page; `null` when no more pages.                              |

#### Example request

```
curl "https://api.anthropic.com/v1/organizations/spend_limits/effective?limit=20" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY"
```

#### Example response

```
{
  "data": [
    {
      "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
      "amount": "50000",
      "currency": "USD",
      "period": "monthly",
      "source": { "type": "seat_tier", "seat_tier": "enterprise_standard" },
      "spend_limit_id": "spl_01XyZaBcDeFgHiJkLmNoPq",
      "period_to_date_spend": "31402.5"
    }
  ],
  "next_page": "page_..."
}
```

#### Validations

| **Condition**                                     | **Status** | **Message**                                                 |
| ------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| `user_ids[]` entry malformed                      | 400        | `user_ids[]: entry is not a valid user ID`                  |
| `user_ids[]` has more than 100 entries            | 400        |                                                             |
| `limit` outside 1–1000                            | 400        |                                                             |
| `page` cursor invalid                             | 400        | `page: invalid cursor`                                      |
| `page` cursor does not match current `user_ids[]` | 400        | `page: cursor does not match current query parameters`      |
| `page` cursor from a different API version        | 400        | `page: cursor was issued by a different API version`        |
| Organization is not on an Enterprise plan         | 400        | `this endpoint is not supported for this organization type` |
| Usage credit billing not enabled                  | 400        | `overage billing is not enabled for this organization`      |

---

### 2. Get a spend limit

```
GET /v1/organizations/spend_limits/{spend_limit_id}
```

Returns a single spend limit by ID. Use this to inspect the row that a `SpendSummary.spend_limit_id` or a `POST` response referenced.

Requires scope: `read:spend_limits`.

#### Path parameters

| **Field**        | **Type** | **Description**  |
| ---------------- | -------- | ---------------- |
| `spend_limit_id` | string   | Prefixed `spl_`. |

#### Response

A SpendLimit object.

#### Example request

```
curl "https://api.anthropic.com/v1/organizations/spend_limits/spl_01AbCdEfGhIjKlMnOpQrSt" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY"
```

#### Validations

| **Condition**                                   | **Status** | **Message**                                                 |
| ----------------------------------------------- | ---------- | ----------------------------------------------------------- |
| `spend_limit_id` not found in this organization | 404        |                                                             |
| Organization is not on an Enterprise plan       | 400        | `this endpoint is not supported for this organization type` |
| Usage credit billing not enabled                | 400        | `overage billing is not enabled for this organization`      |

---

### 3. Set a spend limit

```
POST /v1/organizations/spend_limits
```

Sets a **per-user** spend limit override. Upsert: setting a limit for a user who already has one overwrites it in place.

Only `scope.type: "user"` is accepted. Seat-tier, group, and organization-level defaults are configured in claude.ai settings.

Setting a spend limit directly does *not* transition a member's pending increase request. Use the approve endpoint to resolve a request.

Requires scope: `write:spend_limits`.

#### Request body

| **Field** | **Type**       | **Required** | **Description**                                                                                                                                                         |
| --------- | -------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scope`   | object         | Yes          | `{ "type": "user", "user_id": "user_..." }`.                                                                                                                            |
| `amount`  | string or null | Yes          | New limit for the `period`, in minor units, as a non-negative integer decimal string. `"0"` disables usage credit for the member. `null` removes the limit (unlimited). |
| `period`  | string         | No           | Default `"monthly"`. See the "Period" section.                                                                                                                          |

#### Response

A SpendLimit object reflecting the written override.

#### Example request

```
curl -X POST "https://api.anthropic.com/v1/organizations/spend_limits" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY" \
  -H "content-type: application/json" \
  -d '{"scope": {"type": "user", "user_id": "user_01AbCdEfGh"}, "amount": "75000"}'
```

#### Example response

```
{
  "type": "spend_limit",
  "id": "spl_01RsTuVwXyZaBcDeFgHiJk",
  "created_at": "2026-05-11T10:02:44Z",
  "updated_at": "2026-05-11T10:02:44Z",
  "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
  "amount": "75000",
  "currency": "USD",
  "period": "monthly"
}
```

#### Validations

| **Condition**                                                | **Status** | **Message**                                                 |
| ------------------------------------------------------------ | ---------- | ----------------------------------------------------------- |
| `scope.type` is not `"user"`                                 | 400        | `scope.type: not yet supported`                             |
| `scope.user_id` malformed                                    | 400        | `scope.user_id: malformed`                                  |
| `scope.user_id` not a member of this organization            | 400        | `scope.user_id: not a member of this organization`          |
| `amount` negative, fractional, or not a valid decimal string | 400        |                                                             |
| `period` is not `"monthly"`                                  | 400        | `period: not yet supported`                                 |
| Organization is not on an Enterprise plan                    | 400        | `this endpoint is not supported for this organization type` |
| Usage credit billing not enabled                             | 400        | `overage billing is not enabled for this organization`      |

---

### 4. Remove a spend limit

```
DELETE /v1/organizations/spend_limits/{spend_limit_id}
```

Removes a **per-user** override so the member falls back to the inherited limit (seat tier, group, or organization default). Seat-tier, group, and organization-level rows can’t be deleted via this endpoint.

Requires scope: `write:spend_limits`.

#### Path parameters

| **Field**        | **Type** | **Description**                                         |
| ---------------- | -------- | ------------------------------------------------------- |
| `spend_limit_id` | string   | Prefixed `spl_`. Must be the ID of a per-user override. |

#### Response

```
{ "type": "spend_limit_deleted", "id": "spl_01RsTuVwXyZaBcDeFgHiJk" }
```

#### Example request

```
curl -X DELETE "https://api.anthropic.com/v1/organizations/spend_limits/spl_01RsTuVwXyZaBcDeFgHiJk" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY"
```

#### Validations

| **Condition**                                               | **Status** | **Message**                                                    |
| ----------------------------------------------------------- | ---------- | -------------------------------------------------------------- |
| `spend_limit_id` not found in this organization             | 404        |                                                                |
| `spend_limit_id` is a seat-tier, group, or organization row | 400        | `Only per-user spend limits can be deleted via this endpoint.` |
| Organization is not on an Enterprise plan                   | 400        | `this endpoint is not supported for this organization type`    |
| Usage credit billing not enabled                            | 400        | `overage billing is not enabled for this organization`         |

---

## Spend limit increase requests

### 5. List increase requests

```
GET /v1/organizations/spend_limit_increase_requests
```

Lists increase requests, most recent first. Requests whose requester is no longer a member of the organization are excluded.

Requires scope: `read:spend_limits`.

#### Query parameters

| **Field**     | **Type**                                       | **Required** | **Default** | **Description**                                             |
| ------------- | ---------------------------------------------- | ------------ | ----------- | ----------------------------------------------------------- |
| `status[]`    | one or more of `pending`, `approved`, `denied` | No           | all         | Filter by status. Repeat the parameter for multiple values. |
| `actor_ids[]` | string                                         | No           | all         | Filter by requester. Accepts `user_...` IDs.                |
| `limit`       | integer 1–1000                                 | No           | 20          | Rows per page.                                              |
| `page`        | opaque cursor string                           | No           | —           | The `next_page` value from a previous response.             |

#### Response fields

| **Field**   | **Type**                           | **Description**                                             |
| ----------- | ---------------------------------- | ----------------------------------------------------------- |
| `data`      | array of SpendLimitIncreaseRequest | Ordered by `created_at` descending.                         |
| `next_page` | string or null                     | Opaque cursor for the next page; `null` when no more pages. |

#### Example request

```
curl "https://api.anthropic.com/v1/organizations/spend_limit_increase_requests?status[]=pending&limit=50" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY"
```

#### Example response

```
{
  "data": [
    {
      "type": "spend_limit_increase_request",
      "id": "slir_01AbCdEfGhIjKlMnOpQrSt",
      "created_at": "2026-05-04T16:22:09Z",
      "status": "pending",
      "resolved_at": null,
      "resolved_by": null,
      "actor": {
        "type": "user_actor",
        "user_id": "user_01AbCdEfGh",
        "name": "Jane Smith",
        "email_address": "jane@example.com"
      },
      "spend_summary": {
        "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
        "amount": "50000",
        "currency": "USD",
        "period": "monthly",
        "source": { "type": "seat_tier", "seat_tier": "enterprise_standard" },
        "spend_limit_id": "spl_01XyZaBcDeFgHiJkLmNoPq",
        "period_to_date_spend": "48900"
      }
    }
  ],
  "next_page": null
}
```

#### Validations

| **Condition**                                                    | **Status** | **Message**                                                             |
| ---------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| `actor_ids[]` entry malformed                                    | 400        | `actor_ids[]: invalid tagged user ID`                                   |
| `limit` outside 1–1000                                           | 400        |                                                                         |
| `page` cursor malformed                                          | 400        | `invalid page cursor format` or `invalid page cursor`                   |
| `page` cursor does not match current `status[]` or `actor_ids[]` | 400        | `page cursor does not match current query parameters`                   |
| `page` cursor from a different API version                       | 400        | `page cursor was issued by a different API version; restart pagination` |
| Organization is not on an Enterprise plan                        | 400        | `this endpoint is not supported for this organization type`             |
| Usage credit billing not enabled                                 | 400        | `overage billing is not enabled for this organization`                  |

---

### 6. Get an increase request

```
GET /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}
```

Returns a single increase request.

Requires scope: `read:spend_limits`.

#### Path parameters

| **Field**                         | **Type** | **Description**   |
| --------------------------------- | -------- | ----------------- |
| `spend_limit_increase_request_id` | string   | Prefixed `slir_`. |

#### Response

A SpendLimitIncreaseRequest object.

#### Example request

```
curl "https://api.anthropic.com/v1/organizations/spend_limit_increase_requests/slir_01AbCdEfGhIjKlMnOpQrSt" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY"
```

#### Validations

| **Condition**                                        | **Status** | **Message**                                                 |
| ---------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| Request not found in this organization               | 404        |                                                             |
| Requester is no longer a member of this organization | 404        |                                                             |
| Organization is not on an Enterprise plan            | 400        | `this endpoint is not supported for this organization type` |
| Usage credit billing not enabled                     | 400        | `overage billing is not enabled for this organization`      |

---

### 7. Approve an increase request

```
POST /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/approve
```

Approves a pending request. Writes a **per-user spend limit** at `amount` for the requester and transitions the request to `approved`. The request doesn’t carry a requested amount, the admin supplies the new limit on approval.

Requires scope: `write:spend_limits`.

#### Path parameters

| **Field**                         | **Type** | **Description**   |
| --------------------------------- | -------- | ----------------- |
| `spend_limit_increase_request_id` | string   | Prefixed `slir_`. |

#### Request body

| **Field**               | **Type** | **Required** | **Default** | **Description**                                                                                |
| ----------------------- | -------- | ------------ | ----------- | ---------------------------------------------------------------------------------------------- |
| `amount`                | string   | Yes          | —           | New per-user limit for the `period`, in minor units, as a non-negative integer decimal string. |
| `period`                | string   | No           | `"monthly"` | See the "Period" section.                                                                      |
| `suppress_notification` | boolean  | No           | `false`     | If `true`, Anthropic doesn’t email the member that their request was approved.                 |

#### Response

The SpendLimitIncreaseRequest in status `approved`, with an additional `spend_limit` field containing the SpendLimit that was written.

#### Example request

```
curl -X POST "https://api.anthropic.com/v1/organizations/spend_limit_increase_requests/slir_01AbCdEfGhIjKlMnOpQrSt/approve" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY" \
  -H "content-type: application/json" \
  -d '{"amount": "75000", "suppress_notification": true}'
```

#### Example response

```
{
  "type": "spend_limit_increase_request",
  "id": "slir_01AbCdEfGhIjKlMnOpQrSt",
  "created_at": "2026-05-04T16:22:09Z",
  "status": "approved",
  "resolved_at": "2026-05-11T10:05:02Z",
  "resolved_by": {
    "type": "scoped_api_key_actor",
    "scoped_api_key_id": "apikey_01ZyXwVuTsRqPoNmLkJiHg"
  },
  "actor": {
    "type": "user_actor",
    "user_id": "user_01AbCdEfGh",
    "name": "Jane Smith",
    "email_address": "jane@example.com"
  },
  "spend_summary": null,
  "spend_limit": {
    "type": "spend_limit",
    "id": "spl_01RsTuVwXyZaBcDeFgHiJk",
    "created_at": "2026-05-11T10:05:02Z",
    "updated_at": "2026-05-11T10:05:02Z",
    "scope": { "type": "user", "user_id": "user_01AbCdEfGh" },
    "amount": "75000",
    "currency": "USD",
    "period": "monthly"
  }
}
```

#### Validations

| **Condition**                                                | **Status** | **Message**                                                 |
| ------------------------------------------------------------ | ---------- | ----------------------------------------------------------- |
| Request not found in this organization                       | 404        |                                                             |
| Requester is no longer a member of this organization         | 404        |                                                             |
| Request already `approved` or `denied`                       | 400        | `spend limit increase request is already resolved`          |
| `amount` negative, fractional, or not a valid decimal string | 400        |                                                             |
| `period` is not `"monthly"`                                  | 400        | `period: not yet supported`                                 |
| Organization is not on an Enterprise plan                    | 400        | `this endpoint is not supported for this organization type` |
| Usage credit billing not enabled                             | 400        | `overage billing is not enabled for this organization`      |

---

### 8. Deny an increase request

```
POST /v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/deny
```

Denies a pending request. Idempotent on `denied`: denying an already-denied request returns 200 with the existing resource. Denying an already-approved request is rejected so automation can distinguish a retry from a conflicting decision.

Requires scope: `write:spend_limits`.

#### Path parameters

| **Field**                         | **Type** | **Description**   |
| --------------------------------- | -------- | ----------------- |
| `spend_limit_increase_request_id` | string   | Prefixed `slir_`. |

#### Request body

| **Field**               | **Type** | **Required** | **Default** | **Description**                                                              |
| ----------------------- | -------- | ------------ | ----------- | ---------------------------------------------------------------------------- |
| `suppress_notification` | boolean  | No           | `false`     | If `true`, Anthropic doesn’t email the member that their request was denied. |

#### Response

A SpendLimitIncreaseRequest in status denied.

#### Example request

```
curl -X POST "https://api.anthropic.com/v1/organizations/spend_limit_increase_requests/slir_01AbCdEfGhIjKlMnOpQrSt/deny" \
  -H "x-api-key: $ANTHROPIC_ADMIN_KEY" \
  -H "content-type: application/json" \
  -d '{"suppress_notification": true}'
```

#### Validations

| **Condition**                                        | **Status**          | **Message**                                                 |
| ---------------------------------------------------- | ------------------- | ----------------------------------------------------------- |
| Request not found in this organization               | 404                 |                                                             |
| Requester is no longer a member of this organization | 404                 |                                                             |
| Request already `approved`                           | 400                 | `spend limit increase request is already approved`          |
| Request already `denied`                             | — (200, idempotent) |                                                             |
| Organization is not on an Enterprise plan            | 400                 | `this endpoint is not supported for this organization type` |
| Usage credits not enabled                            | 400                 | `overage billing is not enabled for this organization`      |
---

SOURCE: https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization

# Enable US-only inference for your organization

This article explains what the **US-only inference** setting does, how to turn it on, and how it affects billing for your Enterprise organization.

US-only inference is available on usage-based Enterprise plans. Primary Owners, Owners, and custom roles with the Privacy permission set to "Can manage" can manage this setting.

## What is US-only inference?

US-only inference keeps your organization's inference, the model processing that happens when Claude generates a response, within the United States.

When the setting is on, all inference for your organization runs on servers located in the United States. This applies to usage across all the Claude apps, including Claude Code, Claude Desktop, etc., and includes background processing like conversation titles and memory. Using US-only inference comes with an increased cost. See **[How billing works](#h_8f4f5c2b9d)** below.

When the setting is off, inference may be routed to servers in other regions for speed and availability.

## Enable US-only inference

1. Navigate to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

2. Find **US-only inference**.

3. Turn on the toggle.

The setting applies to your entire organization. Changes should take effect instantly, but may have some delay based on which of the Claude apps you’re using.

**Note:** If your organization previously opted out of global routing or has US-only inference requirements in its contract, the setting is already on and can't be changed. Your existing pricing terms continue to apply. Contact your account team with questions.

## How billing works

When US-only inference is on, your organization's usage is billed at 1.1x standard API rates for Claude Opus 4.6, Claude Sonnet 4.6, and later models. Your seat fees don't change and the 1.1x rate applies only to usage. Requests on Claude Opus 4.5, Claude Sonnet 4.5, Claude Haiku 4.5, or earlier models are billed at the standard rate.

Learn more about **[how you're billed for your Enterprise plan](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**.

## What US-only inference doesn't cover

US-only inference applies to inference only, where Claude's models process your requests.

It doesn't control:

- **Connectors and third-party services.** When Claude works with a connected service like Slack or Google Drive, that service processes data on its own infrastructure, which may be located outside the US. The US-only inference setting doesn't change where third-party services operate.

- **Data storage.** Where your organization's data is stored is separate from where inference runs.

## Frequently asked questions

### Who can see and change this setting?

Primary Owners, Owners, and members with a custom role that has the Privacy permission set to "Can manage" can change the setting. Members with Privacy set to "Can view" can see it but can't change it.

### Does this setting apply to the Claude API?

This setting applies to your Claude Enterprise organization. For inference location options on the Claude API, see the **[data residency documentation on Claude API Docs](https://platform.claude.com/docs/en/manage-claude/data-residency)**.

### Why don't I see this setting?

US-only inference is only available on usage-based Enterprise plans. If your organization is on a Team plan or a legacy seat-based Enterprise plan, the setting won't appear.
---

SOURCE: https://support.claude.com/en/articles/15455031-covered-models-under-a-business-associate-agreement-baa

# Covered Models under a Business Associate Agreement \(BAA\)

This article is for organizations that use Anthropic's HIPAA-ready services under a Business Associate Agreement (BAA). It explains which configurations are Eligible Services under the BAA and whether you can access Covered Models. **Your organization is responsible for ensuring its use of these services complies with applicable legal obligations.** Learn about **[Business Associate Agreements (BAA) for Commercial Customers](https://support.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers)** and **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)**.

**Important:** You can access Covered Models under Anthropic's BAA in these ways:

- Through the HIPAA-ready API

- Through Chat on HIPAA-ready Enterprise plans

- Through **[Claude Code (local mode) and Cowork (local mode)](https://support.claude.com/en/articles/17318731)** on HIPAA-ready Enterprise plans, with the HIPAA configuration applied to both products and without zero data retention (ZDR) for Claude Code

## Covered Models and data retention

**[Covered Models](https://support.claude.com/en/articles/15425695-covered-models#h_008eefd6e6)** require 30-day data retention on every platform where they're offered, as part of our safety work, and they can't be accessed from organizations or workspaces with zero data retention (ZDR) enabled, unless Anthropic has enabled ZDR for certain Covered Models for your organization or workspace. Learn about **[data retention practices for Covered Models](https://support.claude.com/en/articles/15425996)**.

**Important:** Enterprise Frontier Safeguards (EFS) is not a HIPAA-eligible service and is not covered under your Business Associate Agreement (BAA). Do not send protected health information (PHI) to an organization that uses EFS. If your BAA coverage relies on a Legacy Zero Data Retention (ZDR) arrangement, continue to use a Legacy ZDR organization for workloads that process PHI. Otherwise, use a separate organization with HIPAA readiness turned on.

Access to newly released Covered Models rolls out in stages on subscription and seat-based Enterprise plans, so a model may not appear for your organization right away—no configuration change is needed. Some Covered Models are available only to approved partners under limited access programs.

## Coverage at a glance

Each row in the table is a configuration: a product, how you access it, and whether you're using standard retention or zero data retention. The two right-hand columns show whether that configuration is covered under Anthropic's BAA and whether it can access Covered Models.

**Note:** Coverage under Anthropic's BAA always requires (a) signing the BAA, and (b) accessing Anthropic's products through their HIPAA-ready configurations. For Claude Code, zero data retention also meets requirement (b). Learn about **[HIPAA-ready API access](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#hipaa-readiness)** and **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**.

| **Product**                                                       | **How you access it**         | **Data retention**                                                                                              | **Eligible Service under Anthropic's BAA?** | **Can you access Covered Models?**                                                      |
| ----------------------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| Chat                                                              | Claude Enterprise             | Standard retention                                                                                              | ✅ Yes                                       | ✅ Yes                                                                                   |
| Claude Code                                                       | Claude Enterprise             | Zero data retention<br>**Note:** ZDR is available for qualified accounts only.                                  | ✅ Yes<br>                                   | ❌ No, unless Anthropic has confirmed your organization can use Claude Opus 5.6 with ZDR |
| Claude Code in the terminal and in the Code tab of Claude Desktop | Claude Enterprise             | Standard retention, with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode)    | ✅ Yes                                       | ✅ Yes                                                                                   |
| Claude Code                                                       | Claude Enterprise             | Standard retention, without the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode) | ❌ No                                        | ✅ Yes                                                                                   |
| Claude Code                                                       | 1P API org                    | Zero data retention                                                                                             | ✅ Yes                                       | ❌ No, unless Anthropic has confirmed your organization can use Claude Opus 5.6 with ZDR |
| Claude Code                                                       | 1P API org                    | Standard retention                                                                                              | ❌ No                                        | ✅ Yes                                                                                   |
| Claude Code                                                       | 3P API (Google Vertex only)\* | Standard retention                                                                                              | ❌ No                                        | ✅ Yes                                                                                   |
| Cowork in Claude Desktop                                          | Claude Enterprise             | Standard retention, with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode)    | ✅ Yes                                       | ✅ Yes                                                                                   |
| Cowork                                                            | Claude Enterprise             | Standard retention, without the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode) | ❌ No                                        | ✅ Yes                                                                                   |
| Claude API (1P API)                                               | HIPAA-ready API               | Standard retention                                                                                              | ✅ Yes                                       | ✅ Yes                                                                                   |
| Claude API (1P API)                                               | Regular API                   | Zero data retention                                                                                             | ✅ Yes                                       | ❌ No, unless Anthropic has confirmed your organization can use Claude Opus 5.6 with ZDR |
| Claude API (1P API)                                               | Regular API                   | Standard retention                                                                                              | ❌ No                                        | ✅ Yes                                                                                   |

*Anthropic's BAA doesn't cover Claude Code or Cowork through a third-party cloud provider, or any use of Claude on Amazon Bedrock or Google Cloud's Agent Platform. For questions about coverage on these platforms, contact your cloud provider and your Anthropic account team.
​

Requests to a Covered Model from a ZDR-enabled organization or workspace return an error, unless Anthropic has enabled ZDR for certain Covered Models for your organization or workspace.

## How to access Covered Models under the BAA

To access Covered Models in configurations that are covered under the BAA:

- **For API workloads: use a HIPAA-ready API organization.** This configuration operates with standard retention, so your applications can access Covered Models. If your organization doesn't have a HIPAA-ready API organization yet, contact your Anthropic account team to set one up. Note that Claude Code isn't an Eligible Service on a HIPAA-ready API organization. Learn more **[about HIPAA-ready API access](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#hipaa-readiness)**.

- **For Chat: use a HIPAA-ready Claude Enterprise plan.** Chat operates with standard retention, so it can access Covered Models with no configuration change. If your organization hasn't activated HIPAA readiness on its Enterprise plan, learn how in **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**.

- **For Claude Code (local mode) and Cowork (local mode): use a HIPAA-ready Enterprise plan with the HIPAA configuration applied to both products.** Anthropic keeps requests from both products under standard retention, so members can use Covered Models. Learn how to get the configuration in **[Use Claude Code (local mode) and Cowork (local mode) on a HIPAA-ready Enterprise plan](https://support.claude.com/en/articles/17318731)**.

**Important:** Without the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode), the BAA covers Claude Code only with ZDR enabled, and Claude Code with ZDR enabled can't use Covered Models unless Anthropic has expressly authorized it for your organization. Without the HIPAA configuration, Cowork isn't an Eligible Service under the BAA. You can use Covered Models in Claude Code or Cowork in those cases, but that use isn't covered under your BAA, so don't submit protected health information (PHI).

## How to access Covered Models outside the BAA

To access Covered Models in configurations that aren't covered under the BAA:

- **On a 1P API organization with zero data retention enabled, you have two options:**

  - Enable standard retention in a dedicated workspace: go to the **Data retention** page (platform.claude.com/data-controls/retention) and select the workspace from the dropdown menu at the top of the page. Your other workspaces keep ZDR. See **[Data retention practices for Covered Models](https://support.claude.com/en/articles/15425996-data-retention-practices-for-mythos-class-models#h_7008995545)** for instructions.

  - Contact your Anthropic account team to remove ZDR from the organization entirely.

- **For Claude Code through Claude Enterprise with zero data retention enabled:** Contact your Anthropic account team to change the retention setting or to set up a separate sandbox organization. You can also access Claude Code through a 1P API organization with standard retention. To use Covered Models in Claude Code under the BAA instead, replace ZDR with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode). See **How to access Covered Models under the BAA** in this article.

**Note:** These configurations are not covered under the BAA. Don't submit protected health information (PHI) through them.

## Before you change your configuration

Some organizations may consider setting up a separate, non-ZDR organization to access Covered Models in Claude Code, Cowork, Chat, or API in production. Before you do, keep in mind:

- **On a HIPAA-ready Enterprise plan, the Primary Owner can apply the HIPAA configuration to Claude Code (local mode) and Cowork (local mode) instead of setting up a separate organization.** Your Anthropic account team turns it on first. See **How to access Covered Models under the BAA** in this article.

- **A standard API organization without ZDR or the HIPAA configuration is not an Eligible Service under Anthropic's BAA.** Don't submit protected health information (PHI) through it.

- **HIPAA readiness and ZDR cannot coexist on a single 1P API organization.** If your organization needs both HIPAA-ready production API usage and ZDR for Claude Code, you'll need separate organization IDs.

- **Cowork in Claude Desktop is an Eligible Service only with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode).** Without that configuration, don't use Cowork with PHI. The BAA doesn't cover Cowork in the cloud, which isn't available with the configuration applied.

- **If your teams work across multiple organizations with different coverage, you're responsible for ensuring PHI is only submitted through Eligible Services**, configured according to the **[Implementation Guide for HIPAA Entities](https://trust.anthropic.com/resources?s=rgirr4qe8u7ek8c2igx3&name=claude-for-enterprise-hipaa-ready-offering-implementation-guide)**.
---

SOURCE: https://support.claude.com/en/articles/15537633-auto-connect-your-organization-s-apps-to-claude

# Auto-connect your organization’s apps to Claude

This article explains how auto-connect works and how admins can authorize connectors for their organization, either through their identity provider or directly with Claude-issued auto-connect. With auto-connect, you authorize a connector once for your entire organization, and your team inherits access automatically on first login.

Auto-connect is available for Team and Enterprise plans on Claude.

## What is auto-connect?

Auto-connect is an authorization and authentication model for connectors in Claude. Instead of having every person authenticate each connector individually, admins provision connector access centrally.

Each connector uses one of two identity sources:

- **IdP-managed:** Your identity provider relies on single sign-on (SSO) being enabled on Claude and the connector. With that in place, the IdP signs the user into the connector.

- **Claude-issued:** Claude can indicate to the connector which user signed into Claude, and send that information to the connector, under an issuer URL that’s unique to your organization. You don’t need an identity provider or SSO.

Once you enable a connector for your organization, your team gets it automatically the first time they log in. With IdP-managed auto-connect, identity is inherited from their existing identity provider groups and roles. With Claude-issued auto-connect, users are matched at the connector by email address.

## What you control

You decide which connectors are enabled, which groups or roles get them, and at what access level:

- Auth connectors once for your organization, and access is given to your team automatically.

- Use **[role-based permissions](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)** to choose exactly which roles get each connector, so different teams get the access that fits their work. See **Choose which roles get auto-connect** below.

- Choose which permissions Claude can request when members connect through your identity provider, and narrow that further for individual roles.

- Revoke access. With IdP-managed auto-connect, deprovisioning someone in your identity provider removes their connector access at the same time. With Claude-issued auto-connect, removing someone from your Claude organization stops Claude from signing them in. Remove them from the connected service as well.

- Require that a connector only ever connects through auto-connect so personal accounts stay out of work tools.

**Note:** Each connector, and your identity provider if you use one, is operated by a third party under its own terms. With IdP-managed auto-connect, Claude relays the authorization your identity provider issues, and access decisions, scoping, and the data each connector can reach are governed by your identity provider’s policies and the connected service’s permissions, not by Anthropic. With Claude-issued auto-connect, Claude signs the sign-in for current members of your organization.

At your instruction, Anthropic sends each member's email address, a unique identifier, and sign-in details, such as how and when they last signed in, to the connector. Claude checks organization membership only and doesn’t enforce SSO, MFA, or the connector's own sign-in rules. Access decisions, scoping, and the data each connector can reach are governed by your Claude settings and the connected service's permissions.

Token lifetimes and lifecycle are managed by the connected authorization server and, with IdP-managed auto-connect, your identity provider. Existing sessions end when the connector’s access token expires or is revoked.

## Choose which roles get auto-connect

When you set up auto-connect for a connector, you choose which roles inherit the connector when you set up role-based permissions. You can use role-based permissions to pilot a connector with a specific team before turning it on for your whole organization.

1. Go to **[Organization settings > Connectors](https://claude.ai/admin-settings/connectors)** and select a connector.

2. Click "Set up" next to **Auto-connect**.

3. On the **Connect** step, choose an **Identity source**:

  1. **IdP-managed:** Confirm your identity provider connection. Follow the setup guide to configure this connector in your identity provider, and to turn on enterprise-managed auth in the connector's own admin settings. Click "Test connection" to confirm the connection works.

  2. **Claude-issued:** Follow the steps in **Set up Claude-issued auto-connect** below.

4. On the **Roles** step, select who should get this connector automatically.

  1. **User, Admin, Owner, Primary owner**: your organization's built-in roles, as a group.

  2. Any custom role, selected individually.

  3. To pilot a connector with one team, select only that team's custom role and leave the built-in roles unchecked. Members on the User, Admin, Owner, or Primary Owner role won't get the connector until you come back and add that option.

5. On the **Scopes** step, choose which permissions Claude can request when members connect. These apply to every role you selected. To narrow permissions for a specific role, use that role's **Connectors** tab instead (see below).

6. Click "Save & turn on."

Once set up, the connector's settings show its current state: **Applied roles** lists which roles get auto-connect, and **Scopes** shows what's granted. To expand a pilot, click "Edit" next to **Applied roles** and add "User, Admin, Owner, Primary owner" or more custom roles.

**Note:** **Browser sign-in** and **auto-connect** can be on for a connector at the same time. When they are, Claude tries **auto-connect** first and prompts the user to sign in individually if that fails, so members aren't locked out while an identity provider issue gets resolved.

## Connector settings inside a custom role

You can also start from a role in **Organization settings** > **Roles** instead of a connector. On a custom role's **Connectors** tab, **How members connect** controls how that role's members authenticate, across every connector at once, or per connector:

- **Individually**: members sign in with their own accounts.

- **Auto-connect**: members connect through the identity source set for each connector.

- **Set per connector**: choose individually for each connector.

## Use Claude-issued auto-connect

With Claude-issued auto-connect, Claude sends a signed assertion to the connector, under an issuer URL that’s unique to your organization. The connected service uses this URL to confirm that Claude signed the sign-in for a current member of your organization, so the service has to list it as a *trusted issuer*.

You don’t need an identity provider or SSO, although we still recommend enforcing SSO for your Claude organization. Claude checks organization membership only and doesn’t enforce SSO, MFA, or the connector's own sign-in rules.

### Before you start

- **A supported connector:** Only connectors whose provider supports Claude-issued auto-connect can use it. See **Connectors** below.

- **An admin of the connected service:** You need someone who can add a trusted issuer to your workspace. This might be you.

- **Matching email addresses:** Users are matched by email, so each user’s Claude email must match the email on their account in the connected service.

- **The provider’s own requirements:** Some providers have their own requirements, such as SSO on their side. Check the provider’s setup guide.

Each connector uses one identity source at a time. You can switch later on the same setup screen.

### Set up Claude-issued auto-connect

Set up Claude-issued auto-connect once for each connector.

1. Go to **Organization settings > Connectors** and select a connector.

2. Click "Set up" next to **Auto-connect**.

3. On the **Connect** step, select "Claude-issued" under **Identity source**.

4. Copy the issuer URL.

5. In the connected service’s admin console, add the URL as a trusted issuer for your workspace. Follow the provider’s setup guide, linked from the **Connect** step. If you’re not an admin of that service, share the URL and the guide with someone who is.

6. If the connected service gives you a workspace or tenant ID, paste it into the tenant field in Claude.

7. Back in Claude, click "Test connection" to run the connection test, then click “Continue.”

8. Choose who gets the connector. All roles get it by default.

9. Click "Save."

If the test fails, check that the issuer URL is trusted in the correct workspace, that the tenant ID is correct, and that the workspace has an account with your email address.

To turn off Claude-issued auto-connect, open the connector’s **Auto-connect** settings and choose "Disable." Users then connect to the service themselves.

### Use express admin setup

Some connectors can add the trusted issuer for you. If the Connect step shows a "Connect [service]" button, use it instead of adding the issuer by hand. It works for both Claude-issued auto-connect and for IdP-managed auto-connect.

1. Click "Connect [service]."

2. Check the Claude organization and, for Claude-issued auto-connect, the issuer URL. Then click "Continue."

3. Sign in to the service as an admin of your workspace, and approve.

Some services also send back a tenant ID. With Claude-issued auto-connect, it's filled in for you. With IdP-managed auto-connect, add it in your identity provider if the app there asks for one. Then test the connection and finish setup as usual.

### What users see

The connector is already connected the first time a user needs it, with no sign-in page or consent screen. A user whose email doesn’t match an account in the connected service isn’t connected automatically and sees the usual Connect prompt.

Before you announce the connector to your organization, ask two or three users to confirm that it’s connected and run a real request.

### When someone leaves your organization

Claude only signs for current members of your organization. When you remove someone, Claude stops signing them in to connected services, but access already granted at a service lasts until it expires. Remove them from each connected service as well as from Claude. Do this before their email address is reused, or a new person with that address could be signed in to the old account.

If you use directory sync (SCIM), check that the person no longer appears in your member list. Claude removes a member when your directory deletes them, but not when your directory only suspends them or marks them inactive.

## What works with auto-connect

Auto-connect works with the connectors your teams use day to day. With IdP-managed auto-connect, your identity provider controls who gets access. With Claude-issued auto-connect, Claude signs in current members of your organization.

### Identity providers

IdP-managed auto-connect requires SSO with a supported identity provider. See documentation for **[Okta](https://developer.okta.com/docs/guides/xaa-agent-to-app/main/)**, **[WorkOS](https://workos.com/blog/enterprise-managed-auth-ga-mcp-server-builders)** (and **[Claude auto-connect](https://workos.com/blog/workos-mcp-auth-supports-claude-issued-ema)**), and **[Descope](https://docs.descope.com/agentic-identity-hub/enterprise-managed-authorization)** for more details.

Claude-issued auto-connect doesn’t use an identity provider, so no identity provider setup is needed.

### Connectors

Currently, you can provision these connectors through auto-connect:

- Amplitude (see **[Amplitude’s documentation](https://amplitude.com/docs/amplitude-ai/amplitude-mcp/enterprise-managed-auth)**)

- Apollo.io (see **[Apollo’s documentation](https://knowledge.apollo.io/hc/en-us/articles/43827318678541-Integrate-Apollo-with-Claude#tabs-2)**)

- Asana (see **[Asana’s documentation](https://help.asana.com/s/article/cross-app-access)**)

- Atlassian (see **[Atlassian’s documentation](https://support.atlassian.com/security-and-access-policies/docs/configuring-enterprise-managed-authentication/)**)

- AWS (see **[AWS’s documentation](https://docs.aws.amazon.com/signin/latest/userguide/enterprise-managed-authorization.html#ema-step4-claude)**)

- Canva (see **[Canva’s documentation](https://www.canva.com/help/manage-cross-app-access/)**)

- ClickUp (see **[ClickUp’s documentation](https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server-1)**)

- Crossbeam (see **[Crossbeam’s documentation](https://help.crossbeam.com/en/articles/17758536-set-up-enterprise-managed-authentication-with-claude-and-crossbeam)**)

- Datadog (see **[Datadog’s documentation](https://docs.datadoghq.com/account_management/org_settings/cross_app_access/)**)

- Dropbox (see **[Dropbox’s documentation](https://help.dropbox.com/integrations/connect-dropbox-to-claude)**)

- Exa (see **[Exa's documentation](https://exa.ai/docs/admin/mcp-enterprise-managed-auth)**)

- Figma (see **[Figma’s documentation](https://help.figma.com/hc/articles/41992841175959)**)

- Granola (see **[Granola’s documentation](https://docs.granola.ai/help-center/sharing/integrations/mcp#enterprise-managed-authorization)**)

- HubSpot (see **[HubSpot’s documentation](https://knowledge.hubspot.com/integrations/set-up-enterprise-managed-authentication-in-claude)**)

- Linear (see **[Linear’s documentation](https://linear.app/docs/mcp#enterprise-managed-authorization)**)

- Lovable (see **[Lovable’s documentation](https://docs.lovable.dev/features/enterprise-managed-auth)**)

- Lucid (see **[Lucid’s documentation](https://help.lucid.co/hc/en-us/articles/54677752380180-Configure-enterprise-managed-authorization-for-the-Lucid-MCP-server)**)

- Mixpanel (see **[Mixpanel’s documentation](https://docs.mixpanel.com/docs/mcp/claude-enterprise-managed-auth)**)

- Monday.com (see **[Monday’s documentation](https://developer.monday.com/api-reference/docs/mcp-claude-auto-connect)**)

- Notion (see **[Notion’s documentation](https://www.notion.com/help/set-up-enterprise-managed-connections-for-notion-mcp)**)

- PagerDuty (see **[PagerDuty’s documentation](https://docs.pagerduty.com/ai-automation/advance/pagerduty-mcp-server/claude-auto-connect)**)

- Pendo (see **[Pendo’s documentation](https://support.pendo.io/hc/en-us/articles/58452992787227-Set-up-Claude-auto-connect-for-MCP-managed-authorization-beta)**)

- PostHog (see **[PostHog’s documentation](https://posthog.com/docs/model-context-protocol/claude-managed-authorization)**)

- Ramp (see **[Ramp's documentation](https://docs.ramp.com/developer-api/v1/claude-auto-connect)**)

- Semrush (see **[Semrush’s documentation](https://developer.semrush.com/api/v4/introduction/semrush-mcp/#set-up-enterprise-managed-authorization-for-the-semrush-mcp-connector-in-claude)**)

- Slack (see **[Slack’s documentation](https://slack.com/help/articles/54548358406419)**)

- Smartsheet (see **[Smartsheet’s documentation](https://help.smartsheet.com/articles/2483945)**)

- Statsig (see **[Statsig’s documentation](https://docs.statsig.com/integrations/mcp/enterprise-managed-auth)**)

- Supabase (see **[Supabase’s documentation](https://supabase.com/docs/guides/platform/sso/enterprise-mcp-authentication)**)

- Superhuman Mail (see **[Superhuman Mail’s documentation](https://help.superhuman.com/hc/en-us/articles/50653656865293-Set-up-Enterprise-Managed-Authorization-EMA-for-Superhuman-Mail-in-Claude)**)

- Unblocked (see **[Unblocked’s documentation](https://docs.getunblocked.com/unblocked-mcp/enterprise-managed-authorization/claude-okta)**)

- Vercel (see **[Vercel’s documentation](https://vercel.com/docs/agent-resources/vercel-mcp#set-up-claude-auto-connect)**)

- Wispr Flow (see **[Wispr Flow’s documentation](https://docs.wisprflow.ai/articles/8390563607-auto-connect-wispr-flow-to-claude-for-your-organization)**)

- Zoom (see **[Zoom’s documentation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0089254)**)

Claude-issued auto-connect works with connectors whose provider supports it. These connectors currently support it: Amplitude, Apollo.io, Asana, Atlassian, AWS, ClickUp, Crossbeam, Datadog, Dropbox, Exa, Figma, Granola, HubSpot, Linear, Lucid, Mixpanel, Monday.com, Notion, PagerDuty (by request), Pendo, PostHog, Ramp, Semrush, Smartsheet, Statsig, Supabase, Superhuman Mail, Vercel, Wispr Flow, and Zoom.

Any MCP provider can add support for auto-connect. See **[Enterprise-Managed Authorization](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization)** for more details.

### Custom connectors

Auto-connect also works with custom connectors, including ones your organization builds for its own use. They don't need to be listed in the Connectors Directory.

Before you set up auto-connect for a custom connector, check that:

- The connector's developer has added support for auto-connect. See **[Enterprise Managed Auth for connectors](https://claude.com/docs/connectors/building/enterprise-managed-auth)**.

- The MCP server and its authorization server can both be reached over the public internet. Auto-connect doesn't work with MCP tunnels.

- The connector requires users to sign in.

Then add the connector in **[Organization settings > Connectors](https://claude.ai/admin-settings/connectors)**, and set up auto-connect the same way as for any other connector.
---

SOURCE: https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization

# Manage model access for your organization

This guide explains how to control which Claude models members of your organization can use, and how to cap the effort level members can select on each model. Model access and effort limits can be set for your whole organization or for specific custom roles.

Model access settings are available for Enterprise plan organizations. Primary Owners, Owners, and members whose custom role grants the Identity & Access permission can manage them in **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

To set the model new conversations start on, see **[Set a default model for your organization](https://support.claude.com/en/articles/15330088)**.

---

## How model access works

Model access and effort limits are determined at two levels:

- **Organization level:** each model is enabled or disabled for everyone in your organization. Disabling a model here removes it for every member, including Owners and Admins. You can also set a maximum effort level for each enabled model, which applies to every member.

- **Custom role level:** for members on custom roles, each role grants access to a subset of the models enabled at the organization level. A role can also cap the maximum effort level members can select on each model, at or below the organization's cap for that model.

The organization setting is the ceiling. A role can't grant access to a model that's disabled for the organization, and a role can't allow an effort level higher than the organization's cap. When the feature first becomes available, every model is enabled and set to its highest effort level at both levels, so nothing changes for your members until you adjust these settings. If you turn on the **[model router (beta)](https://support.claude.com/en/articles/18415222)**, it overrides model access and effort limits for the Opus, Sonnet, and Haiku models that it chooses from in the unified Claude experience for members who have Auto.

The automated safety check that reviews Claude's actions before they run can use a model that Anthropic chooses, even if that model is disabled for your organization or a member's role. This doesn't make the model available to members. Claude Tag is an exception in some cases: if a model its safety check uses is disabled for your organization or a member's role, some tasks may not run.

**Note:** Haiku models are always available to every member and can’t be disabled. This guarantees members always have at least one model to fall back to.

## Who each level affects

- Disabling a model or capping its effort level at the organization level affects every member, including Primary Owners, Owners, Admins, and Users.

- Role-level model access and effort limits affect only members whose role is set to "Custom." Members with the User, Admin, or Owner roles can use every model enabled at the organization level, up to the organization's effort cap for that model.

---

## Enable or disable a model for your organization

1. Navigate to **[Organization settings > Models](https://claude.ai/admin-settings/models)**.

2. Under **Model access**, find the model you want to change.

3. To enable a model, switch the toggle next to it on, then click the role dropdown to select the roles that can access it.

4. To disable a model, click the role dropdown and deselect the roles before switching the toggle off.

5. Click "Save."

If any custom role uses the model you’re disabling as its default, you’ll be prompted to change that role’s default before the change can be saved.



**Note:** A new model can be off when it launches, then take on the settings of your existing models in the same family, such as Opus, on a date shown on the Models page. Leaving the new model off doesn't prevent this. To keep it off, go to **[Organization settings > Models](https://claude.ai/admin-settings/models)** and click "Opt out" for that model before that date. You need to opt out of each new model separately. If your organization uses the model router (beta), it can still use new models after you opt out, so turn it off as well.

---

## Limit the maximum effort level for your organization

Effort limits determine how much computation members can apply per response on each model. Higher effort levels produce more thorough responses but consume more usage. An organization-level effort cap applies to every member and is the highest level any custom role can allow.

1. Navigate to **[Organization settings > Model](https://claude.ai/admin-settings/models)**[s](https://claude.ai/admin-settings/models).

2. Under **Model access**, find the model you want to change.

3. Click the effort level dropdown to select the maximum level.

4. Click "Save."

If any custom role has an effort cap higher than the new organization cap for that model, the role's cap is lowered to match. Members see only effort levels at or below the organization cap in their model menu. Available effort levels differ depending on the model, and some models don't support effort level settings at all. For an explanation of each level, see **[Change the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.

---

## Set model access for a custom role

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit, or click “Add role” to create one.

3. Select the "Models" tab.

4. Under **Model access**, switch each model on or off. Models disabled at the organization level appear but can’t be enabled until you turn them on for the organization.

5. Click “Save.”

Only models the role grants access to can be selected as that role’s default model.



---

## Limit the maximum effort level for a custom role

Effort limits determine how much computation members on a role can apply per response on each model. Higher effort levels produce more thorough responses but consume more usage. A role's effort cap can't be higher than the organization's cap for that model.

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit.

3. Select the "Models" tab.

4. Next to a model, click the gear icon and choose a level.

5. Click "Save" to save your changes.



Members on the role see only effort levels at or below the cap in their model menu. Note that available effort levels differ depending on the model, and some models don’t support effort level settings at all. For an explanation of each level, see **[Change the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.

---

## How access combines across multiple roles

If a member belongs to multiple groups with different custom roles, model settings combine like other role permissions:

- **Model access is additive.** The member can use every model granted by any of their roles, as long as it’s enabled at the organization level.

- **Effort limits take the highest cap.** For each model, the member gets the highest maximum effort level any of their roles allows, never exceeding the organization's cap for that model.

For how default models are chosen across multiple roles, see **[Set a default model for your organization](https://support.claude.com/en/articles/15330088)**.

For details on creating roles and assigning them to groups, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)**.

---

## What users see

In every covered product, the model picker shows only the models the member has access to. Effort levels above the organization's cap, or above a role's cap, don't appear in the effort menu.

Model availability also depends on the product. Each product supports a different set of models, so an enabled model appears only in the products that support it.

If you disable a model a member is using in an open conversation or session, that conversation falls back to the member's default model the next time they open it. If the member sends a message while you're making the change, they'll see an error that the model isn't available and be prompted to switch. If you lower a model's effort cap while a member has a higher level selected, their next message on that model uses the new maximum.

---

## Where model access settings apply

Model access settings are enforced across these products:

| **Product**                                     | **Model access settings apply** |
| ----------------------------------------------- | ------------------------------- |
| Chat (web, desktop, mobile)                     | ✅                               |
| Claude Cowork                                   | ✅                               |
| Claude Code (terminal, cloud sessions, desktop) | ✅ CLI version 2.1.199 or later  |
| Claude for Microsoft 365                        | ✅                               |
| Claude Tag                                      | ✅                               |
| Claude Design                                   | ✅                               |
| Claude in Chrome                                | Not yet supported               |
| Claude Security                                 | Not yet supported               |

**Note:** Members on Claude Code CLI versions earlier than 2.1.199 still see disabled models and effort levels in the picker, but requests using them are rejected.

**Note:** When Claude Tag works in a Slack channel as your organization's agent, organization-level model access and effort limits apply, but custom role settings don't. A member whose custom roles don't grant a model can still get replies from that model in a channel. In one-to-one direct messages, the member's custom role applies too.

## Model access and Claude Code managed settings

If your organization also configures Claude Code through `managed-settings.json`, the `availableModels` setting and model access work together. In Claude Code CLI and IDE, members see only models that appear in `availableModels` *and* are enabled by their model access settings—a model removed by either one is unavailable.

A `managed-settings.json` file applies only to sessions that run on the device that has the file, including local Cowork tasks. An `availableModels` list that you set in **[Organization settings > Claude Code > Managed settings](https://claude.ai/admin-settings/claude-code)** also applies to Claude Code cloud sessions, but not to Cowork or the unified Claude experience. To control which models are available there, use **[Organization settings > Models](https://claude.ai/admin-settings/models)**. For details on each surface, see **[Surface coverage](https://code.claude.com/docs/en/model-config#surface-coverage)** in the Claude Code docs. For consistent behavior across all Claude Code surfaces, we recommend using model access settings alone. For more on managed settings, see **[Claude Code settings](https://code.claude.com/docs/en/settings#settings-files)**.
---

SOURCE: https://support.claude.com/en/articles/16764057-create-surveys-for-your-organization

# Create surveys for your organization

**[Surveys](https://claude.com/resources/articles/smart-reports-surveys-pooled-budgets)** let admins ask users short, in-product questions about how they're using Claude and review the aggregated answers in the Admin console. This article explains how to create a survey, choose who sees it, and review the results.

Surveys are available for Enterprise plans. Primary Owners, Owners, and Admins can create and view surveys, along with users on **[custom roles that grant Analytics view access](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans#h_536123d968)**. Surveys aren't available to organizations with a HIPAA configuration.

## How surveys work

Surveys appear in the **Analytics** section. Usage analytics show how much your team uses Claude; surveys tell you what people are doing with it and what's getting in their way.

Users see a survey as a small card in chat, Cowork, or Claude Code at a natural break in their work. The card shows your organization's name, and each user sees a given survey once. A survey takes about 90 seconds to complete.

## Create a survey

To create and schedule a survey:

1. Navigate to **[Analytics > Surveys](https://claude.ai/analytics/surveys)**.

2. Click the “New survey” button in the upper right corner.

3. Name your survey. The name is internal only, so users never see it.

4. Set a start and end date. The survey runs for that window and closes automatically.

5. Choose your audience: all members, or one or more groups. Groups are how you narrow a survey to a specific department or team: select the group that matches the department you want to hear from. You can select more than one. Click "Manage groups" to open your organization's group settings.

6. Choose where the survey appears: chat, Cowork, or Claude Code.

7. Review the questions. You can add or remove questions before you create or schedule the survey, but you can't edit it after that.

8. Click "Schedule survey." If the survey starts today, click "Create survey" instead, and it goes live right away.

The following questions are included by default:

1. “What’s the most valuable thing you’ve done with Claude recently? How could you tell the outcome was better than it would have been without Claude?” (text)

2. “For the work you described, what (if anything) did Claude change about the time it took?” (multi-select)

3. “What’s one way you use Claude that a teammate should copy? Describe it so they could start tomorrow: the setup, habit, or way of prompting they wouldn’t know to do.” (text)

4. “If your team lost access to Claude tomorrow, what would break or slow down first?” (text)

## What users see

When a survey is live, users in the audience see the survey at a natural break in their work: after a reply in chat, between tasks in Cowork, or after Claude finishes responding in Claude Code. A survey never interrupts a running task.

- The card shows your organization's name and explains that answers go to your organization's admins, not to Anthropic.

- Users answer one question at a time.

- Dismissing the card declines the survey.

## Review results

The **Surveys** table lists every survey by status (Live, Scheduled, or Closed), along with its audience, window, response count, and response rate.

Open a survey to see results, which aggregate while the survey is live:

- Total responses and response rate

- Total surveys shown to your organization

- Bar charts for multi-select questions

- A feed of written responses

You can also close a survey early from the results page.

## Export responses

Each survey can be exported as a CSV file from **[Analytics > Surveys](https://claude.ai/analytics/surveys)**. The export includes one row per response, with the submission time, the user's email, their group, the surface where they responded, and one column per question. Multi-select answers are separated by semicolons.

## Privacy and data handling

Surveys run under your organization's name, and responses go to your organization's admins. Your surveys are treated as your data so Anthropic accesses them only as necessary to operate the service. Surveys support customer-managed encryption keys (CMEK), and survey data follows your organization's data retention setting. If your organization adds a customer-managed key, survey data from about the first day after you add it stays encrypted with Anthropic’s key instead of yours. Regulated customers should not put regulated data, such as PHI, into survey responses.

Learn more about **[viewing usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420)**.
---

SOURCE: https://support.claude.com/en/articles/16764810-assign-a-program-to-workspaces-in-claude-console

# Assign a program to workspaces in Claude Console

This article explains how to apply grants and enable programs for the Anthropic Console and API.

Anthropic offers several verification programs, such as the Cyber Verification Program (CVP), or access to models that might not be generally available. In order to gain access to these programs, go to our **[Verification Portal](https://portal.anthropic.com/)** to see what programs are available to you, and apply.

Once you’ve applied and been approved for a program, Anthropic issues a “program” or “grant” to your organization. To use the program or grant, you must assign it to a group of people within the organization. In the Claude Console, a program applies only to the workspaces you assign it to. This article shows you how to assign one.

## Before you start

- Your organization must already have a grant. Grants appear only after Anthropic issues one to your organization. To apply to a specific program, your Organization Admin or Owner goes to our **[Verification Portal](https://portal.anthropic.com/)** to see what programs are available.

- In the Console, you need to be an organization Admin or Owner. Other roles cannot view or manage grants.

## Give a Console workspace access

In the Console, programs are issued to your organization and apply to workspaces. You need to assign each program to the workspaces that should use it. A program only applies to API traffic from workspaces that meet its requirements.

Follow these steps:

1. **[Sign in to the Console](https://platform.claude.com/)** as an organization Admin.

2. Go to the **[Programs](https://platform.claude.com/settings/programs)** page. If you don't see your program or grant there, go to the **[Grants](https://platform.claude.com/settings/grants)** page instead.

3. Select the card for your program or grant to open its page. The **Workspaces** table lists your workspaces.

4. If a workspace's row shows "Fix access," "See why," or a number of issues, select it to see which requirements aren't met.

5. Follow the fix, if one is offered. Some fixes are a button that asks you to confirm, and you can't undo them in the Console. Others link to the page where you make the change.

## Assign Programs to a workspace

Programs apply only to the workspaces you assign them to.

### 1. Create a new Workspace and add users

Some programs can’t be assigned to the default workspace. If your program is one of them, create a dedicated workspace first.

1. **[Sign in to the Console](https://platform.claude.com/)** as an organization Admin.

2. Go to the **Workspaces** page (platform.claude.com/settings/workspaces).

3. Click "Create workspace" (you cannot use the default workspace for accessing the model). The **Create workspace** page opens.

4. Enter a name for your new Workspace, and select a color. The color helps you identify your workspace in the Claude Console.

5. Click "Create workspace."

6. Add the approved users to the new Workspace.

**Important:** Some programs have a seat cap. If your organization goes over the cap, assigned workspaces lose access until it’s back under the limit. Learn more about **[creating and managing Workspaces in the Claude Console](https://support.claude.com/en/articles/9796807-creating-and-managing-workspaces-in-the-claude-console)**.

If support asks for your workspace ID, go to the **[Workspaces](https://platform.claude.com/settings/workspaces)** page and select your workspace. Workspace IDs start with `wrkspc_`. Your organization ID is on the **[Organization](https://platform.claude.com/settings/organization)** page.

### 2. Enable access in your organization

You add the grant to a workspace in your existing Anthropic organization. For API organizations, access is enabled on a workspace within your existing Anthropic organization. You don’t need a new organization or a separate organization.

1. **[Sign in to the Console](https://platform.claude.com/)** as an organization Admin.

2. Go to the **[Programs](https://platform.claude.com/settings/programs)** page, and you’ll see the approved access Grants available for your organization and the model’s codename. If you don't see your program or grant there, go to the **[Grants](https://platform.claude.com/settings/grants)** page instead.

3. Select the card for the program or grant you want to use. If you have both a program and a model's grant, do these steps for the program first.

4. In the **Workspaces** table, find the workspace you set up in Step 1.

  1. If its row shows "Fix access," select it and follow the fix first.

  2. If a program's page has no **Access** column, open the grant under **Included grants** and use the table there.

5. Turn on the workspace's **Access** switch.

  1. If you're asked to, select a use case and click "Activate."

  2. If the switch is unavailable, hover over it to see why.

  3. If you're asked to set key expiry, read what it changes and select "Set expiry."

  4. If the row then shows "Fix access" or a number of issues, select it and follow the fix.

6. Check the count of active workspaces under the page's title, such as "1 of 1 workspace active." A workspace stays inactive until it meets the requirements.

After the grant is active, you can use the program through the API with that workspace. If Anthropic sent you setup instructions for your program, follow those next.

---

## Troubleshooting

### The Grants page is missing.

Your organization does not have a grant yet, or you are not an organization Admin. Contact your Anthropic account team or your admin.

### You don’t see your program, the Other grants section is empty, or the Programs tab is missing.

Your organization may not have a program yet, or you might not be an organization Admin. Contact your Anthropic account team or your organization Admin.

### The workspace shows as inactive.

Open the program's or grant's page. If the workspace's row shows "Fix access," "See why," or a number of issues, select it and follow any fix it offers. Then check that its **Access** switch is on. If a program's page still shows the workspace as inactive, open the grant under **Included grants** and check its row there.

### Access is on, but the workspace isn't active.

Some programs require API keys to expire within seven days. You can't undo this setting in the Console. Once the expiry is set:

- New API keys in the workspace expire within seven days.

- Organization-scoped keys with no expiry, or with more than seven days left, stop working in the workspace.

- You can't add new external OAuth apps to the workspace.

To set it, select "Fix access" or the number of issues in the workspace's row, then select "Set expiry" or "Set expiry to 7 days." Confirm if you're asked.

- If you see "Review API keys" instead, first delete the workspace's keys that last longer than seven days.

- If you see a link to a grant's page, follow it and select "Fix access" there.

- For grants that don't allow API keys, "Fix access" offers "Disable API keys" instead.

- A model's grant page can also offer "Disable API keys" for a workspace that doesn't have your program on yet. Turn on **Access** on the program's page first.

### The grant is over its seat limit.

Some programs have a seat cap. Assigned workspaces lose access until your organization is back under the limit. Reduce the number of members counted toward the grant, then check again.

### You are trying to use the default Console workspace.

Some programs don't allow the program to be assigned to the default workspace. If the default workspace isn’t working, assign a different workspace or create a new one.

### You can’t assign the program to a workspace.

Confirm that you’re an organization Admin and that you aren’t selecting the default workspace. Some programs can’t be assigned to the default workspace, so create a dedicated workspace if you need one.

### The API returns a 401 error.

Confirm your SSO session is active (interactive) or your federated token hasn't expired (workload), and that your credential is scoped to the workspace.

### The API returns a 404 error for the model.

Double-check the model string and confirm your request is scoped to the workspace, not the default workspace.
---

SOURCE: https://support.claude.com/en/articles/16824617-turn-on-data-retention-for-a-workspace-in-a-zero-data-retention-organization

# Turn on data retention for a Workspace in a zero data retention organization

This article shows you how to turn on 30-day data retention for a Workspace in your Claude Console organization when your organization uses zero data retention (ZDR).

This is only available to organizations on the Claude API that use zero data retention. Organizations that already retain data for 30 days don’t have this setting.

## Why a Workspace needs data retention

Covered Models, such as Claude Fable 5.2 and Claude Opus 5.6, require 30-day data retention and aren't available under zero data retention unless Anthropic has expressly authorized it for your organization (for example, under Enterprise Frontier Safeguards (EFS), which is now in public beta for eligible customers). Eligible enterprises can use Claude Opus 5.6 with Legacy ZDR for their own internal use and for products whose users can't prompt Claude, so they don't need to turn on data retention for that model. See **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)** for details. If your organization isn't authorized, you need to turn on data retention. Data retention is configured at the Workspace level, so you need to turn it on for each Workspace you’d like to use Covered Models in.

Requests to Covered Models from a Workspace with retention off return an error like this one:

"In order to access this model, your organization or Workspace must have data retention enabled."

## Before you begin

Before you start, make sure that:

- You're an Admin, Owner, or Primary Owner of the organization. Users with other roles who are members of the Workspace can see the setting but can't change it.

- You're working in a Workspace other than the default Workspace. Retention for the default Workspace is managed at the organization level, so create a new Workspace if you need one. Learn more about **[creating and managing Workspaces](https://support.claude.com/en/articles/9796807)**.

- You understand that if the Workspace uses customer-managed encryption keys, you can't turn data retention off later.

If your Business Associate Agreement (BAA) covers protected health information (PHI) only because your organization has ZDR, don't send PHI through a workspace with 30-day retention.

## Turn on data retention for a Workspace

The setting is on your organization's **Data retention** page, where a dropdown menu at the top of the page lets you pick the organization or a Workspace.

To turn on data retention for a Workspace:

1. Log in to the **[Claude Console](https://platform.claude.com/login)**.

2. Go to the **Data retention** page (platform.claude.com/data-controls/retention).

3. Select the Workspace from the dropdown menu at the top of the page.

4. Select "Standard data retention (30-day retention)" and click "Save."

5. Review and accept the terms in the confirmation dialog. By accepting, you acknowledge that Section F of the **Service Specific Terms** applies to this Workspace and supplements your organization's agreement with Anthropic. Data retention turns on for the Workspace only after you accept.

## See which Workspaces have retention on

To see which Workspaces have data retention on, navigate to the **Workspaces** page (<https://platform.claude.com/settings/workspaces>) and click the menu button to the right of the Workspace you want to check. Select "Data retention" to see if the Workspace is using either **Zero data retention** or **30 day retention**.

## What changes after you turn it on

- The change applies to new requests right away. In rare cases it can take up to an hour.

- Inputs, Outputs, and other data from this Workspace are retained for 30 days by default and may be accessed by Anthropic for safety and security purposes.

- The change isn't retroactive. It applies only to requests sent after you turn on retention.

- Your organization's zero data retention no longer applies to this Workspace while retention is on. Other Workspaces aren't affected.

- Requests to Covered Models from this Workspace's API keys now succeed, as long as your organization already has access to the model. You don't need new API keys.

**Important:** This setting covers API requests and responses from the Workspace. It doesn't cover features that need to store data to work, such as the Batch API, the Files API, and Claude Managed Agents sessions. Learn more about **[which features are eligible for zero data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#feature-eligibility)**.

## Turn off data retention for a Workspace

You can turn retention off again from the **Data retention** page (platform.claude.com/data-controls/retention). If the Workspace uses customer-managed encryption keys, you can't turn retention off. If a program on the Workspace requires retention, turning it off removes that program.
---

SOURCE: https://support.claude.com/en/articles/16948886-let-team-members-run-smart-reports-for-specific-groups

# Let team members run smart reports for specific groups

Smart reports show how your organization uses Claude. By default, only Primary Owners, Owners, Admins, and custom roles with analytics view access can create and view smart reports. With delegated access, you can let team leads or department heads run smart reports without making them admins. They can only report on the groups, departments, or cost centers you choose, and they see only the reports they ran or that others share with them.

Smart reports are available on Claude Enterprise plans and aren’t available for organizations using customer-managed encryption keys (CMEK), a HIPAA configuration, or a hybrid deployment. Smart reports are also unavailable for Claude Code for Claude Enterprise organizations that use zero data retention.

**Important:** Smart reports help you understand adoption and plan your investment in Claude. They aren't designed and should not be used for evaluating individual performance or making employment decisions.

## Who can manage access for smart reports

To manage access to smart reports, you must be an Owner or Primary Owner, or in a custom role with both the **Analytics** permission and the **Identity & Access** permission. If you don’t have one of these roles, you won’t see the **Manage access** button.

## Before you begin

- Your organization must be on a Claude Enterprise plan with "Smart reports" turned on in **Organization settings > Capabilities > Analytics**.

- The people you add must be on the **Custom roles** access level, which is set per member in **Organization settings > Members**.

## Step 1: Open Manage access

Go to **[Analytics > Smart reports](https://claude.ai/analytics/insights)** and click "Manage access." The **Who can run reports** screen opens.

The line at the top tells you which roles can run reports. Admins and owners can always run reports.

## Step 2: Add a person

Under **Add people**, type a name or email and pick the person.

Some users appear greyed out with the label **Not on Custom roles**. Change their access level in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, then close and reopen **Manage access** and add them.

## Step 3: Choose what they can report on

The person appears under **People with access**, with the columns **Person** and **Can run reports on**. Nothing is saved for them until you choose a scope.

1. If your organization has more than one kind of scope, select **Group**, **Department**, or **Cost center** in the first dropdown menu.

  1. Groups come from **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**.

  2. Departments and cost centers are offered only if your identity provider provisions members through SCIM with those attributes.

2. Select the group, department, or cost center values in the second dropdown menu.

Each change is saved as soon as you make it and will say "Saved."
​

If you click "Close" while someone still has no scope, or their last change couldn't be saved, the screen asks "Close without saving?" and explains that their access isn't saved.

Keep in mind:

- You can select up to 50 groups, departments, or cost centers of each kind per person.

- A delegate can only run a report on what you assign here. They never get a whole-organization option.

**Note:** People you give access to aren’t notified. They can view smart reports by clicking on their name in the lower left corner in Claude, then going to **[Analytics > Smart reports](https://claude.ai/analytics/insights)**.

## What happens automatically

The first time you save a delegate, smart reports creates two things in your organization:

- A group named **Smart Reports delegates**

- A custom role named **Smart Reports delegates**, assigned to that group, with the **Smart Reports delegated admin** permission

Every person you add is placed in this group, which is how they get permission to run reports. We recommend that you don’t edit these roles manually.

The following badges can appear on a person's row:

- **Not on Custom roles**: the person's access level changed after you added them. Change it back in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

- **Needs the permission**: this person doesn’t have access to any roles that grant permission to run smart reports (for example, they were removed from the smart reports delegates group). Click **Add to the Smart Reports delegates role** on their row to add them back. If the automatic role itself lost the permission, restore it in **[Organization settings > Roles](https://claude.ai/admin-settings/roles)** first.

## What a delegate sees and can do

- In **Analytics**, delegates see only **Smart Reports**. Their list is titled **Your reports** and contains only the reports they ran.

- When they click "New report," the **People in scope** menu offers only the groups, departments, or cost centers you assigned. All of them are selected to start, and the delegate can narrow the selection.

- Delegates can share their reports with other members of your organization and download them, the same way admins can.

- The attributed view, which shows user emails and session IDs, only appears when your organization's **Allow attribution to individual org members** setting is on.

- The same privacy guardrails apply to reports delegates run. Learn more about **[privacy guardrails in smart reports](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports#h_7b22bb48c1)**.

- Reports run by delegates count toward your organization's monthly smart reports limit and share the same limit on reports running at once.

Delegates cannot:

- Run a report on the whole organization, or on anything outside their assigned scope

- See reports other people ran, unless someone shares the report with them

- Rename, archive, or delete reports

- Ask Claude about your organization's usage with Smart Reports MCP (beta)

- Open **Manage access** or change who can run reports

## Change or remove access

- **To change what someone can report on**, open **Manage access** and change their selections. The new selection replaces their previous scope. Reports they already ran stay available to them.

- **To remove someone**, click the "✕" (**Remove**) button on their row. Their access is removed right away, and you'll see a confirmation that they can no longer run reports. If the smart reports delegates group is used only by the automatic role, they are also taken out of it. Otherwise, remove them from the group in **Organization settings > Groups**. Once they no longer hold the permission, they can't open smart reports, including the reports they ran. Reports they already downloaded aren't affected.

- **When a user is removed from your organization**, they can no longer run reports. Their saved scope is usually removed at the same time. If your identity provider removes users through SCIM, remove them in **Manage access** first so their old scope isn't kept if they're added back later.

- **When a group is deleted, or a department or cost center value no longer exists**, it disappears from the person's row and from their selections. If a delegate tries to run a report with a selection that no longer exists, the report is refused and they can pick again. You can also open their row and choose new values.

## Frequently asked questions

### Can I grant the permission through my own roles instead of the automatic one?

Yes. In **Organization settings > Roles**, the **Smart Reports delegated admin** permission appears under **Product controls**. Adding it to a role isn't enough on its own: each person still needs a scope. Open **Manage access** on the smart reports page, add each person, and choose what they can report on.

### Why is someone greyed out when I try to add them?

They aren't on the **Custom roles** access level, which custom roles (including the automatic one) require. Change it in **Organization settings > Members**, or in your identity provider if it sets access levels.

### Can a delegate see individual users' names or emails?

Emails and session IDs show only if your organization's **Allow attribution to individual org members** setting is on. It's off by default. When it's off, Claude also removes names from report text, but it can miss one.
---

SOURCE: https://support.claude.com/en/articles/16952184-set-up-salesforce-in-claude-for-your-organization

# Set up Salesforce in Claude for your organization

Salesforce in Claude is a plugin built by Salesforce that brings your organization's Salesforce data and workflows into Claude. This article walks admins through enabling the plugin and connecting Salesforce for your organization.

For end-user instructions about how to use Salesforce in Claude, see **[Use Salesforce in Claude](https://support.claude.com/en/articles/16952186)**.

Salesforce in Claude is available on Team and Enterprise plans. It works in chat and Claude Cowork (web and desktop).

If your organization uses the beta, see **[Move from the beta](#h_e944dd5bdf)** below.

## What's included

Salesforce in Claude bundles:

- Skills built by Salesforce for sales, revenue, marketing, and B2B commerce teams. Each set needs the matching Salesforce license.

- The Salesforce connector. Users connect optional services, such as email or calendar, separately.

- A setup skill, `/configure`, that helps every user get started.

## Before you begin

You need:

- **Salesforce:** Enterprise Edition or higher, with Flex Credits, which you can get through Salesforce Foundations. Contact your Salesforce account executive if you need them.

- **Claude:** A Team or Enterprise plan, with Plugins (formerly Skills) and code execution and file creation turned on. Your Claude plan is separate from your Salesforce licenses.

## Step 1: Set up Salesforce (Salesforce admins)

Follow Salesforce's guide, **[Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&type=5)**, to:

1. Turn on Salesforce in Claude in Salesforce Go.

2. Give users the permissions they need.

3. Register Claude as an agent to set up the connection. This replaces the External Client App used in the beta.

4. Securely share the consumer key and consumer secret with an Owner of your Claude organization. Treat them like a password.

## Step 2: Add the plugin and connector (Claude admins)

You need Primary Owner or Owner access for the Claude organization to complete these steps.

### Add the plugin and connect Salesforce

1. Open the **[Salesforce plugin page](https://claude.ai/customize/plugins/id/a8c81f06-e5b9-4327-a57a-11c5fdf89b47%40anthropic-plugin-directory?via=directory)**, or click **Plugins** in the sidebar and search for "Salesforce."

2. Click "Add."

3. On the same page, click "Make available to org members." If your sidebar says **Customize**, open the plugin's **Connectors** tab and click "Add for your team" instead.

4. Enter the server URL. The standard production address is `https://api.salesforce.com/platform/mcp/v1/platform/headless`.

5. Enter the consumer key in the **OAuth Client ID** field and the consumer secret in the **OAuth Client Secret** field.

6. Click "Connect."

The Salesforce connector doesn't appear when you browse or search connectors. If you have a custom admin role or can't add it from the plugin page, use its **[direct link](https://claude.ai/directory/3506a031-fdd4-4a4e-9b6a-0af77a15efb2)**.

If your organization uses a Salesforce sandbox or signs in through My Domain, ask your Salesforce admin for the server URL for that address.

### Choose who gets the plugin

This setting doesn't add the connector, so complete the steps above too.

1. Go to **[Organization settings > Plugins](https://claude.ai/admin-settings/plugins)**. On the older layout, go to **Plugins & skills** and click the "Inventory" tab.

2. Find **Salesforce** and click the menu button at the end of its row.

3. Click "Default access" or "Set access."

4. Choose "Installed by default," "Available to install," or "Required." Learn more about **[controlling plugin distribution](https://support.claude.com/en/articles/13837433-manage-plugins-for-your-organization#h_cef6a5f497)**.

After that, each user signs in to Salesforce with their own account. Users can't connect until you add the connector.

## Step 3: Activate the Salesforce in Claude plugin (members of your organization)

After you complete steps 1 and 2, members of your organization can turn on and use the plugin.

If you’re a member of an organization and want to learn more about using the Salesforce in Claude plugin, see **[Use Salesforce in Claude](https://support.claude.com/en/articles/16952186)**.

## Move from the beta

Your beta setup doesn't carry over. Existing beta connections keep working until March 2027, and new beta setups are closed.

1. Complete steps 1 and 2 above. Tool restrictions don't move to the new connector, so set them again before users sign in.

2. Have users add the Salesforce plugin, sign in, and disconnect the beta connector.

3. Update anything that relies on the beta:

  1. Scheduled tasks and Slack, project, or agent setups that use the beta plugin may need the new plugin added.

  2. Saved artifacts that pull Salesforce data may stop loading once the beta connector is removed. Update them to use the new connector.

4. After everyone has moved, remove the **Sales Cloud** beta plugin and the **Salesforce - Beta** connector.

If Sales Cloud disappeared from your plugins, search for "Sales Cloud" on claude.ai and add it again. This works only for organizations approved for the beta.

## What Claude can see and do in Salesforce

Claude signs in as each user's own Salesforce account and sees only what that user's existing Salesforce permissions already allow. Salesforce admins can also control which actions Claude can take.

If a user chooses "Always allow" for a tool, Claude uses that tool to make changes without asking again, for any skill or request.

After a user activates a cadence, its auto-send email steps email everyone enrolled without asking again.
---

SOURCE: https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization

# Set up and manage the new unified Claude experience for your Enterprise organization

The new unified Claude experience brings chat and Cowork together on web, desktop, and mobile. Members no longer choose between chat and Cowork before they start. Every conversation starts as a chat, and when a task needs to run code or work with files, Claude continues the same conversation in an isolated cloud sandbox managed by Anthropic, then returns the finished work for review. When unified Claude is on, agentic capabilities are available from chat, even if Cowork is turned off for your organization or a member’s role.

This article explains how admins turn on the new unified Claude experience, which settings apply to it, and how it fits your security, compliance, and data retention setup.

The new unified Claude experience is available on Enterprise plans, where it appears in admin settings as **Chat and Cowork unified**. It's on by default for new Enterprise organizations. For eligible existing organizations, it turned on by default on November 16, 2026, if no admin had turned it on or off.

---

## How the new unified Claude experience works

1. **One conversation, two modes.** The new unified Claude experience starts as a chat and moves into a Cowork cloud session when a task needs agentic work. Members aren't asked to switch modes and agentic capabilities are made available to chat users.

2. **Longer tasks run in an isolated cloud environment.** Each conversation that needs one gets its own virtual machine, managed by Anthropic. After a few minutes idle, the virtual machine is stopped and its disk is saved as an encrypted snapshot. The sandbox environment expires 30 days after it was created.

3. **The conversation stays on record.** Chat history, sharing, export, the Compliance API, and your data retention setting all work from the conversation.

4. **Work moves across devices.** Members can start a task on the desktop app and pick it up on web or mobile.

5. **Local access stays optional.** Through the Claude desktop app, members can link their computers so Claude can work with local folders, local MCP servers, and applications. Your Computer access and device policies govern this.

---

## Before you begin

The new unified Claude experience requires two capabilities to be on for your organization:

1. **Chat**, since chat is where every conversation starts.

2. **Cloud code execution and file creation**, since agentic work runs remotely.

It doesn't require Cowork or Cowork in the cloud to be on. It is meant to replace both over time.

**Important:** Chat and Cowork unified and Cowork are separate settings. Turning Cowork off doesn't turn off unified Claude. If Cowork is off and Chat and Cowork unified is on, members still get agentic capabilities in chat, such as running code and working with files.

If members have earlier Cowork tasks that ran on their computers, keep **Cowork** on for their roles and your organization while they still need those tasks. These tasks don't need **Cowork in the cloud**. When Cowork is off for a member's role or your organization, those tasks open read-only, and scheduled tasks on that member's computer stop. Before you turn Cowork off, ask members to type `/export` in each task they want to keep. This saves the task's transcript as a zip file for reference only. It can't be reopened as a task.

Earlier cloud tasks don't need **Cowork** or **Cowork in the cloud**. They keep working with **Chat and Cowork unified** as long as the role has **Chat** and **Code execution and file creation**, plus **Scheduled tasks** for scheduled ones.

| **Your organization today**                    | **What to do**                                                                                                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat only                                      | Turn on **Chat and Cowork unified.** You don't need to turn on Cowork or Cowork in the cloud separately. Make sure **Cloud code execution and file creation** is on. |
| Cowork only, or Cowork and Cowork in the cloud | Turn on the Chat capability, then turn on **Chat and Cowork unified**. Make sure **Cloud code execution and file creation** is on.                                   |
| Chat and Cowork                                | Make sure **Cloud code execution and file creation** is on, then turn on **Chat and Cowork unified**.                                                                |

Enterprise organizations using the HIPAA-ready configuration can use the new unified Claude experience once their Primary Owner applies the unified HIPAA configuration and an Owner turns on **Chat and Cowork unified**. See **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731)**.

The new unified Claude experience isn't available yet for organizations that use zero data retention (ZDR). See **[Current limitations](#h_8b973139dd)** below.

---

## Turn on the new unified Claude experience

### For your whole organization

1. Sign in to Claude as an Owner or Primary Owner.

2. Go to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

3. Turn on **Chat and Cowork unified**.

4. If you have eligible custom roles (roles with both Chat and code execution selected), a list opens with every eligible role selected, including roles where you turned it off. Roles without Chat or code execution are grayed out and not selected. Clear any role that shouldn’t have it, then confirm.

5. Ask members to refresh the Claude app if they don't see the new experience right away.

This turns on the new unified Claude experience for members with the User, Admin, Owner or Primary Owner role. Members on a custom role get it only if their role also includes Chat and Cowork unified.

Scheduled tasks in the cloud may wait for approval or finish without tools on Always ask (previously Needs approval). Scheduled tasks on a member's computer, other than Claude Code routines, do the same once Claude Desktop is up to date. Turning off **Cowork** for a role or your organization is a separate change that affects tasks on members' computers. See **[Before you begin](#h_9d88aaf702)** above.

### If you haven't changed this setting

On November 16, 2026, **Chat and Cowork unified** turned on by default if no admin had turned it on or off for your organization. Owners and Primary Owners can turn it off in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)** until your organization's deprecation date. If the setting was already turned on or off, that choice stayed.

If **Chat** or **Cloud code execution and file creation** was off, nothing turned on. The new experience turns on as soon as both are on.

**Custom roles on December 8, 2026:** If your organization was still on by default, the new unified Claude experience turned on for custom roles that had both Chat and code execution selected, even if an admin had turned it off for that role. Admins can turn it off again by role until your organization's deprecation date. If an admin had already turned it on or off for your organization or selected “Keep current role settings,” roles didn’t change.

### For specific members, using roles

The organization setting above must also be on. Once it is, everyone with the User, Admin, Owner or Primary Owner role has access. Before you turn it on, move anyone who shouldn’t have it to a custom role with Chat and Cowork unified turned off. New roles start with All capabilities, which includes it.

When you turn it on for your organization, clear that role in the list that opens, because every eligible role starts selected. If your organization was still on by default on December 8, 2026, check your roles. The new experience turned on for eligible roles, even if you had turned it off for them.

If your organization uses custom roles, you can grant the new unified Claude experience to specific roles:

1. Go to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open the role you want to update and go to “Capabilities.”

3. Turn on **Chat and Cowork unified** for that role.

4. Assign the role to the members who should have access. You can sync role membership through SCIM to add members in waves.

Access is checked on every request. If you remove a member's role or turn the setting off, they lose access to the new unified Claude experience. If your organization has a deprecation date, this changes after that date. Learn more in **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)**.

To learn how to create a role, see **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458)**.

### Recommended rollout

1. Share this article with your IT, security, and procurement teams.

2. Complete your security review. Most teams review two components they already know: Claude chat and Cowork in the cloud. If a review of Cowork in the cloud is already underway, it carries over.

3. Pilot with a subset of users through a custom role. If you pilot through a role, clear every other role you can in the list when you turn on the organization setting. Built-in roles and roles on "All capabilities" or "All generally available" can’t be cleared, so users with those roles get it too unless you move them first.

4. Review your network egress, connector, sharing, and Computer access settings before you turn the experience on.

5. Monitor usage and spend, and gather feedback for two weeks. Then, migrate the rest of your users in waves.

---

## Admin settings that apply to the new unified Claude experience

| **Setting**                                                     | **Where**                                             | **How it applies to the new unified Claude experience**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat and Cowork unified                                         | Organization settings > Capabilities                  | Turns the new unified Claude experience on for the organization. Changes are recorded in the activity feed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Chat and Cowork unified (per role)                              | Organization settings > Roles > Capabilities          | Grants the new unified Claude experience to members of a role.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Allow network egress                                            | Organization settings > Capabilities > Code execution | Controls which internet destinations code in the sandbox can reach: off, package managers only, a custom list of domains, or all domains. Off by default for Enterprise.                                                                                                                                                                                                                                                                                                                                                                                                                |
| Connector policies (Blocked, Always ask, per-role restrictions) | Organization settings                                 | Enforced by Anthropic outside the sandbox, on every connector call.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Always allow for connector tools                                | Organization settings                                 | When off, "Always allow" doesn't apply to connector tools that can make changes, so Claude still asks before using them in chats and cloud sessions. In a Cowork cloud session that a member starts directly, they can allow a tool for the rest of the session. Tools that the connector marks as read-only aren't affected. Claude might still edit a doc in Claude Docs without asking. This setting doesn't cover scheduled tasks, or tasks on a member's computer in Automatically approve mode. To limit a tool in scheduled tasks in the cloud, set it to Always ask or Blocked. |
| Allow "Skip all approvals" mode                                 | Organization settings                                 | When off, users *can’t* let Claude act without asking for approval — including using tools, editing files, and browsing websites. This specifically applies to scheduled tasks and the built-in browser in the unified experience.                                                                                                                                                                                                                                                                                                                                                      |
| Allow “Automatically approve” mode                              | Organization settings                                 | When off, users *can’t* let Claude approve actions on its own. The user must approve each one — including using tools, editing files, and browsing websites.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Share chats and Share cloud sessions                            | Organization settings                                 | A conversation that has used its sandbox can be shared only when both settings are on. The more restrictive setting applies.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Computer access                                                 | Organization settings                                 | When off, web, mobile, and scheduled tasks can't use a member's linked computer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Computer use (beta)                                             | Organization settings > Capabilities                  | Lets Claude use a user's computer through Claude Desktop. Off by default. This is rolling out to organizations gradually. This setting also covers computer use and folders in Claude Duet for Mac. Learn more in **[Set up computer use for Team and Enterprise plans](https://support.claude.com/en/articles/18483812-set-up-computer-use-for-team-and-enterprise-plans)**.                                                                                                                                                                                                           |
| Computer use (per role)                                         | Organization settings > Roles > Capabilities          | Grants computer use to members of a role. Members also need Chat and Cowork unified, from this role or another.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Require Trusted Devices                                         | Organization settings                                 | Require members to verify each new device before it can connect to Claude on their computer remotely.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Scheduled tasks                                                 | Organization settings                                 | When off, scheduled tasks that execute remotely are disabled for your org. Users will not be able to create new scheduled tasks in the cloud.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Custom data retention                                           | Organization settings                                 | Governs conversations, projects, artifacts, and most Cowork scheduled task runs. See **[Data retention and deletion](#h_aeff3368a6)** below.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Compliance API                                                  | Organization settings                                 | Covers conversations in the new unified Claude experience with your existing access keys. For setup and endpoint reference, see **[Access the Compliance API](https://support.claude.com/en/articles/13015708)** and the **[Compliance API documentation](https://platform.claude.com/docs/en/manage-claude/compliance-api)**.                                                                                                                                                                                                                                                          |
| Analytics API                                                   | Organization settings                                 | Covers analytics for the new unified Claude experience with your existing access keys. Please refer to the **[Analytics API documentation](https://platform.claude.com/docs/en/manage-claude/analytics-api)**.<br>                                                                                                                                                                                                                                                                                                                                                                      |
| Admin API                                                       | Organization settings                                 | Works with your existing access keys. The new unified Claude experience appears as the `chat_cowork_unified` permission when you list a custom role's permissions. For endpoint reference, see the **[Admin API documentation](https://platform.claude.com/docs/en/manage-claude/user-management)**.                                                                                                                                                                                                                                                                                    |
| Open Telemetry (OTEL)                                           | Organization settings                                 | If you've set up **[OpenTelemetry export](https://support.claude.com/en/articles/14477985)**, a conversation's cloud session sends the same events as other cloud sessions (metadata only, by default). Anthropic recommends using Compliance API.                                                                                                                                                                                                                                                                                                                                      |
| Device policy for the Claude desktop app                        | Your device management (MDM) tool                     | On managed computers, limits which folders can be connected, disables user-added local MCP servers and extensions, can require sign-in to your organization, and can turn off computer use. On the Enterprise plan, owners can also control auto-updates, workspace folders, local MCP servers, and desktop extensions in Organization settings without MDM. See **[Enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**.                                                                        |
| Endpoint detection and response (EDR) sensor                    | Your device management (MDM) tool                     | Runs your EDR sensor inside the VM on a user's computer (beta). It doesn't cover the cloud sandbox, because Anthropic manages that virtual machine. See **[Run your EDR sensor in Claude Cowork](https://support.claude.com/en/articles/17828685-run-your-endpoint-detection-and-response-edr-sensor-in-claude-cowork)**.                                                                                                                                                                                                                                                               |

Identity settings carry over unchanged. Members sign in to Claude as members of your organization, and your SSO (SAML/OIDC), SCIM provisioning, and tenant restrictions apply. The new unified Claude experience adds no separate sign-in.

For recommended Security settings and architecture, see **[Unified Claude and Cowork security best practices](https://trust.anthropic.com/resources?s=uukz8hyx7jmdmo80lys36s&name=claude-cowork-security-best-practices)**.

---

## Data retention and deletion

1. **Conversations.** Conversations are kept until the member deletes them or according to your organization's custom data retention setting if you’ve set one (minimum 30 days). See **[custom data retention](https://support.claude.com/en/articles/10440198)**. Conversations in a project are deleted with the project, once deleted by the user or once the project and all its conversations have been inactive for the project’s retention period. The period is measured from the most recent activity in the conversation or in any cloud session Claude started from it.

2. **Cloud sessions started from a conversation.** When a conversation is deleted, whether by a member, by deleting its project, or under your retention period, the cloud sessions Claude started in it are deleted too, including their transcripts. Deletion finishes in the background after the conversation is removed.

3. **Scheduled task runs.** Most runs of Cowork scheduled tasks in the cloud follow your retention period for chats, or your period for all data. If both are set, the shorter one applies. Once a run has been inactive for that period, it's deleted with its transcript and the files in its workspace. Almost all files that a run sent you on or after October 21, 2026 are deleted with it. Older files may remain. Deleted runs can't be restored. This includes starred and shared runs (shared links stop working), runs from before you set the period, and runs in a project that isn't on the new version of projects, even while that project's chats are kept. Deleting a run doesn't usually delete its scheduled task. If a paused task was set to continue in that run, then when it's turned back on, a repeating task starts a new session and a one-time task ends. If a user continued a run in a conversation, the conversation follows its own activity. Once the run is deleted, files from the run may no longer open there, the conversation may not appear in chat search, and some conversations may lose other content or stop accepting new messages. We're rolling this out from December 2026, starting with the oldest runs, so runs already past your retention period may stay for several weeks.

4. **Memory.** Account memory is covered by your custom data retention setting for chats, and project memory is deleted when the project is deleted, including by your project data retention period. After moving to the new experience, the memory will be moved to a new memory system and the old memory may be deleted 14 days later, or sooner if it’s past the data retention period.

5. **Artifacts.** Artifacts, including those Claude creates in conversations, follow your retention periods for private and shared artifacts, or your period for all data, not the conversation's. These periods don't delete artifacts published with a public link. Some artifacts, such as Research reports and artifacts in some older conversations, are deleted with their conversation instead.

6. **Files Claude gives you.** Almost all files (like documents or spreadsheets) that Claude gives you in a conversation on or after October 8, 2026 are deleted with it, including under your retention period, unless another conversation or project in your organization uses them. Older files may remain after their conversation is deleted.

7. **Not deleted with a conversation.** Custom data retention doesn’t cover:

  1. Cowork cloud sessions a member starts directly, including in a project. These are kept until the member deletes them. Deleting a conversation that continued one can also delete it.

  2. Scheduled tasks themselves (name, instructions, schedule, connectors, and attached files), including tasks created from a conversation. These keep running after that conversation is deleted. To stop them from running, turn off **Scheduled tasks**.

  3. A run that an active scheduled task or reminder is set to continue in. It can be kept for about two years past your retention period. Turning off **Scheduled tasks** can end this exception.

  4. Some other scheduled task runs, such as runs in a project on the new version of projects, runs whose task is in such a project, runs connected to Slack or Microsoft Teams, runs of tasks that aren't on the **Scheduled** page, and sessions that a run started. Some runs from before a project was upgraded to the new version can still be deleted.

  5. Cowork history stored on a member’s computer.

  6. Memory of members who have left your organization.

  7. Transcripts and memory kept by Claude Code (including Claude Code on the web), Claude Tag, and other products outside chat and Cowork.

Deletion happens after the period ends rather than at an exact moment, and deleted data is removed from our back-end systems. As with chat, we may retain content flagged by our trust and safety systems or as required by law. See **[How long do you store my organization’s data?](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)**

---

## Manage access and spend

1. Pricing stays usage-based, and the spend controls you have today apply.

2. Spend limits can be set at the organization, group, and member level.

3. Usage analytics break out chat, Cowork, and the new unified Claude experience.

4. Models: The model allowlist you set applies to both chat and agentic work in the new unified Claude experience. If you turn on the **[model router (beta)](https://support.claude.com/en/articles/18415222)**, it overrides the allowlist for Haiku 5.5, Sonnet 5.5, and Opus 5.5 for members who have Auto.

---

## Usage and analytics

The new unified Claude experience gets its own line in your reports. When a member has access to the new unified Claude experience, their chat and Cowork usage is reported under **Chat and Cowork unified**, not under Chat or Cowork. Think of it as a new folder for the same work: only where the usage is filed changes, so moving usage to this line doesn't change how it's counted or billed.

### How usage is counted

- **Counting follows each member.** Usage counts toward the new unified Claude experience if the member has access to it when the usage happens. If you turn it on for some roles first, your reports can show Chat, Cowork, and **Chat and Cowork unified** on the same day.

- **It covers chat and Cowork.** A member's chats, their cloud sessions, and their use of the Cowork desktop app count toward the new unified Claude experience.

- **Other products keep their own line.** For example, Claude Code and Claude in Chrome usage is still reported under those products.

- **Past usage stays where it is.** Data for the new unified Claude experience starts the day a member first gets access. Usage from before then stays under Chat or Cowork. If you turn the new unified Claude experience off, past unified usage keeps its **Chat and Cowork unified** label, and new usage goes back to Chat and Cowork.

- **Include it when you add things up.** When you add up spend, tokens, or messages for Chat and Cowork, include **Chat and Cowork unified** too. Otherwise your Chat and Cowork numbers will seem to drop as members move over. For the number of people, use the overall active users count rather than adding products together, since one person can be active in more than one.

### In the analytics dashboard

**A page of its own.** Admins who can view analytics will find a Chat and Cowork unified page under Apps. It shows daily active users.



**Across the dashboard.** You can pick "Chat and Cowork unified" in the Active users, Active members, Total spend, and Spend by model charts. The See all members table on the Overview page has a "Messages in Chat and Cowork unified" column. The Top connectors and Top skills cards don't include it yet.



**Who sees it.** The page appears for every organization that can turn on the new unified Claude experience, whether or not it is on yet.

**Give it a day or two.** New activity can take up to two days to show up.

### In the APIs

**Your keys already work.** If you already use these APIs, your existing access keys work. If your scripts check responses against a fixed list of fields or products, add the new ones.

**Cost and Usage API.** Tokens and spend for the new unified Claude experience are reported under the product value `chat_cowork_unified`. You can filter to it with `products[]`. The `chat` and `cowork` values still work, and cover usage from members who didn't have the new unified Claude experience at the time.

**Analytics API.** Member, skill, and connector rows have a `chat_cowork_unified_metrics` object with two parts: `chat`, for chat activity, and `sessions`, for cloud sessions and the Cowork desktop app. Daily summaries add daily, weekly, and monthly active user counts for the new unified Claude experience, such as `chat_cowork_unified_daily_active_user_count`.

### What members see

Members with usage-based seats see their own usage of the new unified Claude experience on their usage page, listed as **Chat and Cowork unified**.

### Unified smart report and analytics chat

To learn how to create a smart report, refer to **[Get started with smart reports](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports#h_85974ef359)**. When choosing products to run the report for, choose “Chat and Cowork unified” to run the report against the new unified Claude experience.

---

## Efficient mode for the new unified Claude experience

When on, org members can use only Sonnet and Haiku models in the new unified Claude experience, and new sessions start on Claude Sonnet 5.5 at low effort. Other products aren’t affected. As lower-cost models become available, Anthropic may update the default model and effort level to keep the best balance of performance and cost.

**How to access it:** Owners can turn it on for the whole org on the Models page, or for specific custom roles on each role's Models tab.

---

## Current limitations

1. **ZDR.** The new unified Claude experience isn't available to organizations with zero data retention. These organizations keep using chat and Cowork as they do today, and admins can't turn on **Chat and Cowork unified**.

2. **CMEK.** If your organization uses customer-managed encryption keys (CMEK), the new unified Claude experience is off until an Owner or Primary Owner turns it on. On February 1, 2027, it turns on by default unless an Owner or Primary Owner selects "Keep disabled" in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)** before then. This date doesn't apply to organizations that also use a HIPAA-ready configuration or zero data retention (ZDR). Some features are off or work differently. Learn more in **[What CMEK covers on Claude Enterprise](https://platform.claude.com/docs/en/manage-claude/cmek-coverage-claude-enterprise)**.
---

SOURCE: https://support.claude.com/en/articles/18246629-review-your-organization-s-security-posture-with-the-security-center

# Review your organization's security posture with the security center

The security center is a page in Organization settings for Claude Enterprise. It shows how your organization's Claude settings compare with Anthropic's recommended configuration across chats, Claude Cowork, and Claude Code, so your security and IT teams can review them in one place. It also shows which settings are new or recently changed.

For each control, the security center shows the current value, the recommended value where there is one, whether the control passed, and where to change the setting. It's built for the people who own your organization's Claude configuration: Claude Owners, and the IT and security teams who review how Claude is set up.

## Open the security center

1. In Claude, open your account menu and choose “Organization settings.”

2. Select “**[Security posture](https://claude.ai/admin-settings/security-center)**.”

## What the page shows

- **Control groups:** controls are grouped into Org, chats, Cowork, and Claude Code, each with its own count of controls that passed. Each group covers both Organization settings and settings you manage through device management or Claude Code managed settings.

- **For each security control:** its current value, its recommended value where there is one, and its status: **Passed** (matches the recommendation), **Failed** (doesn't match, with why it matters and where to change it), **Not attested** (needs a person to confirm it), or **Shown for information** (reported, not judged).

- **Trends over time:** how your results have moved.

- **New and recently changed:** markers on controls that were recently added or whose value recently changed.

## Additional capabilities

- **Adoption and activity:** figures on how your members use Claude, shown beside the controls.

- **Roles and connectors:** what each of your custom roles allows across connectors and Claude features. Custom roles apply only to members whose role type is Custom.

- **Attestation:** for controls the security center can't check, such as settings in your device management tool or network proxy, record the current state of each control, accept risks, and flag issues in one place. Security center shows who attested and when.

- **Download a report:** in a web browser, select "Download report" and save it as a PDF to share with auditors. It marks which controls were checked automatically and which an Owner confirmed, and it isn't a security certification.

- **Compliance API and programmatic data:** when Compliance API is enabled, you can read the data programmatically to bring it into your security tools. When a control's status changes, an event is sent to your organization's activity feed.

## Frequently asked questions

### Does the security center change any of my settings?

No. It's view-only. You change each setting on its own page in Organization settings.

### Why does a control say "Check manually?"

The setting is managed outside Claude's admin settings, for example in your device management tool or Claude Code managed settings, so the security center can't read it. You can attest to it instead.

### Who can see the security center?

Owners and the Primary Owner can open it, as can users whose custom role includes Security posture access through **[role-based access control (RBAC)](https://support.claude.com/en/articles/13930452)**. Some organizations, including HIPAA-ready ones, can't give Security posture access through custom roles.

**Important:** Security center is guidance, not a guarantee. Its checks compare your settings with Anthropic's recommended configuration, and neither the page nor its PDF report is a security certification. Results Claude checks automatically are labeled separately from controls confirmed manually.
---

SOURCE: https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization

# Set up and manage the new unified Claude experience for your Team organization

The new unified Claude experience brings chat and Cowork together on web, desktop, and mobile. Users no longer choose between chat and Cowork before they start. Every chat starts the same way, and when a task needs to run code or work with files, Claude continues the same chat in an Anthropic-managed cloud environment and returns the finished work for review.

This article explains how Team plan owners manage the new unified Claude experience, which settings apply to it, and how to manage its cost.

The new unified Claude experience is available on Team plans, where it appears in Organization settings as **Chat and Cowork unified**. It's on by default for new Team organizations. For eligible existing organizations, it turned on by default on December 1, 2026, unless an owner had turned it off or selected "Keep disabled."

---

## How the new unified Claude experience works

- **One conversation, two modes.** A chat moves into a Cowork cloud session when a task needs it. Users aren't asked to switch modes.

- **Longer tasks run in an isolated cloud environment.** Each chat that needs one gets its own virtual machine, managed by Anthropic. After a few minutes idle, the virtual machine is stopped and its disk is saved as an encrypted snapshot. The environment expires 30 days after it was created.

- **Work moves across devices.** A task started on the web can be picked up on desktop or mobile.

- **Local access stays optional.** Through Claude Desktop, users can link their computers so Claude can work with local folders and applications.

---

## Before you begin

The new unified Claude experience requires **Cloud code execution and file creation** to be on for your organization, since longer tasks run remotely.

It doesn't require **Cowork** or **Cowork in the cloud** to be on.

The new unified Claude experience isn't available yet for organizations that use zero data retention (ZDR). Learn more in **[Current limitations](#h_6650484050)** below.

---

## Turn on the new unified Claude experience

### For your whole organization

1. Sign in to Claude as an Owner or Primary Owner.

2. Go to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

3. Turn on **Chat and Cowork unified**.

4. Ask users to refresh the Claude app if they don't see the new experience right away.

Scheduled tasks in the cloud may wait for approval or finish without tools on Always ask (previously Needs approval). Scheduled tasks on a member's computer, other than Claude Code routines, do the same once Claude Desktop is up to date.

### Default-on and deprecation dates

- **December 1, 2026:** The new unified Claude experience turned on by default for your organization if no owner had turned it on or off. To turn it off, go to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)** and turn off **Chat and Cowork unified**. If **Cloud code execution and file creation** was off, nothing turned on. Before your organization's deprecation date, if no owner has turned off **Chat and Cowork unified**, the new experience turns on as soon as you turn that setting on. If you had already turned **Chat and Cowork unified** on or off, that choice stayed.

- **February 1, 2027:** The separate chat and Cowork experience ends. Your organization moves to unified Claude and **Cloud code execution and file creation** is on, even if it was saved off. Before then, ask users to type "/export" in each Cowork task on their computer they want to keep. Owners can still limit network access, connectors, scheduled tasks, and Computer access.

These dates don't apply to organizations with zero data retention.

The separate chat and Cowork experience isn't planned to get new features, apart from new model launches. New features are planned only for the new unified Claude experience, so if your organization has it turned off, we recommend turning it on before February 1, 2027.

---

## Organization settings that apply to the new unified Claude experience

| **Setting**                                                   | **Where**                                             | **How it applies**                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat and Cowork unified                                       | Organization settings > Capabilities                  | Turns the new unified Claude experience on for the organization.                                                                                                                                                                                                                                                                                                                                            |
| Allow network egress                                          | Organization settings > Capabilities > Code execution | Controls which internet destinations code in the cloud environment can reach: off, package managers only, a custom list of domains, or all domains.                                                                                                                                                                                                                                                         |
| Connector policies (Blocked, Always ask)                      | Organization settings > Connectors                    | Enforced by Anthropic outside the cloud environment, on every connector call.                                                                                                                                                                                                                                                                                                                               |
| File uploads to connectors and File downloads from connectors | Organization settings > Connectors                    | Control whether Claude can send files to connected apps and save files from them. Both are off by default. These settings don't cover files that a connector moves with its own tools, such as Google Drive, Gmail, or Microsoft 365.                                                                                                                                                                       |
| Allow "Always allow" for connector tools                      | Organization settings > Capabilities                  | When off, users can't choose "Always allow" for connector tools that can make changes, so Claude asks each time. Read-only tools aren't affected. Claude might still edit a doc in Claude Docs without asking. This setting doesn't cover scheduled tasks, or tasks on a member's computer in Automatically approve mode. To limit a tool in scheduled tasks in the cloud, set it to Always ask or Blocked. |
| Allow "Skip all approvals" mode                               | Organization settings > Capabilities                  | When off, users can't choose "Skip all approvals" for scheduled tasks and the built-in browser.                                                                                                                                                                                                                                                                                                             |
| Allow "Automatically approve" mode                            | Organization settings > Capabilities                  | When off, "Automatically approve" doesn't appear in users' mode selector.                                                                                                                                                                                                                                                                                                                                   |
| Share chats and Share cloud sessions                          | Organization settings > Data and privacy              | A chat that has used its cloud environment can be shared only when both settings are on.                                                                                                                                                                                                                                                                                                                    |
| Computer access                                               | Organization settings > Capabilities                  | When off, web, mobile, and scheduled tasks can't use a user's linked computer.                                                                                                                                                                                                                                                                                                                              |
| Computer use (beta)                                           | Organization settings > Capabilities                  | Lets Claude use a user's computer through Claude Desktop. Off by default. This is rolling out to organizations gradually. This setting also covers computer use and folders in Claude Duet for Mac. Learn more in **[Set up computer use for Team and Enterprise plans](https://support.claude.com/en/articles/18483812-set-up-computer-use-for-team-and-enterprise-plans)**.                               |
| Require trusted devices                                       | Organization settings > Capabilities                  | Requires users to verify each new device before it can connect to Claude on their computer remotely.                                                                                                                                                                                                                                                                                                        |
| Scheduled tasks                                               | Organization settings > Capabilities                  | When off, scheduled tasks that run remotely are disabled for your organization.                                                                                                                                                                                                                                                                                                                             |
| OpenTelemetry                                                 | Organization settings > Data and privacy              | If you've set up OpenTelemetry export, a chat's cloud session sends the same events as other cloud sessions.                                                                                                                                                                                                                                                                                                |
| Device policy for Claude Desktop                              | Your device management (MDM) tool                     | On managed computers, can disable local MCP servers and desktop extensions, and can turn off computer use.                                                                                                                                                                                                                                                                                                  |

For recommended security settings, see **[Unified Claude and Cowork security best practices](https://trust.anthropic.com/resources?s=3puokpm2aa1nn24nbcp0l&name=unified-claude-security-best-practices)**.

---

## Data retention and deletion

- **Conversations.** Conversations are kept until the member deletes them. Conversations in a project are deleted with the project, once deleted by the user.

- **Cloud sessions started from a chat.** When a chat is deleted, the cloud sessions Claude started in it are deleted too, including their transcripts. Cowork cloud sessions a member starts directly, scheduled tasks and their runs, and Cowork history on a member's computer aren't deleted with a chat. If a member continued a Cowork task in a chat, deleting that chat can also delete the task.

- **Memory.** Project memory is deleted when the project is deleted.

Deletion finishes in the background. We may retain content flagged by our trust and safety systems or as required by law. See **[How long do you store my organization’s data?](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)**

---

## Manage usage

Tasks that run code or work with files can use more of a member’s seat allowance than a quick chat. If your organization has turned on **[usage credits](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**, work beyond that allowance is billed at standard rates, up to any organization-wide spend limit you set in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. Per-member limits are also available for some organizations.

---

## Usage and analytics

The new unified Claude experience gets its own line in your reports. When a member has access to the new unified Claude experience, their chat and Cowork usage is reported under Chat and Cowork unified, not under Chat or Cowork. Think of it as a new folder for the same work: only where the usage is filed changes, so moving usage to this line doesn't change how it's counted or billed.

### How usage is counted

- **Counting follows each member.** Usage counts toward the new unified Claude experience if the member has access to it when the usage happens. Your reports can show Chat, Cowork, and Chat and Cowork unified on the same day.

- **It covers chat and Cowork.** A member's chats, their cloud sessions, and their use of the Cowork desktop app count toward the new unified Claude experience.

- **Other products keep their own line.** For example, Claude Code and Claude in Chrome usage is still reported under those products.

- **Past usage stays where it is.** Data for the new unified Claude experience starts the day a member first gets access. Usage from before then stays under Chat or Cowork. If you turn the new unified Claude experience off, past unified usage keeps its Chat and Cowork unified label, and new usage goes back to Chat and Cowork.

- **Include it when you add things up.** When you add up spend, tokens, or messages for Chat and Cowork, include Chat and Cowork unified too. Otherwise your Chat and Cowork numbers will seem to drop as members move over. For the number of people, use the overall active users count rather than adding products together, since one person can be active in more than one.

### In the analytics dashboard

**A page of its own.** Admins who can view analytics will find a Chat and Cowork unified page under Apps. It shows daily active users.



**Across the dashboard.** You can pick "Chat and Cowork unified" in the **Active members** and **Spend by model** charts, and **Total spend** shows it as its own line. Spend charts appear only if usage credits are on.

**Who sees it.** The page appears for every organization that can turn on the new unified Claude experience, whether or not it is on yet.

**Give it a day or two.** New activity can take up to two days to show up.

---

## Current limitations

- **ZDR.** The new unified Claude experience isn't available to organizations with zero data retention. These organizations keep using chat and Cowork as they do today, and owners can't turn on **Chat and Cowork unified**.

- **Efficient mode.** Efficient mode isn't available on Team plans.
---

SOURCE: https://support.claude.com/en/articles/18520573-manage-anthropic-email-updates-for-your-organization-members

# Manage Anthropic email updates for your organization members

This article explains how Owners and Primary Owners on Enterprise plans can turn Anthropic email updates on or off for members of their organization.

## What this setting does

When the Email updates from Anthropic setting is on, Anthropic will send members of your organization emails that help them get more from Claude, including new features, tips, and occasional offers. Members will still receive account, security, and billing emails, and can manage their preferences or unsubscribe at any time.

This setting doesn’t affect updates sent to Owners and Primary Owners. Members with a custom role are affected, even if the role includes Owner access. The Email updates from Anthropic setting is on by default.

- The setting applies to email only, and to one organization. If your company has more than one organization, change the setting in each one.

- Members can unsubscribe at any time using the link in any marketing email. While this setting is off, members cannot restart these emails on their own.

- Members are not notified when you change this setting.

## What members receive when this setting is off

| **Stops**                                                                                           | **Continues**                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Emails that help members get more from Claude, including new features, tips, and occasional offers  | Transactional notices, such as account, security, billing, and legal emails and sign-in links                                                                                     |
| Invitations an admin sends from Claude to try a product or use credits, such as Claude Code invites | Product notifications, such as invitations to join your organization, a colleague sharing a project, comments on an artifact, seat updates, and answers to requests a member made |
|                                                                                                     | Emails a member asked for or opted into, such as data exports                                                                                                                     |
|                                                                                                     | Webinar and event invitations                                                                                                                                                     |

**Note:** This setting doesn't affect emails to Owners, Primary Owners, and admins about running your organization.

## Who can change this setting

Owners and Primary Owners of Enterprise plans can change this setting. Members with a custom role that includes Owner access can change it too.

The setting isn't available for every Enterprise organization. If you're an Owner and don't see it, contact Support.

**[Learn more about roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**

## Turn email updates off or on

To turn email updates off or on:

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. Go to **Anthropic support and updates**. In some organizations, this section is called **Anthropic updates**.

3. Find **Email updates from Anthropic**.

**To turn email updates off:** Turn the switch off, then select “Turn off” in the dialog.

**To turn email updates back on:** Turn the switch on. There is nothing to confirm. The switch shows as on right away, but the change itself can take longer, as the note below explains.

- The setting saves automatically. There is no Save button or confirmation message, so the switch position shows the current setting.

- If the change doesn’t save, you see "Email updates from Anthropic could not be saved. You can try again."

- Each change is recorded in your organization's audit log and in the Compliance API.

**Note:** Changes to this setting can take some time to take effect. After you turn it off, members may still receive an email during that time.

## Common questions

### Why is this setting already off?

If your organization asked Anthropic to stop emailing its members before this setting existed, it may already be off. You can turn it on or leave it off.

### Can I turn this off for only some members?

No. The setting applies to the whole organization. Individual members can use the unsubscribe link in any marketing email.

### What if someone belongs to more than one organization?

If any organization they belong to as a member has this setting off, they stop receiving these emails.

### Can I stop product notifications too?

Not with this setting. Product notifications are separate from Anthropic email updates. To ask about turning off some product notifications, contact **[our support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**.
---

SOURCE: https://support.claude.com/en/articles/18559929-set-an-internal-help-contact-for-your-organization

# Set an internal help contact for your organization

Available on Team and Enterprise plans, and configurable by Primary Owners and Owners.

An internal help contact is the person or team inside your organization that members contact about access, seats, and features your organization manages. When you set one, members see it in **[Settings > Account](https://claude.ai/settings/account)** in place of your Primary Owner's name and email.

**Note:** Setting a help contact doesn't change who your Primary Owner is, or anyone's role or permissions. It's also separate from support contacts, which control who can reach Anthropic's human support team on Enterprise plans. See **[Designate support contacts for human support](https://support.claude.com/en/articles/15263885-designate-support-contacts-for-human-support)**.

## Set a help contact

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. Find the **Internal help contact** section.

3. Enter an address in **Email**. This can be a shared inbox, such as your IT help desk.

4. Optionally, enter the name of the person or team in **Name (optional)**, up to 100 characters.

5. Click "Save changes."

The contact must be an email address, not a link, and the address can't include accented or non-Latin characters. No confirmation email is sent, so check the address before you save.

To change the contact later, edit the fields and save again.

## What members see

Members see **Your organization's help contact** in **Settings > Account**, with the email address and the name, if you added one. If no contact is set, they see your Primary Owner's name and email.

- The Primary Owner doesn't see the contact on their own account page. To check how it looks, ask another member.

- Members of more than one organization see the contact for the organization they're currently using.

- The contact doesn't appear in the Claude mobile apps.

## Remove a help contact

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. In the **Internal help contact** section, click "Remove contact."

Members see your Primary Owner's name and email again.
---

SOURCE: https://support.claude.com/en/articles/18692342-manage-claude-in-academy-for-your-organization

# Manage Claude in Academy for your organization

Claude in Academy is an organization setting that controls whether your users can use Claude while they learn in **[Claude Academy](https://academy.claude.com)**. This article explains what the setting controls, how Owners and Primary Owners can turn it on or off, and how usage and data are handled.

Claude in Academy is available on Team and Enterprise plans. Starting December 10, 2026 it turns on by default for organizations that haven't chosen a setting, even if it shows as off today. If an Owner or Primary Owner has already turned it on or off, that choice stays. It isn't available to organizations with a HIPAA-ready configuration or that run Claude through their own cloud provider. Organizations that use customer-managed encryption keys (CMEK) and K-12 organizations with FERPA protections stay off until an Owner or Primary Owner turns it on.

## What the setting controls

When Claude in Academy is on, users with an eligible seat in your organization can use these features while they're signed in to Claude Academy:

- **Ask Claude:** Ask a question about what you're learning. Claude answers based on Academy lessons, with links to courses, tutorials, and use cases.

- **Chat with Claude:** Get suggestions for what to learn next.

- **Visualize:** Turn a passage in a lesson into a diagram.

- **Quiz me:** Test yourself on a passage in a lesson.

- **Knowledge checks:** Chat with Claude and get feedback on your understanding.

When the setting is off, your users can't use these features. They can still sign in, take courses, and earn completion badges.

The setting doesn't apply when someone signs in to Claude Academy with a personal Claude account.

## Turn Claude in Academy on or off

Owners and Primary Owners can change this setting at any time. To turn it on or off:

1. Navigate to **[Organization settings > Products > Claude Academy](https://claude.ai/admin-settings/claude-academy)**.

2. Find **Claude in Academy**.

3. Click the toggle.

4. To keep it off, click "Keep disabled" before December 10, 2026. To turn it on sooner, click "Enable now.”

The Compliance API records changes to this setting. Learn more about **[accessing the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**.

**Note:** If your organization has a HIPAA-ready configuration, the toggle is locked and shows "Your organization's policy doesn't allow changing this setting." Your users can still sign in to Claude Academy and view courses. Learn more about **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**.

## Use Claude in Claude Academy

### If you're on a Team or Enterprise plan

After an owner turns on the setting, sign in to Claude Academy with your account in that organization.

To ask a question:

1. Click "Ask Claude," or press ⌘K on Mac or Ctrl+K on Windows.

2. Type your question.

3. Press “Enter.”

To get help with a passage:

1. Select text in a lesson.

2. Click "Visualize," "Quiz me," or "Ask Claude" in the toolbar that appears.

Claude may consider the page you're on and your course progress when it responds.

If you see "Claude in Academy is off for your organization," ask an owner of your organization to turn it on. If you use Claude with more than one organization, check that you're signed in to the right one.

### If you're on an individual plan

On Free, Pro, and Max plans, you can use Claude in Claude Academy without an admin turning it on. Sign in with your Claude account. Your questions count toward your plan’s usage.

## Usage and cost

There's no separate charge for Claude in Academy, and it doesn't add or use up seats. A question asked in Claude Academy counts toward that user's normal Claude usage, the same as a chat message. On usage-based Enterprise plans, questions are billed as usage, the same as chat.

On Team and seat-based Enterprise plans, your existing monthly spend limits apply if your organization has usage credits turned on. Learn more about **[managing usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**.

## Data and privacy

### What happens to questions and answers

Questions and answers aren't saved to chat history in Claude Academy or Claude, aren't added to memory, and aren't used to train models. They're kept for a limited time for safety.

### What admins can see

Organization reports in Claude Academy, including the CSV download, don't show what your users asked Claude. They show:

- The courses each user enrolled in and their status

- The user's email address or Claude account ID

- The dates they enrolled, finished, and earned a badge
---

SOURCE: https://support.claude.com/en/articles/18926031-find-your-way-around-organization-settings

# Find your way around Organization settings

This article explains how to find your way around the new menu in Organization settings. Your settings, permissions, and saved links don't change.

Organization settings is getting a new menu on Team and Enterprise plans. You have the new menu if the search box is at the top of the page rather than in the menu.

# Sections

The menu groups pages into sections: **Organization**, **Spend**, **People**, **Products**, and **Library** (**Plugins** or **Libraries** in some organizations). Select a section's name to show its pages. You see only the pages you had before.

- **Spend** has **Billing** and **Usage**. If your organization has a **History** page, it's also here and is now named **Billing history**.

- **Organization** has **Organization and access**, **Data and privacy**, **Capabilities**, **API**, **Git providers**, and other pages for your whole organization.

- If your organization has **Home**, it's above the sections.

# At the top of the page

- To find a setting by name, use **Search**. On most pages, Cmd+K (Ctrl+K on Windows) opens it.

- To see notifications and requests, select **Notifications** in the menu. If your organization has **Home**, they're on **Home** instead.

- To invite members, select the plus button.

# Leave Organization settings

- To return to Claude, select "Back to app" at the bottom of the menu, if you see it.

- To change your own settings, open your profile menu and select "Settings."
---

SOURCE: https://support.claude.com/en/articles/18938217-set-up-separate-workspaces-to-offer-zero-data-retention-to-your-customers-on-covered-models

# Set up separate workspaces to offer zero data retention to your customers on Covered Models

If you build a product on Claude and offer zero data retention (ZDR) on **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)** to your eligible customers, you need to send those customers' traffic through a separate workspace. This article shows how to set up the workspaces in the Claude Console. These steps apply to Legacy ZDR, not Enterprise Frontier Safeguards (EFS). Read the developer docs to learn **[how to set up EFS](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/platforms)**.

Offering ZDR on these models to your customers is only available to eligible platforms under terms agreed with Anthropic.

## Before you start

- Accept the Platform Zero Data Retention terms at **[portal.anthropic.com](https://portal.anthropic.com)**. If you don't see them, you use Claude through a cloud platform, or you already signed ZDR terms outside the portal, check with your account team first.

- Confirm which of your customers are eligible. Learn more about **[checking customer eligibility](https://platform.claude.com/docs/en/manage-claude/user-profiles/check-eligibility)**.

- Sign in to the Console as an organization Admin or Owner.

- Accept the terms first and complete the required steps for each model by the dates provided by Anthropic.

## Split your traffic into three workspaces

Use a separate workspace for each group. All three can be in the same organization.

| **Workspace**       | **What goes through it**                                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eligible customers  | Requests you make for customers you confirmed are eligible for ZDR                                                                                             |
| All other customers | Requests you make for every other customer on **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)**, with 30-day data retention |
| Internal            | Your own company's usage, such as development, testing, and evals                                                                                              |

## 1. Create the workspaces

To create your workspaces in the Claude Console:

1. Go to the **[Workspaces page](https://platform.claude.com/settings/workspaces)**.

2. Click "Create workspace."

3. Enter a name, such as "Eligible customers."

4. Click "Create workspace" again to finish.

5. Repeat these steps for each group.

New workspaces don't copy settings from your other workspaces, so check **[data residency](https://platform.claude.com/docs/en/manage-claude/data-residency#workspace-level-restrictions)** and **[spend and rate limits](https://platform.claude.com/docs/en/manage-claude/workspaces#setting-workspace-limits)** before you send traffic.

## 2. Turn on 30-day retention for customers who aren't eligible

If your organization has Legacy ZDR, new workspaces follow that setting. After you accept the terms, you can use the Covered Models named in those terms in your ZDR workspaces. This applies to all your ZDR workspaces, including the default one, so don't send Covered Model requests for customers who aren't eligible until their workspace has 30-day retention.

If your Business Associate Agreement (BAA) covers protected health information (PHI) only because your organization has ZDR, don't send PHI through a workspace with 30-day retention.

To turn on 30-day retention for their workspace:

1. Go to the **[Data retention page](https://platform.claude.com/data-controls/retention)**.

2. Select your "All other customers" workspace from the dropdown.

3. Select "Standard data retention (30-day retention)."

4. Click "Save."

5. Accept the terms in the confirmation dialog.

If your organization doesn't have Legacy ZDR, or you signed a separate ZDR addendum for your customers, ask your account team before you send traffic through a new workspace.

Learn more about **[API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)**.

## 3. Route your traffic

To send each request through the right workspace:

1. Create an API key in each workspace. If you use a key scoped to your organization, send a **[workspace ID header](https://platform.claude.com/docs/en/manage-claude/api-keys#select-a-workspace)** on each request instead.

2. In your product, choose the workspace for each Covered Model request based on whether that customer is eligible for ZDR.

3. Send the customer's **[user profile ID](https://platform.claude.com/docs/en/manage-claude/user-profiles)** with every request you make on their behalf, and **[mark eligible customers](https://platform.claude.com/docs/en/manage-claude/user-profiles/check-eligibility#mark-each-eligible-end-customer)** on their profiles.

## 4. Check your setup

Before you send customer traffic:

1. On the **[Data retention page](https://platform.claude.com/data-controls/retention)**, confirm that your "All other customers" workspace has 30-day retention and your "Eligible customers" workspace doesn't.

2. Send a test Covered Model request through both workspaces. The anthropic-workspace-id response header shows which one handled it.

If you get a 404 or 400 error in your "Eligible customers" workspace, don't turn on 30-day retention to clear it.

## If you use a cloud platform

Contact your Anthropic account team before you accept the terms, and wait for them to confirm ZDR is on before you move eligible traffic. How you separate your ZDR traffic depends on which cloud platform you use:

- **Amazon Bedrock or Claude Models on Google Cloud (Google managed):** Use a separate AWS account or Google Cloud project for each group, and send the IDs to your Anthropic account team.

- **Claude Platform on AWS or Claude Models on Google Cloud (Anthropic managed):** Use workspaces as described in this article, but **[specify the workspace on each request](https://platform.claude.com/docs/en/manage-claude/workspaces#access-on-cloud-platforms)** instead of creating a key for each one.

- **Microsoft Foundry:** Ask your Anthropic account team.

Learn more about **[using user profiles on a cloud platform](https://platform.claude.com/docs/en/manage-claude/user-profiles/platforms)**.

## Questions

If you have questions, contact your Anthropic account team.
---

SOURCE: https://support.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers

# Business Associate Agreements \(BAA\) for Commercial Customers

*This article is about our commercial products such as Claude for Work and the Anthropic API. For our consumer products such as Claude Free, Pro, Max, Ultra and when accounts from those plans use Claude Code, see **[here](https://privacy.claude.com/en/collections/10663362-consumers)**.*

*For Claude Enterprise features to be covered under a Business Associate Agreement (BAA), the Primary Owner of the organization must activate HIPAA compliance in the HIPAA-ready Claude Enterprise organization settings under “Data and privacy” and accept Anthropic's BAA. Standard Claude Enterprise plans do not include BAA coverage without action from a Primary Owner. For Claude Code (local mode) and Claude Cowork (local mode) to be covered, the Primary Owner must also apply the HIPAA configuration to both products. See **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers)**.*

Anthropic provides a BAA covering our HIPAA-ready services, such as use of our first-party API, Claude in Microsoft Foundry, or Enterprise plans. Claude Enterprise Primary Owners can accept the BAA directly when activating HIPAA compliance in the organization settings under “Data and privacy.”

**Important:** To use the 1P API with PHI, your organization’s Primary Owner will need to sign a BAA and then reach out to your Anthropic contact or our **[Sales team](https://claude.com/contact-sales)** to get this turned on.

For clarity, the BAA only covers the single organization that accepted it, and excludes features such as Claude Console, Cowork in the cloud, or features currently in beta such as Claude in Office, Claude Design, Claude Slides, and Claude Docs. As part of the BAA, customers of Anthropic’s HIPAA-ready services are subject to certain configuration requirements and limitations on what features/integrations are available.

Not all API features are covered. See the **[Implementation Guide](https://trust.anthropic.com/resources?s=l1wrssd9hsbi4gak0tp5a6&name=%5Banthropic%5D-hipaa-ready-offering-implementation-guide)** for the full list of eligible and non-eligible features.

**Important: [Covered Models](https://support.claude.com/en/articles/15425695-covered-models)** require 30-day data retention and aren't available with zero data retention (ZDR) enabled unless Anthropic has expressly authorized it for your organization. Eligible enterprises can use Claude Opus 5.6 with Legacy ZDR for their own internal use and for products whose users can't prompt Claude. If your BAA coverage relies on ZDR, don't send PHI to Claude Opus 5.6 until Anthropic confirms your organization is eligible. See **[Covered Models](https://support.claude.com/en/articles/15425695)** for details. With the **[HIPAA configuration applied to Claude Code (local mode) and Claude Cowork (local mode)](https://support.claude.com/en/articles/17318731)** on a HIPAA-ready Enterprise plan, members can use Covered Models in both products under the BAA. Claude Code can't use Covered Models while your organization has ZDR for Claude Code, unless Anthropic has expressly authorized it for your organization.

Enterprise Frontier Safeguards (EFS) isn't a HIPAA-eligible service and isn't covered under your Business Associate Agreement (BAA). Don't send protected health information (PHI) to an organization that uses EFS. If your BAA coverage relies on a Legacy Zero Data Retention (ZDR) arrangement, continue to use a Legacy ZDR organization for workloads that process PHI. Otherwise, use a separate organization with HIPAA readiness turned on.

Below is a breakdown of what’s covered under the BAA, by feature and product surface. This article covers:

- Claude Enterprise features

- Claude Code and Claude Cowork features

- API features

- Messages API features

- Product BAA coverage by surface

See **[Manage local session data](https://code.claude.com/docs/en/hipaa-setup#manage-local-session-data)** for what Claude Code stores on a member's computer and how to delete it. For Cowork, see **[Manage Cowork data on each computer](https://claude.com/docs/cowork/hipaa-setup#manage-cowork-data-on-each-computer)**.

## What’s covered under Anthropic’s BAA

### Claude Enterprise features

| **Claude Enterprise Feature**      | **Availability**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat                               | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Projects (in chat)                 | ✅ *Covered as Eligible Services under Anthropic BAA\**<br>⚠️ *Applies to classic projects in chat only. The new version of projects (beta) isn't covered.* *Does not include projects in other products, which are not covered, even if accessible in your organization.*                                                                                                                                                                                                                                                                                                 |
| Artifacts (in chat)                | ✅ *Covered as Eligible Services under Anthropic BAA\**<br>⚠️ *Applies to artifacts in chat only. Does not include published artifact pages or artifacts in Cowork (local mode) or Code (local mode), which are not covered, even if accessible in your organization.*                                                                                                                                                                                                                                                                                                     |
| File creation & code execution     | ✅ *Covered as Eligible Services under Anthropic BAA\**<br>⚠️ *Excluding network access and use of external websites*                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Voice                              | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Web Search                         | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Research                           | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Skills                             | ✅ *Covered as Eligible Services under Anthropic BAA\*, when an Owner turns on **Skills***<br>⚠️ *The BAA covers the storage of skill files (description and content). Actions driven by skills, such as commands and outbound data, are your organization's responsibility and aren't covered. Don't include PHI in skill names. Off by default in organizations that have enabled HIPAA. An Owner can turn on **Skills** in **Organization settings > Plugins & skills**, in the "Policy" tab. The "Skills and plugins" table in this article lists each kind of skill.* |
| MCPs / Connectors                  | ⚠️ *Available to use but sending data to 3rd parties via this feature isn’t covered under Anthropic’s BAA. Administrators who enable these features are responsible for ensuring their workforce uses them in compliance with applicable legal obligations.*                                                                                                                                                                                                                                                                                                              |
| File transfers with connectors     | ❌ *Not available for HIPAA-ready organizations*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Enterprise Search / “Ask Your Org” | ⚠️ *Available to use but sending data to 3rd parties via this feature isn’t covered under Anthropic’s BAA. Administrators who enable this feature are responsible for ensuring their workforce uses it in compliance with applicable legal obligations.*                                                                                                                                                                                                                                                                                                                  |
| Claude in Chrome                   | ⚠️ *Available to use but sending data to 3rd parties via this feature isn’t covered under Anthropic’s BAA. Administrators who enable this feature are responsible for ensuring their workforce uses it in compliance with applicable legal obligations. Off by default in organizations that have enabled HIPAA. An Owner can turn on Claude in Chrome in **[Organization settings](https://claude.ai/admin-settings/browser-extension)**.*                                                                                                                               |
| Cowork in Claude Desktop           | ✅ *Covered as Eligible Services under Anthropic BAA\*, with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode)*<br>⚠️ *Without that configuration, available to use but not covered under Anthropic's BAA*                                                                                                                                                                                                                                                                                                                               |
| Cowork in the cloud                | ⚠️ *Available to use but not covered under Anthropic's BAA*<br>❌ *Not available with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode)*                                                                                                                                                                                                                                                                                                                                                                                                 |
| Dispatch                           | ⚠️ *Available to use but not covered under Anthropic's BAA*<br>❌ *Not available with the HIPAA configuration applied to Claude Code (local mode) and Cowork (local mode)*                                                                                                                                                                                                                                                                                                                                                                                                 |
| Claude for Microsoft 365           | ⚠️ *Available to use but some features are in beta and not covered under Anthropic’s BAA. Administrators who enable this feature are responsible for ensuring their workforce uses it in compliance with applicable legal obligations.*                                                                                                                                                                                                                                                                                                                                   |
| Claude Design [beta]               | ⚠️ *Available to use but not covered under Anthropic's BAA. Off by default in organizations that have enabled HIPAA. An Owner can turn on **Artifacts** in **Organization settings > Artifacts** by accepting the terms. An Owner or Admin can then turn on **Design** under **Templates** on the same page.*                                                                                                                                                                                                                                                             |
| Claude Slides [beta]               | ⚠️ *Available to use but not covered under Anthropic's BAA. Off by default in organizations that have enabled HIPAA. An Owner can turn on **Artifacts** in **Organization settings > Artifacts** by accepting the terms. An Owner or Admin can then turn on **Slides** under **Templates** on the same page.*                                                                                                                                                                                                                                                             |
| Claude Docs [beta]                 | ⚠️ *Available to use but not covered under Anthropic's BAA. Off by default in organizations that have enabled HIPAA. An Owner can turn on **Artifacts** in **Organization settings > Artifacts** by accepting the terms. An Owner or Admin can then turn on **Docs** under **Templates** on the same page.*                                                                                                                                                                                                                                                               |
| Explore and Claude profiles [beta] | ❌ *Not available for HIPAA-ready organizations*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

*Covered under versions of the BAA accepted after 12/2/25

### Claude Code and Claude Cowork features

Use these tables to check whether you can use a Claude Code or Cowork feature to process protected health information (PHI).

The tables apply to a Claude Enterprise organization that has the HIPAA configuration applied. The HIPAA configuration is an organization setting that brings Claude Code (local mode) and Cowork (local mode) under your Business Associate Agreement (BAA) with Anthropic. "Local mode" means a session that runs on a member's own computer, in one of these places:

- Claude Code in the terminal

- Claude Code in the Code tab of Claude Desktop

- Cowork in Claude Desktop

**Note:**

- If your organization hasn't applied the configuration, see **Coverage without the HIPAA configuration**.

- If you want to apply the configuration, see **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers)**.

- If you need the contractual list of Eligible Services, see the **[Implementation Guide for HIPAA Entities](https://trust.anthropic.com/resources?s=l1wrssd9hsbi4gak0tp5a6&name=%5Banthropic%5D-hipaa-ready-offering-implementation-guide)** on the Anthropic Trust Center.

Each table has two columns for every feature. "Availability" says whether members can use the feature. "Coverage under your BAA" says whether your BAA covers it. Check both, because a feature can be available and still not be covered.

**Important:** Process PHI only with a feature marked ✅ **Covered**.

**Availability and coverage values**

Some cells in the "Availability" column add a condition, or name the settings page where an Owner of your organization turns the feature on. Every cell starts with one of these values:

- **Available:** Members can use the feature without any action from an Owner. A feature inside Cowork or the Code tab becomes available after an Owner turns on Cowork or the Code tab.

- **Off until an Owner turns it on:** The feature is off by default. An Owner can turn it on in **Organization settings**.

- **Not available:** The feature is off, and no setting turns it on.

Every cell in the "Coverage under your BAA" column starts with one of these values:

- ✅ **Covered:** Your BAA covers the feature, so members can use it to process PHI. If the cell names what's covered, such as storage of skill files, your BAA covers only that. Covered means only that your BAA applies. Whether to allow a feature, such as bypass permissions mode, is your organization's decision.

- ⚠️ **Not covered:** Members can use the feature, right away or after an Owner turns it on, but your BAA doesn't cover it. Keep PHI out of it.

- ❌ **Not available:** The feature isn't available while the HIPAA configuration is applied, so the question of coverage doesn't come up.

- **Not applicable.**

Some features that aren't covered are available without any action from an Owner, such as the VS Code and JetBrains extensions and local MCP servers. If you're an Owner, tell members to keep PHI out of every feature marked both **Available** and **Not covered** in the tables below.

**Where members run Claude Code and Cowork**

The table lists the three places that count as local mode, and the other ways members can run Claude Code.

| **Feature**                                                                                                           | **Availability**                                                                     | **Coverage under your BAA**                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code in the terminal                                                                                           | *Available to members whose seat includes Claude Code*                               | *✅ Covered, when members sign in with their Claude Enterprise account and Claude Code connects directly to Anthropic, not through a cloud provider or gateway*       |
| Claude Code in the Code tab of Claude Desktop                                                                         | *Off until an Owner turns on **Desktop** in **Organization settings > Claude Code*** | *✅ Covered*                                                                                                                                                          |
| Cowork in Claude Desktop                                                                                              | *Off until an Owner turns it on in **Organization settings > Cowork***               | *✅ Covered*                                                                                                                                                          |
| Claude Code extensions for VS Code and JetBrains                                                                      | *Available. These sessions get the HIPAA configuration*                              | *⚠️ Not covered. The extensions run on a member's computer, but Claude Code (local mode) includes only the terminal and the Code tab*                                |
| Claude Code or Cowork through Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry                     | *Available. These sessions run without the HIPAA configuration*                      | *⚠️ Not covered. Claude Code (local mode) and Cowork (local mode) are covered only when they connect directly to Anthropic, not through a cloud provider or gateway* |
| Claude Code through an LLM gateway or a custom base URL                                                               | *Available. These sessions run without the HIPAA configuration*                      | *⚠️ Not covered*                                                                                                                                                     |
| Claude Code with a Claude Console API key, when the Claude Console organization has zero data retention (ZDR) enabled | *Available. These sessions run without the HIPAA configuration*                      | *✅ Covered through ZDR, not through the HIPAA configuration, under versions of the BAA accepted after 12/2/25*                                                       |
| Claude Code with a Claude Console API key, when the Claude Console organization doesn't have ZDR enabled              | *Available. These sessions run without the HIPAA configuration*                      | *⚠️ Not covered*                                                                                                                                                     |

**Cloud and remote features**

The table lists the features that run a session in the cloud or control a session remotely.

| **Feature**                                                                                                                     | **Availability**                                                      | **Coverage under your BAA**                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code cloud sessions, whether started from Claude Code on the web, Claude Desktop, or `claude --cloud`                    | *Off until an Owner turns it on. Not available on local mode*         | *✅ Covered when the unified HIPAA configuration is applied*<br>*⚠️ Not covered on chat only*<br>*❌ Not available on local mode* |
| Claude Code in the Claude mobile app                                                                                            | *Not available*                                                       | *❌ Not available*                                                                                                               |
| Cowork in the cloud, which members start on the web or in the Claude mobile app                                                 | *Not available. This row doesn't apply to sessions in unified Claude* | *❌ Not available*                                                                                                               |
| Claude Code Remote Control, which continues a local session from a phone or browser                                             | *Off until an Owner turns it on. Not available on local mode*         | *✅ Covered when the unified HIPAA configuration is applied*<br>*⚠️ Not covered on chat only*<br>*❌ Not available on local mode* |
| Computer access, which lets sessions and scheduled tasks that run in the cloud use a linked computer's files, apps, and browser | *Off until an Owner turns it on. Not available on local mode*         | *⚠️ Not covered
❌ Not available on local mode*                                                                                |
| Dispatch, the Cowork agent that runs tasks in the background                                                                    | *Not available*                                                       | *❌ Not available*                                                                                                               |
| Scheduled tasks that run in the cloud                                                                                           | *Off until an Owner turns it on. Not available on local mode*         | *✅ Covered when the unified HIPAA configuration is applied*<br>*⚠️ Not covered on chat only*<br>*❌ Not available on local mode* |
| Claude Code Review, which reviews GitHub pull requests                                                                          | *Not available*                                                       | *❌ Not available*                                                                                                               |
| Claude Security, the managed service that monitors repositories                                                                 | *Not available*                                                       | *❌ Not available*                                                                                                               |
| Self-hosted environments, which run cloud sessions on your own infrastructure                                                   | *Not available*                                                       | *❌ Not available*                                                                                                               |
| Session sharing links                                                                                                           | *Off until an Owner turns it on. Not available on local mode*         | *✅ Covered when the unified HIPAA configuration is applied*<br>*⚠️ Not covered on chat only*<br>*❌ Not available on local mode* |

**Tools, models, and memory in a session**

The table lists what Claude and members can use inside a Claude Code (local mode) or Cowork (local mode) session.

| **Feature**                                                                                                                                                                                                 | **Availability**                                                                                                                                                                                         | **Coverage under your BAA** |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Web search                                                                                                                                                                                                  | *Available in Claude Code. In Cowork, off until an Owner turns on **Web search** in **Organization settings > Capabilities**, unless it was already on when your organization upgraded from a Team plan* | *✅ Covered*                 |
| Web fetch, where Claude retrieves a URL                                                                                                                                                                     | *Not available*                                                                                                                                                                                          | *❌ Not available*           |
| Computer use, where Claude controls the screen                                                                                                                                                              | *Not available*                                                                                                                                                                                          | *❌ Not available*           |
| Built-in browser in Cowork and the Code tab                                                                                                                                                                 | *Not available. The Code tab's Preview pane still opens local development servers*                                                                                                                       | *❌ Not available*           |
| Screenshot capture into Cowork                                                                                                                                                                              | *Not available*                                                                                                                                                                                          | *❌ Not available*           |
| Developer mode in Claude Desktop                                                                                                                                                                            | *Not available*                                                                                                                                                                                          | *❌ Not available*           |
| **[Covered Models](https://support.claude.com/en/articles/15455031-covered-models-under-a-business-associate-agreement-baa)**, such as Claude Fable 5. These are the models that need 30-day data retention | *Available. Not available in Claude Code while your organization has zero data retention (ZDR) for Claude Code, unless Anthropic has expressly authorized it for your organization*                      | *✅ Covered*                 |
| Voice dictation, transcription, voice mode, and read-aloud                                                                                                                                                  | *Available*                                                                                                                                                                                              | *✅ Covered*                 |
| Fast mode in Claude Code, in research preview                                                                                                                                                               | *Off until an Owner turns it on in **Organization settings > Claude Code**. Applying the configuration doesn't change this setting*                                                                      | *⚠️ Not covered*            |
| Dynamic workflows, which run many subagents from a script                                                                                                                                                   | *Off until an Owner turns it on in **Organization settings > Claude Code***                                                                                                                              | *✅ Covered*                 |
| Scheduled tasks in Cowork and the Code tab, which run on the member's computer                                                                                                                              | *Available*                                                                                                                                                                                              | *✅ Covered*                 |
| Auto memory in Claude Code, and project memory in Cowork                                                                                                                                                    | *Available. Memory stays on the member's computer until someone deletes it, and it isn't synced to the member's account*                                                                                 | *✅ Covered*                 |

**Permission modes**

The table lists the modes that let Claude act with fewer approvals from the member.

| **Feature**                                              | **Availability**                                                                                         | **Coverage under your BAA** |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------- |
| "Automatically approve" mode in Cowork                   | *Off until an Owner turns it on in **Organization settings > Capabilities***                             | *✅ Covered*                 |
| Bypass permissions mode in the terminal and the Code tab | *Available, unless **[managed settings](https://code.claude.com/docs/en/managed-settings)** turn it off* | *✅ Covered*                 |
| "Skip all approvals" mode in Cowork                      | *Not available*                                                                                          | *❌ Not available*           |

**Connectors, MCP servers, and desktop extensions**

The table lists the features that connect Claude to other tools. Your BAA doesn't cover any of them, even after an Owner turns them on.

| **Feature**                                                                                 | **Availability**                                                                                                                        | **Coverage under your BAA** |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Connectors, including Google Drive, Gmail, Google Calendar, and custom connectors           | *Off until an Owner turns each one on in **Organization settings > Connectors***                                                        | *⚠️ Not covered*            |
| File transfers with connectors, which send files to connected apps and save files from them | *Not available*                                                                                                                         | *❌ Not available*           |
| The built-in GitHub integration                                                             | *Off until an Owner turns it on in **Organization settings > Connectors***                                                              | *⚠️ Not covered*            |
| Local MCP servers, which a member configures on their own computer                          | *Available, unless **[managed settings](https://code.claude.com/docs/en/managed-settings)** or the Claude Desktop policy turn them off* | *⚠️ Not covered*            |
| Desktop extensions                                                                          | *Off until an Owner adds each one to the **Desktop extension allowlist** in **Organization settings > Connectors***                     | *⚠️ Not covered*            |
| Claude in Chrome                                                                            | *Off until an Owner turns it on in **[Organization settings](https://claude.ai/admin-settings/browser-extension)***                     | *⚠️ Not covered*            |
| Claude's suggestions of connectors to add                                                   | *Not available*                                                                                                                         | *❌ Not available*           |
| Claude's suggestions of skills and plugins                                                  | *Off until an Owner turns on **Skills***                                                                                                | *⚠️ Not covered*            |

**Skills and plugins**

The table lists each kind of skill and plugin. Several rows depend on one setting named **Skills**, which an Owner turns on or off in **Organization settings > Plugins & skills**, in the "Policy" tab. With **Skills** on, your BAA covers the storage of skill files (description and content). It doesn't cover actions driven by skills, such as commands a skill has Claude run and data it sends outside Anthropic. Those actions are your organization's responsibility. Using a skill doesn't take a covered session out of coverage. Don't include PHI in skill names.

Skill and plugin security scanning isn't available while the HIPAA configuration is applied. Review each skill and plugin before you provide it to members.

| **Feature**                                                                                 | **Availability**                                                                                                                                                                               | **Coverage under your BAA**                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Skills that ship with Claude Code                                                           | *Off until an Owner turns on **Skills***                                                                                                                                                       | *Not applicable. Anthropic-authored files. Actions driven by skills aren’t covered.*                                                                                                        |
| Skills in a member's Claude account, uploaded by the member or provided by the organization | *Off until an Owner turns on **Skills***                                                                                                                                                       | *✅ Covered for storage of the skill files. Actions driven by skills aren't covered*                                                                                                         |
| Organization plugin marketplace                                                             | *Off until an Owner turns on **Skills***                                                                                                                                                       | *⚠️ Not covered*                                                                                                                                                                            |
| Skills stored on the member's computer                                                      | *Available in the terminal and the Code tab, unless **[managed settings](https://code.claude.com/docs/en/managed-settings)** turn them off. In Cowork, off until an Owner turns on **Skills*** | ⚠️ *Not covered. Anthropic doesn't store these files, so they're your organization's responsibility. Once loaded, a skill is part of the session. Actions driven by skills aren't covered.* |
| Plugins stored on the member's computer                                                     | *Available in the terminal and the Code tab, unless **[managed settings](https://code.claude.com/docs/en/managed-settings)** turn them off. In Cowork, off until an Owner turns on **Skills*** | *⚠️ Not covered*                                                                                                                                                                            |
| Creating skills in Claude and Cowork                                                        | *Off until an Owner turns on **Skills** and **User-created skills** in the "Policy" tab*                                                                                                       | *✅ Covered for storage of the skill files. Actions driven by skills aren't covered*                                                                                                         |
| Skill sharing with one member or the whole organization                                     | *Off until an Owner turns on skill sharing in the "Policy" tab*                                                                                                                                | *✅ Covered for storage of the skill files. Actions driven by skills aren't covered*                                                                                                         |
| Skill sharing with a group                                                                  | *Off until an Owner turns on **Share with groups** in the "Policy" tab*                                                                                                                        | *✅ Covered for storage of the skill files. Actions driven by skills aren't covered*                                                                                                         |
| Record a skill in Cowork, where Claude watches the screen                                   | *Not available*                                                                                                                                                                                | *❌ Not available*                                                                                                                                                                           |

**Other Claude products**

The table lists Claude products other than Claude Code and Cowork. Your BAA doesn't cover any of them.

| **Feature**                       | **Availability**                                          | **Coverage under your BAA** |
| --------------------------------- | --------------------------------------------------------- | --------------------------- |
| Claude Tag, which works in Slack  | *Not available*                                           | *❌ Not available*           |
| Claude Design, standalone version | *Closed December 14, 2026*                                | *⚠️ Not covered*            |
| Claude Science, in beta           | *Off until an Owner turns it on in Organization settings* | *⚠️ Not covered*            |

**Export, sharing, and feedback**

The table lists features that send session content out of Claude Code or Cowork. None of them are available while the HIPAA configuration is applied. OpenTelemetry export stays available (see **Monitoring and audit**).

| **Feature**                                                             | **Availability** | **Coverage under your BAA** |
| ----------------------------------------------------------------------- | ---------------- | --------------------------- |
| Publishing and sharing artifacts, including public links                | *Not available*  | *❌ Not available*           |
| Session transcript export from Claude Desktop                           | *Not available*  | *❌ Not available*           |
| Uploading files from a Claude Code session to a member's Claude account | *Not available*  | *❌ Not available*           |
| Feedback, bug reports, ratings, and surveys                             | *Not available*  | *❌ Not available*           |
| Crash and error reports to third-party tools                            | *Not available*  | *❌ Not available*           |

**Monitoring and audit**

The table lists the ways your organization can review sessions and usage.

| **Feature**                                                                     | **Availability**                                                                                                                                                                                      | **Coverage under your BAA**                                                 |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Claude Code (local mode) and Cowork (local mode) sessions in the Compliance API | *Available when the Compliance API is turned on for your organization. Sessions are readable for up to 30 days. Claude Code sessions aren't captured while your organization has ZDR for Claude Code* | *✅ Covered*                                                                 |
| OpenTelemetry export to your own monitoring tools                               | *Available. By default, Cowork events include session content. **[Content capture](https://claude.com/docs/cowork/monitoring#content-capture)** shows how to leave it out*                            | *⚠️ Not covered. The data you export is your organization's responsibility* |
| Claude Code usage analytics                                                     | *Not available*                                                                                                                                                                                       | *❌ Not available*                                                           |
| Usage reports in the terminal: /usage, /stats, and /insights                    | *Available*                                                                                                                                                                                           | *✅ Covered*                                                                 |

**Coverage without the HIPAA configuration**

The table shows what your BAA covers in an organization that has enabled HIPAA but hasn't applied the HIPAA configuration. Members can still use Claude Code and Cowork in that organization where an Owner has them turned on.

| **Product**                                                                                 | **Coverage under your BAA**                                           |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Claude Code in the terminal and in the Code tab of Claude Desktop, with ZDR for Claude Code | *✅ Covered through ZDR. ZDR is available for qualified accounts only* |
| Claude Code, without ZDR for Claude Code                                                    | *⚠️ Not covered*                                                      |
| Cowork                                                                                      | *⚠️ Not covered*                                                      |

### API features (on a HIPAA ready API org)

| **API Feature (on a HIPAA Ready API Org)** | **Availability**                                                                                                                                                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Messages API                               | *See table below*                                                                                                                                                                                                                                            |
| Token Counting API                         | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                       |
| Models API                                 | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                       |
| Org Management API                         | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                       |
| Compliance API                             | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                       |
| Computer Use                               | ✅ *Covered as Eligible Services under Anthropic BAA\**                                                                                                                                                                                                       |
| Batch API                                  | ❌ *Not covered under Anthropic BAA and not accessible for HIPAA-Ready API users*                                                                                                                                                                             |
| Files API [beta]                           | ❌ *Not covered under Anthropic BAA and not accessible for HIPAA-Ready API users*                                                                                                                                                                             |
| Skills API [beta]                          | ❌ *Not covered under Anthropic BAA and not accessible for HIPAA-Ready API users*                                                                                                                                                                             |
| Code Execution                             | ❌ *Not covered under Anthropic BAA and not accessible for HIPAA-Ready API users*                                                                                                                                                                             |
| Web Fetch                                  | ❌ *Not covered under Anthropic BAA and not accessible for HIPAA-Ready API users*                                                                                                                                                                             |
| External MCP                               | ⚠️ *Available to use but sending data to 3rd parties via this feature isn’t covered under Anthropic’s BAA. Administrators who enable these features are responsible for ensuring their workforce uses them in compliance with applicable legal obligations.* |

Data retention periods within a HIPAA-Enabled API Organization are described in Anthropic’s **[public documentation](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)**.

### Messages API features

The Messages API is covered as an Eligible Service under your BAA. The following Messages API features are covered under your BAA. Messages API features not listed below are not covered under your BAA.

| **Messages API Feature** | **Availability**                                       |
| ------------------------ | ------------------------------------------------------ |
| Prompt Caching           | ✅ *Covered as Eligible Services under Anthropic BAA\** |
| Structured Outputs       | ✅ *Covered as Eligible Services under Anthropic BAA\** |
| Memory                   | ✅ *Covered as Eligible Services under Anthropic BAA\** |
| Web Search               | ✅ *Covered as Eligible Services under Anthropic BAA\** |
| Bash tool                | ✅ *Covered as Eligible Services under Anthropic BAA\** |
| Text Editor tool         | ✅ *Covered as Eligible Services under Anthropic BAA\** |

*Covered under versions of the BAA accepted after 4/1/26

## Product BAA coverage by surface

In this table, "the HIPAA configuration" is the configuration that the Primary Owner applies to Claude Code (local mode) and Cowork (local mode). Applying it is a separate step from enabling HIPAA. See **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers)**.

| **CLAUDE ENTERPRISE**<br>(limited to features listed below)                                                  |                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Core chat features**                                                                                       | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Chat                                                                                                         | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Projects (in chat)                                                                                           | ✅ Eligible under BAA<br>⚠️ Applies to classic projects in chat only. The new version of projects (beta) isn't covered. Does not include projects in other products, which are not covered, even if accessible in your organization.                                                                                            |
| Artifacts (in chat)                                                                                          | ✅ Eligible under BAA<br>⚠️ Applies to artifacts in chat only. Does not include published artifact pages or artifacts in Cowork (local mode) or Code (local mode), which are not covered, even if accessible in your organization.                                                                                              |
| File creation & code execution                                                                               | ✅ Eligible (excl. network / ext. sites)                                                                                                                                                                                                                                                                                        |
| Voice                                                                                                        | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Web search                                                                                                   | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Research                                                                                                     | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Skills                                                                                                       | ✅ Eligible under BAA when an Owner turns on **Skills**<br>⚠️ Covers storage of skill files (description and content). Actions driven by skills aren't covered.                                                                                                                                                                 |
| **Integrations (3rd-party data flows)**                                                                      | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| MCPs / Connectors                                                                                            | ⚠️ 3P data flows not covered by Anthropic BAA                                                                                                                                                                                                                                                                                  |
| Enterprise Search ("Ask Your Org")                                                                           | ⚠️ 3P data flows not covered by Anthropic BAA                                                                                                                                                                                                                                                                                  |
| Claude in Chrome                                                                                             | ⚠️ 3P data flows not covered by Anthropic BAA                                                                                                                                                                                                                                                                                  |
| **Claude Code**                                                                                              | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Claude Code with a Claude Console API key                                                                    | ✅ Eligible only with ZDR enabled, under versions of the BAA accepted after 12/2/25                                                                                                                                                                                                                                             |
| Claude Code in the terminal (via Claude Enterprise sign-in)                                                  | ✅ Eligible with the HIPAA configuration applied<br>✅ Eligible with ZDR enabled (for qualified accounts)                                                                                                                                                                                                                        |
| Claude Code in the Code tab of Claude Desktop                                                                | ✅ Eligible with the HIPAA configuration applied<br>✅ Eligible with ZDR enabled (for qualified accounts)                                                                                                                                                                                                                        |
| Claude Code cloud sessions, whether started from Claude Code on the web, Claude Desktop, or `claude --cloud` | ✅ Covered when the unified HIPAA configuration is applied, off until an Owner turns it on<br>⚠️ Not covered on chat only<br>❌ Not available on local mode                                                                                                                                                                      |
| Claude Code Review (beta)                                                                                    | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Code Security (beta)                                                                                  | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Code Computer Use (beta)                                                                              | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Code Remote Control (beta)                                                                            | ✅ Covered when the unified HIPAA configuration is applied, off until an Owner turns it on<br>⚠️ Not covered on chat only<br>❌ Not available on local mode                                                                                                                                                                      |
| Scheduled tasks that run in the cloud                                                                        | ✅ Covered when the unified HIPAA configuration is applied, off until an Owner turns it on<br>⚠️ Not covered on chat only<br>❌ Not available on local mode                                                                                                                                                                      |
| Claude Code in the Claude mobile app                                                                         | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Code extensions for VS Code and JetBrains                                                             | ⚠️ Available but not covered under BAA                                                                                                                                                                                                                                                                                         |
| Claude Code through an LLM gateway or a custom base URL                                                      | ⚠️ Available but not covered under BAA                                                                                                                                                                                                                                                                                         |
| Claude Code through Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry                      | ⚠️ Available but not covered under BAA                                                                                                                                                                                                                                                                                         |
| **Cowork**                                                                                                   | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Cowork in Claude Desktop                                                                                     | ✅ Eligible with the HIPAA configuration applied                                                                                                                                                                                                                                                                                |
| Cowork in the cloud                                                                                          | ❌ Not covered under BAA, even if accessible in your organization. Not available in organizations with the HIPAA configuration for Claude Code (local mode) and Cowork (local mode) applied. This row does not apply to sessions in unified Claude.                                                                             |
| Cowork through Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry                           | ⚠️ Available but not covered under BAA                                                                                                                                                                                                                                                                                         |
| **Other beta features**                                                                                      | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Claude Design (beta)                                                                                         | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Slides (beta)                                                                                         | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| Claude Docs (beta)                                                                                           | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| **CLAUDE PLATFORM (1P API)**                                                                                 |                                                                                                                                                                                                                                                                                                                                |
| **Native 1P API features**                                                                                   | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Messages API (prompt caching, structured outputs, memory, web search, bash tool, text editor tool)           | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Token Counting, Models, Org Management, Compliance APIs                                                      | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Computer Use                                                                                                 | ✅ Eligible under BAA                                                                                                                                                                                                                                                                                                           |
| Batch API, Files API, Skills API, Code Execution, Web Fetch                                                  | ❌ Not covered under BAA                                                                                                                                                                                                                                                                                                        |
| External MCP                                                                                                 | ⚠️ 3P data flows not covered by Anthropic BAA                                                                                                                                                                                                                                                                                  |
| **ZDR-Eligible (covered under BAA with ZDR)**                                                                | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Claude Code with a Claude Console API key                                                                    | ✅ Eligible only with ZDR enabled (for qualified accounts), under versions of the BAA accepted after 12/2/25                                                                                                                                                                                                                    |
| **CLAUDE IN MICROSOFT FOUNDRY**                                                                              |                                                                                                                                                                                                                                                                                                                                |
| **API features (with the HIPAA configuration enabled)**                                                      | **BAA coverage status**                                                                                                                                                                                                                                                                                                        |
| Claude API through Microsoft Foundry (Anthropic-hosted or Microsoft-hosted)                                  | **✅** Eligible under BAA. Some features, such as the Compliance API, are not available in Foundry. For a list of unavailable features, see **[Claude in Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry#claude-features-not-supported-for-claude-in-microsoft-foundry)**. |

Please see our **[Trust Portal](https://trust.anthropic.com/resources?s=rgirr4qe8u7ek8c2igx3&name=claude-for-enterprise-hipaa-ready-offering-implementation-guide)** for more information about our compliance commitments.
---

SOURCE: https://support.claude.com/en/articles/8114531-i-created-a-claude-console-organization-how-do-i-start-using-the-claude-api

# I created a Claude Console organization - how do I start using the Claude API?

To use the Claude API and the playground, add usage credits to your organization's balance. You’ll need to fill out some additional information about your organization and use case. Then, you’ll enter your payment details and fund your account.

Claude Max, Ultra, and Team plans include monthly credits for the Claude API. If you’re a Max or Ultra subscriber, or a Team plan owner, you can link this Console organization to your plan to claim them. No payment method is needed to claim or use the credits. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

Once you’ve purchased usage credits for your account, you’re ready to use the API in your commercial application. You can **[find more information on prepaid billing and credits here](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-api-usage)**.

If you need custom rate limits, monthly invoicing, or hands-on support, **[contact us](https://claude.com/contact-sales)** for further information.
---

SOURCE: https://support.claude.com/en/articles/8452276-how-do-i-change-the-email-address-associated-with-my-account

# How do I change the email address associated with my account?

It's not possible to change the email address associated with your Claude account at this time. When creating an account, please make sure you use an email you'll have long-term access to.

If you need to use Claude with a different email address, do the following:

### 1. If you have a paid plan (Pro, Max, or Ultra), follow these steps to cancel it

- Log in to your Claude account.

- Click on your initials or name in the bottom left corner.

- Navigate to **[Settings > Billing](https://claude.ai/settings/billing)**.

- Find the **Cancellation** section and click "Cancel."

Your cancellation will take effect at the end of your current billing period and you can continue using your paid plan until your billing period ends.

**Note:** To avoid charges for the next billing period, cancel at least 24 hours before your next billing date.

If you lost access to the email address you used and can't log in to your account, please contact our Support team from an email address you can access and 'cc' the email in question on your response. Confirm that you want to cancel the subscription associated with the copied email address so our team can assist.

### 2. Unlink your phone number from the account

If you want to use the same phone number to verify your new Claude account, you should also request that we unlink it from the old account when you 'cc' that email address.

### 3. Delete the old account

After cancelling your previous subscription and unlinking your phone number, you can delete your account by navigating to **[Settings > Account](https://claude.ai/settings/account)**, clicking "Delete Account," and following the prompts. **Please note that deleting your account is permanent** and you will no longer have access to saved chats. If you wish to keep your data, we recommend exporting it before deletion by following the steps in **[How can I export my Claude data?](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)**

If you use your Claude account to sign in to other apps, add another way to log in to each app first. A new Claude account gets a new ID, so an app may treat you as a new user. Learn more about **[using your Claude account to sign in to other apps](https://support.claude.com/en/articles/19079089)**.

If you see "Contact support" instead of a "Delete account" button, you'll need to **[reach out to our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** to request assistance with deletion.
---

SOURCE: https://support.claude.com/en/articles/9265372-who-owns-and-manages-the-data-of-my-team

# Who owns and manages the data of my team?

This article provides important information about your Claude for Work account associated with your organization's Claude for Work plan (Team or Enterprise plans). It includes details about data access and control that were shared with you when your Claude for Work plan account was set up.

*This article is about our commercial products such as Claude for Work and the Anthropic API. For our consumer products such as Claude Free, Pro, Max, Ultra, and when accounts from those plans use Claude Code, see [here](https://privacy.claude.com/en/collections/10663362-consumers).*

## Account Management

Your organization's designated Primary Owner manages your Work account and all associated data. This includes the ability to request access to your user data through data exports, which may contain your conversations with Claude, uploaded files, and usage patterns. Primary Owners can also remove your access to the Claude for Work plan account if necessary.

Your organization determines which Claude services and features you can access in your Claude for Work plan account and they may choose to limit certain functionality.

## Governing Agreements

The use of your Claude for Work plan account is governed by the agreement between Anthropic and your organization. Please contact your Primary Owner for details of this agreement.

While Anthropic’s [Privacy Policy](https://www.anthropic.com/legal/privacy) describes how we collect, use, and share personal information when acting as a data controller in providing the Claude services to your organization, please note that the Anthropic [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms) and [Privacy Policy](https://www.anthropic.com/legal/privacy) do not apply to the use of the Claude for Work plan where Anthropic acts as the data processor.

## Organizational Policies

Your organization may have its own internal policies regarding usage of Claude for Work plan. Please refer to your Primary Owner for guidance.

## Questions about Privacy

If you have any questions about data privacy in your Claude for Work plan account, we encourage you to contact your organization's account owner(s).
---

SOURCE: https://support.claude.com/en/articles/9267385-does-anthropic-act-as-a-data-processor-or-controller

# Does Anthropic Act as a Data Processor or Controller?

*This article is about our commercial products such as Claude for Work and the Anthropic API. For our consumer products such as Claude Free, Pro, Max, Ultra and when accounts from those plans use Claude Code, see [here](https://privacy.claude.com/en/collections/10663362-consumers).*

When a commercial customer creates a Claude for Work account (Team or Enterprise plan), under our [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) the customer is the "Controller" of the data submitted by its Users. This means:

- The customer has control over who can be a member of their team and provides us with instructions for how submitted data can be used.

- The customer may access and export data (such as conversation history) submitted by its Users.

- Anthropic acts as a "Processor" of the data on behalf of the customer. Anthropic only processes the data as instructed by the customer in order to provide the Claude service.

- Anthropic does not use the data you share when using our commercial products to train our models, unless you choose to participate in our [Development Partner Program](https://support.claude.com/en/articles/11174108-about-the-development-partner-program).

In summary, for Claude for Work, the customer organization maintains control over their Users' data, and Anthropic only processes that data to provide the service on the customer's behalf, according to our agreement. You should consult with your organization's administrators regarding Claude usage policies.

## Resources

For more details on our data practices, please see the:

- [Anthropic Privacy Center](https://privacy.claude.com/en/collections/10663361-commercial-customers)

- [Anthropic Trust Center](https://trust.anthropic.com)

- [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)
---

SOURCE: https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization

# Move your personal Claude account to a Team or Enterprise organization

If you're using Claude with a personal account (Free, Pro, Max, or Ultra) tied to your work email, you may be able to move that account into your organization's Team or Enterprise workspace. There are two paths: you can start a migration yourself (Team and Enterprise) or your admin can claim accounts on your domain (Enterprise only).

**Note:** Enterprise organizations that have turned on HIPAA readiness or customer-managed encryption keys (CMEK) can't receive data from a personal account. If your organization uses either, you won't be offered the option to bring your data with you, and a domain claim won't offer to merge your account. You can export your data first if you want a copy. Learn more about **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973)** and **[customer-managed encryption keys](https://support.claude.com/en/articles/15505325)**.

---

## What moves when you migrate

Both paths move the same content for each person.

### What moves

- Chats

- Artifacts within chats

- Projects, project instructions, and files, including projects created through or used with Cowork

- Uploaded files and attachments

- Project sync configurations (which Drive folders and repositories a project syncs)

- Claude's memory from chats and projects, unless your organization has memory turned off

- Claude Code memory and personal settings such as tool settings, notification preferences, and consents, unless your organization account already has its own values set

- Claude Design systems and projects migrated since 14 August 2026

### What doesn't move

- Custom skills.  There's no migration path for skills. Export any you want to keep before you migrate.

- Sign-ins to connected apps and services**.** All authorizations are revoked. You'll reconnect each app from your organization account.

- Custom connectors you added yourself. You'll need to add them again in your organization account, and your organization's policy may not allow them.

- Published artifacts. Publishing isn't available on Team and Enterprise plans.

- Public share links to chats. These stop working permanently.

- Pending share invites

- Cowork sessions in the desktop app. Desktop sessions and the folders you've connected are stored locally, not in the cloud, so they stay on your computer. Copy anything you want to keep after you migrate.

- Cowork cloud sessions (web and mobile). Download any files or outputs you want to keep before you migrate.

- Claude Code cloud sessions (web, scheduled tasks, and mobile)

- Claude Design systems and projects migrated before 14 August 2026

### Before you migrate

1. Export any custom skills you want to keep.

2. Save a copy of anything you've published as an artifact, since published artifacts won't be available afterward.

3. Share any content you've sent out as a public link another way, because those links will break.

4. Make a note of the apps you've connected so you can reconnect them.

**Note:** After a migration, your chat list can take a little while to fill in. Searching by chat title works right away. The first time Claude searches your past chats in your new organization, it rebuilds its search index, so Claude might not find everything at first. If chats still seem to be missing, sign out, sign back in, and search again.

---

## Voluntary migration

Voluntary migration is supported on Team and Enterprise plans.

If you have a personal Claude account on the same email address as your organization, you can choose how to handle it when you join a Team or Enterprise organization:

- **Keep both accounts:** Your personal account stays active. You can switch between it and your organization account from your account menu.

- **Use your organization account only:** You'll see two migration options after selecting this.

  - **Bring your data with you:** Your personal data moves into the organization's workspace, as described above in **[What moves when you migrate](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_4e63ef6e87)**. Your personal account closes, and active Pro, Max, or Ultra subscriptions are canceled and refunded depending on how you purchased the plan.

  - **Delete your data:** Your personal account closes (with a prorated refund if you had a paid subscription), but no content moves into the organization. You start with a clean account. You can choose to download your account data before deleting it.

If your organization has turned on HIPAA readiness or CMEK, **Bring your data with you** isn't offered.

### How do refunds work for migrated accounts?

What happens to your Pro, Max, or Ultra plan after migrating depends on where you bought it:

- **Directly (not through a mobile app):** Your Pro, Max, or Ultra subscription is canceled automatically as part of the move, and you receive a prorated refund for unused time. The refund is issued about 24 hours after your plan is canceled, and depending on your bank, it can take several more business days to appear on your statement.

- **Google Play Store:** Your Pro, Max, or Ultra subscription is canceled automatically as part of the move, and you receive a prorated refund for unused time. Refunds for Google Play purchases can take a few days to appear.

- **Apple App Store:** Your Pro, Max, or Ultra subscription isn't canceled. Apple doesn't allow third-party cancellation, so you'll need to cancel it yourself through your Apple ID settings. If you don't, Apple keeps charging you after your personal account closes.

If you’ve claimed monthly API credits on your Max or Ultra plan:

- **Moving to a Team organization:** Your Max or Ultra link ends. A Team Owner or Primary Owner can claim the team’s credits once the Team plan has been active for seven days.

- **Moving to an Enterprise organization:** New credits stop. Credits you already have stay usable until they expire. Enterprise plans aren’t eligible for monthly API credits.

For cancellation instructions, see **[Cancel your Pro, Max, or Ultra subscription](https://support.claude.com/en/articles/8325617)**.

### How to start a migration

Start from your organization account, not your personal account. If you're signed in to your personal account, switch first by clicking your initials or name in the lower left corner and selecting your organization.

On a Team plan, you'll be prompted to choose when you accept an invite to your organization. If you don't pick an option right away, you'll see a reminder banner for about seven days. You can also go to **[Settings > Account > Close your personal account](https://claude.ai/settings/account)** at any time to initiate the migration.

On an Enterprise plan, you won't see a prompt when you join. To start the migration, go to **[Settings > Account > Close your personal account](https://claude.ai/settings/account)**.

### If you own both accounts

Owning the Team organization doesn't change where you start the migration. If you created the organization from your personal account, you may still be signed in to the personal one, and **Close your personal account** won't appear there. Switch to your organization account first, then go to **[Settings > Account](https://claude.ai/settings/account)**.

**Important:** Bringing your work into a Team or Enterprise workspace is one-way. Once content has been moved, it can't be moved back to a personal account.

### Apple App Store subscribers

If you subscribed to the Pro, Max, or Ultra plan through the Apple App Store, **Keep both accounts** is your only option. Apple doesn't allow third-party cancellation of App Store subscriptions, so we can't auto-cancel your iOS plan as part of the migration. If you'd rather move your work into the Team, **[cancel your iOS subscription](https://support.claude.com/en/articles/8325617-cancel-your-pro-or-max-subscription#h_54384c9962)** through your Apple ID settings first, then start the migration from the reminder banner or **[Settings > Account](https://claude.ai/settings/account)**.

---

## Domain claiming

Domain claiming is supported on Claude Enterprise plans only.

Enterprise admins can claim all existing personal accounts on their organization's verified domain and move them into the Enterprise workspace. If your admin initiates a domain claim, you'll receive an email and in-product notification with a deadline (at least 30 days out) to choose between merging your data into a new Enterprise account or starting fresh. If your organization has turned on HIPAA readiness or CMEK, you'll still get the notification and deadline, but merging isn't offered. Export anything you want to keep before the deadline, then start fresh.

For the full walkthrough of your options, deadlines, and what happens to your subscription, see **[Respond to an Enterprise domain claim on your Claude account](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**.

---

## Manage personal and organization accounts

You may have both a personal account and an organization account tied to the same email address. You can switch between them by clicking your initials or name in the lower left corner of the screen.



A blue checkmark shows which account you're currently using. Click the other account to switch to it and access its separate conversations and projects.

---

## Discontinue your personal account manually

If you want to close your personal account without moving any of your work into an organization:

1. **[Cancel your individual paid plan](https://support.claude.com/en/articles/8325617-how-do-i-cancel-my-paid-claude-subscription)** if applicable.

2. **[Export your data](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)** while you still have access.

3. Navigate to **[Settings > Account](https://claude.ai/settings/account)** and click "Delete" to **[delete your account](https://support.claude.com/en/articles/9028421-how-can-i-delete-my-claude-account)**.
---

SOURCE: https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors

# Responsible Use of Anthropic's Models: Guidelines for Organizations Serving Minors

At Anthropic, we recognize the unique vulnerabilities and needs of children in digital spaces. In order to create a safer digital environment and mitigate risks, organizations providing minors with the ability to directly interact with products that incorporate our API(s) should implement the following safeguards:

**1. Additional Technical Measures**

Organizations with products serving minors should implement additional safety features tailored to their unique use cases, as they are best situated to understand the specific ways their end users may interact with products that incorporate Anthropic's services. These safety measures may include, but are not limited to:

- Age verification systems to ensure only intended users can access the product

- Content moderation and filtering to block inappropriate or harmful content

- Monitoring and reporting mechanisms to identify and address potential issues

- Educational resources and guidance for minors on safe and responsible use of the product

In addition to these organization-specific measures, Anthropic may make available technical measures intended to tailor product experiences for certain end users, including minors. For example, we may provide a child-safety system prompt, which organizations serving minors should implement as part of a comprehensive suite of safety measures. It is important to note that, while helpful, these technical measures are not infallible and should be used in conjunction with the organization's own safety features to ensure a robust approach to child safety.

**2. Regulatory Compliance**

It is the responsibility of organizations to comply with all applicable child safety and data privacy regulations, such as the Children's Online Privacy Protection Act (COPPA) in the United States. Compliance with these regulations should be clearly stated on the organization’s website or similar public-facing documentation.

**3. Disclosure Requirements**

Organizations must disclose to their users that they are interacting with an AI system rather than a human.

Anthropic will periodically audit organizations for compliance with these safeguards. If your organization has a high violation rate and has not implemented these safety recommendations, we may ask you to implement them. Failure to implement these recommendations when requested, or a continued high violation rate, may lead to the suspension or termination of your account.
---

SOURCE: https://support.claude.com/en/articles/9796807-create-and-manage-workspaces-in-the-claude-console

# Create and manage Workspaces in the Claude Console

This guide will walk you through the process of creating, editing, and managing Workspaces in your Claude Console organization.

## What are Workspaces?

Workspaces are collaborative spaces within Console organizations where teams can separate API resources by use case.

If you need to create a fully separate organization with its own members, billing, and Workspaces, see **[Creating a separate Console organization](#h_816b6c2559)** below.

## How to create a new Workspace

**Note:** Only Organization Admins can create new Workspaces.

1. Log in to your **[Claude Console account](https://platform.claude.com/login)**.

2. Go to the **Workspaces** page (platform.claude.com/settings/workspaces).

3. Click "Create workspace." The **Create workspace** page opens (platform.claude.com/settings/workspaces/new).

4. Enter a name for your new Workspace, and select a color. The color helps you identify your Workspace in the Claude Console.

5. Click "Create workspace" to finalize the new Workspace.

Your new Workspace will now appear in the list of Workspaces.

**Note:** You are limited to 100 workspaces per organization.

## Edit Workspace settings

1. From the **Workspaces** list, click on the ellipsis next to the Workspace you want to edit.

2. Select “Edit details."

3. You can modify the following settings:

  - Workspace Name

  - Color

4. After making your changes, click "Save" to apply them.

**Note:** You can’t rename the default Workspace or change its color, and you can’t archive or delete it.

## Add members to a Workspace

**Note:** You must add members to your Console organization by following **[these instructions](https://support.claude.com/en/articles/13443764-inviting-members-to-the-claude-console)** before you can add them to a Workspace.

1. Go to the **Members** page (platform.claude.com/settings/members).

2. Click "Add to workspace."

3. Select the Workspace, the organization member to add, and their Workspace role.

4. Click "Add to workspace" to confirm.

**Note:** Organization Admins are automatically added as Workspace Admin to every Workspace. Organization Billing role holders are automatically granted ability to see cost, usage, and limit values for all Workspaces, but can be upgraded to the Organization Admin role.

## Delete members from a Workspace

1. Go to the **Members** page (platform.claude.com/settings/members) and select the Workspace from the **Workspace** dropdown menu. If the menu shows "All," removing a member removes them from your organization instead.

2. At the end of the member's row, open the "More actions" menu (three dots) and select "Remove member."

3. Click "Remove" to confirm.

**Note:** Organization members with Admin and Billing roles are automatically granted permissions on all Workspaces and cannot be removed from Workspaces.

## Manage API Keys in a Workspace

1. Go to the **API keys** page (platform.claude.com/settings/keys).

2. Select the Workspace from the **Workspace** dropdown menu to list only its keys.

3. To create a new API key for this Workspace:

  - Click "Create key"

  - Give the key a descriptive name

  - Click "Create key"

4. To revoke an existing API key:

  - Find the key in the list

  - Click the ellipsis next to it

  - Select "Disable API key" or “Delete API key”

    - **Note:** Deleting an API key is a permanent action and cannot be undone.

  - Confirm the action

**Note:** Workspace keys are legacy and work only in the Workspace where they were created. Personal and service account keys are scoped either to one Workspace or to the organization, and an organization-scoped key works in several Workspaces.

## Set Workspace rate limits

1. Go to the **Rate limits** page (platform.claude.com/usage/limits) and select the Workspace from the **Workspace** dropdown menu.

2. Click "Edit" next to a model to set its limits.

3. Set a limit for each model tier and limit type by clicking "Edit" next to each option.

4. Workspace limits can be reset to the organization rate limit by selecting a model, leaving all the fields blank in the **Edit workspace rate limits** modal, and clicking "Save."

**Note:** Anthropic always evaluates all applicable limiters—at the Workspace and Organization level—for every request. In other words, if the Workspace limits are unset, Organization limits still apply.

## Set Workspace spend limits or notifications

1. Go to the **Workspaces** page (platform.claude.com/settings/workspaces) and select the Workspace.

2. In the panel that opens, click "Spend limits."

3. Choose one of the following:

  - Select "Adjust limit" or "Set limit" next to **Monthly spend limit** to set a specific spend limit for this Workspace.

    - **Note:** You can only set a spend limit that is lower than your organization’s limit. If unset, your spend limit defaults to the organization’s limit. You can't set a spend limit for the default Workspace on Claude Platform on AWS or Claude Models on Google Cloud (Anthropic managed). On other organizations, a limit on the default Workspace might not count or stop some usage, such as the playground, Claude Managed Agents, or Claude Code and Claude Desktop when signed in with a Console account. Your organization's spend limit still applies to all of it.

  - Select "Add notification" next to **Email notifications** to set up an email notification when the Workspace spend reaches a specific amount.

## View Workspace usage and costs

Go to the **Usage** page (platform.claude.com/usage) or the **Cost** page (platform.claude.com/cost).

## Archive a Workspace

If you no longer need a Workspace but want to retain its historical data:

1. Navigate to the **Workspaces** page.

2. Click the ellipsis next to the Workspace you would like to archive.

3. Confirm that you want to archive the Workspace.

**Note:** Archiving a Workspace will archive all API keys in the Workspace. This action cannot be undone.

## Manage the Default Workspace

Go to the **API keys** page (platform.claude.com/settings/keys) and select "Default" from the **Workspace** dropdown menu.

---

## Create a separate Console organization

A single email address can create only one Console organization. If you've already created an organization with your email, signing up again routes you back to that organization instead of starting a new one. You can still be invited to other organizations and switch between them on the same email, but you can only create one yourself.

### When you need a separate organization

You might need a fully separate organization for a different legal entity or for separate billing. A separate organization is independent of your existing one, with its own members, billing, and Workspaces.

To create a new organization, sign up with a work email address that isn't already registered with Anthropic.

### How to create a new organization

The person who will own the new organization should complete these steps. Whoever signs up becomes the organization's Primary Owner.

1. Go to **[Claude Console](https://platform.claude.com/)**.

2. Sign up with a work email address, using “Continue with Google” or “Continue with email.” If your domain uses single sign-on, you’ll also see “Continue with SSO.”

3. Verify the email address using the link sent to that inbox.

4. Complete the organization details form, including organization name, entity type, country, and intended use, then choose "Complete setup."

The new organization is created automatically with a default Workspace, and the person who signed up is taken to the Console for that organization.

### After setup

The Primary Owner can:

- Invite members and assign roles (such as Admin, Billing, and Developer) on the **Members** page (platform.claude.com/settings/members).

- Add a payment method on the **Billing** page (platform.claude.com/spending/billing).
---

SOURCE: https://support.claude.com/en/articles/9889428-add-or-update-your-claude-console-organization-s-tax-or-vat-id

# Add or update your Claude Console organization's tax or VAT ID

## Add your tax or VAT ID during sign-up

When create a Claude Console organization, you may have the option to enter your tax or VAT ID depending on your location:

1. During the signup process, enter your address information.

2. If your address is eligible for tax purposes, an optional field for your tax or VAT ID will appear.

3. Enter your tax or VAT ID in the provided field.

4. If the ID is entered correctly, you'll be able to proceed with your signup.

## Update your tax or VAT ID after sign-up

If you need to add or update your tax or VAT ID after you've already created a Claude Console organization, follow these steps:

1. Log in to your API Console account.

2. Go to the **Organization** page (platform.claude.com/settings/organization).

3. Enter or modify your tax or VAT ID as needed.

4. Click "Save changes" when you're finished.

**Note:** Your billing address determines your tax jurisdiction. For details on how to view or update your billing address, see **[Understanding your billing address and tax calculation](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)**.