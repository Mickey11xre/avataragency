
---

SOURCE: https://support.claude.com/en/articles/14729249-use-live-artifacts-in-claude-cowork

# Use live artifacts in Claude Cowork

Live artifacts are artifacts made in Claude Cowork before August 19, 2026. They stay in your **Artifacts** view and keep working, and you can still open and share them, but you can't edit them in place. This article explains what you can do with a live artifact and how to republish one so you can keep editing it.

Artifacts made in Cowork on or after August 19, 2026 work like any other artifact. Learn more about **[creating and working with artifacts](https://support.claude.com/en/articles/9487310)** and **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

If your organization uses customer-managed encryption keys (CMEK), zero data retention (ZDR), or a HIPAA-ready configuration, you'll keep using live artifacts.

The new Claude experience, which combines chat and Cowork, is available on Pro, Max, and Ultra plans. On Team and Enterprise plans, it's available where **Chat and Cowork unified** is turned on. If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823)**.

---

## Find your live artifacts

Select "Artifacts" from the sidebar. If you see your library instead, open it and select the "Artifacts" tab, or choose **Type > Artifacts > All types** if you don't see tabs. Live artifacts are marked with a "Cowork" label. Use the "Filter by" dropdown at the top right to narrow the view.

## Update a live artifact

To make changes, republish the live artifact as a new artifact:

1. Open the live artifact and click "Share."

2. Choose to republish it as a new artifact.

3. If you already shared the live artifact, the dialog shows its existing link. People with that link see the new version.

People who have the link see the new version without needing a new link. From there, you can edit it like any other artifact.

## Share a live artifact

Sharing a live artifact works the way it always has:

- **Sharing stays within your organization.** There are no external or public links and no per-person recipient selection. Anyone in your organization who has the link can open the artifact.

- **Shared artifacts use the viewer's access, not yours.** When someone opens your artifact, it connects to their connectors and data sources. If they don't have access to an underlying data source, that part of the artifact shows an error instead of your data.

**Important:** Only open shared artifacts from people you trust. Treat someone else's artifact the way you'd treat a file from an unknown sender.
---

SOURCE: https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans

# Artifacts admin guide for Team and Enterprise plans

This guide is for Owners and Primary Owners of Team and Enterprise plans, and explains how to turn on artifacts for your organization, choose which templates users can start from, control who has access, and manage whether or not artifacts can be shared outside your organization.

## Turn on artifacts for your organization

To change organization settings, you need to be an Owner or Primary Owner, or in a custom role (Enterprise plans) with the appropriate admin permissions.

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Turn on **Artifacts**.

**Note:** Claude needs cloud code execution and file creation only to create or edit artifacts in chat. Without it, you can still turn on artifacts, move projects from the standalone version of Claude Design, and open those projects. To turn it on, go to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

This lets users create and publish artifacts to a shareable Anthropic-hosted page, and share artifacts within your organization.

**Important:** Turning **Artifacts** off stops everyone from opening, editing, downloading, or sharing your organization's artifacts in Claude, including the users who made them. Links they already shared stop working until you turn **Artifacts** back on, including public links and links for people invited by email. Turning **Artifacts** off doesn't delete anything, but nobody can open an artifact to restart it. Legacy artifacts and live artifacts keep working, and so do links already shared to them or to chat or Cowork files. Links shared by republishing one of these as an artifact stop working too.

## Choose which templates users can start from

Templates are the starting points users pick when they create an artifact.

| **Template**   | **What users can do with it**                                                                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Slides         | Start decks they can present, restyle with a design system, and export to PowerPoint                                                                                         |
| Design         | Lay out screens, flows, and graphics as artboards they can edit by hand                                                                                                      |
| Design systems | Capture colors, fonts, and components once so Claude applies them to new decks and designs                                                                                   |
| Docs           | Start docs their team reads, comments on, and edits in place while Claude keeps them current                                                                                 |
| Data           | Build dashboards, data stories, narrated short videos, and letters from a data warehouse or connected apps, with each chart showing its query and when it was last refreshed |
| Motion         | Make animated explainers, charts, and walkthroughs from their content, and export them as MP4 video or GIF. Team and Enterprise plans only                                   |
| Sheets         | Build spreadsheets with Claude, with formulas across tabs, and edit the same cells together                                                                                  |
| Whiteboards    | Think through ideas with Claude on a shared board                                                                                                                            |

**To enable a template:**

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Under **Templates**, turn on the templates you want to make available.

**Note:** Turning a template off doesn't usually impact artifacts users already made using that template. However, turning off **Data** also turns off certified queries and live sharing, and saved results from live sharing are deleted in most cases. If your organization uses the HIPAA-ready configuration, existing artifacts made with a template don't open until you turn it back on.

While the **Design systems** setting is off, no one can pick a design system for new decks, designs, or chats, and no default applies. Nothing is deleted, and existing design systems still open from their links. If your organization uses the HIPAA-ready configuration, existing design systems don't open until the setting is turned back on. Custom roles control who can create and move design systems. Custom roles don't hide design systems that are shared with everyone in your organization.

**Defaults:**

- **Docs, Slides, and Design:** On by default on Team and Enterprise plans.

- **Motion:** On by default on Team plans. On Enterprise plans, it turns on by default on January 6, 2027, including for users in custom roles with the **Artifacts** capability. If an owner turned it on or off before then, or selected "Keep disabled" in the notice about this change, that setting stays. It isn't on by default for organizations with a HIPAA-ready configuration, organization-wide zero data retention (ZDR), or customer-managed encryption keys (CMEK).

- **Record in Motion:** Has its own setting under **Motion**, and is off wherever Motion is off. On by default on Team plans, and for most Enterprise organizations from January 6, 2027. It can't be limited by custom role. Turning it off doesn't remove existing recordings.

- **Data:** On by default on Team and Enterprise plans.

- **Sheets:** On by default on Team plans. On Enterprise plans, it turns on by default on January 6, 2027, unless an owner has already saved a setting. From December 18, owners can select "Keep disabled" to keep it off. On January 6, custom roles with the **Artifacts** capability gain it too, except in organizations that had already turned Sheets on. It stays off by default for organizations with customer-managed encryption keys (CMEK) or organization-wide zero data retention (ZDR), and isn't available to organizations with a HIPAA-ready configuration.

- **Whiteboards:** On by default on Team plans. On Enterprise plans, it turns on by default on January 6, 2027, unless an owner has already saved a setting. From December 18, owners can select "Keep disabled" to keep it off. Custom roles set to all generally available capabilities include Whiteboards from December 17, and users can use it once it's on for your organization. On January 6, custom roles with the **Artifacts** capability gain it too. It stays off by default for organizations with customer-managed encryption keys (CMEK) or organization-wide zero data retention (ZDR), and isn't available to organizations with K-12 terms or a hybrid deployment.

### Legal templates

Legal templates are ready-made artifacts for legal work that users can copy and customize. They're part of artifacts and don't have their own setting.

To limit access to legal templates, you can:

- **Turn off Artifacts for your organization:** Users can't open legal templates, including from a direct link. This also stops everyone from using your organization's other artifacts, as described in **[Turn on artifacts for your organization](#h_a0b92f2aa4)**.

- **Leave the Artifacts capability out of a custom role (Enterprise plans):** Users in that role can't copy legal templates. They also can't create, edit, publish, or share any other artifacts.

The settings under **Templates** and the Legal plugin setting don't control access to legal templates.

## Manage certified queries and live sharing

Certified queries and live sharing are in **Organization settings > Artifacts > Data**. Both are on by default on Team plans. On Enterprise plans, live sharing is off by default, and certified queries turn on by default for most organizations on January 6, 2027, unless an owner has already saved a setting. For organizations with customer-managed encryption keys (CMEK) or organization-wide zero data retention (ZDR), certified queries stay off until an owner turns them on. Certified queries and live sharing aren't available to organizations with a hybrid deployment.

| **Setting**           | **What it controls**                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Certified queries** | Whether users can certify queries so Claude reuses them across your organization                                                                  |
| **Live sharing**      | Whether a dashboard can show results from the connection of the editor who shared it to people in your organization who don’t have that connector |

When you turn on **Certified queries**, pick the marketplace and plugin that store your certified queries. Switching plugins or turning **Certified queries** off hides certifications and doesn't delete anything. Claude still reads the plugin wherever it's installed. Only users who have the plugin see its certified queries.

Queries that a connector marks as verified show as certified in that tool, without anyone in your organization certifying them. Turning off **Certified queries** hides these marks too.

People who can manage libraries can review, search, and decertify your organization's certified queries on the **Data** page. Queries in a plugin synced from a repository are removed in the repository.

Turning off live sharing stops every share from loading new data, and viewers are asked to connect the source themselves. Saved results are deleted in most cases. If you turn live sharing back on, editors usually need to share again.

### Why live sharing gives you more visibility

People already share data with colleagues by pasting numbers into a spreadsheet, exporting a file, or republishing results with a scheduled task. You can't see those copies or end them. Live sharing puts that sharing where you can see it, so we recommend it over republishing with a scheduled task:

- **See it:** Each share is listed with its connector, who shared it, and when. You see the artifact's name if you can open it.

- **End it:** End one share, or turn off live sharing for everyone. New data stops loading, and saved results are deleted in most cases.

- **Limit it:** A share runs the queries the sharer approved. Viewers get results, not a login to the source.

- **Log it:** On Enterprise plans, the Compliance API logs who shared which connector.

Keep these limits in mind:

- Editors can share the connectors they have, including tools that change data. Blocked tools don't run. For tools that need approval, the sharer approves the queries up front instead of each time they run.

- Your data source's logs show the sharer, not the viewer. The Compliance API doesn't record which viewer ran a shared query.

- If the sharer chose "Always allow" in chat, Claude can update their share without asking.

- We recommend read-only roles for connectors that people share.

Learn more in **[Get started with Claude Data](https://support.claude.com/en/articles/17454700)**.

## Projects from standalone Claude Design

The standalone version of Claude Design closed on December 14, 2026. From the **Artifacts** tab, users can move or download projects that haven't moved. Keep **Claude Design [standalone]** on in **[Organization settings > Claude Design](https://claude.ai/admin-settings/claude-design)**. While it's off, users can't move or download their projects.

A project or design system that moves to Claude becomes an artifact. To let users move their projects and move their design systems, keep **Artifacts** and **Design systems** on for your organization. On Enterprise plans with custom roles, each user's role needs them too. Learn more in **[Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474)**.

---

## Manage sharing outside your organization

Three separate settings control what users can share outside your organization. Turning on one doesn't turn on the others. The third, **Email invitations within your parent organization**, is for Enterprise plans, and reaches only people in the other organizations under your parent organization. For what users see and which artifacts can't leave your organization, see **[Share artifacts](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)**.

### External sharing

**External sharing** lets users share artifacts with anyone who has the link.

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Turn on **External sharing**.

**Important:** Turning **External sharing** off also stops existing public links from working until you turn it back on, except for artifacts you allow individually. It doesn't close legacy artifacts (made in a chat) that someone published before your organization upgraded to the Team plan. Only the person who published one can unpublish it, from the chat where it was made. A copy made with "Make a copy to publish?" follows **External sharing**.

If **External sharing** shows "Restricted," your organization's configuration doesn't allow it, and it can't be turned on. "Allow external sharing" isn't available for single artifacts either.

### Allow external sharing for a single artifact

While **External sharing** is off, you can still let a specific artifact be shared with anyone who has the link.

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Under **Published artifacts**, find the artifact. It must already be shared with your organization or invited people to appear here.

3. Open the artifact's menu and select "Allow external sharing."

4. Confirm by selecting "Allow external sharing."

The artifact's owner can then share it with anyone who has the link. **External sharing** stays off for every other artifact in your organization.

### Email invitations outside your organization

**Email invitations outside your organization** lets users invite specific people outside your organization to an artifact by email. It's a separate setting from **External sharing**, so turning on one doesn't turn on the other.

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Turn on **Email invitations outside your organization**.

**Important:** Turning **Email invitations outside your organization** off blocks access for people users already invited, until you turn it back on. Accepted invitations aren't deleted, and pending ones still expire 30 days after they were sent. If **Email invitations within your parent organization** is on, people who meet its conditions keep their access. People who don't meet its conditions can't open the artifact again after a few minutes. If they're signed in to another organization under your parent organization, an artifact they already have open can keep loading its files for up to an hour.

People invited to a doc made with Claude Docs or a sheet made with Claude Sheets can also ask their own Claude to work on it, within the access they were given. What their Claude reads becomes part of a chat in their account, and Claude may save short facts from it to their memory. There’s no separate setting for this: turning **Email invitations outside your organization** off blocks both the people and their Claude from opening the doc or sheet, except for people who keep access through **Email invitations within your parent organization**.

### Email invitations within your parent organization

Available in beta on Enterprise plans.

A parent organization contains your company's organizations. **Email invitations within your parent organization** lets users invite specific people in other organizations under your parent organization to an artifact by email, even when **Email invitations outside your organization** is off. It's off by default.

To turn on **Email invitations within your parent organization**:

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Turn on **Email invitations within your parent organization**.

The setting appears only if your organization belongs to a parent organization, and you can turn it on only while **Artifacts** is on. If yours is the only organization under your parent organization, this setting has no effect.

Each organization decides for its own artifacts. The setting covers the artifacts your organization owns. To share in both directions, an Owner or Primary Owner of each organization turns it on in their own organization. The invited person's organization isn't asked.

**Who can be invited**

The address is checked when the invitation is sent. The address and the organization are both checked when it's accepted and every time the person opens the artifact.

Both of these must be true:

- **Verified domain:** The person's email address is at a domain your parent organization has verified. The match is exact, so verifying example.com doesn't cover team.example.com. If your parent organization has no verified domain, nobody can be invited this way. Learn more about **[verifying a domain](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso#h_dba6dc0ec9)**.

- **Same parent organization:** The person is signed in, with an email address at a domain your parent organization has verified, to another organization under your parent organization.

Someone who is already in your organization is added to the artifact directly and doesn't get an invitation.

**Who can invite, and at what access level**

The artifact's owner and anyone who can edit it can invite people, including invited people who can edit it. The owner is notified when someone else invites a person or changes an invited person's access. On Enterprise plans with custom roles, the person inviting needs the **Artifacts** capability.

Invited people can be given Viewer, Commenter, or Editor access.

**How invited people are treated**

Apart from who can be invited, people invited this way are treated like anyone invited from outside your organization. Learn more about **[what people you invite can do](https://support.claude.com/en/articles/9547008-share-artifacts#h_13ad8c9c2c)**.

- **Finding people:** Names in other organizations aren't suggested. Users type or paste the full email address.

- **Groups:** A group can't be used to share with people in another organization.

- **Limit:** They count toward the limit of 50 invited people per artifact.

- **Connectors:** Parts of an artifact that use connectors don't work for them.

- **Where they're listed:** In the **Share** menu they appear in the list of invited people, below the people in your organization. In **Organization settings > Artifacts**, the artifact is marked **Shared outside**, and you can remove them as described in **[See and remove outside access](#h_929aa51571)**.

- **Copies:** Anyone who accepts an invitation, at any access level, can duplicate most artifacts into their own organization. Your organization doesn't control that copy, and removing the person's access doesn't remove it. They can't duplicate docs, sheets, dashboards, whiteboards, or Motion artifacts.

**What the invited person's organization needs**

People can accept an invitation and open the artifact in a web browser even if **Artifacts** is off in their own organization. To do more than view, they need **Artifacts** turned on in their own organization. Their custom role, if they have one, can also stop them editing or duplicating. While it's off in their organization:

- They can't read or add comments, edit, or duplicate the artifact

- Docs and sheets don't load

Invitations under this setting aren't available to people signed in to an organization with a HIPAA-ready configuration.

**Organizations that can't turn this on**

The organizations that can't invite people outside the organization can't use this setting either. They include those with HIPAA-ready configurations, customer-managed encryption keys (CMEK), education or K-12 terms, organization-wide zero data retention (ZDR), or a hybrid deployment. For most of them, the setting appears but is locked. Organizations with zero data retention (ZDR) for Claude Code can turn it on. ZDR doesn't cover artifacts.

**Turn it off**

**Important:** While **Email invitations outside your organization** is off, turning **Email invitations within your parent organization** off blocks access for people already invited this way. They see "Page not found." New page loads are blocked within a few minutes, usually about one. Live editing in a tab that's already open can continue for up to 15 minutes. Invitations aren't deleted, so access comes back if you turn the setting on again. Pending invitations still expire 30 days after they were sent.

While **Email invitations outside your organization** is on, turning this setting off changes nothing.

### See and remove outside access

1. Navigate to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

2. Under **Published artifacts**, find an artifact marked **Shared outside**.

3. Open the artifact's menu and select "Manage outside access."

4. Select the remove button next to the person, then confirm with "Remove access" or "Remove invitation."

Owners can remove people here but can't change their access level.

### What stays inside your organization

Some artifacts can't leave your organization even with these settings on:

- Artifacts that connect to other websites

- Artifacts with an uploaded file that's still being checked or didn't pass the check

Other artifacts, including docs and artifacts that use connected apps or ask Claude questions, can leave your organization when these settings allow it:

- **By link:** When **External sharing** is on, or you've allowed it for that artifact, anyone with the link can open it. Most artifacts shared this way open without a Claude account or sign-in. Most docs created after 4 PM PT on December 14, 2026 do too. Older docs and all sheets open only for people signed in to Claude. Anyone with the link can only view a doc or sheet, and people who aren't signed in won't see comments, charts, diagrams, or some other parts. Some other artifacts show part or all of their content only after the visitor signs in. A link made with "Share & copy link" on a legacy artifact opens only for people signed in to your organization, even when **External sharing** is on. Connected apps and Claude features don't work for people who open the link from outside your organization or without signing in. Some organizations can't share by link outside the organization, including those with HIPAA-ready configurations.

- **By email invitation:** When **Email invitations outside your organization** is on, people you invite can accept with their own Claude account, even one with a different email address. Anyone with the link in the invitation email can accept it. This setting is on by default on Team plans and off by default on Enterprise plans. Some organizations can't invite people outside the organization, including those with HIPAA-ready configurations, CMEK, education or K-12 terms, organization-wide zero data retention (ZDR), or a hybrid deployment. On Enterprise plans, **Email invitations within your parent organization** allows invitations to people in the other organizations under your parent organization while this setting is off. Organizations that can't invite people outside the organization can't use it either.

To keep artifacts inside your organization, leave **External sharing**, **Email invitations outside your organization**, and **Email invitations within your parent organization** off. An artifact you've allowed individually can still be shared by link. Legacy artifacts that someone published before your organization upgraded to the Team plan also stay public.

Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

---

## Manage Explore (beta)

Explore is where users find artifacts shared in your organization. It's on by default on Team plans and off by default on Enterprise plans. Learn more in **[Manage Explore on Team and Enterprise plans](https://support.claude.com/en/articles/18944548)**.

---

## Let users see who else has an artifact open

**Artifact presence** lets users see who else in your organization has an artifact open, along with live activity in it. Turn it on or off in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

It's on by default on Team and Enterprise plans, and it only applies while **Artifacts** is on for your organization.

**Note:** Turning **Artifact presence** off applies to new page loads right away, and to tabs that are already open within an hour.

---

## Let artifacts use connected apps

**Enable artifact connectors** lets users work with artifacts that read from and write to their connected apps. Each user connects their own apps, even in a shared artifact. The exception is a dashboard shared with live sharing, which shows results from the connection of the editor who shared it. You can turn this on or off for your whole organization, but you can't limit which apps artifacts can reach.

1. Navigate to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

2. Under **Visuals**, turn on **Enable artifact connectors**.

---

## Control installing artifacts as apps (beta)

You can control apps in two places: organization settings and device policy (MDM). Where they differ, the stricter one applies. When you turn a setting off, apps that are open will close and the programs they started will stop, except in the cases under **Limits** below. Installed apps and the permissions people gave stay, and work again if you turn the setting back on.

### Organization settings (Team and Enterprise plans)

Go to **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. If these settings aren't there yet, the beta hasn't reached your organization.

| **Setting**                     | **What it allows**                                                                                                                                | **Team default** | **Enterprise default** |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------------------- |
| **Install as app**              | Users can install artifacts as apps. Requires **Artifacts**.                                                                                      | On               | Off                    |
| **App permissions**             | Apps can ask for notifications, keyboard shortcuts, a menu bar or system tray item, and floating over other windows. Requires **Install as app**. | On               | Off                    |
| **Full access to the computer** | Apps can ask to run programs and to read, change, or delete files without asking each time. Requires **Install as app**.                          | Off              | Off                    |

- A change takes up to about an hour.

- These settings apply only while your organization is selected in Claude. To cover personal accounts on company computers too, use device policy.

- Organizations with customer-managed encryption keys (CMEK) or organization-wide zero data retention (ZDR) start with all three settings off. Zero data retention, organization-wide or for Claude Code, doesn't cover these apps.

- Organizations with HIPAA-ready configurations or a hybrid deployment can't turn them on.

- K-12 organizations can't turn on **Full access to the computer**, and some start with all three settings off.

### Device policy (MDM)

Set a key to `false` (macOS) or DWORD `0` (Windows). The keys apply to every account on the computer, and can only turn features off.

| **Key**                           | **Turns off**                   |
| --------------------------------- | ------------------------------- |
| `isArtifactAppsEnabled`           | Installed apps                  |
| `isArtifactAppPermissionsEnabled` | App permissions and full access |
| `isArtifactAppFullAccessEnabled`  | Full access                     |

- **macOS:** Use the domain `com.anthropic.claudefordesktop` in a computer-level profile. If a computer-level and a user-level profile both set a key, the computer-level value applies.

- **Windows:** Use `HKLM\SOFTWARE\Policies\Claude`. Once `HKLM` holds a Claude value, Claude ignores values under `HKCU`, so keep all your Claude keys in `HKLM`.

- The keys need Claude Desktop 6.6395.1 or later on macOS, and 6.6395.0 or later on Windows. Update before you add them: on Windows, an older version that doesn't know them can turn off computer use.

- Turning a key off takes up to about five minutes. Turning it back on needs a restart of Claude Desktop.

- Setting any key marks the computer as managed. Among other changes, this hides the **Release channel** setting, and turns off some features, such as WSL sessions, unless you allow them.

Learn more about **[Enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**.

### Limits

- A computer that's offline can keep its last organization setting.

- A program that an app started can keep running if it separated itself from the app, or when the user selects another organization.

- On Enterprise plans, there's no separate capability for apps. Users in custom roles without the Artifacts capability can't use them.

- Opening an app and access checks are logged as artifact views in the **[Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**. Installs, permission answers, what an app does on the computer, and changes to these three settings aren't logged.

- An app owned by another of a user's organizations can't get app permissions or full access until the user selects that organization and installs the app again. App permissions allowed earlier can stay until the app's next version.

- If you limit sign-in to listed organizations (`forceLoginOrgUUID`), an app that was installed before still opens.

---

## Limit access to specific groups on Enterprise plans

On Enterprise plans, custom roles let you turn a feature on for specific groups instead of your whole organization. The organization setting is the main switch, and custom roles are the per-user switches underneath it. If a feature is off at the organization level, no custom role can grant access to it.

The capabilities that cover artifacts are:

| **Capability**             | **What it grants**                                                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Artifacts                  | Creating artifacts from chat on the web and in Claude Desktop, creating and publishing artifacts from Claude Code and Cowork, and sharing chat and Cowork artifacts within the organization |
| Design                     | Starting artifacts from the Design template                                                                                                                                                 |
| Design systems             | Creating and editing design systems                                                                                                                                                         |
| Docs                       | Starting artifacts from the Docs template                                                                                                                                                   |
| Slides                     | Starting artifacts from the Slides template                                                                                                                                                 |
| Claude Design [standalone] | Moving or downloading projects from the standalone version of Claude Design                                                                                                                 |
| Data                       | Starting artifacts from the Data template                                                                                                                                                   |
| Motion                     | Starting artifacts from the Motion template                                                                                                                                                 |
| Sheets                     | Starting spreadsheets with formulas and formatting that they and Claude edit together                                                                                                       |
| Whiteboards                | Starting boards where their team and Claude sketch and arrange ideas together                                                                                                               |

Users without the **Artifacts** capability can still open artifacts shared with them, comment on them, and change their data, at the sharing level they were given, up to Contributor. Contributor lets someone use an artifact, save what they enter in it, and comment, without editing the artifact itself. A user without the capability who was shared as an Editor gets Contributor access at most. They can't create, edit, publish, or share artifacts. They may find "New artifact" grayed out on the web and in Claude Desktop, with the tooltip "Contact your admin to request access to this feature."

Learn more about **[managing custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)** and **[setting up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458)**.

---

## Manage your organization's design systems

Design systems shared with everyone in your organization are listed in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**, under **Design systems**, with their owner and when they were last updated. Users see these when they start a new artifact, and the default is preselected.

The list can also show a row marked "Unavailable." That design system is usually no longer shared with everyone. Removing its row doesn't change the design system.

To remove the row from the list:

1. Open the row's menu.

2. Choose "Remove from list."

**Important:** Don't use "Delete" to clear a row. It deletes the design system itself.

### Restrict who can manage design systems

In **Artifacts**, any user with access to design systems can create one, share it with specific people, and delete their own, and the owner of a design system can delete it. Only an Owner or Primary Owner can share a design system with everyone in your organization, set the organization default, or delete a design system that’s shared with everyone.

To share someone else’s design system with everyone, an Owner or Primary Owner first needs its creator to invite them in the Share dialog at the highest access level. A design system must be shared with everyone before it can be set as the organization default.

On Enterprise plans, custom roles control who can create design systems. Turn **Design systems** on or off under **Artifacts** in a role’s **Capabilities** tab.

Design systems moved from standalone Claude Design can arrive already shared with everyone. If **Organization-wide sharing** is on, most published design systems that weren't private in the standalone version are shared with everyone in your organization. If your organization's default design system is one of them, it also becomes the default in **Artifacts**, unless you've already set one. A design system that moved while the setting was on stays shared after you turn the setting off. It stays shared until someone who manages it stops sharing it.

Learn more about **[setting up your design system](https://support.claude.com/en/articles/14604397)**.

---

## Usage and billing

Artifacts, including designs, decks, and docs, count toward each user's existing usage limits, shared with the rest of Claude, including Claude Code. There's no separate allowance to provision.

- **Team and seat-based Enterprise plans:** Usage draws from each user's seat usage limits, including session and weekly limits. Admins can purchase **[usage credits](https://support.claude.com/en/articles/12005970)** for users who need more.

- **Usage-based Enterprise plans:** Usage bills from your organization's consumption at standard API rates. Organization, group, and per-user spend limits apply.

### Monitor usage

- **Compliance API:** Artifacts made in conversations and the **Artifacts** tab are recorded at the artifact level. For docs, events for the doc itself are recorded, but activity inside a doc, like edits and comments, isn't recorded yet. Turning **Email invitations within your parent organization** on or off is recorded as an activity, with the setting's value before and after the change.

- **Claude Data:** You can see every shared Claude Data artifact with its owner and visibility. In **Organization settings > Artifacts**, under **Published artifacts**, filter **Type** to **Data**. The Compliance API records when Claude Data artifacts are created, viewed, edited, or deleted, but doesn't include their content. It also records when a live share starts, and when an editor or admin ends one. Shares that end because you turn off live sharing aren't recorded one by one.

- **Claude Whiteboards:** The Compliance API lists whiteboards as artifacts and records who edited a board and when, but not every change. It doesn't include what's on a board.

- **Analytics:** Claude Design analytics cover only the standalone version, which closed on December 14, 2026. They don't include designs made in conversations or the **Artifacts** tab.

Learn more about **[viewing usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420)**.

---

## Data handling and privacy

When users create designs and docs, they may upload design assets, brand guidelines, screenshots, and other materials.

- Uploaded assets are stored persistently, and fall under the same **[data retention and deletion policies](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)** as other Anthropic products for organizations.

- A custom retention period set on an Enterprise plan can cover artifacts, including projects and design systems moved from standalone Claude Design. An artifact can be permanently deleted if nobody opens it for that period. For a moved project or design system, the period starts on the day of the move and restarts when someone opens or edits the artifact. Learn more in **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198)**.

- Claude Design doesn't currently support data residency requirements.

- Certified queries and live sharing aren't available to organizations with HIPAA-ready configurations. Live sharing also isn't available to organizations with zero data retention (ZDR) or K-12 terms.

- Shared results are stored in the artifact and follow its retention. A duplicate keeps its own copy.

### When someone leaves your organization

Removing someone from your organization, including through your identity provider, removes their access to artifacts at the same time.

When an artifact is shared with a group, access follows current group membership. Someone removed from the group, including through your identity provider, loses access through that group shortly after the change syncs. They keep access if the artifact also reaches them another way, such as being shared with them directly or through another group.

### Organizations with special configurations

- **HIPAA-ready configurations:** An Owner or Primary Owner can turn on Claude Docs, Slides, Design, Data, and Motion in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)** after accepting the terms. These aren't covered under your Business Associate Agreement (BAA), so keep protected health information (PHI) out of them. Sheets and Whiteboards aren't available. Artifacts can't be shared outside your organization: **External sharing**, "Allow external sharing" for a single artifact, **Email invitations outside your organization**, and **Email invitations within your parent organization** are locked, and Owners and Primary Owners can't turn them on. Contributors can't upload files to artifacts. Right now, new artifacts can't use connectors, even when **Enable artifact connectors** is on.

- **CMEK:** Artifacts are available. Labels and Claude's picks on Explore aren't available.

- **Zero data retention (ZDR) for Claude Code:** Artifacts are available in chat and Cowork, and aren't covered by ZDR. They aren't available in Claude Code. Labels and Claude's picks on Explore aren't available.

- **Education and K-12 organizations:** Email invitations aren't available. Labels and Claude's picks on Explore may not be available.

---

## Third-party platform availability

Artifacts are available in Claude on web and desktop, and in Claude Code. In Claude for iOS and Claude for Android, users can ask for an artifact, view the result, and edit docs, decks, designs, and sheets. Artifacts that you share by link aren't available through third-party cloud platforms. Claude Desktop on third-party platforms has live artifacts, and an admin can turn on Design and Slides, which are in beta.

---

## Frequently asked questions

### Do I need to turn a feature on for the whole organization if only some users need it?

Yes. The organization setting must be on before custom roles can control per-user access. If a feature is off at the organization level, no one can use it regardless of their role.

### Can I restrict templates to specific departments?

Yes, on Enterprise plans, with custom roles. Each template has its own capability.

### What's the difference between external sharing and email invitations?

**External sharing** lets users publish an artifact that anyone outside your organization can open with a link. **Email invitations outside your organization** lets users invite named people outside your organization to a specific artifact. **Email invitations within your parent organization** (Enterprise plans) lets users invite named people in the other organizations under your parent organization. Each has its own setting.

### Who can share a design system with everyone, set the default, or delete one?

In Artifacts, an organization Owner or Primary Owner can share a design system with everyone in your organization and set or remove the organization default. Members with the User, Admin, or custom role can't. A design system's owner, normally the person who created it, can delete it, and an organization Owner or Primary Owner can delete one that’s shared with everyone.

### Can users export what they make?

Yes. For more information, refer to **[View and export](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them#h_71205f2c4b)** in **[What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992)**
---

SOURCE: https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them

# What are artifacts and how do I use them?

An **[artifact](https://claude.com/features/artifacts)** is anything Claude makes for you that you'd put in front of someone: a design, a deck, a document, a dashboard, or a small interactive tool. It opens beside your conversation, and you can edit it, come back to it, and share it with others. Ask for one in any conversation with Claude, including in Claude Code, or start from a template in the “Artifacts” tab.

Artifacts are available on Free, Pro, Max, Ultra, Team, and Enterprise plans, and in Claude Code on every plan that includes Claude Code. The Docs, Slides, Design, Sheets, and Whiteboards templates are available on all plans. Sheets and Whiteboards are rolling out now, so you may not see them yet. The Data template is available on Pro, Max, Ultra, Team, and Enterprise plans. The Motion template is available on Team and Enterprise plans. The 3D Builds template is in beta on Pro, Max, and Ultra plans.

On Team plans, all templates are on by default. For most Enterprise organizations, Docs, Slides, Design, and Data are on by default, and Sheets, Whiteboards, and Motion turn on by default on January 6, 2027, unless an owner has already saved a setting. On Team and Enterprise plans, an owner can turn artifacts or any template on or off in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

| **Feature**                                   | **Free** | **Pro** | **Max** | **Ultra** | **Team** | **Enterprise** |
| --------------------------------------------- | -------- | ------- | ------- | --------- | -------- | -------------- |
| Create artifacts in a chat                    | ✅        | ✅       | ✅       | ✅         | ✅        | ✅              |
| Start from a Docs, Slides, or Design template | ✅        | ✅       | ✅       | ✅         | ✅        | ✅              |
| Start from a Data template                    |          | ✅       | ✅       | ✅         | ✅        | ✅              |
| Start from a Claude Motion template           |          |         |         |           | ✅        | ✅              |
| Start from a Sheets template                  | ✅        | ✅       | ✅       | ✅         | ✅        | ✅              |
| Start from a Whiteboards template             | ✅        | ✅       | ✅       | ✅         | ✅        | ✅              |
| Start from a 3D Builds template (beta)        |          | ✅       | ✅       | ✅         |          |                |
| Connect your apps to an artifact              |          | ✅       | ✅       | ✅         | ✅        | ✅              |
| Store data in an artifact                     |          | ✅       | ✅       | ✅         | ✅        | ✅              |

**Important:** Claude needs **Cloud code execution and file creation** (called **Create and edit files** in the updated Settings layout) only to create or edit artifacts in chat. Turn it on in **Settings > Capabilities** (Free, Pro, Max, Ultra) or **Organization settings > Capabilities** (Team, Enterprise). Without it, you can still turn on artifacts, move projects from the standalone version of Claude Design, and open those projects.

---

## What is an artifact?

**Note:** Legacy artifacts are artifacts made in a chat before September 16, 2026. They keep working, and you can still publish and share them, but you can't make new ones.

Claude creates an artifact when the content it's sharing meets these criteria:

- It's significant and self-contained, typically over 15 lines.

- It's something you're likely to want to edit, iterate on, or reuse outside the conversation.

- It stands on its own without needing extra context from the conversation.

- It's content you're likely to refer back to or use later.

Claude can make an artifact out of almost anything, including documents, code snippets, single-page websites, images, diagrams and flowcharts, dashboards, and small interactive tools.

## Where you can use artifacts

- **Claude on the web and Claude Desktop:** Create, edit, and share artifacts, and start from a template.

- **Claude Code:** Publish session output as an artifact, or make designs and docs. See **[Artifacts in Claude Code](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them#h_dca5623bec)** below.

- **Claude for iOS and Claude for Android:** Ask for a design, deck, or doc in any chat, view the result in the **Artifacts** tab, and edit the artifact. To change sharing settings, use Claude on the web or Claude Desktop. On Pro, Max, and Ultra plans, you can also ask for a home screen widget (beta). Learn more about making widgets on **[iPhone and iPad](https://support.claude.com/en/articles/18999074)** or **[Android](https://support.claude.com/en/articles/18999073)**.

## Start from a template

Templates are starting points for work you'll share with others. Ask for one in any chat, select "Output" in the message box and choose a template, or pick one in the **Artifacts** tab. If you see your library instead, open it and pick one there, or click "New" in the top right of the page. If you have the new look, you can also click "Create" under **New chat**. Learn more about the **[new look in Claude](https://support.claude.com/en/articles/18694317-get-started-with-the-new-look-in-claude).**

- **Docs:** Living documents you write with Claude and your team in real time. Learn more in **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645)**.

- **Slides:** Presentations built from your notes, reports, or the work already in your chat. Edit any slide directly, present without leaving Claude, and export to PowerPoint or PDF. To edit and present with a keyboard or screen reader, see **[Use Claude Slides with a keyboard](#h_11975db891)** below.

- **Design:** Visuals, mockups, prototypes, one-pagers, and landing pages, built with your design system. Learn more in **[Get started with Claude Design](https://support.claude.com/en/articles/14604416)**.

- **Data:** Dashboards, data stories, narrated short videos, and letters built from your data platforms or connected apps, like Salesforce. Claude writes the queries, and each chart shows its query and when it was last refreshed. Learn more in **[Get started with Claude Data](https://support.claude.com/en/articles/17454700)**.

- **Sheets:** Spreadsheets Claude builds with you, with formulas across tabs, that you and Claude edit in the same cells. Learn more in **[Get started with Claude Sheets](https://support.claude.com/en/articles/18324300)**.

- **Whiteboards:** A shared board for thinking through ideas with Claude and your team. Learn more in **[Get started with Claude Whiteboards](https://support.claude.com/en/articles/18324319)**.

- **Motion:** Animated explainers, charts, and walkthroughs built from your content. Ask Claude to change any detail, like a word, a number, or the timing, and the rest stays as it was. Export the result as an MP4 video or a GIF. Available on Team and Enterprise plans. Learn more in **[Get started with Claude Motion](https://support.claude.com/en/articles/17454997)**.

- **3D Builds (beta):** 3D models of physical objects that you can change, test, and export for 3D printing. Available on Pro, Max, and Ultra plans. Learn more in **[Get started with Claude 3D Builds](https://support.claude.com/en/articles/19151300)**.

Whichever template you start from, the artifact works the same way: edit it by talking to Claude or directly in the artifact, and it updates live as you work. When it's ready, share it or export it.

Designs and decks can use a design system, so new work picks up your colors, fonts, and components. Learn more about **[setting up your design system](https://support.claude.com/en/articles/14604397)**.

## Find your artifacts

Everything you make is saved to Artifacts (**[claude.ai/artifacts](https://claude.ai/artifacts)**), so you can find it again from any conversation. On Free, Pro, Max, and Ultra plans on the web and Claude Desktop, this page is called "Your library." If it has tabs, select "Artifacts." From there you can view all your artifacts in one place, start a new one from a template, and organize what you've made.

On Pro, Max, and Ultra plans, this includes interactive animations (beta) that Claude shows in your chats. Learn more about **[interactive animations](https://support.claude.com/en/articles/18938497)**.

## Find artifacts others made

Explore (beta) is a page of artifacts people made with Claude that you can open, use, and make your own. It's on the web and Claude Desktop, and some regions get only part of it, or none. Anyone can browse the public collection on the web, signed in or out. On Team and Enterprise plans, users can also find artifacts shared within their organization if Explore is turned on. Learn more about **[using Explore to find and make your own artifacts](https://support.claude.com/en/articles/18944521)**.

## Artifacts made by people outside Anthropic

Some public artifacts, like apps and games, show a notice because they run code controlled by their creator, not Anthropic. This content is user-generated and unverified, and Anthropic is not responsible for it. The creator or other users may see what you submit, so don't use artifacts you don't trust. You should report artifacts that are suspicious or may violate laws or our policies.

## Work with artifacts

An artifact opens in its own window beside your conversation. Artifacts made from a template open on a canvas or page you can work in directly.

## Edit and iterate

- Ask Claude to change the artifact.

- In an artifact made from a template, edit directly: type in a doc, edit a slide, or move elements on a design canvas.

- In a doc or Markdown document, highlight the text you want changed, click "Edit with Claude," and type your request. Claude makes the edit where you marked it, so you don't have to describe which section you mean.

- To try another direction and keep your work, send a new message and ask for a new artifact. Editing an earlier message can replace it and everything after it, and you may not be able to get the later messages back.

**Note:** When Claude drafts content across multiple Markdown files, such as a skill or plugin, you can leave edit requests in several files before submitting. Each request is added to your next message, and the file list shows how many are waiting in each file. Send the message and Claude applies the whole batch in one pass.

## Ask Claude from inside an artifact (beta)

This beta is rolling out to some Pro, Max, and Ultra accounts on Claude on the web, Claude Desktop, and mobile browsers. It isn't available in Claude for iOS or Claude for Android yet.

You can ask Claude for a change without leaving the artifact:

1. Open an artifact you can edit and select the Claude icon in the corner.

2. If you want to change a specific part of the page, point at it.

3. Type what you want changed.

Claude makes the edit and saves a new version. To reverse it, select "Undo." Bigger jobs, such as ones that need files, search, or connectors, continue in your chat.

Keep in mind:

- Claude can use what you said in the chat beside the artifact.

- Requests count toward your plan's usage limits, starting when you begin typing.

- Your recent requests show only in the browser tab where you asked, until you close it or for up to a day. Select "Clear requests" to clear them sooner. Usual data retention still applies, and anything passed to your chat stays there. Edits Claude saved stay in the artifact.

- Your recent requests aren't included in data exports.

- It isn't available in incognito chats, or on public artifacts, artifacts shared by email invitation, Docs, Sheets, Whiteboards, Motion, Data, or artifacts that use your computer's permissions.

## View and export

- **Artifacts made from a template:** Click "Share," then "Export," or open "Artifact options" (the three dots next to the artifact's name) and choose "Export." Docs export to Word, PDF, Markdown, HTML, plain text, and Google Docs. Decks export to PowerPoint and PDF, or go straight to Google Slides as editable files. Designs export as a .zip, PDF, PNG, or standalone HTML, or go straight to another tool. Animations export as MP4 video or GIF.

- **Legacy artifacts:** Use the controls at the top of the artifact panel to view the code, copy the content, or download it.

## Build on a published artifact

Available on Free, Pro, Max, and Ultra plans, for legacy artifacts published from a chat.

If someone publishes an artifact you like, you can use it as a starting point for your own version. Your version is separate, so nothing you do affects the original.

**Important:** Only do this with artifacts from people you trust. You're bringing someone else's code and content into your own chat, so treat it the way you'd treat a file from an unknown sender.

1. Open the published artifact and click "Copy" to copy its code.

2. Start a new chat, paste the code, and describe the changes you want. For example: "Here's the code for a quiz game. Change the questions to be about movies and add a timer."

3. Refine the new artifact the same way you would any artifact you made yourself.

## Fix errors

If an artifact generates an error, look for the "Try fixing with Claude" button near the error message. Click it to copy the error details into a new message, then send it to Claude to diagnose the issue and suggest a fix. Claude will attempt to fix the error, but success isn't guaranteed. Some errors need more troubleshooting.

---

## Use Claude Slides with a keyboard

To get into and out of the artifact panel, and to comment from the panel's header, see **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**. That article also explains what focus means, what to do on a Mac laptop or in Safari, and how the tables show keys.

The editor is divided into areas: the toolbar at the top, the slide you're editing, a formatting toolbar that floats over whatever is selected, the list of slide thumbnails, and the properties panel.

### Move between the editor's areas

Press F6 to move to the next area and Shift+F6 to move to the previous one. Cmd+F6 (Ctrl+F6 on Windows) works in place of F6, with or without Shift. Each area remembers where you last were in it. F6 is paused while a menu, pop-up, or dialog is open, and while you're presenting.

### Edit a slide

The slide is a single stop when you press Tab. The objects on it are inside the slide: you go into the slide to reach them, and a group has its own objects inside it in the same way.

1. Press Tab until you reach the slide.

2. Press Return to go into the slide.

3. Press Tab or Shift+Tab to move between the objects on the slide. Tab doesn't leave the slide.

4. Press Return on a text box to start editing it. The cursor starts at the end of the text. On a group, Return moves inside the group.

5. Type your changes.

6. Press Escape or Tab to finish editing. Your change is kept.

7. Press Escape again to go back out to the slide. From inside a group, Shift+Return goes up one level instead.

In a table, Tab and Return move between cells. Press Escape or Cmd+Return (Ctrl+Enter on Windows) to finish.

With a free-standing object selected, the arrow keys move it (an object that's part of the slide's layout stays where the layout puts it), and F6 takes you to its formatting toolbar. With a screen reader, the slide and each object tell you which key goes in and which comes back.

### Move between slides

With nothing selected on the slide, press the Left arrow or Right arrow key, or Page Up or Page Down, to change slides. With a screen reader, you hear the new slide's number and title. If an object is selected, the arrow keys move the object instead, so press Escape first.

You can also press F6 until you reach the list of thumbnails. There, the Left arrow and Right arrow keys move between slides, showing each one in the editor as you go, and Return moves you onto that slide.

**Important:** Delete or Backspace on a thumbnail deletes that slide right away. Cmd+Z (Ctrl+Z on Windows) brings it back.

### Present a deck

1. Press Tab until you reach "Present" in the toolbar.

2. Press Return to open its menu.

3. Press Return on "Present" to start.

While you're presenting, press the Right arrow key or Space for the next slide, the Left arrow key for the previous one, and Escape to end. With a screen reader, you hear each slide's number and title as it appears. When you end the presentation, focus returns to "Present."

### Comment on a slide

To comment on a slide or on something on it, see "Comment on a deck or a design" in **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**.

### Get an overview of a deck

The "Canvas" view, which shows every slide at once, doesn't give a screen reader anything to read. Use the list of thumbnails instead.

### Claude Slides keyboard shortcuts

| **Action**                                                                 | **Mac**                                         | **Windows**                                     |
| -------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| Next area                                                                  | F6 or Cmd+F6                                    | F6 or Ctrl+F6                                   |
| Previous area                                                              | Shift+F6 or Cmd+Shift+F6                        | Shift+F6 or Ctrl+Shift+F6                       |
| Go into the slide, a group, or a text box                                  | Return                                          | Enter                                           |
| Next object, previous object                                               | Tab, Shift+Tab                                  | Tab, Shift+Tab                                  |
| First object, last object                                                  | Home, End                                       | Home, End                                       |
| Up one level                                                               | Shift+Return                                    | Shift+Enter                                     |
| Back out to the slide                                                      | Escape                                          | Escape                                          |
| Finish editing text                                                        | Escape or Tab                                   | Escape or Tab                                   |
| Next cell (while editing a table)                                          | Tab or Return                                   | Tab or Enter                                    |
| Finish editing a table                                                     | Escape or Cmd+Return                            | Escape or Ctrl+Enter                            |
| Move the selected object (free-standing objects only)                      | Arrow keys (Shift for smaller steps)            | Arrow keys (Shift for smaller steps)            |
| Bring to front, send to back (free-standing objects only)                  | ], [                                            | ], [| | Duplicate the object, or the slide when focus is in the list of thumbnails | Cmd+D | Ctrl+D | | Delete | Delete or Backspace | Delete or Backspace | | Bold, italic, underline (on a text box) | Cmd+B, Cmd+I, Cmd+U | Ctrl+B, Ctrl+I, Ctrl+U | | Undo, redo | Cmd+Z, Cmd+Shift+Z | Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y | | Add a text box | T | T | | Add a rectangle, rounded rectangle, oval, or diamond | R, Shift+R, O, D | R, Shift+R, O, D | | Add a line or a connector | L, Shift+L | L, Shift+L | | Previous slide, next slide (nothing selected) | Left arrow or Page Up, Right arrow or Page Down | Left arrow or Page Up, Right arrow or Page Down | | Zoom in, zoom out, fit to the window | Cmd+Plus, Cmd+Minus, Cmd+0 | Ctrl+Plus, Ctrl+Minus, Ctrl+0 | If the arrow keys don't move an object, it's part of the slide's layout, which positions it for you. Ask Claude to move it. The single-letter shortcuts work when you're not typing and focus isn't on the formatting toolbar or in the properties panel. The new object appears on the slide, selected, and a new text box opens for typing. Cmd+Z (Ctrl+Z on Windows) removes it. For a new text box, press Escape first to finish typing. In the formatting toolbar: the Left arrow and Right arrow keys move between buttons, Home and End move to the first and last, Return or Space uses a button, and Tab or Escape goes back to the object. In the list of thumbnails (the Menu key is the key some Windows keyboards have between the right Alt and Ctrl keys; it opens the menu you'd get with a right-click): | **Action** | **Mac** | **Windows** | | ---------------------------------------------------------- | ----------------------- | ------------------------- | | Previous slide, next slide (the editor shows it as you go) | Left arrow, Right arrow | Left arrow, Right arrow | | First slide, last slide | Home, End | Home, End | | Move onto that slide in the editor | Return | Enter | | Open the slide's menu | Shift+F10 | Shift+F10 or the Menu key | | Delete the slide (a deck keeps at least one) | Delete or Backspace | Delete or Backspace | The slide's menu includes "Duplicate slide," "Add slide after," "Move left," "Move right," "Skip slide," and "Delete slide." "Move left" and "Move right" are how you reorder slides from the keyboard. While presenting: | **Action** | **Key** | | --------------------------------------------- | -------------------------------------------- | | Next slide | Right arrow, Down arrow, Page Down, or Space | | Previous slide | Left arrow, Up arrow, or Page Up | | First or last slide | Home or End | | Jump to that slide, if the deck has that many | 1 to 9 | | Full screen on or off | F | | End the presentation | Escape | **Note:** In Chrome versions 150 to 152, and in Claude Desktop, VoiceOver doesn't read text as you type or move through it in a text box on a slide. Use Chrome 153 or later. --- ## Artifacts that use Claude You can build artifacts that call Claude directly, turning them into small apps. People using your artifact can ask questions, generate content, get coaching, play games, and solve problems, with Claude adapting to what they enter. Describe what you want, Claude writes the code, and the app runs on Anthropic's infrastructure. People using it sign in with their Claude account and interact with their own instance. No API keys are required, and there's no cost to you. Whether your artifact helps 10 people or 10,000, sharing is free, and usage counts against each person's own plan limits rather than yours. On Team and Enterprise plans, people in your organization can use what you share without adding cost for you. Some artifacts ask you for permission the first time they want to use Claude. On Team and Enterprise plans, an owner can turn off Claude in artifacts for your whole organization with the **AI-powered artifacts** setting in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

---

## Connect your apps to an artifact

Available on Pro, Max, Ultra, Team, and Enterprise plans, on Claude on web and desktop. Home screen widgets (beta) can also use connected apps, in Claude for iOS and Claude for Android.

Artifacts can connect to the apps you've connected to Claude, so they can read from and write to tools like Asana, Google Calendar, and Slack. They can also connect to any **[custom connectors](https://support.claude.com/en/articles/11175166)** you've set up.

The first time an artifact needs a connected app, Claude shows which apps and tools it will use and asks you to approve them. You can turn individual tools off, and your choice carries over to later uses of that artifact. If your organization requires approval for a tool, you're asked each time an artifact uses it, unless "Always allow" is offered and you choose it. With live sharing, the sharer approves the queries up front instead of each time they run.

**Important:** Everyone connects their own apps, even when using a shared or published artifact. The exception is live sharing, which shows results from the connection of the editor who shared it. On Team and Enterprise plans, an owner can turn this off for your whole organization. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.

---

## Store data in an artifact

Available on Pro, Max, Ultra, Team, and Enterprise plans, on Claude on the web and Claude Desktop. Home screen widgets (beta) save what you enter on your phone or tablet instead, and can send it to Claude, a connected app, or a site you allowed.

Artifacts can store data between sessions, so you can build things like journals, trackers, and collaborative tools. Storage is either personal or shared:

- **Personal storage:** Everyone's entries are kept separate. In a journal artifact, other people don't see yours, but the owner or an Editor could change the artifact to read what you've saved.

- **Shared storage:** Everyone sees and works with the same data. In a game leaderboard, everyone sees the same scores.

Legacy artifacts ask you before they change shared data.

**Note:** In legacy artifacts, storage works only after you publish. While you're building and testing, storage operations won't succeed until you publish. New artifacts don't need to be published to store data.

**Storage limits:** By default, an artifact can store up to 100 MB of data and 25,000 documents (saved records), whichever it reaches first.

**Uploaded files:** An artifact can include a control for uploading files, such as images, PDFs, or spreadsheets saved as CSV. The artifact's owner and people in your organization who can edit it can upload. On Team and Enterprise plans, Contributors in your organization can also upload if the owner or an Editor asks Claude to allow it and publishes the change. This isn't available in organizations with HIPAA-ready configurations. Contributors can list and delete only their own uploads, while Editors in your organization can delete any file. Anyone in your organization who can open the artifact can open files that Contributors upload. People outside your organization can't. Each file can be up to 20 MB (2 MB for SVG images), and an artifact can hold up to 5000 files and 1 GB in total, shared by everyone who uploads.

**Legacy artifacts:** Storage has a 20 MB limit per artifact and accepts text only, no images, files, or binary data. Unpublishing a legacy artifact permanently deletes all its stored data.

**Warning:** Whoever builds an artifact decides which data uses personal storage and which uses shared. Before entering anything sensitive, check whether the artifact uses shared storage and who can edit it.

---

## Artifacts in Claude Code

Artifacts are available in Claude Code on every plan that includes Claude Code.

Claude Code can publish its session output as an artifact, a live interactive page at a private URL. The page updates in place as your session continues, and you can share it. An artifact might be a pull-request walkthrough with annotated diffs, a dashboard built from session data, or an investigation timeline that fills in as Claude works.

You can also make designs and docs from Claude Code. Use /design for Claude Design, or ask for a doc. On desktop, the doc opens in the side panel. In the terminal, Claude gives you a link to open it on the web.

To learn how to create, update, and share artifacts in Claude Code, see the **[artifacts documentation on Claude Code Docs](https://code.claude.com/docs/en/artifacts)**.

---

## Live artifacts from Claude Cowork

Artifacts made in Claude Cowork before August 19, 2026 are live artifacts. They keep working, but you can't edit them in place. Learn more in **[Use live artifacts in Claude Cowork](https://support.claude.com/en/articles/14729249)**.

---

## Share an artifact

Artifacts start private to you. Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**, including who can open them and what they see.
---

SOURCE: https://support.claude.com/en/articles/17457950-use-artifacts-with-a-keyboard-or-screen-reader

# Use artifacts with a keyboard or screen reader

This article shows you how to move in and out of an artifact, comment on it, and use the keys that Claude Docs, Claude Slides, and Claude Design share, with a keyboard alone or with a screen reader. Each template's own article covers the keys for its editor.

Claude Docs, Claude Slides, and Claude Design are available on Free, Pro, Max, Ultra, Team, and Enterprise plans. On Enterprise plans, they turn on by default on October 15, 2026, and owners can turn them on before then in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. Design systems are available in beta on Pro, Max, Ultra, Team, and Enterprise plans. To edit an artifact, use Claude on the web or Claude Desktop.

Commonly-used shortcuts:

- Tab moves you into an artifact, and Escape moves you back out to the artifact panel.

- In a deck or a design, Return goes into a slide, an artboard, a group, or a text box, and Escape comes back out.

- F6, or Cmd+F6 (Ctrl+F6 on Windows), moves between the areas of the Slides and Design editors. In a doc, it moves from selected text to the formatting toolbar.

---

## How this article shows keys

Shortcuts are written for Mac first, with the Windows keys in parentheses, like this: Cmd+Option+M (Ctrl+Alt+M on Windows). Where only one key is shown, it's the same on both. Return is the key labeled Enter on Windows keyboards.

Focus is where your next key press goes. Most browsers draw an outline around the button, field, or object that has focus.

Several shortcuts use the F6 key. Some browsers keep F6 for their own toolbars, so Claude Docs, Claude Slides, and Claude Design each also accept Cmd+F6 (Ctrl+F6 on Windows). If F6 alone does nothing, use that.

On a Mac laptop, hold Fn to get the keys the keyboard doesn't have. Fn+Left arrow is Home, Fn+Right arrow is End, Fn+Up arrow is Page Up, and Fn+Down arrow is Page Down. If the top row of keys is set to brightness and volume, hold Fn for function keys as well: Fn+F6, or Fn+Shift+F10.

In Safari, Tab can skip buttons and links. If it does, press Option+Tab instead.

Plus is the key that has = and + on it. In a table cell, "or" separates keys that do the same thing, and a comma separates the keys for the two actions the row names.

---

## Move in and out of the artifact panel

An artifact opens in a panel beside your conversation. The panel has a header with buttons, and the artifact sits below it. This section is about artifacts you open from a conversation. It works the same for every new artifact, whether or not it was made from a template.

### Open an artifact and move into it

1. Press Tab until you reach the artifact in the conversation.

2. Press Return. The artifact opens and focus moves to the artifact panel.

3. Press Tab to move through the buttons in the panel's header.

4. Keep pressing Tab to move into the artifact itself.

Press Shift+Tab to move back from the artifact to the header.

### Leave an artifact

Escape moves you outward one step at a time.

1. Press Escape to close any menu, pop-up, or dialog that's open.

2. Press Escape again to step out of what you're working in, such as a text box on a slide or a comment box.

3. Keep pressing Escape until focus reaches the artifact panel. With a screen reader, you hear "Artifact panel" and the artifact's title. The panel stays open.

4. Press Escape once more to close the panel. Focus goes back to where you opened the artifact, or to the message box.

The last step works when focus is on the panel itself. On one of the header's buttons, Escape acts on that button instead.

**Note:** Legacy artifacts, the ones with controls at the top of the panel to view the code, copy the content, or download it, don't have the Escape route out of the artifact's content. An artifact opened on its own page, from the **Artifacts** tab or your library, has no panel to close.

---

## The keys the editors share

In Claude Slides and Claude Design, the editor is divided into areas, such as a toolbar, the slide or the canvas, and the properties panel. Press F6 to move to the next area and Shift+F6 to move to the previous one. Cmd+F6 (Ctrl+F6 on Windows) works in place of F6, with or without Shift. In Claude Docs, F6 or Cmd+F6 (Ctrl+F6 on Windows) moves from the text to the formatting toolbar when text is selected, or to the "More actions" button of the table or code block the cursor is in, and Escape or Tab goes back to the text. In a doc, F6 doesn't work with Shift.

Inside an editor, F6 moves between the editor's areas. Tab and Escape move you between the conversation and the artifact panel, as described above.

In a deck or a design, things sit inside other things: the objects on a slide are inside the slide, layers are inside an artboard, and a group has its own objects inside it. The same few keys move you in and out:

- Tab reaches the slide, or an artboard's title, as a single stop.

- Return goes in: into a slide, an artboard, or a group, or into a text box to edit it.

- Tab and Shift+Tab move between the things at the same level. On a slide, Tab doesn't leave the slide.

- Escape finishes editing text, and then takes you back out to the slide, or out of the artboard.

- Shift+Return goes up one level at a time.

With a screen reader too, press Return to go into a slide or an artboard, and to choose what to comment on. Return or Space presses a button.

---

## Comment on a deck or a design

Docs have their own comment shortcut. See **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645-get-started-with-claude-docs#h_3762015b90)**.

1. Move to "Comment" in the panel's header. If you're inside the artifact, press Escape until focus reaches the artifact panel, and then press Tab until you reach it. The button is an icon. When the artifact has open comments, its label includes how many there are, such as "3 open comments."

2. Press Return. This turns on comment mode, where the next thing you choose gets a comment. Focus moves into the artifact, and the button's name changes to "Done commenting."

3. Press Tab to move to what you want to comment on. In a deck, that's the slide and then each object on it. In a design, it's each artboard.

4. Press Return. The "Add a comment" box opens with focus in it.

5. Type your comment.

6. Press Return to post it. Cmd+Return (Ctrl+Enter on Windows) posts it too. The posted comment opens with focus in its reply field.

7. Press Escape to close the box.

8. Press Escape again to leave comment mode. Focus returns to "Comment." To close the panel from there, press Tab until you reach "Close."

A "Send to Claude" checkbox before the send button sets whether the comment also goes to Claude as a request. With view-only access, you can't add comments.

**Note:** To save an edit to a comment you've already posted, press Cmd+Return (Ctrl+Enter on Windows). Return on its own doesn't save an edit.

### Read and reply to comments on a deck or a design

Each comment has a marker on the artifact, named with the comment's author. The markers are there only while comment mode is on, so turn it on first. Press Tab until you reach a marker, and Return or Space to open the comment. Focus lands in its reply field. Return sends a reply, and Escape closes the comment and returns focus to the marker. Escape again leaves comment mode.

To see every comment in one list, open "More comment options," the button next to "Comment" in the header, and choose "Show all comments." Press Return on a row to move to that comment.

---

## Artifact panel shortcuts

These work for every artifact that opens in the current artifact panel, beside your conversation. Legacy artifacts, the ones with controls at the top of the panel to view the code, copy the content, or download it, don't have the Escape route out of their content. The comment mode rows are for decks and designs. In a doc, the header's comment button shows or hides the list of all comments instead, and you comment with the shortcut in **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645-get-started-with-claude-docs#h_3762015b90)**.

| **Action**                                                            | **Mac**               | **Windows**          |
| --------------------------------------------------------------------- | --------------------- | -------------------- |
| Open the artifact from the conversation                               | Return                | Enter                |
| Move between the header's buttons and into the artifact               | Tab                   | Tab                  |
| Move back from the artifact to the header                             | Shift+Tab             | Shift+Tab            |
| Close an open menu or pop-up, then step outward to the artifact panel | Escape                | Escape               |
| Close the panel (with focus on the panel itself)                      | Escape                | Escape               |
| In a deck or design: turn comment mode on, with focus on "Comment"    | Return or Space       | Enter or Space       |
| In comment mode: move to the next thing you can comment on            | Tab                   | Tab                  |
| In comment mode: comment on it                                        | Return                | Enter                |
| Post a comment or a reply                                             | Return, or Cmd+Return | Enter, or Ctrl+Enter |
| Save an edit to a posted comment                                      | Cmd+Return            | Ctrl+Enter           |
| Close the comment box, then leave comment mode                        | Escape                | Escape               |
| Open a comment from its marker                                        | Return or Space       | Enter or Space       |

---

## Keys for each template

- Claude Docs: see **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645-get-started-with-claude-docs#h_3762015b90)**, and the full list in **[Claude Docs keyboard shortcuts](https://support.claude.com/en/articles/17458093)**.

- Claude Slides: see **[What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them#h_11975db891)**

- Claude Design: see **[Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design#h_f646e56e6f)**.

- Design systems: see **[Set up your design system in Claude Design](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design#h_3a2152de27)**.

---

## Known limitations

One thing to be aware of in any artifact:

- **Web page artifacts:** If an artifact that Claude wrote as a web page has no links or buttons, Tab skips it and the arrow keys don't scroll it.

If something doesn't work with your keyboard or screen reader, we'd like to hear about it. Learn more about **[how to get support](https://support.claude.com/en/articles/9015913)**.
---

SOURCE: https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app

# Install an artifact as an app

You can install an artifact that Claude makes for you as an app on your Mac, Windows, or Linux computer. It gets its own window and icon, opens like any other app, and can even interact with the operating system the way any other app might. It enables users to build and share custom apps. This article explains how to build, install, open, and uninstall apps, and how their permissions work.

Installing artifacts as apps is rolling out in beta on Free, Pro, Max, Ultra, Team, and Enterprise plans. You need Claude for Mac or Claude for Windows, version 6.28899.0 or later. On Linux, you need version 18.19841.1 or later.

On Team plans, it's on by default, but the highest permission tier, full access to the computer, is off by default until an admin enables it. On Enterprise plans, the entire feature is off until an owner turns it on in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans)**.

## How it works

An installed app shows your artifact in a window of its own. It's still the same artifact: when you or another editor changes it, the app changes too. To open an app, you need to be online and signed in to Claude Desktop.

An app can use Claude and your connectors the same way the artifact does. In addition, when you explicitly allow it, installed artifacts can interact with the operating system. This lets them run programs, read files, send notifications, or add macOS menu bar items, depending on what you allow. Learn more about **[artifacts and how to use them](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)**.

**Note:** "Add to Dock," "Add browser shortcut," and "Add to Home Screen" in your browser only add a shortcut. They don't have the desktop features described here.

## Build an app

Describe the app you want in a chat. For example:

- "Make a Pomodoro timer that lives in my menu bar."

- "Make a small Mac app that reminds me to stretch every hour."

- "Make a Windows app that renames the photos in a folder by date."

## Install an app

To install an artifact as an app:

1. Open the artifact in the main Claude Desktop window.

2. Open the artifact's title menu, or right-click the artifact.

3. Select "Install as app." If you don't see it, look under **Details**.

4. Select "Install" to confirm.

Artifacts can also build their own install button, if asked to do so. Claude asks you to confirm installation no matter which path you take.

If you don't see "Install as app," update Claude Desktop. On macOS, go to **Claude > Check for Updates**. On Windows, go to **Help > Check for Updates** under the menu button (☰). On Team and Enterprise plans, ask an owner if it's turned on. Some kinds of artifacts can't be installed. See **Current limitations** below.

## Open an app

To open an installed app:

- **macOS:** Open it from the **Claude Apps** folder inside the Applications folder in your home folder. To keep one in the Dock, right-click its icon and select **Options > Keep in Dock**. You can also find your apps in macOS Spotlight and the Apps launcher.

- **Windows:** Open it from the Start menu (**Claude Apps** folder) or from the shortcut on your desktop.

- **In Claude Desktop:** Select "Open installed app" on the artifact, or go to **File > Apps**, select the app, and select "Open." On Windows, **File** is under the menu button (☰).

An app with a menu bar item or system tray icon keeps running after you close its window. To stop it on macOS, quit it from the Dock, or press Cmd+Q while it's the active app. On Windows, select "Exit" in its tray icon's menu.

## Permissions

An app has to ask before it uses any of these features. You answer each request with "Allow" or "Don't allow."

| **Permission**                                      | **What the app can do**                                                                                                                                           |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Notifications                                       | Show notifications while you use other apps                                                                                                                       |
| Keyboard shortcuts                                  | Respond to key combinations while you use other apps                                                                                                              |
| Float over other windows                            | Draw content above other windows, and read where the mouse cursor is on your screens                                                                              |
| Menu bar item (macOS) or system tray icon (Windows) | Show an item there while the app is open                                                                                                                          |
| Full access to this computer                        | Run programs and read, change, or delete your files without asking each time. Also covers the permissions above, unless you or your organization turned them off. |

An "Allow" covers one version of the app. After any update, including your own edits, Claude asks again. A "Don't allow" stays until you change it. If an app loads code from another site, that code can change without a new request.

If an app comes from outside your organization, or Claude can't tell who made it, the request shows a warning.

### Full access

**Warning:** An app with full access can run any program and read, change, or delete your files. Only allow it if you trust everyone who wrote the app. Anthropic doesn't review apps before you install them.

- Claude generally doesn't allow apps to request full access if someone outside your organization wrote part of the app or Claude can't confirm who made it.

- On Free, Pro, Max, and Ultra plans, "outside your organization" means any user other than you.

### Change or take back a permission

To change or take back a permission:

- **macOS:** With the app open, click the app's name in the menu bar and select "Permissions."

- **Windows:** Right-click the app's title bar (or press Alt+Space) and select "Permissions."

- **In Claude Desktop:** While the app is open, go to **File > Apps**, select the app, and select "Permissions."

Turning off full access can reload or close the app, so save your work first. It stops the programs the app started, except any that separated themselves from the app. It doesn't undo changes the app already made.

If you lose access to an app, for example because its owner stops sharing it with you, the programs it started stop too. This can take up to about 20 minutes. It can take longer while Claude can't check, such as when it's offline, signed out, or using another organization.

To report an app, select "Report Artifact" in the same menu as "Permissions," if it's available.

## Uninstall an app

To uninstall an app:

1. Go to **File > Apps** in Claude Desktop.

2. Select the app.

3. Select "Uninstall."

On macOS, the app moves to the Trash. On Windows, its shortcuts are removed. If you kept the app in the Dock or pinned it to the taskbar or Start, remove it there too.

Uninstalling removes the permissions you allowed, it doesn't delete the artifact. If the artifact is deleted, taken down, or no longer shared with you, Claude usually offers to uninstall the app when you open it.

## Usage limits

Building an app, and any requests an app makes to Claude, count toward your plan's usage limits. Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**.

## Current limitations

Installing artifacts as apps is in beta. At launch:

- **Platforms:** Apps aren't available on web or mobile.

- **Templates:** Artifacts made from a template, such as Docs, Slides, or Sheets, can't be installed. Neither can legacy artifacts or live artifacts from Claude Cowork.

- **HIPAA:** Apps aren't available to organizations with HIPAA-ready configurations.

- **Education:** Full access isn't available in Claude for Teachers or to K-12 organizations. Installing apps may also be off or unavailable.

- **Zero data retention (ZDR):** In organizations with zero data retention for Claude Code, you can install apps once an owner turns on **Artifacts** and **Install as app**. These apps aren't covered by zero data retention.

- **Computer use:** On macOS, Claude can see an installed app when it uses your computer, but can't click or type in it.
---

SOURCE: https://support.claude.com/en/articles/18944521-use-explore-to-find-and-make-your-own-artifacts

# Use Explore to find and make your own artifacts

This article explains how to use Explore to get ideas from artifacts that people made with Claude, make your own versions of them, and share your work with others in your organization.

Explore is in beta on the web, Claude Desktop, and the latest versions of Claude for iOS and Android, where it's in the Artifacts tab. It isn't available for HIPAA-ready organizations. In some regions, it's limited or unavailable. On the web, anyone can browse the Everyone collection, with or without signing in. On Team and Enterprise plans, you can also browse your organization's artifacts if Explore is turned on.

---

## What is Explore?

Explore is a page of **[artifacts](https://claude.com/features/artifacts)** people made with Claude. You can open, use, and make those artifacts your own. What you see in Explore depends on your plan and settings:

- **Everyone:** A small collection that Anthropic picked. Artifacts by people at Anthropic may say "Created by Anthropic staff." Adding an artifact to your Claude profile doesn't put it here, but we may feature it. If we do, people who select it may also see other artifacts from your public profile.

- **Your org:** Artifacts shared with "Show on Explore" on, plus ones your organization featured. Your org is available on Team and Enterprise plans.

If you have both Everyone and Your org, use the tabs at the top to switch between them. The Your org tab shows your organization's name. On Team and Enterprise plans, Explore doesn't change who can open an artifact.

### What you see in Your org

Featured artifacts come first. You may also see Claude's picks for you, work from people you work with, and what's trending or most viewed.

Claude creates labels based on what's on Explore in your organization. Most artifacts get a category, a department, and up to one label. Select a label in an artifact's preview to see others like it. Owners, Primary Owners, and Admins can remove a label for everyone, and you can remove one from your own artifact in **Edit details**. Some organizations don't get labels.

---

## Browse Explore

**Important:** Other people make these artifacts, and Anthropic doesn't verify them. Make sure you trust one before you enter information or connect apps to your version.

To find and open an artifact:

1. Select "Explore" in the sidebar or under **More**, or go to **[claude.ai/explore](https://claude.ai/explore)**.

2. In **Your org**, use search and filters at the top, or scroll to Browse.

3. Select an artifact to preview it. In **Your org**, select "Open" to use it.

Some artifacts may play before you select them. To stop this, select "Pause."

In Your org, you can also:

- **Search:** Select "Search" at the top, then type what you're looking for. Search looks at titles, descriptions, and categories, not what's inside an artifact. You can also find many of them with Cmd+K on Mac or Ctrl+K on Windows.

- **Filter and sort:** Select the filters icon at the top, then choose labels (up to five at once), a category, connectors, or document types. The filters you see depend on your organization. To sort by Trending, Most viewed, or Newest, scroll to Browse.

- **Pin an artifact:** Open the artifact's three-dot menu and select "Pin to sidebar." Only you can see your pins.

- **Share a link:** Open the artifact's three-dot menu and select "Copy link."

**Note:** When you open an artifact from your organization, its owner and editors in your organization may see that you opened it. Coworkers who have it open may also see that you're viewing it. Your organization's Owner or Primary Owner can turn this off with the **Viewer activity** setting.

To show you like a public artifact, select it, then select the heart in the preview. Select it again to undo the action. Some organizations can't use hearts.

### If you don't see Explore

Explore is on by default for Team plans and off by default for Enterprise plans. If you don't see it, ask an owner to turn it on in **Organization settings**. Your region, role, or organization's settings may not support it. Owners can learn more in **[Manage Explore on Team and Enterprise plans](https://support.claude.com/en/articles/18944548)**.

If Your org is empty, Explore may open on Everyone.

### What doesn't work in public artifacts

On Everyone, you can't use connected apps, download files, use live features, save changes, or comment. If you're signed in, you can see saved information in most artifacts but can't change it. Some let you use Claude, too. You'll be asked first, and it counts toward your Claude usage. To use what your plan includes, make your own version. Before a link opens another site, you may see its full address so you can check it.

For example, if you sign in and open a public task tracker, you can see the saved tasks but you can't add, check off, or delete any, even if the buttons look like they work. If you try in the preview, you may see "Changes aren't saved here." If you make your own version, it starts with no tasks and saves the ones you add.

### Saved data in Your org

In Your org, everyone who opens an artifact uses the same shared data. Who can change the saved data depends on the access set in Share:

- People with Contributor access and higher can usually change it, and coworkers see the change.

- Viewers and Commenters can see it but can't change it.

- If the artifact is shared with "Anyone with the link," everyone in your organization can usually change it.

You can make changes in the preview or on the artifact's page. To try an artifact without changing what others see, make your own version.

### If you browse without signing in

You can open public artifacts without a Claude account, but you can't see saved information, use Claude or connected apps, or use live features, like shared cursors or multiplayer. Sign in to make your own version.

---

## Claude's picks for you

On Team and Enterprise plans, Claude may pick artifacts for you in Your org. They show under "Claude picked for you." They may show a short reason, like "Trending" or "Fits your work." You may also see sections that start with "Because you worked on." Your coworkers don't see your picks.

Picks refresh about once a day when you visit. Each refresh counts toward your Claude usage. Select "Uses Claude" next to your picks to see how they work. If you reach your usage limit, your picks won't update until it resets. Automatic refreshes don't use usage credits unless your organization is on usage-based billing.

### Rate a pick

- **Thumbs up:** Similar artifacts may rank higher on your next visit.

- **Thumbs down:** Hides that artifact from your picks. Select "Undo" in the message that appears to bring it back. If your organization allows ratings, select "Say why" to give a reason.

**Note:** Your ratings are saved in the browser you're using, so a pick you hid may show in another browser. If your organization allows ratings, your ratings and reasons may also go to Anthropic.

### Turn off Claude's picks

To turn off Claude's picks in Your org:

1. Select your photo at the top. If you don't see your photo, select the three dots instead.

2. Click "Turn off Claude picks."

This applies to your account on every browser. You'll still see picks that don't use Claude, under "Picked for you."

To turn Claude's picks back on:

1. Select "Turn on Claude picks" in the same menu.

2. If they're still off in another browser, turn them on in that browser too.

### What Claude uses to pick

Claude uses the titles, descriptions, Claude's short summaries, types, and view counts of artifacts on Explore, plus your role, your interests, and the artifacts you open and share. The order may also reflect labels, whose artifacts you open, who shares with you, and who opens your artifacts. On Enterprise plans, it may use your groups and what coworkers open, including people in your role. A section's heading or a pick's reason may mention something you've worked on, like "Because you worked on onboarding."

If you have memory on, Claude may also use what it remembers about your work, unless memory is set to save sensitive topics or your organization has a custom retention period. Claude's picks don't read your chats, projects, or unshared artifacts directly, but memory can include details from your chats.

Picks show only if **Personalized recommendations** is on for your organization. Some organizations don't get Claude's picks, and they may not show until your organization has shared enough artifacts.

---

## Make your own version

Anyone with a Claude account, on any plan, can make their own version of an artifact in Explore. On Team and Enterprise plans, you also need access to create artifacts.

To make your own version of an artifact:

1. Select an artifact on Explore.

2. Select "Make your own." In Your org, open its three-dot menu to find it. On the artifact's page, select "Duplicate" instead.

3. If it's from outside your organization, check who made it and what it uses, then confirm.

4. Select "Chat."

5. Tell Claude what you'd like to change. You don't need to code.

Your version is a private copy of the original's files. The original still belongs to the person who made it.

Not everything can be copied:

- Saved data is copied only from your organization's artifacts, and only what you can see

- Comments aren't copied

- Some uploaded files may not be copied

- Some artifacts can't be copied, like Docs, Sheets, Whiteboards, Data, or Motion from outside your organization

While the original artifact is on Explore or a Claude profile, your version may say "Based on" and link to it.

---

## Show your artifact on Explore

On Team and Enterprise plans, you can choose whether artifacts you share appear on your organization's Explore page:

1. Open the artifact and click "Share."

2. Under **General access**, choose "Anyone at [organization]" or "Anyone with the link."

3. Turn on "Show on Explore." If you don't see it, select "Explore" first.

Artifacts shared with a group show only to that group. Artifacts shared only with certain people or folders don't show, and neither do legacy artifacts. Only the artifact's owners can change "Show on Explore."

**Important:** People in your organization who make their own version get the artifact's files and any saved data they can see. Anyone in your organization with Contributor access or higher can also change the saved data in your artifact. If it's shared with "Anyone with the link," everyone in your organization can change it. Before you show it on Explore, check who has access, and check for customer data, personal details, passwords, and anything you don't have the rights to share.

### How "Show on Explore" works

- It may already be on, depending on your organization's settings. It may be off by default for older artifacts or for your role. To choose several at once, go to **Your org**, select your photo at the top, then select "Manage your artifacts." If you don't see your photo, select the three dots instead.

- If it was off by default, people you shared with can still see the artifact in their Artifacts lists.

- If you turn it off yourself, the artifact also leaves other people's Artifacts lists, unless they pinned it. Others need the link to find it. You can also open its three-dot menu in Your org and select "Remove from Explore."

- If you see "Your admin removed this from Explore," you can't turn it back on.

- To change the title, description, or picture people see, open the artifact's three-dot menu in Your org and select "Edit details." For public or pinned artifacts, select "Open Share" to make changes there. Not all artifacts or organizations have these options.

### If someone features, adds, or removes your artifact

Owners, Admins, and people they give permission to (or groups, on Enterprise plans) can feature an artifact shared with your whole organization or by public link, even if you didn't add it to Explore. Owners can also add your artifact to Explore without featuring it. You aren't asked or notified, but you can turn off "Show on Explore" to take yours down.

They can't feature it if someone turned off "Show on Explore" for it, or if it was edited or copied from outside your organization.

Owners and Admins can also remove artifacts from Explore.

### Who sees your artifacts and profile

Your organization's artifacts don't appear on Explore or on Claude profiles for people outside your organization. However, someone outside your organization who's invited as an Editor, or anyone signed in if an artifact is shared by public link, can make their own copy and add that copy to their Claude profile. Within your organization:

- If you show an artifact on Explore, you get a page in Your org with your name, photo, those artifacts, and view and reuse counts. It may also show achievements, like "Top 10 most viewed," which you can hide by opening your achievements and selecting "Hide from your profile."

- If you have a username, coworkers may see it, even if your Claude profile is private.

- If your profile is public, the page may also show your bio, links, and a switch to that profile.

**Organization settings** don't make your profile public or private, because it belongs to your own account. Learn more about **[Claude profiles and usernames](https://support.claude.com/en/articles/18519800)**.

Profiles are available on Pro, Max, and Ultra plans.

### Search engines

We ask search engines not to list Claude profiles, or the artifacts shown on Explore and on profiles, on claude.ai. Anyone with a public link can still open and share it.

---

## Report an artifact on Explore

Artifacts featured on Explore must follow our Usage Policy. Spam and abusive content aren't allowed. During the beta, we choose which artifacts appear on Everyone. Artifacts added to Claude profiles go through a safety and policy check first. We don't curate Your org.

To report an artifact:

1. On Everyone, select the artifact to open its preview. In Your org or on a profile, open the artifact's three-dot menu.

2. Select "Report."

3. Choose a reason. Some reasons, like copyright or trademark, open a form.

If you can't open the artifact, use the **[reporting form](https://claude.com/form/anthropic-content-reporting)**. We may remove artifacts that break our policies. Learn more about **[reporting and removing content](https://support.claude.com/en/articles/10684638)**.
---

SOURCE: https://support.claude.com/en/articles/9547008-share-artifacts

# Share artifacts

This article explains how to share an artifact, who can open it, and what people see when they do. It covers every plan and every place you make artifacts: in a chat, from a template, and in Claude Code.

Artifacts start private to you, and nothing is shared until you share it. You can't share home screen widgets (beta).

| **Sharing option**                                                 | **Free** | **Pro** | **Max** | **Ultra** | **Team** | **Enterprise** |
| ------------------------------------------------------------------ | -------- | ------- | ------- | --------- | -------- | -------------- |
| Share with anyone who has the link                                 | ✅\*      | ✅       | ✅       | ✅         | ✅        | ✅              |
| Share with everyone, or with specific people, in your organization |          |         |         |           | ✅        | ✅              |
| Share with groups                                                  |          |         |         |           |          | ✅              |
| Invite specific people by email (beta)                             |          | ✅       | ✅       | ✅         | ✅        | ✅              |
| Publish a legacy artifact (made in a chat)                         | ✅        | ✅       | ✅       | ✅         |          |                |
| Share a legacy artifact with "Share & copy link"                   |          |         |         |           | ✅        | ✅              |

*For docs, slides, and sheets. Your account must be at least 30 days old.

On Team and Enterprise plans, an owner decides whether users can share artifacts outside your organization. On Team plans, email invitations outside your organization start on. External sharing starts off, unless you created your Team by upgrading a Pro, Max, or Ultra account in place. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans#h_fd0c095985)**.

**Note:** Live artifacts, which are Cowork artifacts made before August 19, 2026, have their own sharing rules. Learn more about **[using live artifacts in Claude Cowork](https://support.claude.com/en/articles/14729249)**.

Legacy artifacts show "Publish" or "Share & copy link" instead of "Share." To share those, see **[Publish or share a legacy artifact](#h_a5750b9176)**.

---

## Share an artifact

1. Open the artifact and click "Share."

2. On Team and Enterprise plans, add people from your organization, and choose each one's access level. Enterprise plans can also add groups.

3. Under the list of people, open the menu that shows who can open the artifact (such as "Only you"), and choose who else can open it.

4. Copy the link and send it.

**Note:** You can't change sharing settings in Claude for iOS or Claude for Android. Use Claude on the web or Claude Desktop.

### Choose who has access

- **Free plan:** "Only people invited" or "Anyone with the link," for docs, slides, and sheets. The menu reads "Only you" until you share the artifact.

- **Pro, Max, and Ultra plans:** "Only people invited" or "Anyone with the link." The menu reads "Only you" until you share the artifact. To give specific people access, invite them by email.

- **Team and Enterprise plans:** "Only people invited," "Anyone at [your organization's name]," or "Anyone with the link." "Only you" shows when you haven't added anyone. "Anyone with the link" is available only when External sharing is on or an Owner has allowed that artifact individually. If it's grayed out, ask an Owner or Primary Owner. If your organization has a HIPAA-ready configuration, Owners and Primary Owners can't turn this on.

### Choose an access level

| **Access**                                       | **What people can do**                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Viewer**                                       | Open the artifact and read its comments. On most artifacts, people in your organization can also download any files the artifact offers. People can also export most docs you share with them as Word, PDF, Markdown, HTML, or plain text. That includes people you invite from outside your organization. |
| **Commenter**                                    | Everything in **Viewer**, plus add comments and download any files the artifact offers.                                                                                                                                                                                                                    |
| **Contributor** (Team and Enterprise plans only) | Change the artifact's data, but not the artifact itself. Available only for artifacts that store shared data.                                                                                                                                                                                              |
| **Editor**                                       | Everything in **Commenter**, plus make changes.                                                                                                                                                                                                                                                            |

On Team and Enterprise plans, if an artifact allows Contributors to upload files and is shared with "Anyone with the link," almost anyone signed in to your organization who has the link can upload, including people you added as Viewer or Commenter. People outside your organization can't upload as Contributors or open files that Contributors upload.

## Invite people by email

Available in beta on Pro, Max, Ultra, Team, and Enterprise plans.

You can invite specific people by email to access an artifact. They sign in to Claude and open the artifact with the access you give them. Unlike "Anyone with the link," each invitation can be accepted by only one person.

**Important:** Anyone with the link in an invitation email can accept it with their own Claude account, including someone it's forwarded to. If your organization only allows invitations within your parent organization, only people in that parent organization can accept.

### Before you invite someone

- **Who can invite:** The artifact's owner. On Team and Enterprise plans, anyone who can edit the artifact can also invite people, including people invited from outside your organization. The owner is notified when someone else invites a person or changes an invited person's access.

- **Team and Enterprise plans:** **Email invitations outside your organization** needs to be on in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. It's on by default on Team plans and off on Enterprise plans. If you don't see the option, ask an Owner or Primary Owner. On Enterprise plans, an Owner can turn on **Email invitations within your parent organization** instead, to allow invitations only to colleagues in your company's other organizations. If your organization has a HIPAA-ready configuration, Owners and Primary Owners can't turn on either setting.

- **The invitee needs a Claude account.** They can accept with their existing Claude account, even if it uses a different email address. Claude doesn't tell you whether or not they have an account.

- **Some artifacts can't be shared this way.** The "Share" menu tells you when this applies:

  - Artifacts that connect to other websites

  - Artifacts with an uploaded file that's still being checked or didn't pass the check

### Send an invitation

1. Open the artifact and click "Share."

2. In the field at the top of the **Share** menu (**Add people**, or **Invite people by email** on Pro, Max, and Ultra plans), type the person's email address.

3. Select the **Invite** option that shows their address.

4. Under **Their access**, choose "Viewer," "Commenter," or "Editor."

5. Click "Invite."

On Team and Enterprise plans, if you type the address of someone in your organization, they're added to the artifact directly instead of getting an invitation.

### Invite a colleague in another organization

Available in beta on Enterprise plans.

If your company has more than one organization under the same parent organization, an Owner can let you invite colleagues in the others, even when **Email invitations outside your organization** is off. If the steps here don't work, ask your admin whether **Email invitations within your parent organization** is on.

Follow the steps in **[Send an invitation](#h_1fe690a184)**, with two differences:

- **Type the full address.** Colleagues in other organizations aren't suggested as you type. Use their work email address, at a domain your company has verified.

- **Check the label.** When only this setting allows invitations, the **Invite** option reads "Within your parent organization" for an address at a domain your company has verified. Any other address is refused: "Your organization only allows inviting people with an email address at your company. Check the address, or ask your admin."

**What your colleague does**

They follow **[Open an artifact you were invited to](#h_d1cba1a299)**, signed in with an email address at a domain your company has verified. They also need to be signed in to an organization under the same parent organization. If they belong to more than one organization, or also have a personal account, they switch to the right one first. Otherwise they see "This invitation isn't available" or "Page not found."

Your colleague counts as someone invited from outside your organization in every other way, including the limit of 50 people per artifact. At any access level, they can duplicate most artifacts into their own organization, and removing their access doesn't remove that copy. See **[What people you invite can do](#h_13ad8c9c2c)**. To comment, edit, or open a doc or sheet, they need **Artifacts** turned on in their own organization.

### What people you invite can do

People you invite from outside your organization with "Editor" access can invite others, the same as people in your organization who can edit the artifact. The artifact’s owner is notified when someone else invites a person or changes an invited person's access. Parts of the artifact that use Claude may not work for them, and parts that use your connectors don't. Docs and sheets are different: people you invite to a doc or sheet can ask their own Claude to work on it, within the access you gave them. Learn more about **[how people you invite can use Claude in a doc](https://support.claude.com/en/articles/16923645)**. People with "Editor" access can't delete the artifact, and they can upload only images and videos to it.

People you invite with “Commenter” or "Editor" access can comment, but they can't mention people, and they don’t get email notifications about comments. They can’t ask Claude in a comment, except in a doc, where people with "Editor" access can. They can't comment on a sheet, or on any artifact that's also shared with "Anyone with the link."

### Manage people you've invited

In the artifact's **Share** menu, people you've invited appear under **Guests** on Team and Enterprise plans. On Pro, Max, and Ultra plans, they're usually listed right after you. Invitations that haven't been accepted yet appear under **Pending invites**. To see when one expires, point at it or move to it with the keyboard. In the same menu, you can change someone's access or remove them. Removing someone takes away their access right away.

People don't need a Claude account to get an invitation email. If someone didn't get one, they may have unsubscribed, an earlier email to their address may have bounced, or a daily sending limit may have been reached.

### When access changes

- **Pending invitations expire after 30 days.** Accepted invitations don't expire.

- **If you change who can open the artifact to "Only people invited":** People you invited keep their access until you remove them.

- **If you delete the artifact:** Everyone you invited loses access.

- **If the person who sent an invitation leaves your organization or loses edit access:** Their pending invitations stop working. People who already accepted keep access until someone removes them.

- **If an owner turns off email invitations:** People you invited can't open the artifact until the setting is turned back on. Accepted invitations aren't deleted, and pending ones still expire 30 days after they were sent. Colleagues you invited at a domain your company has verified keep access while they're signed in to another organization under your parent organization and **Email invitations within your parent organization** is on.

### Limits

- You can invite up to 50 people from outside your organization per artifact, counting pending and accepted invitations.

- Invitation emails are in English.

---

## Who can open a shared artifact

- **Who needs a Claude account:** To open an artifact shared with them or with your organization, people sign in to Claude. Most artifacts shared with "Anyone with the link" open without a Claude account or sign-in. Most docs created after 4 PM PT on December 14, 2026 do too. Older docs and all sheets open only for people signed in to Claude. Anyone with the link can only view a doc or sheet, and people who aren't signed in won't see comments, charts, diagrams, or some other parts. Some other artifacts show part or all of their content only after the visitor signs in. Legacy artifacts have their own rules, described in **[Publish or share a legacy artifact](#h_a5750b9176)**.

- **Everyone in your organization:** Only people signed in to your organization can open it.

- **Anyone with the link:** Anyone who has the link can open it, including people outside your organization and, for most artifacts shared this way, people who aren't signed in to Claude. On Team and Enterprise plans, if an owner turns off **External sharing**, these links stop working until it's turned back on, unless an owner has allowed that artifact individually.

### Artifacts that can't be shared outside your organization

- **By link:** Artifacts that connect to other websites, and artifacts with an uploaded file that's still being checked or didn't pass the check, can't use "Anyone with the link."

- **By email invitation:** See the list in **[Before you invite someone](#h_4abce57435)**.

### What people see when they open your artifact

- **Viewers use their own access.** An **[artifact that pulls from connected apps](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them#h_1a161da210)** uses the viewer's connections, not yours. If a viewer can't access a data source, that part of the artifact shows an error instead of your data. The exception is a Claude Data dashboard shared with live sharing, which shows people in your organization results from your connection. Learn more in **[Get started with Claude Data](https://support.claude.com/en/articles/17454700)**[.](https://support.claude.com/en/articles/17454700)

- **Stored information can be shared.** Some artifacts save information that everyone who opens them can see, like items in a shared tracker. Before you enter sensitive information, check whether the **[artifact uses shared storage](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them#h_135477d2e6)**.

- **People who only have the link see less.** Someone who opens an "Anyone with the link" artifact from outside your organization, or without signing in, sees the artifact, but the parts that use connected apps or Claude don't work for them, and they can't see or add comments. If the artifact saves information, people outside your organization can read it once they sign in to Claude, but they can't change it. People who aren't signed in can't see that information, so an artifact that keeps most of its content there shows them little or nothing until they sign in. On Pro, Max, and Ultra plans, "outside your organization" means anyone other than you.

**Important:** Only open shared artifacts from people you trust. Treat someone else's artifact the way you'd treat a file from an unknown sender.

---

## Stop sharing an artifact

To stop sharing an artifact, open it and click "Shared" (once an artifact is shared, its "Share" button reads "Shared"). Next to "Copy link," open the menu that shows who can open the artifact, and choose "Only people invited." If you haven't invited anyone, it then reads "Only you."

People you've added or invited keep their access until you remove them. To remove someone, open their access level and select "Remove." With a keyboard, press Tab to reach "Remove." Deleting the chat where you made the artifact may not stop sharing it. To be sure, delete the artifact.

On Team and Enterprise plans, owners can also remove outside access to individual artifacts. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans#h_929aa51571)**.

### When an artifact's creator leaves your organization

Artifacts shared with your organization stay shared after their creator leaves. On Enterprise plans, they stay on Explore only if someone turned on "Show on Explore," an owner added them, or they're featured. On Team plans, any that were showing stay on Explore. An owner or Admin can remove them.

To stop sharing an artifact, an Owner or Primary Owner can open **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**, find it by name under **Published artifacts**, and choose "Stop sharing with [organization name]" or "Delete" from its menu.

Legacy artifacts aren't listed there. Only the creator can unshare a legacy artifact, and it can't be transferred. You can add that person back with the same email address so that they can unshare it, or, on Enterprise plans, permanently delete the chat it was made in through the Compliance API.

---

## Open an artifact you were invited to

1. Open the email from Claude (<no-reply-claude@mail.anthropic.com>). It shows the email address of the person who invited you and what access you'll have.

2. Click "View invitation" and sign in to your existing Claude account in a web browser, even if it uses a different email address. If you see "This invitation isn't available," sign in with the address the invitation was sent to.

3. Click "Accept and open," or "Accept with this account" if you're signed in with a different address.

To come back to the artifact later, open the link in the invitation email again or bookmark the artifact. If you were invited to a doc made with Claude Docs or a sheet made with Claude Sheets, you can ask Claude to work on it with you. Click "Start chat" at the top of the doc or sheet (the button reads "Chat" once you've started one). Claude can do some of what your access allows. What it reads becomes part of a chat in your account. For a sheet, the button isn't in Claude Mobile, so open the sheet in a browser.

### Report an invitation you didn't expect

Sign in with the address the invitation was sent to. Then click "Report this invitation" in the email, or "Didn't expect this? Report this invitation" on the invitation page. Reporting declines the invitation and blocks further invitations from that person. They aren't notified.

If you're signed in with a different address, report the invitation from the invitation page. This blocks that person's invitations to the account you're using, but it doesn't decline this one, so it can still be accepted.

---

## Publish or share a legacy artifact

Legacy artifacts show "Publish" (Free, Pro, Max, and Ultra plans) or "Share & copy link" (Team and Enterprise plans) instead of "Share." Use the steps in this section for those artifacts.

### Publish a legacy artifact on Free, Pro, Max, and Ultra plans

1. Open the artifact you want to publish.

2. Click "Publish."

3. Copy the public link and send it.

Publishing adds the artifact to Artifacts or your library (**[claude.ai/artifacts](https://claude.ai/artifacts)**), so you can find it again outside the original chat.

**Who can open a published chat artifact:**

- Anyone with the link can view and use it without a Claude account. They're asked to sign up only for features that use Claude.

- People signed in on Free, Pro, Max, or Ultra plans can also copy and save it. Features that use Claude count toward their own usage limits.

- If you published it before upgrading to Team, its public link keeps working after the upgrade.

### Embed a published chat artifact

After you publish, click "Get embed code" to get code you can paste into another website. In the **Allowed domains** field, enter the websites that can embed your artifact, separated by commas.

### Unpublish a chat artifact

Click "Unpublish" to revoke access to a published artifact.

**Important:** You can't publish an artifact again after you unpublish it. To share it later, you'll need to create a new artifact. Unpublishing also permanently deletes any personal and shared storage data the artifact used.

### Share a chat artifact on Team and Enterprise plans

1. Open the artifact you want to share.

2. Click "Share."

3. Click "Share & copy link."

**Who can open it:**

- Users in your organization, signed in with their Team or Enterprise account.

- People outside your organization can't open a link made with "Share & copy link," even when External sharing is on.

- If the artifact was made in a project, viewers also need access to that project.

**Important:** When you share an artifact made in a chat, viewers also get access to the attachments and files in that chat. Check for sensitive documents before you share.

**To unshare a chat artifact:**

1. Click "Share" in the upper right corner of the artifact.

2. In the **Artifact shared** modal, click "Unshare."

If the person who created a chat artifact leaves your organization, see **When an artifact's creator leaves your organization**.

---

## Learn more

Learn more about **[creating and working with artifacts](https://support.claude.com/en/articles/9487310)**. For organization settings that control sharing, see the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**. For Claude Code, see the **[artifacts documentation on Claude Code Docs](https://code.claude.com/docs/en/artifacts)**.