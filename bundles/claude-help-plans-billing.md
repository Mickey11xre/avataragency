
---

SOURCE: https://support.claude.com/en/articles/10185996-how-to-change-your-pro-plan-from-monthly-to-annual-billing

# How to change your Pro plan from monthly to annual billing

Save on your Pro plan subscription by switching from monthly to annual billing. When you upgrade, any remaining time on your current monthly subscription will be credited to your new annual plan invoice.

## To switch from monthly to annual billing

1. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)**.

2. Click "Adjust plan" next to your Pro subscription details.

3. From **[the upgrade page](https://claude.ai/upgrade)**, select "Get Pro annual plan"

4. Review the annual price on the next screen.

5. Click "Confirm subscription."

## What happens next?

- Your subscription billing period switches from monthly to annual immediately.

- Any unused time from your monthly subscription will be automatically credited to your first annual invoice. You’ll see this credit as a separate line item on your invoice.

- Your next billing date will be set to one year from the date you switch.

- You can cancel your subscription at any time from your billing settings. For more information, see **[Cancel your Pro, Max, or Ultra subscription](https://support.claude.com/en/articles/8325617)**.

Annual prices may change. A change won't affect the year you've already paid for, and we'll tell you at least 30 days before an increase.
---

SOURCE: https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans

# Configure custom data retention controls for Enterprise plans

*This article is about our commercial products, specifically Claude Enterprise. For our consumer products such as Claude Free, Pro, Max, Ultra, and when accounts from those plans use Claude Code, see **[here](https://privacy.claude.com/en/collections/10663362-consumers)**.*

Custom data retention controls allow organizations to manage how long Claude stores conversation, project, and artifact data. This article explains how to set up and manage data retention periods for your organization.

This feature is available to Enterprise plan customers. To set custom retention periods for your organization, you must be an Owner or Primary Owner, or have a custom role with the **Privacy** permission set to "Can manage."

## How data retention works

Data retention is based on the last observed activity:

- **For chats:** The period is measured from the most recent activity in the conversation or in any cloud session Claude started from it. Opening a chat counts as an activity.

- **For projects:** Retention period starts from the time of the most recent action that resets it.

  - These actions reset the retention period:

    - Opening the project or a chat in it

    - Sending a message in an existing chat in the project

    - Creating a new chat in the project

    - Editing the project's knowledge files, instructions, or sharing settings

    - Starting a Claude Cowork session in the cloud from the project, or moving a cloud session into the project (this resets the period once, when the session starts or is moved)

    - Starting a *local* Cowork session in the project, opening it, or sending it a message, in Claude Desktop

    - Connecting or disconnecting a local folder for Cowork

    - Editing the project's knowledge files from a Cowork session

  - These actions don't reset the retention period:

    - Other work in a Cowork session, whether it runs in the cloud or on your computer

  - Project retention always takes precedence over chat retention for chats inside a project. This applies even if you haven’t set a custom project retention period: by default, projects are retained indefinitely, so chats inside projects are not deleted by your chat retention period.

- **For artifacts:** Retention period starts from the last time someone opened or edited the artifact.

- **For most scheduled task runs:** Your chat retention period or your period for all data applies, whichever is shorter, measured from the most recent activity in the run. Opening a run may not count as activity.

The minimum retention period is 30 days, and each month is counted as 30 days. For example, a three-month retention period equals 90 days.

## What gets deleted

When data reaches the end of its retention period:

- **For chats:** All standalone chats (chats not inside a project) will be deleted. Chats inside a project follow the project’s retention period. Moving a chat into a project places it under the project’s retention period; moving a chat out of a project makes it standalone again, and it becomes eligible for deletion under the chat retention period based on its last activity.

- **For projects:** All projects will be deleted, including any chats within those projects. The project retention period also applies to the new version of projects (beta), with some exceptions.

- **For artifacts:** Artifacts are deleted under a retention period that covers artifacts, not with the chat or project they were made in. This includes artifacts Claude creates in chats, with some exceptions. For example, Research reports and artifacts in some older chats are deleted with their chat, along with any link published from them. A retention period that covers artifacts doesn't delete artifacts published with a public link.

- **For scheduled task runs:** Most inactive runs are deleted with their transcripts and the files in their workspace. Almost all files that a run sent you on or after October 21, 2026 are deleted with it. Older files may remain. Deleting a run doesn't usually delete its scheduled task. Runs in a project that isn't on the new version of projects follow your chat retention period or your period for all data, not your project retention period. Anything a run saved to the project stays with the project.

- If your organization has the new unified Claude experience, see “Data retention and deletion” in **[Set up and manage the new unified Claude experience for your Enterprise organization](https://support.claude.com/en/articles/17444462)** for what custom data retention covers there.

## Important considerations

- Deletion happens after the period ends rather than at an exact moment, and deleted data is removed from our back-end systems. As with chat, we may retain content flagged by our trust and safety systems or as required by law.

- By default, data is retained indefinitely unless a custom retention period is set.

- When you shorten a retention period, any data that falls outside the new period is scheduled for permanent deletion as soon as you save. A daily background process removes it, which can take several days for large amounts of data. Don’t rely on this delay to reverse the change.

- Data past its retention period will be permanently deleted and cannot be recovered.

- If your chat is flagged by our automated trust and safety systems as violating our Usage Policy, we retain inputs and outputs as described here: **[How long do you store my organization’s data?](https://privacy.claude.com/en/articles/7996866)**

## Set up data retention

To set custom retention periods:

1. Log in to your Enterprise plan account.

2. Navigate to **[Organization settings > Data and Privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

3. Set your desired retention period (minimum 30 days).

4. Save your changes.

**Important:** Custom retention periods apply to content in chats, projects, artifacts, and most Cowork scheduled task runs. They don't apply to standalone **[Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)**, **[Claude Tag](https://support.claude.com/en/articles/15594475-what-is-claude-tag)**, **[Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview)**, Claude Code routines, or any other feature that runs **[Claude Code in the cloud](https://support.claude.com/en/articles/12618689)**. Cloud sessions Claude starts from a chat are deleted with that chat. A Claude Design project or design system that moves, or has already moved, to Claude becomes an artifact. If your organization has a retention period that covers artifacts (a single period for all data, or the private or shared artifact period if you use separate periods), that artifact can be permanently deleted if nobody opens it for that period. The period starts on the day of the move and restarts when someone opens or edits the artifact.

## Example retention calculation

If a conversation’s last message is at 3PM UTC on March 1, nobody opens it after that, and the retention period is 30 days, the conversation is deleted after March 31.

## Monitor retention-related activities

Most retention-related actions and changes are automatically tracked in **[audit logs](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs)**. You can access these logs to monitor changes to retention settings and data deletion events. Deletions of scheduled task runs under a retention period don't appear in these logs or in the Compliance API's activity feed. A deleted run also leaves the Compliance API's list of sessions.
---

SOURCE: https://support.claude.com/en/articles/10504844-manage-user-feedback-settings-on-team-and-enterprise-plans

# Manage user feedback settings on Team and Enterprise plans

As a Primary Owner or Owner of a Team or Enterprise plan, you can manage the ability for members of your organization to submit feedback to Anthropic via thumbs up / thumbs down.

1. Navigate to **[Organization settings > Data and Privacy](https://claude.ai/admin-settings/data-privacy-controls).**

2. Use the toggle to change the **Rate chats** setting for your organization:



This setting also covers ratings on picks in Explore. When it's off, users can still hide a pick, but their ratings aren't sent to Anthropic.

More information on how Anthropic collects, uses, and stores feedback data can be found in our Privacy Center: **[How long do you store my organization’s data?](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)**
---

SOURCE: https://support.claude.com/en/articles/11049741-what-is-the-max-plan

# What is the Max plan?

This article is about paid Max plans for individual consumers. If you're part of an organization looking to use Claude with your team, refer to **[Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**.

The Max plan is designed for users who collaborate with Claude frequently and need more usage to work on a variety of tasks. In addition to providing higher usage limits than the Pro plan, Max plan subscribers will also receive priority access to our newest features and models.

## Key benefits

- **More usage capacity**: Get five times the Pro plan's usage every five hours and every week.

- **Fewer interruptions**: Stay in flow when it matters most with higher usage limits that allow for deeper, more extensive work with Claude.

- **Priority access**: Be among the first to experience new models, features, and products.

- **Access to Claude Code: [Use Claude Code](https://support.claude.com/en/articles/11145838)** for your terminal-based coding workflows with one unified subscription.

- **Longer, multi-step tasks:** Hand Claude work like reports, spreadsheets, and presentations, and it keeps going in the background. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823)**.

- **Monthly API credits:** Claude Max, Ultra, and Team plans include monthly credits for the Claude API. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

- **Claude profile (beta):** Choose a username and add artifacts you've made to your profile. Public profiles aren't available in all regions. Learn more about **[creating a Claude profile and choosing a username](https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username)**.

**Need more usage?** Learn more about the **[Ultra plan](https://support.claude.com/en/articles/17728952)**.

---

## How much does the Max plan cost?

### Pricing

The Max plan is available for $100 per month.

**Note:** This price is for web subscriptions only. Mobile pricing may vary depending on your app platform.

Price and plans are subject to change at Anthropic's discretion.

### Billing information

- The Max plan is currently available as a monthly subscription only.

- When upgrading from Max to Ultra, your account will be charged on a prorated basis for the remainder of your billing cycle. If you've claimed monthly API credits, you receive prorated credits right away, then the higher amount each billing cycle after that.

- When moving from an annual Pro plan to a Max plan, if the remaining balance on your annual Pro plan is greater than your Max plan price, you will receive a credit to your account for the remaining balance. This credit will be applied to future subscription costs.

  - To receive your credit, the billing address used to purchase your Max plan must be the same as your previous subscription’s billing address.

  - If your billing address has changed, you will need to cancel your Pro subscription and wait for the subscription end date before signing up for a new Max subscription with a new billing address.

  - If you subscribed through Google Play, you're charged the full price of your new plan when you upgrade. The unused value of your previous plan is converted into extra days on your new plan, so your renewal date will land a few days later than a full month.

### How can I get a free or discounted Max plan?

We don't offer standard discounted pricing for individual plans (Pro, Max, and Ultra), but anyone in a supported location can access the free version of Claude by navigating to[**claude.ai**](https://claude.ai/) and signing up using an email address.

We occasionally run limited-time promotions, but we don't have any standing discounts available upon request. These promotional offers are typically announced through our official channels when available. If you're interested in potential future promotions, we recommend following our official social media accounts or signing up for our newsletter to be notified of any special offers. Our Support team cannot issue one-off discounts or coupons.

Eligible nonprofit organizations can get discounted pricing on Team and Enterprise plans. Learn more about **[Claude for Nonprofits](https://claude.com/solutions/nonprofits)**.

**Note:** Eligible nonprofit organizations can get discounted pricing on Team and Enterprise plans. Learn more about[**Claude for Nonprofits**](https://claude.com/solutions/nonprofits).

---

## Does the Max plan have any usage limits?

Yes. The Max plan includes five times the Pro plan's usage every five hours and every week. If you need more usage, learn more about the **[Ultra plan](https://support.claude.com/en/articles/17728952)**.

Max plans have a five-hour limit, a weekly usage limit that applies across all models, and a separate weekly limit for Fable. The weekly limit resets at a fixed time each week that is assigned to your account. Your reset day and time stay the same regardless of when you start using Claude or when your subscription begins, and you receive your full weekly allowance each cycle. You can see your next reset time in **[Settings > Usage](https://claude.ai/new#settings/usage)**.

Additional usage limits may apply to manage capacity and ensure fair access to all users. For example, we may limit your usage in other ways, such as weekly and monthly caps or model and feature usage, at our discretion. We don't guarantee uninterrupted service.

For more information about usage and length limits, refer to **[Understanding usage and length limits](https://support.claude.com/en/articles/11647753-understanding-usage-and-length-limits)**. For guidance on using your Max or Ultra capacity efficiently, we also have **[Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)**.

**Note:** If you have a limit reset, you can use it to reset your five-hour session limit or weekly usage limits back to full. Learn more **[about limit resets](https://support.claude.com/en/articles/17007452)**.
---

SOURCE: https://support.claude.com/en/articles/11049752-how-do-i-sign-up-for-the-max-plan

# How do I sign up for the Max plan?

This article applies to individual consumers signing up for paid Max plans. If you're part of an organization looking to use Claude with your team, refer to **[Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**.

## **Instructions for new users**

1. Visit **[claude.ai](https://claude.ai/)**.

2. Create a new account.

3. During the onboarding process, select the Max plan option.

4. Enter your payment information.

5. Confirm your subscription.
​

## Instructions for existing free users

1. Log in to your Claude account.

2. Go to **[Settings > Billing](https://claude.ai/settings/billing)**.

3. Select "Upgrade to Max."

4. Enter your payment information.

5. Confirm your subscription.
​

## Instructions for existing Pro users

1. Log in to your Claude account.

2. Go to **[Settings > Billing](https://claude.ai/settings/billing)**.

3. Select "Upgrade to Max."

4. Confirm your upgrade.

Your Pro plan is upgraded to Max immediately. Your billing cycle restarts on the day you upgrade: you're charged for a full billing cycle of Max, minus a prorated credit for the unused time left on your Pro plan. Your usage also starts fresh on the Max limits right away, so if you've reached your Pro limit, you can keep using Claude without waiting for your session to reset.

If you're moving from an annual Pro plan to a Max plan and the remaining balance on your annual Pro plan is greater than your Max plan price, you will receive a credit to your account for the remaining balance. This credit will be applied to future subscription costs.

**Note:** If you subscribed through Google Play, upgrades work differently. You're charged the full price of your new plan when you upgrade, and the unused value of your previous plan is converted into extra days on your new plan. Your renewal date will land a few days later than a full month—you keep the value of your remaining time, but you won't see a discounted charge.

## How does subscription renewal work for Max plans?

After subscribing for a Max plan, your subscription will be set to automatically renew at the end of each billing period by default. This ensures uninterrupted access to Max features. However, you have the flexibility to **[cancel your paid plan](https://support.claude.com/en/articles/8325617)** at any time if you choose not to continue.
---

SOURCE: https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan

# How am I billed for my Enterprise plan?

Enterprise plan billing has two parts: a fixed seat fee and separate usage charges. The seat fee covers platform access. Usage is billed on top of that, based on what your team actually consumes. Enterprise plans are billed in USD, whether you're on a self-serve or sales-assisted plan. If your Team plan is billed in another currency, **[contact our Sales team](https://claude.com/contact-sales)** to upgrade.

How billing works depends on whether your organization is on a self-serve or sales-assisted Enterprise plan, and whether you're using the current single Enterprise seat or a legacy seat type. The sections below are organized by plan type—make sure you're reading the section that matches your setup. If you're unsure which plan type you're on, check with the person who set up your Enterprise account or contact your Anthropic account manager. Price and plans are subject to change at Anthropic's discretion.

**Important:** The main sections of this article describe the current Enterprise seat billing model, which applies to all new Enterprise plans.

- If your organization was provisioned before the transition to the single Enterprise seat and you see **Chat** and **Chat + Claude Code** seat types in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**, skip to the **[Chat and Chat + Claude Code seats section](#h_f6aa4f4dd2)**.

- If your organization is on a seat-based plan with **Standard** and **Premium** seats, skip to the **[seat-based plans section](#h_3b87de90bd)**.

- Chat-only seats and Standard/Premium seats are no longer available for new contracts—both legacy plan types are transitioning to the single Enterprise seat at their next renewal.

---

## Seat fees

All usage-based Enterprise plans (self-serve and sales-assisted) use the same seat pricing: **priced per user per month and billed annually**.

The seat fee gives each person access to Claude on web, desktop, and mobile, plus Claude Code and Cowork, but doesn't include any usage. Every token your team consumes is billed separately at standard API rates.

You're charged for the number of seats on your plan at the start of your annual billing cycle. If you add seats during your term, you're charged the prorated amount immediately for the remainder of the year.

**Example:** Your annual plan starts January 1 with 50 seats. You are charged upfront for the seats. On April 1, you add 10 seats. You'll be charged immediately for the remaining months.

**Note:** Seats cannot be removed mid-term on self-serve Enterprise plans. For step-by-step instructions on purchasing, adding, and managing seats, see **[Purchase and manage seats on Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**.

---

## Usage billing and payment methods

On usage-based Enterprise plans, usage is charged separately from your seat fee and is based on actual token consumption at standard API rates. For current per-model pricing, see our **[API pricing page](https://www.anthropic.com/pricing#api)**.

**Important:** If your organization has the US-only inference setting turned on, usage is billed at 1.1x standard API rates for Claude Opus 4.6, Claude Sonnet 4.6, and later models. This applies to both self-serve and sales-assisted plans. Learn more about **[enabling US-only inference for your organization](https://support.claude.com/en/articles/15422948)**.

How and when you're billed for usage depends on your plan type:

### Self-serve Enterprise

**Usage billing**

Usage is purchased **upfront in credits**. Your credits draw down as your team uses Claude and Claude Code. When your credits run out, usage stops until an Owner, Primary Owner, or custom role with the **Billing** permission set to "Can manage" purchases more.

- After setup, Owners, Primary Owners, and custom roles with the **Billing** permission set to "Can manage" can purchase additional credits at any time from **[Organization](https://claude.ai/admin-settings/organization)[settings > Usage](https://claude.ai/admin-settings/usage)**.

- All credits are shared across your organization—any team member can draw from the same pool.

**Note:** If you purchased your Enterprise plan through AWS Marketplace, billing works like sales-assisted plans, except that you pay through AWS. You're billed monthly in arrears based on your organization's consumption rather than purchasing credits upfront.

**Payment methods**

Self-serve Enterprise organizations can pay by credit card, debit card, or ACH bank transfer. Owners, Primary Owners, and custom roles with the **Billing** permission set to "Can manage" can switch between payment methods at any time in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

For details on ACH, including activation timing and auto-reload, see **[What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)**

### Sales-assisted Enterprise

**Usage billing**

Usage is **billed monthly in arrears** based on your organization's actual consumption during each billing period. You'll receive a monthly invoice reflecting usage for that period. If a usage invoice in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)** has "View detail" next to it, click it to see usage by product and model. You can also download it as a PDF or CSV. Speak with your account manager for questions about your usage invoices.

**Payment methods**

On sales-assisted Enterprise plans, invoices aren’t charged automatically to a saved card. Each invoice, including your seat invoice and each monthly usage invoice, is emailed to your organization’s billing contact with a secure payment link. The payment terms are shown on the invoice.

You can pay by bank transfer (ACH or wire) or by credit card. Invoices of $50,000 or more can only be paid by bank transfer. The credit card option won’t appear on the payment page for invoices at or above this amount.

To have future invoices charged automatically to a card, contact your Anthropic account manager, who will arrange it with our billing team. With automatic payment, your card is charged on the invoice date instead of at the end of your payment term. You can’t set this up in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)** because those payment method settings only apply to self-serve Enterprise plans.

**PO number and invoice recipients**

You can change the purchase order (PO) number and invoice recipients in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. You need to be an Owner or Primary Owner, or have a custom role with the **Billing** permission set to "Can manage". Changes apply to invoices issued afterward.

If these details are read-only for you, ask an owner or your Anthropic account manager to change them. Plans billed through AWS Marketplace don't have these settings.

---

## How usage works across your team

Enterprise seats don't come with an individual token allowance. All usage across your organization is billed together at API rates, regardless of who consumed it.

What this looks like in practice depends on your plan type:

### Self-serve Enterprise

Everyone's usage draws from the same credit balance. One person's heavy usage depletes credits faster for everyone, so monitoring and spend limits matter here. When the balance hits zero, usage stops for the whole organization until an Owner purchases more.

### Sales-assisted Enterprise

There's no balance to deplete. Everyone's usage is metered and added to the same monthly invoice. One person's heavy usage doesn't block anyone else — it just increases what shows up on the bill. If you want a ceiling, set spend limits.

---

## Spend limits

Owners, Primary Owners, and custom roles with the **Billing** permission set to "Can manage" can set spend limits to manage your organization's consumption. This applies to both self-serve and sales-assisted plans.

To configure spend limits, navigate to **[Organization](https://claude.ai/admin-settings/organization)[settings > Usage](https://claude.ai/admin-settings/usage)**.

You can set limits at two levels:

- **Organization level:** Maximum spend for all usage across your organization.

- **Individual level:** Maximum spend for a specific user.

These limits work hierarchically, so a user cannot exceed their individual limit or the organization limit, whichever is lower.

On **self-serve plans**, spend limits work alongside your credit balance. If a user hits their individual limit or the organization limit, their usage will stop even if credits remain. Owners can adjust limits at any time.

On **sales-assisted plans**, spend limits prevent usage from continuing past the limit threshold. If a limit is reached, usage stops until the next billing period begins or an owner raises the limit.

**Owners can set limits to "unlimited,"** but consumption will still be billed. You cannot disable billing for usage—usage-based pricing is a core part of the Enterprise plan.

---

## Monitoring usage and spend

You can track your organization's usage and spending in a few places:

### Organization settings > Usage

View month-to-date spending for each member, current spend limit status, and credit balance (self-serve plans).

At the top of this page is a section called **Blocked by a spend limit** with a view of how often members reach their spend limits. **Blocked by a spend limit** is built for usage-based Enterprise plans. Orgs without usage-based seats only see how many members are blocked or near their limit right now.

You'll see three metrics at the top:

- **Blocked right now:** the number of users currently locked out because they've reached a spend limit. Click this to see who they are.

- **Near their limit:** the number of users approaching their spend limit.

- **Member-days lost this month:** total days of blocked usage across your organization this month, compared to the same day last month.

Below this, a chart shows the time at limit per active seat this month, for all members and your power users (top 10% by spend), plotted against prior months with a forecast of where this month is headed. It also calls out which group or limit type accounts for the most time at limit, so you can quickly see where limits are working as intended and where your most engaged users may need more headroom.

You can adjust limits from the same page, including raising a seat type's default or increasing the limits of the members who reached it.

**Note:** If a user’s extra-usage spend limit is set to $0, extra usage is turned off for them entirely. They can appear in the "Blocked right now" count, but their time isn't counted as time lost to a spend limit. The member-days figure and the chart include only members whose limit is above $0 and who reached their limit.

### Monthly invoices

See your organization's usage for the billing period (sales-assisted plans).

### Spend limit notifications

Get alerts when users or your organization approach configured spending thresholds.

---

## What happens when usage stops

If usage stops on your Enterprise plan, here's how Owners, Primary Owners, and custom roles with the **Billing** permission set to "Can manage" can resume:

- **Self-serve plans:** If credits run out or a spend limit is reached, purchase additional credits or raise the spend limit from **[Organization](https://claude.ai/admin-settings/organization)[settings > Usage](https://claude.ai/admin-settings/usage)**.

- **Sales-assisted plans:** If a spend limit is reached, you can raise the limit, or usage will resume at the start of the next billing period. Contact your account manager with questions.

- **AWS Marketplace plans:** If your organization is new, you may not be able to raise or remove the organization spend limit yet. You can still lower it. To request a higher limit, contact support: select your name, then "Help," then "Get help."

---

## Chat and Chat + Claude Code seats

**Important:** Chat and Chat + Claude Code are legacy seat types that are no longer available for new Enterprise contracts. This section only applies to organizations that were provisioned with these seat types before the transition to the single Enterprise seat. If you recently signed a new Enterprise contract, the main sections of this article apply to you—your plan uses the single Enterprise seat.

Some existing usage-based Enterprise organizations currently have two seat types with different pricing. If you see **Chat** and **Chat + Claude Code** seats in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**, this section applies to you.

Seat fees are billed annually. Usage billing works the same way as described in the **[Usage billing section](#h_540cbc3861)** above: separately from seat fees, at API rates, and in arrears on sales-assisted plans.

### Transition to the single Enterprise seat

At your next contract renewal, your plan will automatically transition to the single Enterprise seat model. When that happens, all users—regardless of their current seat type—will move to the **Enterprise seat**. This seat includes Claude Code, Cowork, Chat and more.

If you have questions about your upcoming renewal, reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)**.

---

## Seat-based plans

**Important:** Standard and Premium are legacy seat types that are no longer available for new Enterprise contracts. This section only applies to organizations that were provisioned with these seat types before the transition to usage-based billing. If you recently signed a new Enterprise contract, the main sections of this article apply to you.

Some Enterprise organizations are on older seat-based plans with **Standard** and **Premium** seats. These plans charge a flat monthly fee per seat that includes a usage allowance, which is a different model than the usage-based billing described above.

If you see "Standard" and "Premium" seats in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**, this section applies to you.

On seat-based plans, usage credits are available to allow team members to continue working after reaching their seat's included limits. For details on how usage credits work and how they're billed on your plan, see **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**.

### Transitioning to usage-based Enterprise

At your next contract renewal, your plan will transition to the usage-based single Enterprise seat model described in this article. If you'd like to migrate before your renewal, reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)**.

**Important:** Before you move to the single Enterprise seat, review your organization, group, and individual spend limits in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. After the move, they count all usage, not just usage credits, so a low limit can quickly block your users. To learn more, see **[Claude Enterprise seat type migration guide](https://support.claude.com/en/articles/14128681)**.
---

SOURCE: https://support.claude.com/en/articles/11818288-why-am-i-being-asked-to-verify-my-payment-method

# Why am I being asked to verify my payment method?

The “Verify your payment method” message asks customers in Europe to confirm their card with their bank. It ends on December 31, 2026. If you see it before then, click “Verify now” and follow your bank’s steps.

After that date, your bank may still ask you to confirm a payment. If it does, follow its steps to finish paying. A link in an older verification email may say “already verified”, which doesn’t confirm that your card was verified.

If you’re asked to add a card, you can do that in [Settings > Billing on claude.ai](https://claude.ai/settings/billing), or on the [Billing page in Console](https://platform.claude.com/settings/billing) if you use the API.
---

SOURCE: https://support.claude.com/en/articles/12004354-purchase-and-manage-seats-on-team-plans

# Purchase and manage seats on Team plans

Seat management allows Team plan owners to control their organization's seat allocation, assign users to different seat types, and manage billing. For pricing and billing details, see **[How is my Team plan bill calculated?](https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated)**

**Permissions note:** Only Owners and Primary Owners can purchase seats and access **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. Admins and above can reassign seat types for members in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

For information on adding and removing members from your organization, see **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750)**.

---

## Understanding seat types

Team plans offer two seat types:

| **Seat type** | **What's included**                                 |
| ------------- | --------------------------------------------------- |
| Standard      | Base features, usage limits, and Claude Code access |
| Premium       | Everything in Standard, plus higher usage limits    |

Organizations can mix and match seat types based on team needs. Assign Premium seats to power users who need more capacity, while keeping other team members on Standard seats.

Your plan has a total seat allocation (e.g., 30 Standard seats and 10 Premium seats). Within that allocation, you can assign and reassign users to different seat types as needed.

**Note:** Only Admins and above can see each user’s seat type, shown in the **Tier** column in **[Organization settings > Members](https://claude.ai/admin-settings/member)**. Other users can’t see their own seat type anywhere in Claude. If you need to confirm whether your seat is Standard or Premium, ask an Owner or Admin in your organization.

---

## Who can use a seat

Each seat on a Team plan is assigned to one named individual, and only that person may use it. This means:

- Only the assigned user may sign in to the account. Users can't share login credentials or let others use their account.

- Users can't route their work through another user's account to use that user's remaining usage.

- Unused usage on one seat can't be transferred to another user.

If a user regularly needs more capacity, an owner can move them to a Premium seat or turn on usage credits. Learn more about **[managing usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970)**.

Reassigning a seat is meant for normal team changes, such as a user joining, leaving, or changing roles. It isn't designed for rotating one seat among several active users. There's a weekly limit on how often seats can be reassigned. To help prevent abuse, some organizations have a lower limit.

---

## Purchase new seats

**Important:** If you want to upgrade an existing member from Standard to Premium and already have Premium seats available, you don't need to purchase a new seat. Use the seat tier reassignment in **[Organization settings > Members](https://claude.ai/admin-settings/members)** instead. See **[Upgrade a Standard seat to Premium](#h_e7a7f4f396)** below.

Follow these steps to add seats to your plan's total allocation:

1. Log in with your Owner or Primary Owner account.

2. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

3. Click "Manage" under "Total seats."

4. In the "Seat breakdown" modal, click "Add or change seats."

5. Click the "+" next to the seat type you want to add (Standard or Premium).

6. Click "Next" to review your purchase details and confirm the billing impact.

7. Check the confirmation box before continuing.

8. Click "Confirm & purchase" to complete the transaction.

**Note:** You can also purchase seats while adding a new member. The seat type selector only shows seat types your plan already owns—if all seats of the selected type are assigned, you'll be prompted to purchase one.

---

## Reduce your seat allocation

You can reduce the total number of seats on your Team plan:

1. Log in with your Owner or Primary Owner account.

2. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

3. If needed, remove members or reassign them to free up the seats you want to eliminate.

4. Click “Manage” under **Total seats**.

5. Click “Add or change seats” in the **Seat breakdown** modal.

6. Click the "**-**" next to the seat type you want to reduce.

7. Click “Next” to review the changes.

8. Check the confirmation box and click "Confirm & purchase" to complete the change.

Reducing your organization's seat count takes effect at your next renewal (on the annual renewal date for annual plans). There is no prorated refund at the time you submit this change.

---

## Assign and reassign seat types

You can move users between Standard and Premium seats within your existing allocation.

To reassign a user's seat type:

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member you want to reassign.

3. Click the dropdown under **Tier**.

4. Select "Standard" or "Premium."

Members moved from Premium to Standard will have lower usage limits, and vice versa.

To move several members from Premium to Standard, do not use the per-member **Tier** dropdown. Instead, open **Organization and access**, click "Manage" under **Total seats**, then "Add or change seats," and set the Premium and Standard totals in one submission. You can set Premium below the number of members currently assigned to it: those members are moved onto Standard seats automatically at renewal. The Premium and Standard totals together cannot be lower than your current billable members.

Only one scheduled seat change can be pending at a time. Submitting a new one replaces it. After you add seats or members, check that your scheduled change is still there, and schedule it again if it isn't.

Moving a member from Premium to Standard may take effect right away or at your next renewal (on the annual renewal date for annual plans). If you don't have an available Standard seat, you may be charged for one. There's no prorated refund for the Premium seat. Before your next renewal, check that your Premium seat total is going down, and reduce it if it isn't. Otherwise, you'll keep paying for the empty Premium seat. If you have more Premium members than Premium seats at renewal, the ones who joined most recently move to Standard, even if you chose someone else.

---

## Upgrade a Standard seat to Premium

Upgrading a member from Standard to Premium is a reassignment, not a new purchase. You don't need to buy an additional seat unless your Premium allocation is already full.

**Note:** The **Tier** dropdown only shows seat types your plan already owns. If your plan has zero Premium seats, Premium won't appear as an option yet. First add at least one Premium seat by following the steps in **[Purchase new seats](#h_f05a756e78)** above. If you only add a Premium seat, you may keep paying for the member's Standard seat too, so check both seat totals before you confirm. Once your plan includes a Premium seat, you can select "Premium" from the dropdown.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member assigned to a Standard seat you want to upgrade.

3. Click the dropdown under **Tier**.

4. Select "Premium."

If your plan includes Premium seats but they're all assigned, you'll be prompted to purchase an additional one at this point. The upgrade is prorated based on your billing cycle, and you'll be charged the price difference immediately.

### What if I don't have an available seat?

If your plan includes Premium seats but they're all assigned, reassigning another user to Premium will prompt you to purchase an additional Premium seat. If your plan has no Premium seats at all, see **[Purchase new seats](#h_f05a756e78)** above to add one first.

---

## Swap users between seat types

Selecting **No seat assigned** lets you temporarily remove a user from a seat without removing them from your organization. This is useful when you need to swap people between seat types within your existing allocation.

**Example:** You have five Premium seats, all assigned. You want to move User A (currently on Premium) to Standard, and move User B (currently on Standard) to Premium—without purchasing an additional seat.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find User A and change their seat tier to "No seat assigned." This frees up one Premium seat.

3. Find User B and change their seat tier to "Premium." They now occupy the available Premium seat.

4. Find User A and change their seat tier to "Standard."

**Note:** Members with no seat assigned remain part of your organization but can't use Claude until you reassign them a seat. They do not count toward your organization's seat limit. Pending invitations do count. If "Add member" is unavailable even though seats show as available, revoke pending invitations that won't be accepted, or purchase additional seats.

---

## Seat assignment with JIT or SCIM provisioning

**[Users provisioned via JIT or SCIM](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning-to-manage-user-assignments-on-team-or-enterprise-plans)** are automatically assigned to the highest-available seat type when they're added. Admins and above can manually reassign seat types afterward in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

You can also enable group mappings with JIT or SCIM to provision users directly to a specific seat type.

---

## Understanding billing

- **New seats** are prorated based on your billing cycle and charged immediately.

- **Seat type upgrades** (Standard → Premium) are prorated and charged immediately for the price difference.

- **Removing members** does not trigger an immediate credit or refund. The seat becomes available to assign to another member. To reduce your bill, you'll need to reduce your plan's total seat allocation.

For detailed billing calculations and examples, see **[How is my Team plan bill calculated?](https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated)**
---

SOURCE: https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans

# Manage usage credits for Team and seat-based Enterprise plans

This article explains how Team and seat-based Enterprise plan Owners and Primary Owners can purchase usage credits, allowing members to continue using Claude, Claude Cowork, and Claude Code after reaching usage limits for their assigned seat.

## What are usage credits?

Usage credits allow Team and seat-based Enterprise plan members on Standard and Premium seats to continue working with Claude, Cowork, and Claude Code after reaching their included usage limits. Instead of being blocked upon hitting limits, members can keep working without interruption.

**Important:** Usage credits don't apply to current usage-based Enterprise plans. On those plans, there's no included usage allowance to run out of—all usage is billed at API rates from the first token. For details on how usage and spend limits work on usage-based plans, see **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

---

## How usage credits work

After an organization Owner or Primary Owner configures your account for usage credits, you'll start using them as soon as you reach your seat's usage limit. Your subsequent usage will be billed at standard API pricing rates as you continue working.

Some Team plans also have shared daily and weekly limits on the whole team's total usage. If your team reaches one, you'll continue on usage credits if they're turned on. Otherwise, you'll need to wait until the limit resets, even if you have usage left on your own limits.

**For Team plans:** Owners can pre-purchase usage credits that they can control using spend limits.

**For seat-based Enterprise plans:** Usage credits are billed at the end of each month based on your actual usage during the billing period.

---

## Enable usage credits

### For Team owners

1. Log in to your Team organization as an Owner or Primary Owner.

2. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

3. Toggle on "Turn on usage credits."

4. You'll be prompted to pay for usage credits.

5. Next, you'll see the option to enable auto-reload; choose "Reload when balance reaches" and enter the amount to reload.

6. Set a monthly spend limit to apply organization-wide.

7. Enable usage credits for the entire organization, or for specific users where available.

**Note:** Spend limits for individual members aren't available to every Team organization. If usage credits are on and **Organization settings > Usage** shows **Spend by org member** instead of **Spend limits by user**, they aren't available for yours. Owners and Primary Owners can still set an organization-wide spend limit.

### For seat-based Enterprise owners

1. Log in to your seat-based Enterprise organization as an Owner or Primary Owner.

2. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

3. Toggle on "Enable extra usage" (labeled "Turn on usage credits" on some plans).

4. You'll be prompted to set monthly spend limits for the organization as a whole, by seat tier, or for individual members.

### How can members switch to usage credits once they're enabled?

Once an organization owner has enabled usage credits:

1. Continue using Claude or Claude Code normally.

2. When you reach your usage limit and choose to continue working, your usage credit consumption will be tracked and billed according to your plan type.

---

## Organization-wide spend limits

Owners and Primary Owners of Team and seat-based Enterprise plans can set organization-wide spend limits to ensure predictable costs while providing flexibility for critical work.

**Note:** If you're on an Enterprise plan, you can also set spend limits at the group level. See **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**.

### Spend limits

After navigating to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)** and enabling this feature, Owners can set a monthly spend limit on the entire organization's usage credits. Setting a limit here controls total usage credit spend across your whole organization, regardless of individual or seat limits.

The **Usage and spend limits** section will show the current limit (if any) or **Unlimited**. Clicking on "Adjust limit" opens a modal where you can either input an amount and click "Set spend limit," or click "Set to unlimited" to remove the organization-wide monthly spend limit.

Changes to your organization’s overall spend limit go into effect immediately.

### Seat spend limits for seat-based Enterprise plans

Owners and Primary Owners on **seat-based Enterprise plans only** can set spend limits that apply to all users within a specific seat tier.

Select the "By group" tab to see **Standard seats** and **Premium seats** groups. Click the "..." icon next to the current limit, then "Edit limit." This opens a modal where you can either select "Set dollar amount" and input an amount, or click "Unlimited" to remove the limit for that seat type. Click "Set limit" to save your changes.

If the **When members have more than one limit** setting (previously **Member limit from groups**) under **Spending defaults** is "Lowest limit," a seat spend limit isn't counted for members of a group with an active pooled budget above $0, unless that limit is $0. Those members can spend past the seat limit, up to any other limit that applies to them, such as the pooled budget.

---

## User-level spend limits

Owners and Primary Owners can also set individual monthly spend limits, where available, for each member by finding **Spend limits by user** and clicking the "..." button next to the user, then "Edit limit."

Enter the amount and click "Set limit." Alternatively, selecting "Unlimited" will remove that member's monthly spend limit. Any seat-level or group monthly limits no longer apply to them. Any organization-wide spend limit still applies, as do any pooled group budgets on Enterprise plans.

This allows owners fine control over usage credits, so you can set limits for different members based on their roles or individual needs. Once a user reaches their defined spend limit, this will automatically pause their usage credits until the end of the month. They will need to wait for their usage limits to reset before using Claude again.

Note that the **Spend limits by user** section has a **MTD Spend** column, so you can track members' usage patterns and optimize seat assignments.

**Note:** Spend limits for individual members aren't available to every Team organization. If usage credits are on and **Organization settings > Usage** shows **Spend by org member** instead of **Spend limits by user**, they aren't available for yours. Owners and Primary Owners can still set an organization-wide spend limit.

---

## Usage credit pricing

Usage credits are billed at standard API rates; see our **[pricing page](https://claude.com/pricing#api)** for details.

Price and plans are subject to change at Anthropic's discretion.

---

## Request usage credits for seat-based Enterprise plans

Members of seat-based Enterprise plans will see a "Request usage credits" link upon hitting their included usage limit.

Click this to send a request to organization Admins to either switch you to a Premium seat (if you're currently assigned to a Standard seat) or enable usage credits for your user account. This will change to **Request sent to admin** after clicking it, indicating that you submitted a request for a seat tier increase or usage credits to an organization Admin.

Owners, Primary Owners, and custom roles with the Billing permission set to "Can manage" can review these requests in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. Clicking into "Review requests" will open a modal where each requester is listed, along with their current seat, and the time they asked for more usage. Click "Increase limit" next to each request you want to approve. Owners and Primary Owners will also receive emails about new requests.

### Disable usage credit requests

If you want to prevent users from submitting requests for usage credits, an organization owner can follow these steps:

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Scroll to the bottom of the page and find **Usage credit requests**.

3. Toggle it off.

---

## Frequently asked questions

### Do usage credits expire or get refunded?

Usage credits purchased for Team and seat-based Enterprise plans expire 12 months after purchase, and purchases are non-refundable. See the **[Supplemental Credit Terms](https://www.anthropic.com/legal/credit-terms)** for details. If your organization moves from Team to Enterprise, any unused balance carries over. Learn more about **[migrating your organization from Team to Enterprise](https://support.claude.com/en/articles/13779868)**.

### What happens when I reach my spend limit?

If your account is configured for usage credits and you exceed your set spend limit, your usage credits are paused until the end of the month, or until your limits are adjusted. You can keep using what your seat includes. If you reach your seat's usage limits, you can use Claude, Cowork, and Claude Code again once they reset.

### Why was I able to exceed my spend limit?

It's possible to slightly exceed your defined spend limit. Our system checks if you're within your limit before you're allowed to make a single request or send a message. Once the request is processed, we calculate your token consumption, which means you may bypass your limit with that request. Once this happens, any subsequent requests will be blocked.

### Can usage credits be disabled completely?

Yes, Owners and Primary Owners can choose to disable usage credits for members, which means that members of the organization will be unable to continue working once they reach their usage limits and will need to wait for them to reset. Turning off usage credits doesn't stop services billed to your organization, such as Code Review and Claude Tag. To stop a service's charges, set its spend limit to $0 in the Services section of **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.
---

SOURCE: https://support.claude.com/en/articles/12083917-change-your-team-plan-from-monthly-to-annual-billing

# Change your Team plan from monthly to annual billing

Owners and Primary Owners of Team plans with monthly subscriptions can switch from the monthly plan to an annual plan by following the steps below.

**Important:** If you've scheduled a seat reduction, wait until it takes effect before you switch. Switching to annual billing cancels it, and you'll pay for your current number of seats for the year.

1. Navigate to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)** or **[claude.ai/upgrade](https://claude.ai/upgrade)**.

2. You’ll see a banner confirming your current monthly plan in your Billing settings; click the "Switch to Annual" button.

3. Or from /upgrade, click the "Switch to Annual plan" button.

4. The confirmation screen will display the total cost for your upgrade from monthly to annual billing.

5. Click "Confirm subscription."

6. Your new annual Team plan will start immediately and you will be credited for any unused time on your previous monthly plan.

Annual prices are subject to change at Anthropic's discretion.
---

SOURCE: https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan

# Request a refund for a paid Claude plan

**Important:** Except as expressly provided in our **[Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms)**, where required by law, or in cases of fraud, all payments are non-refundable.

To request a refund for a payment defined as refundable in our Terms of Service, follow these instructions:

1. Log in to your account and click on your initials or name in the lower left corner.

2. Select "Help" from the menu, and then select "Get help."

3. Open the messenger on the right side of the window.

4. Click the "Send us a message" button.

5. Click "Accept," then "Claude Refund Request" from the available options.

6. Select your refund reason from the available options.

7. Follow the prompts to check your refund eligibility.

8. If eligible, continue in the support messenger to cancel and refund your plan.

**Note:** If you’ve claimed monthly API credits on a Max, Ultra, or Team plan, new credits stop when your plan is refunded. Credits you already have stay usable until they expire and can’t be refunded.

---

## Refunds for customers in the European Economic Area (EEA) and the United Kingdom (UK)

In the European Economic Area and the United Kingdom, you may receive a refund within 14 days of purchase. You may find this option available in your **Settings**. Your refunds will be prorated according to your use.

---

## Refunds for usage credits

Usage credit purchases are non-refundable, including when you cancel your subscription or delete your account. Credits you bought directly from us are refunded when you upgrade to a Team plan in place, when you move your personal account to an organization (for example, with **Bring what you can**) or close it with **Start fresh**, or when it closes at a domain claim deadline. Credits you've already used are never refunded.

The exceptions are where local law gives you a refund right for unused credits, and cases of fraud.

If you're eligible, follow the refund request steps at the top of this article. Learn more about **[managing usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409)**.

## What should I do if I can't access the account I'm requesting a refund for?

If you're unable to log in to the account associated with your payment (for example, if you can't access the email account you used to sign up), you'll need to **[contact our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** using another email and 'cc' the email address tied to the account you can't access. Write back to cancel your paid plan and request a refund so our team can assist.
​﻿

## I paid for my plan on Claude for iOS—what's the process for requesting a refund?

If you paid for your plan on **[Claude for iOS](https://support.claude.com/en/collections/9879000-claude-for-ios)**, this means your subscription was purchased through the Apple App Store. Apple processed this payment, so only Apple can review and issue a refund—our Support team can't access or refund App Store charges.

To request a refund from Apple:

1. Sign in at **reportaproblem.apple.com** with the Apple Account you used to purchase your subscription.

2. Tap or click "I'd like to," then choose "Request a refund."

3. Choose the reason for your refund request, then click "Next."

4. Select your Claude subscription, then click "Submit."

Apple will review your request and notify you of their decision. You can check the status of your request any time by returning to reportaproblem.apple.com. Refunds for App Store purchases are granted at Apple's discretion.

**Note:** Requesting a refund doesn't cancel your subscription. To avoid future charges, you'll also need to cancel. For instructions, see **[Cancel your Pro, Max, or Ultra subscription](https://support.claude.com/en/articles/8325617)**.

For more details, see Apple's guide: **[Request a refund for apps or content that you bought from Apple](https://support.apple.com/en-us/118223)**.

## I paid for my plan on Claude for Android—what's the process for requesting a refund?

If you have an active subscription purchased on **[Claude for Android](https://support.claude.com/en/collections/9879004-claude-for-android)**, our Support team will need to check your eligibility before assisting with a refund. When contacting us, provide any relevant details upfront so our team can help with your request.

If you're requesting a refund for an inactive subscription, you'll need to **[contact our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** with the email address associated with your Google Play account or your GPA order number (found on your Google Play receipt, formatted GPA.xxxx-xxxx-xxxx-xxxxx) to further review the charge and refund eligibility.

### I upgraded from Pro, Max, or Ultra to Team—when do I get my refund?

When you upgrade to a Team plan from a Pro, Max, or Ultra plan in place, if you bought it directly from us, your individual subscription is cancelled automatically and you receive a prorated refund for the unused portion of your billing period. You don't need to request it manually. The refund is issued about 24 hours after your Team payment goes through, and depending on your bank, it can take several more business days to appear on your statement. For Google Play purchases, we ask Google Play to cancel your subscription and refund your unused time. Refunds usually take one to two weeks. Check Google Play, and cancel there if your plan is still active. Any unused credits you bought directly from us are refunded.

If you claimed monthly API credits on your Max or Ultra plan, your Max/Ultra link ends. A Team Owner or Primary Owner can claim the team’s credits once the Team plan has been active for seven days.

If you signed up for Pro, Max, or Ultra through the Apple App Store, you can't upgrade to Team in place. **[Cancel your iOS subscription](https://support.claude.com/en/articles/8325617-cancel-your-pro-or-max-subscription#h_54384c9962)** through your Apple ID settings first, then start the Team upgrade. App Store subscription refunds need to be requested through Apple directly, as described above.

For full upgrade details, see **[Get started with the Team plan](https://support.claude.com/en/articles/9267247-get-started-with-the-team-plan#h_830eec632d)**.

## How do I request a refund when I'm disputing the payment?

Our Support team cannot process refunds during pending disputes, as the disputed funds are pulled back immediately. You can choose to either continue working with your bank until the dispute is resolved, or to withdraw the bank dispute, which will allow us to process a refund.
---

SOURCE: https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans

# Manage usage credits for paid Claude plans

This article explains how usage credits work on your paid Claude plan (Pro, Max, or Ultra), allowing you to continue working with Claude after reaching your plan's usage limits by switching to pay-as-you-go pricing.

## What are usage credits?

Usage credits allow individuals subscribed to paid Claude plans (Pro, Max, and Ultra) to continue using Claude after reaching their included usage limits. Most paid plans have a session limit that resets every five hours and a weekly limit. The Ultra plan has a weekly limit, and verified Ultra accounts don't have a five-hour limit (**[learn more](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan#h_ff4fcea367)**). Max and Ultra plans also have a separate weekly limit for Fable. Instead of being blocked when you reach one of your plan's limits, you can switch to consumption-based pricing at standard API rates and continue your work without interruption.

Usage credits are separate from the monthly API credits included with Max and Ultra plans. Monthly API credits don’t apply to usage credits in Claude, Claude Code, or Claude Cowork. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

**Note:** You can buy usage credits and set a spend limit in the Claude mobile apps where in-app purchases are available. Auto-reload is only available on the web.

---

## How usage credits work

When you fully use your plan’s included usage limits (any five-hour session limit, your weekly limit, or your Fable weekly limit on Max and Ultra plans) with usage credits enabled:

- Your requests switch to pay-as-you-go pricing on usage credits and keep working.

- You may briefly still see the notification that you’re approaching your usage limit. Once your next request goes through on usage credits, it changes to “Now using credits.” You haven’t been cut off; your work continues.

- Your subsequent usage will be billed at standard API pricing rates.

- Your usage continues until you reach your monthly spend limit, or your balance runs out with auto-reload off.

- Any session limit resets every five hours and your weekly limits reset once a week, as usual.

**Note:** Usage credits are charged separately from your paid Claude subscription and appear as additional charges on your bill.

---

## Enable usage credits

To enable usage credits on your paid Claude plan:

1. Navigate to[**Settings > Usage**](https://claude.ai/settings/usage) in your Claude account.

2. Locate the **Usage credits** section and click the toggle to enable them.

3. Set up your payment method if not already configured.

4. Configure your spending preferences.

5. Click “Adjust limit” to control costs with a monthly spend limit. You can also select “Set to unlimited” if you prefer no spending restrictions.

6. You’ll then need to purchase credits to cover usage beyond your plan's limits. Click "Buy usage credits," choose the amount you want to purchase, then click "Continue." The expiration date for your purchase is shown before you confirm.

7. You can also enable auto-reload to automatically make a purchase when your balance falls below a threshold you set.

---

## Set spend limits

Control your usage credit spending with:

- **Monthly spending cap:** Set a maximum amount you're willing to spend on usage credits each month.

- **Auto-reload settings:** Automatically purchase additional credits when your balance drops below a threshold.

- **Usage alerts:** Receive notifications when approaching your usage credit limits.

---

## Usage credit pricing

Usage credits are billed at standard API rates; see our **[pricing page](https://claude.com/pricing#api)** for details.

Price and plans are subject to change at Anthropic's discretion.

---

## Expiration and refunds

**Expiration.** Generally, usage credits purchased on or after December 7, 2026 expire 12 months after the purchase date. This applies to one-time purchases, usage bundles, and auto-reload purchases. Any unused credits are removed from your balance when they expire. Credits purchased before December 7, 2026 don't expire.

Expiration dates may vary in certain countries. For more information, see the **[Consumer Credit Terms](https://www.anthropic.com/legal/consumer-credit-terms)**.

Your expiration dates are shown on the **Usage** page in Settings, and we'll email you before your purchased credits expire.

**Refunds.** Usage credit purchases are non-refundable, including if you cancel your subscription or delete your account. Credits you bought directly from us are refunded when you upgrade to Team in place, when you move your personal account to an organization (for example, with **Bring what you can**) or close it with **Start fresh**, or when it closes at a domain claim deadline. Credits you've already used are never refunded. Exceptions apply where local law requires them, or in cases of fraud. Learn more about **[requesting a refund for a paid Claude plan](https://support.claude.com/en/articles/12386328)**.

## Manage your usage credits

### Monitor usage and costs

Track your usage credits through:

- **Usage dashboard:** View real-time consumption in **[Settings > Usage](https://claude.ai/settings/usage)**.

- **Current spending:** Monitor your month-to-date usage credit costs.

- **Usage history:** Review past consumption patterns to optimize future usage.

## Tips for cost-effective usage

To manage usage credit costs while maintaining productivity:

- **Choose efficient models:** Use our most efficient Haiku model, or the most recent Sonnet model for most tasks. These provide excellent performance at lower token costs than Opus models.

- **Use your plan’s included usage first:** If your plan has a session limit, plan intensive work sessions around your five-hour usage windows.

- **Start new conversations:** Begin fresh chats for new topics to minimize the size of your context window.

- **Use projects effectively:** Store frequently referenced documents in project knowledge instead of re-uploading.

- **Set appropriate limits:** Start with conservative spending caps and adjust based on your needs.

---

## How usage credits work with other features

### Claude Code

Usage credits apply to both Claude conversations and Claude Code terminal usage. Your combined usage across both interfaces counts toward your limits.

### Research mode

When using Research mode, usage credits apply once you exceed your plan's included limits. Research sessions may consume tokens more quickly due to multiple searches and comprehensive analysis.

### Projects and files

Documents stored in project files count toward your context when used in conversations. Usage credits apply to all tokens processed, including project content.

---

## Frequently asked questions

### Can I disable usage credits after enabling them?

Yes, you can disable usage credits at any time through **[Settings > Usage](https://claude.ai/settings/usage)**. Once disabled, you'll only have access to your plan's included usage.

### How quickly do my regular usage limits reset?

Most paid plans include two usage limits: a session limit that resets every five hours, and a weekly limit that resets once a week. Verified Ultra accounts don't have a five-hour limit (**[learn more](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan#h_ff4fcea367)**). Max and Ultra plans also have a separate weekly limit for Fable that resets once a week. Usage credits don’t affect the reset timing of any of these limits.

### Can I keep using Claude after I reach my weekly limit?

Yes. With usage credits enabled, once one of your included limits is fully used (any five-hour session limit or one of your weekly limits), your requests switch to pay-as-you-go pricing on usage credits and keep working. Your usage continues until you reach your monthly spend limit or your usage credit balance runs out with auto-reload off.

### I subscribed to a paid Claude plan on the App or Play store; how can I access usage credits?

If you purchased your paid plan through one of the Claude mobile apps, you can buy usage credits and set a spend limit in the app where in-app purchases are available. Auto-reload is only available on the web.

### Can I track usage credits separately from my included usage?

Yes, the usage dashboard clearly distinguishes between your included plan usage limits and any usage credit consumption.

### Will I get a warning before switching to usage credits?

Yes. You’ll see a notification when you’re approaching your session limit or one of your weekly limits. That notification may still be showing at the moment your usage switches to usage credits, so it can look like you’ve been cut off. If usage credits are enabled and you have funds available, your next request goes through on usage credits and the notification changes to “Now using credits.”

### Do usage credits expire?

Yes. Generally, usage credits purchased on or after December 7, 2026 expire 12 months after purchase. Credits purchased before that date don't expire. **[Expiration dates differ](https://www.anthropic.com/legal/consumer-credit-terms)** in certain jurisdictions. You can view expiration dates on the Usage page in Settings, and we'll email you before your purchased credits expire. Learn more in **[Expiration and refunds](#h_3499c80e6a)** above.

### What happens to my usage credits if I cancel my subscription?

Your credits aren't refunded when you cancel. Your balance stays on your account, but usage credits can only be used with an active paid plan.

### What happens to my usage credits if I delete my account?

Any remaining usage credits are forfeited when you delete your account, and they aren't refunded. Credits you bought directly from us are refunded when you upgrade to Team in place, when you move your personal account to an organization (for example, with **Bring what you can**) or close it with **Start fresh**, or when it closes at a domain claim deadline. Use your balance before deleting your account.

### Can I get a refund for usage credits?

Usage credit purchases are non-refundable except where local law requires it, or in cases of fraud. See **[Expiration and refunds](#h_3499c80e6a)** above for details.
---

SOURCE: https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans

# View usage analytics for Team and Enterprise plans

This article explains how to view and export usage analytics for your organization.

Usage analytics are available to Team plan Owners and Primary Owners, and Enterprise plan Owners, Primary Owners, and Admins. Enterprise Admins can view all analytics except Spend.

Usage analytics help you track team activity, feature adoption, and spend directly from your admin dashboard. You can monitor how your organization uses Claude and export detailed reports for your own analysis.

Primary Owners and Owners can access analytics via dedicated Analytics settings by clicking your initials in the lower left corner and selecting **[Analytics](https://claude.ai/analytics/overview)** from the menu. Additionally, the Chat, Claude Code, Claude Design, and Cowork options offer product-specific analytics, and the Surveys option lets you ask users directly about their experience.

---

## Overview

This page includes the following analytics:

### Summary

- Weekly active members

- PRs created in Code

- Sessions in Cowork



### Who’s using Claude?

- Active members and assigned seats

- Groups

- Members

Use the dropdown on the **Active members and assigned seats** chart to filter by product, including Claude Design.



### How are they using Claude?

- Adoption level

- Product stickiness

- Skills (including cost per use and number of uses)

- Connectors (including the number of users, plus counts of read and write actions)

- How agentic is their work? (beta)





### What are the results?

- PRs created

- Designs created

- File operations

- Conversations

- MCP writes

- Estimated time saved



### How much is Claude costing?

**Note:** If you're on a **[seat-based Enterprise plan](https://support.claude.com/en/articles/13393991-purchase-and-manage-seats-on-enterprise-plans#h_6a78e30e26)**, spend reports only appear if your organization has **[enabled usage credits](https://support.claude.com/en/articles/12005970-)**. The spend data covers overage spend only—usage within seat-based allotments isn't included.

This section includes the following analytics:

- Usage limits

- Spend concentration

- Total spend (month-to-date, quarter-to-date, year-to-date, 1 year)—the graph shows your actual spend and list price

- Spend by model (month-to-date, quarter-to-date, year-to-date, 1 year)





**Note:** For a view of how spend limits are affecting your organization, you can also check the **Blocked by a spend limit** section at the top of **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. **Blocked by a spend limit** is built for usage-based Enterprise plans. Orgs without usage-based seats only see how many members are blocked or near their limit right now. Learn more about **[monitoring usage and spend on Enterprise plans](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan#h_ae17ec8236)**.

## Export a spend report

You can export a detailed spend report as a CSV file. The report provides per-user, per-model visibility into token usage and estimated spend within a selected time period, updated daily.

To export spend data:

1. Navigate to **[Settings > Analytics](https://claude.ai/analytics/activity)**.

2. Scroll down to the **How much is Claude costing?** section.

3. Click the "Export spend report" button.

4. Select a time period: MTD, Last Month, Last 90 Days, or Custom.

5. If you select "Custom," choose your start and end dates. You can go back up to 90 days, and the most recent data available is from yesterday.

6. Click "Download."

### What's included in the report?

Each row in the CSV represents a specific person's usage of a specific model, with spend summed across the entire date range selected for the export. The report includes the following fields:

- User's email

- Account UUID

- Product (such as Chat, Claude Code, Cowork, or Office Agents)

  - Office Agents aggregates usage from the Claude add-ins for Excel, PowerPoint, and Word.

- Model and model family

- Request count (`total_requests`)

  - The count of individual API calls made to Claude. Each time an app or user sends a message and gets a response, that counts as a request.

- Prompt tokens (`total_prompt_tokens`)

  - The number of tokens consumed by the input side of each request. This includes system prompts, conversation history, user messages, tool definitions, etc.

- Completion tokens (`total_completion_tokens`)

  - The number of tokens generated by Claude when it responds*,* including extended thinking tokens.

- Net spend (`total_net_spend_usd`)

  - Your usage charges (in USD) after any discounts or negotiated rates, but before any credits are applied.

- Gross spend (`total_gross_spend_usd`)

  - Your cost (in USD) before any discounts or credits.

Analytics chat, the Analytics API, and exported spend reports from the analytics dashboard should closely match your invoice. Spend grouped by project tag may not match. The cost and usage endpoints of the Analytics API export include both discounted price and list price.

**Note:** Some activity previously grouped under Claude Code, including Code Review and security features, now appears as separate line items.

**Important:** Spend data refreshes daily and has a one-day delay. For usage-based Enterprise plans, the export captures your organization's full usage. For seat-based Enterprise plans with usage credits enabled, **the export only reflects spend that exceeds your seat allotment.**

---

## Claude Chat

Navigate to **[Analytics > Claude Chat](https://claude.ai/analytics/usage)** to view usage and activity metrics for your organization. This page includes the following analytics:

### Chats

- Chats per day

- Percentage of users with 1 or more chat

- Total number of chats (1 week, 1 month, 3 months, 1 year)

- Top members by chats

**Note:** These metrics cover classic projects only. Activity in the new version counts toward the product it bills to, without a per-project breakdown in the dashboard.



### Projects

- Projects created per day

- Percentage of users with 1 or more project

- Projects listed with the number of users, conversations, and messages associated with each one.

- Top members by project usage



### Artifacts

- Artifacts created per day

- Percentage of users with 1 or more artifact

- Top 10 users by artifacts generated (month-to-date, quarter-to-date, year-to-date, 1 year)

For views and reuses of artifacts on Explore, owners can see **Explore usage** in **Organization settings > Artifacts**.



---

## Claude Code

Navigate to **[Analytics > Claude Code](https://claude.ai/analytics/claude-code)** to view usage and value metrics for Claude Code across your organization. The page has three tabs.

### Productivity

- PRs with Claude Code

- LOC with Claude Code

- Adoption

- Total PRs per user

- Pull requests / lines of code

- Suggestion accept rate

- Lines of code accepted

- Leaderboard (Pull requests / lines of code) with an option to export users

### Usage

- Users with skills

- Known MCP servers

- Top skills

- Top MCP servers

- Tool usage

- Feature adoption

- Sessions by agent type

Usage data refreshes daily.

### Value

- Estimated productivity lift

- Time recovered (annual)

- Cost per commit

- Cost per PR

- Cost per session

- Top spenders

- Spend concentration

- Automation leverage

- Observed metrics

- Calibrations

Every formula on the Value tab is shown inline, and you can adjust the inputs to match your organization's assumptions.

For contribution metrics, GitHub setup, and per-developer detail, refer to[**Claude Code usage analytics**](https://support.claude.com/en/articles/12157520-claude-code-usage-analytics).

---

## Claude Design

Navigate to **[Analytics > Claude Design](https://claude.ai/analytics/claude-design)** to view usage and activity metrics for Claude Design across your organization. This page includes:

- Daily, weekly, and monthly active users

- An active users chart showing daily and weekly trends (1 week, 1 month, 3 months, 1 year)

Data is shown in UTC and refreshes daily.

**Note:** Claude Design must be enabled for your organization. On Enterprise plans with the Analytics API enabled, Claude Design analytics are also available in the **[Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api#get-access-to-the-claude-enterprise-analytics-api)**. These analytics cover only the standalone version, which closed on December 14, 2026. They don't include designs made in conversations or the **Artifacts** tab.

---

## Cowork

Navigate to **[Analytics > Cowork](https://claude.ai/analytics/cowork)** to view usage and activity metrics for Claude Cowork across your organization. This page includes:

- Cowork sessions per day

- Percentage of users with one or more Cowork sessions

- Daily, weekly, and monthly active Cowork users



**Note:** Cowork analytics are available alongside Chat and Claude Code data in the **[Analytics API](https://platform.claude.com/docs/en/manage-claude/analytics-api)**.

---

## Surveys

Navigate to **[Analytics > Surveys](https://claude.ai/analytics/surveys)** to ask users short, in-product questions about what they're getting out of Claude and review the aggregated answers. Surveys appear to users as a small card in Cowork or chat, and results include response rates, a breakdown by surface and group, and a CSV export per survey. Learn more about **[creating surveys for your organization](https://support.claude.com/en/articles/16764057)**.

---

## View your own usage as a member

If you’re on a usage-based seat on an Enterprise plan, you can go to **[Settings > Usage](https://claude.ai/settings/usage)** in Claude on the web or Claude Desktop to see your own usage. This page shows only your own usage.

Your organization's admins may also see your usage in analytics and spend reports. Seeing your usage doesn’t change your limits, plan, or billing.

**Settings > Usage** shows:

- Your spend this month, any monthly spend limit set for you, and when it resets

- An hourly view of when you used Claude this week and, if you also used Claude last week, how the two weeks compare

- Your share of requests by product and by model this month

- Your skills ranked by estimated spend

- Your daily spend by product

- The devices signed in to your account (you can sign out of other browsers and apps listed there)

Spend this month and daily spend show your usage as it counts toward your spend limit. They aren’t billed amounts and can differ from your organization’s invoice.

**Note:** Recent usage can take a few hours to appear in the hourly view. The "Spend by skill" section shows the current month through yesterday, and its costs are estimates, not what your organization is billed. Spend by skill and daily spend appear only for organizations on usage-based billing. If your organization has turned off **Member analytics**, you won’t see the hourly view or the breakdowns.

**Note:** This view is for usage-based seats. Seat-based users and users in organizations with FERPA or HIPAA protections see a different **Settings > Usage** page.

---

## Turn individual usage analytics on or off

**Note:** The **Member analytics** toggle is available to Enterprise organizations on usage-based billing. It doesn’t appear for Team plan organizations or for seat-based Enterprise organizations.

Owners, Primary Owners, and custom roles with the Billing permission set to "Can manage" can use the Member analytics toggle to control whether members see the hourly view and usage breakdowns in **Settings > Usage**. The setting applies to the whole organization.

To turn individual usage analytics on or off:

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Find the **Member analytics** toggle.

3. Switch it on or off.

When it’s off, users no longer see the hourly view, the comparison with last week, their daily spend, or which products, models, and skills they use. They still see their spend this month, any spend limits, and their signed-in devices.

**Note:** **Member analytics** has been on by default since July 11, 2026. To keep users from seeing these breakdowns, turn the setting off.

---

## Access your analytics data programmatically

If you’re on an Enterprise plan and want to pull analytics data into your own dashboards or reporting tools, the Analytics API gives you programmatic access to the same usage and engagement metrics available in the analytics dashboard. To get started, refer to our **[Analytics API docs](https://platform.claude.com/docs/en/manage-claude/analytics-api)**.

**Important**: Only your organization's Primary Owner can enable the Analytics API and create Analytics API keys, from **[Organization settings > API](https://claude.ai/admin-settings/api-access)**: under **APIs**, turn on Analytics API; under **Keys**, click "+Create key" and select the `read:analytics` scope. Owners and Admins don't see the Analytics API on that page at all. That's expected, not a permissions error—ask your Primary Owner to enable it and create the key.
---

SOURCE: https://support.claude.com/en/articles/12938627-how-to-gift-a-claude-subscription

# How to gift a Claude subscription

**Important:** Gift subscriptions are currently unavailable to purchase. This applies to all accounts, so there’s nothing you need to fix on your end. We don’t have a date to share yet for when purchasing will be available again.

## What's included?

Gift subscriptions purchased when they were available include full access to all features of the selected plan. Refer to the below articles for full details for each plan:

- **[What is the Pro plan?](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)**

- **[What are the Max and Ultra plans?](https://support.claude.com/en/articles/11049741)**

## How to purchase a gift

It's not possible to purchase a gift at this time.

**Important:** Previously purchased gifts will expire 365 days after the purchase date. Recipients cannot redeem multiple gifts at one time or stack redemptions.

## Delivery options

These apply to gift subscriptions purchased while they were still available:

- **Email delivery:** The recipient received the gift directly in their inbox. The email include your personalized message and a redemption button.

- **Shareable link:** You received a link that you could share however you liked—in a card, text message, or in person.

## Good to know

- Recipients redeem gifts on the web at **[claude.ai/gift/redeem](https://claude.ai/gift/redeem)**. For more information, see **[How to redeem a Claude gift subscription](https://support.claude.com/en/articles/12938695-how-to-redeem-a-claude-gift-subscription)**.

- Recipients with active mobile (iOS or Android) subscriptions will need to wait until their mobile subscription ends before redeeming.

- No credit card is required for the recipient to redeem.
---

SOURCE: https://support.claude.com/en/articles/12938695-how-to-redeem-a-claude-gift-subscription

# How to redeem a Claude gift subscription

Someone sent you a Claude gift subscription—here's how to redeem it and start using Claude.

## How to redeem your gift

1. Open the gift email or link you received.

2. Click “Redeem your gift.”

3. Sign in to your Claude account, or create a new account if you don't have one.

4. Confirm redemption.

5. You can also redeem directly at [claude.ai/gift/redeem](https://claude.ai/gift/redeem) and enter your gift code.

**Important:** Your gift will expire 365 days after the purchase date. It’s not possible to redeem multiple gifts at one time or stack redemptions.

## What happens when you redeem

Your experience depends on your current subscription status:

**If you're a new or free user:** Your account is upgraded to the gifted plan immediately. You'll have full access for the duration of the gift.

**If you're a Pro subscriber (web) and receive a Pro gift:** The gift's value is added to your account as credit and applied automatically to your next invoices. Your plan's renewal date doesn't change. If you're on annual billing, the credit is applied to your next annual renewal.

**If you're a Pro subscriber (web) and receive a Max or Ultra gift:** Your gift starts right away and replaces your Pro subscription. Any unused time from your Pro billing cycle is added as account credit, usually within three days. When the gift ends, your Pro plan usually restarts and you're billed for it, less any account credit. Yearly plans are billed for a full year. To stop that, cancel in **Settings > Billing** on claude.ai in a web browser at least 24 hours before the gift ends. You'll keep the gift until its end date.

**If you're a Max or Ultra subscriber (web) and receive a gift for the same tier or a lower one:** The gift's value is added to your account as credit and applied automatically to your next invoices. Your plan's renewal date doesn't change.

**If you're a Max subscriber (web) and receive a higher-tier gift:** Your gift starts right away and replaces your Max subscription. Any unused time from your billing cycle is added as account credit, usually within three days. When the gift ends, your Max plan usually restarts and you're billed for it, less any account credit. Yearly plans are billed for a full year. To stop that, cancel in **Settings > Billing** on claude.ai in a web browser at least 24 hours before the gift ends. You'll keep the gift until its end date.

**If your plan is already set to end:** Any gift starts a new subscription instead of adding credit.

Account credit can also pay for other purchases, such as usage credits, so it may be used before your next subscription invoice. It's based on the gift's price before tax, so where tax applies, it may not cover the full length of the gift.

## Mobile subscribers

If you have an active subscription through the iOS App Store or Google Play Store, you'll need to wait until that subscription ends before you can redeem a gift subscription. Gift subscriptions can only be redeemed on the web. Your gift can still expire while you wait, so make sure your mobile subscription ends before the gift's expiration date.

## Troubleshooting

### I don't see the redemption email

Check your spam or junk folder. If you still can't find it, ask the person who sent the gift to confirm your email address or resend the gift link.

### I'm getting an error when trying to redeem

Make sure you're signed in to Claude on the web (not the mobile app).

### Can I use the gift on a different email address?

The gift can be redeemed by any Claude account, regardless of which email received the gift.
---

SOURCE: https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation

# Understanding your billing address and tax calculation

Your billing address determines how taxes are calculated on your Claude purchases. This address should represent the primary place of business receiving the product.

## How billing addresses work by plan type

### Pro, Max, Ultra, self-serve Team, and self-serve Enterprise plans

Your billing address is automatically set to match your payment method's billing address. To update it, navigate to **[Settings > Billing](https://claude.ai/settings/billing)** and click “Update” to the right of your current payment method.

### Sales-assisted Team plans and sales-assisted Enterprise plans

You can't change your billing address in settings. Contact your Anthropic account team to update it. The new address applies to future invoices.

### API (usage tiers / self-serve)

Your billing address is tied to your payment method. Update your payment method by navigating to the **[Billing page in the Claude Console](https://platform.claude.com/spending/billing)** and clicking the pencil icon to the right of your current card number to change your billing address.

### Paid API contracts

You can update your billing address directly in the Claude Console, in the **Billing address** section of the **[Billing page](https://platform.claude.com/spending/billing)**.

## Request a different billing address

If your billing address doesn't match your payment method's address—for example, you're on a self-serve plan and need it to reflect a different business location for VAT purposes—you have two options:

- **Update your payment method's address.** Self-serve plans (Pro, Max, Ultra, self-serve Team, self-serve Enterprise, and API usage tiers) take their billing address from the payment method, so updating the address on your card or Link wallet updates your billing address too.

- **Contact support to lock a fixed address.** If you need an address that stays the same even when you change payment methods, contact our Support team with documentation verifying your primary business location:

  - **Non-US customers:** VAT registration certificate matching your requested location

  - **US customers:** State of incorporation, business license, or tax ID documentation

Once verified, your billing address won't automatically update when you change payment methods.

## California sales tax

Starting January 1, 2027, we'll add California sales tax, where it applies, to invoices for Claude subscriptions and API usage for customers with a California billing address. If you buy Claude through an app store, a cloud provider, or another marketplace that bills you, contact them about tax and certificates.

### Send a certificate

If you qualify for an exemption or will pay the tax directly to the state, send us your certificate and organization ID:

- **Enterprise plans and sales-assisted accounts:** Follow the instructions in the California sales tax notice we emailed to your billing or primary contact. If you don't have the notice, email your certificate and organization ID to <ar@anthropic.com>.

- **All other plans and API accounts:** Log in (as an owner or admin, if you're part of an organization), click your initials or name in the lower left corner, and select "Get help." Then select "Send us a message" and attach your certificate.

Make sure your certificate:

- Matches the legal name and address on your Anthropic billing account

- Is signed and dated, and includes your name, address, and phone number

- Includes your California permit or account number or, where allowed, the reason you don't have one

We asked for certificates by December 18, 2026. If yours arrives later, it will apply to invoices dated on or after the day we receive it, once it's accepted. Until it's accepted, your invoices may include sales tax.

This is general information, not tax advice. Consult your tax advisor about your situation.
---

SOURCE: https://support.claude.com/en/articles/12997503-team-plan-billing-faqs

# Team plan billing FAQs

## What payment methods can I use to pay for the Team plan?

Accepted payment methods are credit, debit, or prepaid cards. Other forms of payment, including ACH bank transfers, are not accepted at this time.

## How do I update my billing information and payment method?

An organization Owner can update your Team plan’s payment method by navigating to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

**Note:** Your billing address determines your tax jurisdiction. See **[Understanding your billing address and tax calculation](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)** for details on how to view or update your billing address.

## How can I change my billing email address?

Your organization's billing address determines where your invoices are sent. You can request to change this email address, or add additional billing email addresses, by **[contacting our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**. Note that an organization Owner must authorize any changes to your billing address. For additional invoice recipients, the account Owner must be copied on the request. Once approved, all future invoices will be sent to the new email address(es).

## How can I use a different name on my invoices?

If you want to use a name other than the one tied to your payment method, an organization Owner should check the "Use a different name on invoices" box when adding or updating your payment method in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

## When will I be billed?

Your payment method on file will be charged at the beginning of your billing cycle. The amount is based on the number of seats on your plan at the beginning of the billing cycle. If you add members or upgrade seats during the billing cycle, you'll be charged the prorated amount immediately. Removing members doesn't generate a credit or refund. The seat becomes available to assign to someone else.

See **[How is my Team plan bill calculated?](https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated)** for more information about Team plan pricing.

## Where can I see my monthly API credits?

In the Claude Console. All credits appear on the **[Billing page](https://platform.claude.com/spending/billing)** in your linked Console organization, with their amount and expiry date. Usage is never charged to your Claude plan. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

## Where can I find the invoice or receipt for my Team plan payment?

An organization owner can follow these steps to access invoices:

1. Navigate to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

2. Find the **Invoices** section.

3. Click the "View" button next to the invoice you want to open.

4. A new Stripe tab will open.

5. Click "Download invoice."

All invoices are automatically emailed to your organization's billing email address(es), so recipients can also search using the subject line "Your receipt from Anthropic" to find previous invoice emails.

## My organization is tax-exempt; how can I remove the tax from our monthly invoices for our Team plan account?

It's not currently possible to create a tax-exempt Team plan account while signing up. However, after subscribing to the Team plan, you can send your tax-free verification document to our Support team for review. After our Billing team reviews the document, we can manually mark your billing account as exempt and issue a credit note to refund any tax charges.

Please click on the message icon in the bottom right of our Help Center to contact our Support team and share the relevant documentation.

## My Team plan access is no longer active and I want to resubscribe.

An organization owner can resubscribe for Team plan access by navigating to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

## What happens to my Pro, Max, or Ultra subscription when I upgrade to Team?

When you upgrade from Pro, Max, or Ultra to Team in place, if you bought it directly from us, your individual subscription is cancelled automatically and you receive a prorated refund for the unused portion of your billing period. The refund is issued about 24 hours after your Team payment goes through, and depending on your bank, it can take several more business days to appear on your statement. For Google Play purchases, we ask Google Play to cancel your subscription and refund your unused time. Refunds usually take one to two weeks. Check Google Play, and cancel there if your plan is still active. Any unused credits you bought directly from us are refunded.

If you signed up for Pro, Max, or Ultra through the Apple App Store, in-place upgrades work differently. For more information, refer to **[Get started with the Team plan](https://support.claude.com/en/articles/9267247-get-started-with-the-team-plan#h_5d142d3f45)**.

If you'd rather keep your personal subscription active, check the opt-out box (**Keep your personal account separate**)  in the team-creation flow when you upgrade.
---

SOURCE: https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans

# Manage members on Team and Enterprise plans

This guide covers how to add, remove, and manage the people on your Team or Enterprise plan.

**Permissions note:** Organization Admins can manage members in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, but only Owners and Primary Owners can access **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. For more information, see our article about **[roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**.

For information on purchasing seats or adjusting your plan's seat allocation, see our guides for **[Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)** and **[Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)**.

---

## Add members

### Add members by invitation

**Note:** Pending invitations occupy your available seats immediately; a new member does not need to accept the invite to take up a seat.

Admins and above can add members by following these steps:

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)** and click “Add member.”

2. Enter the person's email address (it must use one of your organization's **[allowed email domains](https://support.claude.com/en/articles/13325567-account-management-faqs#h_b54c41c86c)**).

3. Select the appropriate seat type.

4. Set the role and permissions for the member.

  1. **Note:** On Enterprise plans, you can also select “Custom” as a member’s role. Members set to this role have their access controlled through group memberships and custom roles. To see exactly what a custom role member can access, open the “**⋮**” menu on the right side of their row and select "View effective role." For details, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

5. Click “Add members.”

This sends an email invitation to the person. The invitation expires after 21 days, so you'll need to re-invite them if they don't accept within that time period.

**Add multiple members at once:** You can invite multiple members by typing or pasting email addresses in the Email field, separated by commas or new lines. You can also click "Upload CSV" to import a CSV file of email addresses.

**Note:** The seat type selector only shows seat types your plan already owns. If all seats of the selected type are assigned, you'll be prompted to purchase one. See our guides for **[Team plans](https://support.claude.com/en/articles/12004354)** and **[Enterprise plans](https://support.claude.com/en/articles/13393991)** for more information.

### Add members via organization discovery

Members can also join your organization on their own through organization discovery. When you enable discoverability, colleagues with a matching email domain can find your organization during signup and request to join—no invitation needed. You can configure whether they're added automatically or require your approval. See **[Find and join a Team or Enterprise organization](https://support.claude.com/en/articles/13566435-organization-discovery)** for details.

### Share an invite link

Admins and above can generate a shareable invite link and distribute it to teammates—for example, by posting it in a Slack channel, email thread, or team wiki—without needing to enter individual email addresses.

**Availability:**

- **Team plans:** Invite links are enabled by default for new organizations.

- **Enterprise plans (non-SSO):** Invite links are disabled by default. To enable them, Admins can navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, click "Add member," and turn on Invite link in the "By invite link" tab. Owners and Primary Owners can also enable them in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

- **SSO organizations:** Invite links are not available.

To find and copy your invite link, navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, click "Add member," and select the "By invite link" tab. Owners and Primary Owners can also find it in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**. New members who join via link are assigned to the lowest available seat tier. If no seats are available on a self-serve Team or Enterprise plan, a seat is purchased automatically and charged to your organization. On sales-assisted plans and plans purchased through AWS Marketplace, no seat is purchased, and the person's request waits for an admin to review it.

Admins can disable the link at any time—this immediately invalidates all existing links. Regenerating the link also invalidates the previous one.

For more details on how the joining flow works, see **[Join an organization via invite link](https://support.claude.com/en/articles/13776697-join-an-organization-via-invite-link)**.

### Automated provisioning with SSO

Organizations with single sign-on (SSO) configured can automate member provisioning. Learn more about **[setting up SSO](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso-for-claude-and-claude-console)**.

- **Just-in-time (JIT) provisioning:** Members assigned to the Anthropic app in your Identity Provider will have accounts created automatically the first time they log in. On plans with multiple seat types, users are assigned to the highest-available seat type upon first login. On single-seat Enterprise plans, users are automatically assigned the Enterprise seat. Admins and above can manually reassign seat types afterward in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

- **SCIM provisioning (Enterprise plan only):** With SCIM directory sync enabled, members assigned to the Anthropic app in your Identity Provider are provisioned automatically, up to the number of total seats on your plan. On plans with multiple seat types, seat types are distributed from highest to lowest available. On single-seat Enterprise plans, all users are automatically assigned the Enterprise seat. Admins and above can manually reassign seat types afterward in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

**Important:** An Owner or Primary Owner must ensure seats are available before new users can be provisioned. We recommend monitoring your seat usage and adding seats proactively to ensure uninterrupted access for your team. You can **[enable group mappings with JIT or SCIM](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning#h_adee31eeba)** to provision users directly to a specific role and seat tier.

---

## Member-to-member invites

Organization members can invite teammates by email, even if they aren't admins. This makes it easier for your team to grow organically without requiring admin involvement for every new member.

### How it works

Any member can access the invite flow from the account selector in Claude. They enter a teammate's email address and submit the invite. What happens next depends on your organization's new member approval setting:

- **Approve one-by-one (default):** The invite request goes to an admin for review. The invite is only sent to the teammate after an admin approves it.

- **Approve automatically:** The invite is sent right away and the invitee can join immediately.

Invites sent by members follow the same domain restrictions as other join methods — the invitee's email must match one of your organization's allowed domains.

### Availability

- **Team plans:** Member-to-member invites are enabled by default for new organizations.

- **Enterprise plans (non-SSO):** Member-to-member invites are disabled by default. Owners and Primary Owners can enable them with the **Member invites** toggle in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

- **SSO organizations:** Member-to-member invites are not available.

### Admin controls

Owners and Primary Owners can enable or disable member-to-member invites with the Member invites toggle in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**. When disabled, only admins can send invitations. Invitees added through member invites are assigned the default member role and placed in the lowest available seat tier.

---

## Remove members

You can remove a member by navigating to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, clicking the menu button to the right of the member, then selecting "Remove from team." However, if you are an Owner or Primary Owner, you can't remove yourself from your organization. If you're the Primary Owner, no one can remove you until you transfer the role to another member (see **[How do I change the Primary Owner?](#h_478c42af04)**). You then become an Owner. If you're an Owner, another Owner or the Primary Owner must remove you from the organization.

For Enterprise organizations using SCIM provisioning, members other than the Primary Owner are automatically removed from Claude when they are removed from your Identity Provider.

When a member is removed:

- They lose access to the organization immediately.

- The seat they occupied becomes available to assign to another user.

- If you re-add the member later using the same email address, their account history will be maintained.

Removing a member frees up their seat for reassignment, but does not automatically reduce your plan's total seat count. See our guides for **[Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)** and **[Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans)** for information on reducing seats.

**Note:** If you're on a Team plan, the option to remove members from **[Organization settings > Members](https://claude.ai/admin-settings/members)** will no longer be available after you cancel your plan. For more information, see **[Cancel your organization's Team plan subscription](https://support.claude.com/en/articles/9267323)**.

---

## Export member data

Admins and above can export a CSV of your organization's current member list from your organization settings.

The export includes member details such as name, email address, role, and seat type. This is useful for auditing membership, reconciling seat usage, or maintaining an external record of your team.

To export:

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Click the "Export CSV" button at the top of the **Members** section.

3. A CSV file will download to your device.

---

## Manage invitations

### Resend a pending invitation

You can resend an invite from **[Organization settings > Members](https://claude.ai/admin-settings/members)**. Click the “Pending” tab, find the member, open the menu on the right side of their row, and select "Resend invite." This sends a new email and restarts the 21-day expiration period. An expired invitation no longer appears on the "Pending" tab. To invite that person again, click "Add member."

### Revoke a pending invitation

You can revoke a pending invite from **[Organization settings > Members](https://claude.ai/admin-settings/members)**. Click the “Pending” tab, find the member, and select "Remove from team."

---

## Sign a member out everywhere (beta)

If a member loses a device or their account may be compromised, you can end their sign-in sessions right away without removing them from your organization. There are two ways:

- **In Organization settings:** Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, click the three-dot “...” menu to the right of the member, then select "Sign out everywhere."

- **Via the Admin API (Claude Enterprise, beta):** the Primary Owner creates an API key with the `write:members` scope, then calls `POST /v1/organizations/users/{user_id}/sign_out`. Visit the Claude Platform Docs to learn more about **[signing a member out everywhere using the Admin API](https://platform.claude.com/docs/en/manage-claude/user-management#sign-a-member-out-everywhere)**.

This ends the member's sessions on every device and revokes their trusted devices. Claude Code and Claude Desktop sessions authorized for your organization need to sign in again on next use. The member stays in your organization and keeps their role, and their chats and projects aren't deleted.

Before you use it:

- Sessions and trusted devices belong to the person's account, so this also signs them out of any other organization or individual plan they use.

- Scheduled Claude Code routines keep running. It also doesn't unlink computers connected to Cowork.

- The member can sign in again right after. To keep them out, also do the following:

  - **SCIM directory sync:** Remove them from your identity provider.

  - **Just-in-time (JIT):** Remove them from both your organization and your identity provider.

  - **Invite only:** Remove them from your organization. If you don't use SSO, also turn off any invite link they could use to rejoin, and if your organization is discoverable, set the approval mode to "Require admin approval."

- You can't use it on yourself or on the Primary Owner, and only Owners can sign out other Owners.

---

## Frequently asked questions

### Can I invite someone who already uses Claude personally with their work email?

Yes. Once they join your team, they'll have both a personal account and a Team or Enterprise plan account. They can toggle between accounts through the menu by clicking their initials or name in the lower left corner. They can keep both accounts (unless your organization has claimed their account) or close the personal one. Not everything moves. Learn more in **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

### How do I add a member that I previously removed?

To add a member that you previously removed, follow the same steps as adding a new member. Their account history will be maintained.

### How do I change the Primary Owner?

The current Primary Owner can transfer ownership by:

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Click the Role dropdown next to the new user and select "Primary Owner."

3. Type the new Primary Owner's email address in the modal to confirm and transfer ownership.

**Important:** There can only be one Primary Owner per organization. Following these steps transfers the role to a different user.

### What happens to the initial invitation for a new Enterprise organization?

When Anthropic provides a new Enterprise organization and invites the Primary Owner, the same 21-day expiration period applies to that initial invitation. If your invitation has expired, please reach out to your account manager.

### How can I check whether my seat is Standard or Premium?

Only Admins and above can see seat types, in the **Tier** column in **[Organization settings > Members](https://claude.ai/admin-settings/members)**. If you don’t have an Admin, Owner, or Primary Owner role, you can’t see your own seat type in Claude. To confirm your seat type, ask an Owner or Admin in your organization.
---

SOURCE: https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans

# HIPAA-ready Enterprise plans

This feature is available for Enterprise plans only (both self-serve and sales-assisted).

We offer a HIPAA-ready version of Claude that is available for organizations on Enterprise plans that choose to process protected health information (PHI) through Claude. This article explains what the offering includes, which features are available, and how to get started.

## Overview

The HIPAA-ready Enterprise offering is designed for healthcare providers, health plans, healthcare data processors, and their business associates who are subject to HIPAA requirements. This offering includes a Business Associate Agreement (BAA), functionality, and safeguards designed to support an organization's HIPAA compliance requirements.

## Who is this for?

This offering is designed for HIPAA-covered entities and their business associates, including:

- Healthcare providers (e.g., hospitals, clinics, physicians)

- Health plans and insurers

- Healthcare data processors

- Business associates that handle PHI on behalf of covered entities

- Other HIPAA regulated entities

If you're unsure whether your organization benefits from a HIPAA-ready product, ask yourself: will you be processing protected health information through Claude? If yes, you need the HIPAA-ready offering with a BAA.

## Feature availability

The HIPAA-ready Enterprise offering includes many of the features available on **[standard Enterprise plans](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)**—but enabling HIPAA doesn't bring every feature under your BAA. Features fall into three categories: covered by your BAA, available but not covered, and disabled. PHI should only be processed through covered features, so it's important for administrators to know which features fall in which category and to configure their workspace accordingly. The **[Implementation Guide for HIPAA Entities](https://trust.anthropic.com/resources?s=rgirr4qe8u7ek8c2igx3&name=claude-for-enterprise-hipaa-ready-offering-implementation-guide)** on the Anthropic Trust Center lists every feature's status and is the authoritative source.

**Important:** Enabling HIPAA alone doesn't bring Claude Code or Cowork under your BAA. The Primary Owner must also apply the HIPAA configuration to Claude Code (local mode) and Cowork (local mode). This configuration is currently only available to organizations with an Anthropic account team. Claude Code (local mode) is Claude Code in the terminal and in the Code tab of Claude Desktop. Cowork (local mode) is Cowork in Claude Desktop.

- **Before the Primary Owner applies the configuration:** Cowork is available but not covered under your BAA. Claude Code is covered only with zero data retention (ZDR) enabled, which is available on qualified accounts only. Without ZDR, Claude Code is also available but not covered. Don't use PHI with a product that isn't covered.

- **After the Primary Owner applies the configuration:** Your BAA covers Claude Code (local mode) and Cowork (local mode). Cloud features such as Claude Code cloud sessions, Claude Code Remote Control, and Cowork in the cloud aren't available. The Primary Owner can't remove the configuration.

Learn how to get the configuration and how to prepare in **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers)**.

## Additional resources

For detailed implementation requirements and technical specifications, review the **[Implementation Guide for HIPAA Entities](https://trust.anthropic.com/resources?s=rgirr4qe8u7ek8c2igx3&name=claude-for-enterprise-hipaa-ready-offering-implementation-guide)** on the Anthropic Trust Center. You can download the Implementation Guide directly during the setup flow.

**Note:** You'll need to request access to view the Implementation Guide. Requests from domains matching existing customer accounts are approved automatically.

---

## Get started

Eligible Enterprise organizations can enable HIPAA directly from organization settings—no sales or legal cycle required. The Business Associate Agreement (BAA) is included in the flow as click-to-accept, so there's no separate document to sign and return. Clicking “Accept and Enable HIPAA” constitutes acceptance of the BAA.

### Eligibility

Your organization must be on an Enterprise plan to enable HIPAA. Some Enterprise organizations can't enable HIPAA from organization settings. If you're the Primary Owner and “Enable” is grayed out, hover over it to see what to do next. If it says to contact Anthropic Support, reach out to request HIPAA. It isn't enabled until you see the checkmark described under Confirmation. Team plans and individual plans (Free, Pro, Max, and Ultra) can't enable HIPAA.

HIPAA configuration isn't available for Claude for Teachers school and district organizations, so you won't see a HIPAA option under **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**. Claude for Teachers organizations handle student data under the K-12 Terms of Service and K-12 Data Processing Agreement, with FERPA-configured protections. Learn more in **[Claude for Teachers: your data and our terms](https://support.claude.com/en/articles/15926041)**.

Only the **Primary Owner** of the organization can accept the BAA and enable HIPAA. Other Owners or Admins can't complete this flow on the org's behalf. If you're an admin but not the Primary Owner of the Enterprise organization, ask your Primary Owner to sign in and complete enablement.

### Before you begin

Three things to know up front:

- **Enabling HIPAA resets certain settings across your organization.** Some configurations return to defaults as part of the transition to a HIPAA-ready state. The onboarding modal and the Implementation Guide (downloadable during the flow) detail what changes.

- **This is a one-way decision.** Once HIPAA is enabled and the BAA is accepted, the change can't be reversed from organization settings.

- **Some files may not be available afterward.** Before you enable HIPAA, ask members to save any files they need from chats, Cowork tasks, and Claude Code cloud sessions.

You must review the BAA and the Implementation Guide before accepting, as this is an irreversible organization transition.

**Note:** The BAA offered through the self-serve flow is a standard agreement and can't be modified.

### Enable HIPAA

1. Sign in to Claude as the Primary Owner and go to **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**.

2. Go to **HIPAA Compliance.**

3. Click “Enable” to open the consent flow. If “Enable” is grayed out, see Eligibility.

4. Download the Business Associate Agreement, review it, then click “Next.”

5. Download the Implementation Guide, review it, then click “Next.”

6. Click “Accept and enable HIPAA.”

### Confirmation

Once enabled, you'll see a checkmark in the **HIPAA Compliance** section of organization settings, confirming your organization has been configured to process PHI through Claude in accordance with HIPAA. If you don't see this checkmark, your organization isn't enabled. Enabling HIPAA alone doesn't bring Claude Code or Cowork under your BAA. The Primary Owner must also apply the HIPAA configuration to Claude Code (local mode) and Cowork (local mode). See **[Unified Claude Coverage for HIPAA customers](https://support.claude.com/en/articles/17318731-unified-claude-coverage-for-hipaa-customers)**.

The onboarding modal will guide you through next steps for your team.

For help with the BAA, the Implementation Guide, or post-enablement questions, reach out to your Anthropic account team or **[our support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

---

## If you have an existing API BAA

If your organization signed a BAA for Claude API usage before December 2, 2025, that agreement only covers API usage—it does not extend to the HIPAA-ready Enterprise plan. To add this Enterprise plan access, you'll need to sign a new BAA with your account team.

BAAs signed after December 2, 2025 can cover both API usage and the Enterprise plan under a single agreement.

If you use the Claude API, learn more about **[HIPAA-ready Claude API access and how to set it up](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#hipaa-readiness)**.
---

SOURCE: https://support.claude.com/en/articles/13393991-purchase-and-manage-seats-on-enterprise-plans

# Purchase and manage seats on Enterprise plans

This article covers how to add seats, manage your seat allocation, and handle member access on Enterprise plans. For pricing and billing details, see **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-usage-based-enterprise-plans)**

**Permissions note:** Of the built-in roles, only Owners and Primary Owners can purchase seats and access **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**. Org members with a **[custom role](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)** that has the Billing permission set to "Can manage" can also purchase seats. Admins and above can reassign seat types for members in **[Organization settings > Members](https://claude.ai/admin-settings/members)**. To check your role, click your name or initials in the lower left corner—your role is listed next to your organization's plan type.

For information on adding and removing members from your organization, see **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)**.

**Important:** The main sections of this article describe the current Enterprise seat model, which applies to all new Enterprise plans.

- If your organization was provisioned before the transition to the single Enterprise seat and you see **Chat** and **Chat + Claude Code** seat types in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, refer to **[Information for Chat and Chat + Claude Code plans](#h_2673e097fb)**.

  - **[HIPAA-ready Enterprise organizations](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)** are an exception: they are provisioned with separate Chat and Chat + Claude Code seat types and are not eligible for the single Enterprise seat billing model.

- If you see **Standard** and **Premium** seat types, refer to **[Information for seat-based Enterprise plans](#h_6a78e30e26)**.

- Chat-only seats and Standard/Premium seats are no longer available for new contracts—both legacy plan types are transitioning to the single Enterprise seat at their next renewal.

---

## Your seat type

Usage-based Enterprise plans use a single seat type: the **Enterprise seat**, priced per user per month (billed annually). This seat includes access to Claude on web, desktop, and mobile, as well as Claude Code.

Enterprise plans require a minimum of 20 seats.

---

## Who can use a seat

Each Enterprise seat is assigned to one named individual, and only that person may use it. This applies to every Enterprise seat type, including legacy Chat, Chat + Claude Code, Standard, and Premium seats. This means:

- Only the assigned user may sign in to the account. Users can't share login credentials or let others use their account.

- Users can't use another user's account to get around their own spend limits or usage limits.

Reassigning a seat is meant for normal team changes, such as a user joining, leaving, or changing roles. It isn't designed for rotating one seat among several active users. To give someone else access, assign them their own seat.

---

## Purchase new seats

You can add seats to your Enterprise plan at any time during your annual term. New seats are prorated for the remainder of your billing cycle and charged immediately.

1. Log in with your Owner or Primary Owner account.

2. Go to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

3. Click "Manage" under **Total seats**.

4. Click "Add or change seats."

5. Enter the number of seats you'd like to add.

6. Review your changes and the prorated charge before confirming.

7. Click "Confirm & purchase" to finalize.

**Note:** You can also purchase a seat while adding a new member. If you don't have an available seat when inviting someone, you'll be prompted to purchase one.

For details on how seat additions are billed, see **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

---

## Remove seats

**Self-serve Enterprise plans:** Seats cannot be removed during your annual term. You can add seats at any time, but reductions to your seat count only take effect at renewal. If you need to make an exception, contact **[our Sales team](https://claude.com/contact-sales)** to discuss converting to a sales-assisted plan.

**Sales-assisted Enterprise plans:** Contact your account manager to discuss changes to your seat allocation.

Removing a member from your organization is different from reducing your seat count. When you remove a member, their seat becomes available to assign to someone else, so your total seat allocation and bill don't change. To reduce your bill, you'll need to reduce your total seat allocation. See **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-managing-members-on-team-and-enterprise-plans)** for instructions on removing members.

---

## Temporarily remove a member's access

The **No seat assigned** option lets you temporarily remove a member's access to Claude without removing them from your organization. This is useful for contractors or team members who need intermittent access.

To unassign a member:

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member you want to unassign.

3. Click the dropdown under **Tier**.

4. Select "No seat assigned."

To restore their access, repeat the process and select “Enterprise seat.”

**Note:** Members with no seat assigned remain part of your organization but can't use Claude until you reassign them a seat. They do not count toward your organization's seat limit. Pending invitations do count. If "Add member" is unavailable even though seats show as available, revoke pending invitations that won't be accepted, or purchase additional seats.

---

## Seat assignment with JIT or SCIM provisioning

**[Users provisioned via JIT or SCIM](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning-to-manage-user-assignments-on-team-or-enterprise-plans)** are automatically assigned an Enterprise seat when they're added, provided one is available in your allocation. If no seat is available, provisioning will not complete until an owner purchases an additional seat.

Admins and above can manually adjust a member's status (e.g., remove their seat assignment) afterward in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

---

## Cancel your Enterprise plan

**Self-serve Enterprise plans:** An Owner or Primary Owner can cancel your plan from **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. Cancellation takes effect at the end of your current annual billing cycle—your organization will continue to have access until then.

**Sales-assisted Enterprise plans:** Reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)** to discuss cancellation.

---

## Information for Chat and Chat + Claude Code plans

**Important:** Chat and Chat + Claude Code are legacy seat types that are no longer available for new Enterprise contracts. This section only applies to organizations that were provisioned with these seat types before the transition to the single Enterprise seat. If you recently signed a new Enterprise contract, the main sections of this article apply to you—your plan uses the single Enterprise seat, which includes Claude Code access for all members.

Some existing usage-based Enterprise organizations currently have two seat types: **Chat** and **Chat + Claude Code**. If you see these seat types in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, this section applies to you. Your plan will transition to the single Enterprise seat model at your next contract renewal—see below for more information.

### Seat types

| **Seat type**      | **What's included**                         |
| ------------------ | ------------------------------------------- |
| Chat               | Claude on web, desktop, and mobile apps     |
| Chat + Claude Code | Everything in Chat, plus Claude Code access |

You can mix and match seat types based on your team's needs. Assign Chat + Claude Code seats to team members who need coding workflows, while keeping others on Chat seats.

### Reassign users between seat types

You can move users between Chat and Chat + Claude Code seats within your existing allocation.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member you want to reassign.

3. Click the dropdown under **Tier**.

4. Select "Chat" or "Chat + Claude Code."

Members moved from Chat + Claude Code to Chat will lose Claude Code access, and vice versa.

The **Tier** dropdown only shows seat types your plan already owns. If your plan includes Chat + Claude Code seats but they're all assigned, you'll be prompted to purchase one. If your plan has no seats of that type, see **[Purchase new seats](#h_91344d9191)** above to add one first.

### Swap users between seat types

If all your Chat + Claude Code seats are assigned and you need to move one user to that type while moving another off it, use **No seat assigned** to free up a seat first.

**Example:** You have ten Chat + Claude Code seats, all assigned. You want to move User A (currently on Chat + Claude Code) to Chat, and move User B (currently on Chat) to Chat + Claude Code — without purchasing an additional seat.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find User A and change their seat type to "No seat assigned." This frees up one Chat + Claude Code seat.

3. Find User B and change their seat type to "Chat + Claude Code." They now occupy the freed seat.

4. Find User A and change their seat type to "Chat."

### Seat assignment with JIT or SCIM provisioning

Users provisioned via JIT or SCIM are automatically assigned to the highest-available seat type (Chat + Claude Code, if available) when they're added. Admins and above can manually reassign seat types afterward in **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

You can also use Advanced Group Mappings with JIT or SCIM to provision users directly to a specific seat type.

### Transition to the single Enterprise seat

**Note: [HIPAA-ready organizations](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)** are provisioned with separate Chat and Chat + Claude Code seat types and are not eligible for the unified seat type.

At your next renewal, you will switch to the single Enterprise seat model upon signing a new contract. This seat includes Claude Code, Cowork, Chat and more.

Reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)** with questions about your upcoming renewal.

---

## Information for seat-based Enterprise plans

**Important:** Standard and Premium are legacy seat types that are no longer available for new Enterprise contracts. This section only applies to organizations that were provisioned with these seat types before the transition to usage-based billing. If you recently signed a new Enterprise contract, the main sections of this article apply to you.

Some Enterprise organizations are on older seat-based plans with a different billing structure than the usage-based model described above. If you see **Standard** and **Premium** seats in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, this section applies to you.

### Seat types

| **Seat type** | **What's included**                              |
| ------------- | ------------------------------------------------ |
| Standard      | Core Enterprise features and usage limits        |
| Premium       | Everything in Standard, plus higher usage limits |

**Note:** Only Admins and above can see each user’s seat type, shown in the **Tier** column in **[Organization settings > Members](https://claude.ai/admin-settings/member)**. Other users can’t see their own seat type anywhere in Claude. If you need to confirm whether your seat is Standard or Premium, ask an Owner or Admin in your organization.

### Reassign users between seat types

You can move users between Standard and Premium seats within your existing allocation.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member you want to reassign.

3. Click the dropdown under **Tier**.

4. Select "Standard" or "Premium."

Members moved from Premium to Standard will have lower usage limits, and vice versa.

The **Tier** dropdown only shows seat types your plan already owns. If your plan includes Premium seats but they're all assigned, reassigning another user to Premium will prompt you to purchase an additional seat. If your plan has no seats of that type, see **[Purchase new seats](#h_91344d9191)** above to add one first.

### Swap users between seat types

If all your Premium seats are assigned and you need to move one user to Premium while moving another to Standard, use **No seat assigned** to free up a seat first.

**Example:** You have ten Premium seats, all assigned. You want to move User A (currently on Premium) to Standard, and move User B (currently on Standard) to Premium—without purchasing an additional seat.

1. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find User A and change their seat type to "No seat assigned." This frees up one Premium seat.

3. Find User B and change their seat type to "Premium." They now occupy the freed seat.

4. Find User A and change their seat type to "Standard."

### Billing and usage credits

Seat-based Enterprise plans charge a flat monthly fee per seat that includes usage limits. Owners can enable usage credits to allow team members to continue working after reaching their seat's usage limits. For details, see **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**.

For specific information about seat-based Enterprise pricing, reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)**.

### Transition to the single Enterprise seat

At your next contract renewal, your plan will transition to the usage-based single Enterprise seat model described in the main sections of this article. If you'd like to migrate before your renewal, reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)**.

**Important:** Before you move to the single Enterprise seat, review your organization, group, and individual spend limits in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. After the move, they count all usage, not just usage credits, so a low limit can quickly block your users. To learn more, see **[Claude Enterprise seat type migration guide](https://support.claude.com/en/articles/14128681)**.
---

SOURCE: https://support.claude.com/en/articles/13663666-use-visual-and-interactive-content-on-team-and-enterprise-plans

# Use visual and interactive content on Team and Enterprise plans

Maps and image search results are enabled by default on Team plans. On Enterprise plans, these features are off by default — an Owner or Primary Owner can enable them in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

When these features are active, some data is shared with third-party services. For more information, see **[Visual and interactive content](https://support.claude.com/en/articles/13641943-visual-and-interactive-content)**.

## How is your information processed by Google?

Maps and weather content is powered by Google Maps. Users’ prompts aren't sent to Google — instead, Claude transforms queries into generic search requests. Google also receives users’ IP addresses and, if they’ve consented, their location data to return relevant results. Data sent to Google is subject to **[Google's privacy policy](https://policies.google.com/privacy)**.

## How is your information processed by Bing?

Image results are powered by Bing Image Search. Users’ prompts aren’t sent to Bing — instead, Claude transforms queries into generic search requests. If users click a URL associated with an image, anonymized click data is also sent to Bing. Data sent to Bing is subject to **[Microsoft's privacy policy](https://privacy.microsoft.com/en-us/privacystatement)**.

Interactive inputs don't involve third-party services.
---

SOURCE: https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans

# Manage groups and group spend limits on Enterprise plans

Groups and group spend limits are available for Enterprise plan organizations. Owners, Primary Owners, and custom roles with the **Identity & Access** permission set to "Can manage" can go to **[Organization settings > Groups](https://claude.ai/admin-settings/groups)** to manage groups. Owners, Primary Owners, and custom roles with the **Billing** permission set to "Can manage" can go to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)** to manage group spend limits.

## What are groups?

Groups let you organize members into logical collections—by team, department, or any other grouping that fits your organization. Once groups are set up, you can:

- **Set spend limits for groups**, so all members of a group share a per-user spend limit, and optionally give the group one shared monthly budget.

- **Control member access through group memberships and custom roles**, so their capabilities and permissions are determined entirely by the groups they belong to. For additional details, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

- **Let members share resources with a group**, so a project, skill, or plugin shared with the group is available to everyone in it, and access follows membership as it changes. For details, see **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)** and **[Provision and manage skills for your organization](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**.

Groups can be created manually or synced automatically from your identity provider via SCIM. Each organization can have up to 1000 groups. There's no limit on how many groups a member can belong to, though belonging to more than 250 can slow performance.

In addition to spend limits, Enterprise admins can use groups to control plugin access in chat, Cowork, and Claude Code. Each plugin in your organization's marketplace can have group-level overrides that set it to "Available to install," "Installed by default," "Required," or "Not available" for members of a specific group. For details, see **[Manage plugins for your organization](https://support.claude.com/en/articles/13837433-manage-cowork-plugins-for-your-organization)**.

---

## Create a group

1. Navigate to **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**.

2. Click "Add group."

3. Enter a **Group name**.

4. Optionally enter a **Display name**. The display name replaces the group name on in-product surfaces, like the project sharing picker. Leave it blank to use the group name.

5. Select which custom roles to assign to this group (optional).

6. Under **Visibility settings**, choose who can discover the group, share resources like projects with it, and see its members (optional).

7. Search for and add members, or click "Add all members" to add everyone in your organization.

8. Click "Add group."

**Note:** If SCIM directory sync is enabled, you’ll see a “SCIM Sync” button next to "Add group." Clicking this will manually refresh groups from your identity provider.

## Edit a group

Click any group in the list to open its edit form. You can change the group name and display name, update custom role assignments, change visibility settings, and add or remove members.

To change settings for several groups at once, select them with the checkboxes in the groups list, then click the "Edit settings" button that appears.

**Note:** Groups synced from your identity provider can't be renamed or deleted in Claude, and their members are managed in your identity provider, even if none of your organizations uses SCIM. If your parent organization has no directory connected, you can delete these groups, but you still can't rename them or change their members.

## Delete a group

Click the menu button to the right of any group and select "Delete." Deleting a group doesn't affect the custom roles that were assigned to it and doesn't remove any members from your organization. Deleting a group also removes its access to any projects shared with it. Members lose access to those projects unless they have access another way.

---

## SCIM group sync

If your organization uses SCIM directory sync, groups from your identity provider are automatically synced to Claude. SCIM groups appear with a sync indicator in the groups list.

SCIM groups support custom role assignments and spend limits the same way as manually created groups.

To manually trigger a sync, click “SCIM Sync."

**Note:** Claude supports direct group memberships only. If your identity provider nests groups inside other groups, those relationships are ignored when memberships are pushed via SCIM, and only direct members appear in Claude. Some providers flatten nested memberships before pushing them, which makes members of child groups appear as direct members. Check your provider's SCIM behavior to confirm.

---

## Group visibility

By default, groups appear only on admin surfaces. Visibility settings let you make a group discoverable to members so they can share resources (like projects, skills, or plugins) with it. You set them in the **Visibility settings** section when creating or editing a group.

There are three settings:

- **Discover this group:** Members can find the group by name. This doesn't expose group members, spend limits, or role assignments.

- **Share resources with this group:** Members can share resources, such as projects, skills, and plugins, with the group.

- **See group members:** Members can see who belongs to the group, by name and email address.

For each setting, select **Group members** to grant it to members of that group, or **Everyone** to grant it to everyone in your organization. Leave both unchecked to keep the setting off.

Visibility settings don't affect admin access. Owners, Primary Owners, and custom roles with **Identity & Access** access always see every group.

The **Visibility** column in the groups list shows each group's current state. New visibility settings can take a few minutes to appear in-app.

To feature an artifact on Explore for a group, the person featuring needs to be able to discover the group and share resources with it. This can apply to Owners too. Empty groups don’t appear.

**Important:** Visibility settings are configured per organization. Groups, group membership, and SCIM sync are managed at the parent organization level and shared across child organizations, but visibility settings aren't. An admin changing visibility settings in one organization doesn't affect any other organization.

### Remove a group's access to shared projects, skills, and plugins

Turning off **Share resources with this group** blocks new shares. It doesn't revoke projects already shared with the group. To revoke those:

1. Open the group's edit form.

2. Under **Visibility settings**, select "Remove this group's access to all [number] projects."

3. Save the group.

This revokes existing shares only. It doesn't block future sharing, so turn off **Share resources with this group** as well if you want both.

This option removes the group's access to shared projects, and the number shown counts projects only. The separate skills option removes access to shared skills and plugins. Neither option removes artifacts shared with the group. To remove a group from an artifact, the artifact's owner, or someone who can manage its access, removes the group using the "Share" button on that artifact. Turning off **Share resources with this group** also leaves artifacts already shared with the group in place.

**Note:** Removing a group's access runs in the background. For groups with more than 1000 shared projects, it can take several minutes or longer.

---

## Control member access with custom roles

You can control individual members' feature access entirely through groups and custom roles. When a member's role is set to **Custom**, they have no default capabilities or permissions—their access is determined entirely by the custom roles assigned to their groups. This is different from the User, Admin, or Owner roles, which include built-in permissions.

### Set a member's role to Custom

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Find the member and click their role dropdown.

3. Select "Custom."

Owners, Primary Owners, and custom roles with the **User Management** permission set to "Can manage" can change member roles. You can also assign “Custom” at scale by mapping an IdP group using **[group mappings](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

**Important:** If your provisioning mode is SCIM directory sync and group mappings are enabled, each member’s role is set by your IdP group-to-role mapping and managed by the sync, not by the **Members** page. A role that was set to “Custom” before you enabled group mappings (or set another way) is recalculated on the next full sync and reverts to the mapped role. It works until that sync runs, and the reversion isn’t recorded in the audit log, so it can look like custom role permissions stopped applying for no reason.

To keep a member on “Custom,” add them to an IdP group that’s mapped to the “Custom” role in **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**, then run a sync. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)** and **[How SCIM sync works for Enterprise organizations](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**.

### Recommended setup

1. Create custom roles with the desired permissions in **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**. For details, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)**.

2. Create groups in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)** (or sync them from your identity provider).

3. Assign custom roles to groups.

4. Add members to the appropriate groups.

  1. **Note:** If a member set to a Custom role isn't in any groups, or their groups have no custom roles assigned, they have no permissions and can't access any products. They'll land on their settings page when they sign in.

5. Set each member's organization role to **Custom**.

6. Enable any features at the organization level that you want to control per-group.

The member's effective permissions are now determined by their group memberships and the custom roles assigned to those groups.

**Important:** Always complete steps 1–5 before enabling features at the organization level (step 6). If you enable a feature before changing members' roles to Custom and assigning appropriate custom roles, there's a brief window where some members could access the feature through their previous role. For a detailed walkthrough, see **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-entitlements-on-enterprise-plans)**.

### Invite new members

When inviting a new member, Owners, Primary Owners, and custom roles with the **User Management** permission set to "Can manage" can select "Custom” as the role.The new member's access is determined by their group memberships after they join.

---

## Group spend limits

Group spend limits let you control spending across your organization by assigning per-user monthly spend limits to groups. Instead of setting spend limits for each member individually, you can set a limit on a group and have it apply to every member of that group.

Group spend limits work alongside individual spend limits. If a member has an individual spend limit set, their individual limit takes precedence over any group limit.

A pooled budget only starts counting spend after it is created and resets each month.

### Set a group spend limit

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Select the "By group/tier" tab.

3. Find the group and click the menu button to the right, then "Edit limit" or "Edit limit and budget," whichever you see.

4. Enter an amount under **Individual limit** (the group's limit for each member), or click "Add individual limit" first if you see it. If you see **Member monthly limit** instead, select "No member limit," or "Set amount" and enter an amount.

5. Click "Save."

If the group isn't in the table, it doesn't have a spend limit yet. To add one, click the "+" button (Add spend limit) above the table, select the group, and set a monthly spend limit, clicking "Add individual limit" first if you see it. If a suggested pooled budget is filled in, clear it unless you want one. Then click "Add spend limit" or "Add pooled budget," whichever you see. The spend limit applies to all members of the group. Members who also have an individual spend limit set are governed by their individual limit instead.

### Choose how multi-group spend limits resolve

If a member belongs to more than one group with a spend limit, the **When members have more than one limit** setting (previously **Member limit from groups**) controls which limit applies.

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Find **When members have more than one limit** in the **Spending defaults** section.

3. Select "Highest limit" or "Lowest limit" (previously "Higher group limit" and "Lower group limit") from the dropdown.

Select "Lowest limit" to set a broad limit on a large group and create subgroups with tighter budgets. Select "Highest limit" to set a conservative baseline on a large group and grant more headroom to specific teams.

### How spend limits are resolved

When determining a member's effective spend limit, the system evaluates in this order:

1. **Individual limit**—if the member has an individual spend limit set, that limit applies regardless of group membership.

2. **Group limit**—if the member has no individual limit, the system checks their group memberships. If the member belongs to multiple groups with spend limits, your **When members have more than one limit** setting determines whether the highest or lowest limit applies.

3. **No individual or group limit**—if the member has no individual limit and belongs to no groups with spend limits or pooled budgets, the default limit for their seat type applies. If that default is "Unlimited," no spend limit is applied. No spend limit is applied if "Highest limit" is selected and one of their groups is set to "No member limit." If a member with no individual or group limit is blocked and **[Organization settings > Usage](https://claude.ai/admin-settings/usage)** shows "Not set" for their seat type, no default limit is saved for that seat type. To fix this, set a limit for that seat type, even "Unlimited."

For a view of how spend limits are affecting your organization, see the **Blocked by a spend limit** section at the top of **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. **Blocked by a spend limit** is built for usage-based Enterprise plans. Orgs without usage-based seats only see how many members are blocked or near their limit right now. Learn more about **[monitoring usage and spend on Enterprise plans](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan#h_ae17ec8236)**.
---

SOURCE: https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans

# Manage custom roles on Enterprise plans

Custom roles are available for Enterprise plan organizations. Owners, Primary Owners, and custom roles with the **Identity & Access** permission set to "Can manage" can go to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)** to manage custom roles.

## What are custom roles?

Custom roles let you define which features your members can access. Each custom role contains a set of permissions that grant or restrict access to specific capabilities like chat, Claude Cowork, unified Claude, Claude Code, and web search, plus the connectors your organization has added, such as Slack or Google Drive.

Custom roles can also grant admin permissions, which give members access to specific administrative areas like billing, identity, or privacy without making them Owners. A custom role can also grant all of an Owner's admin permissions with the **Owner access** permission.

Custom roles work alongside groups. The typical workflow is: create custom roles, assign them to groups, and then set members' roles to “Custom” so their access is governed entirely by the custom roles assigned to their groups.

**Note:** Custom roles only affect members whose role is set to “Custom.” Members with the User, Admin, or Owner roles get their permissions from those roles directly, not from custom roles.

**Note:** With SCIM directory sync and group mappings enabled, each member’s role is owned by the sync. A member whose role was set to “Custom” before group mappings were enabled reverts to their mapped role on the next full sync unless they’re in an IdP group mapped to “Custom.” See **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans#h_05cb172230)**.

---

## How feature access works

Feature access is determined by a four-level precedence chain, where the most restrictive level wins:

1. **Platform-level overrides**: Some features may be force-enabled or force-disabled for your organization by Anthropic as part of your contract. These can't be changed in organization settings.

2. **Organization-level setting**: An Owner or Primary Owner can toggle a feature on or off for the entire organization. If a feature is disabled at the organization level, no custom role can grant access to it.

3. **Custom role permissions**: If the feature is enabled at the organization level, the member's custom roles determine whether they can access it. If any of the member's custom roles grant the feature, they have it.

4. **User-level setting**: If the feature is granted at the role level, it's available unless the member has disabled it in their own settings.

The key takeaway: the organization-level toggle is a main switch. Custom roles are the per-member switches underneath it. A feature must be enabled at the organization level before custom roles can control who gets access.

**Note:** This precedence chain applies to capabilities. Admin permissions aren't gated by an organization-level toggle or a member's own settings. If a member's custom role grants an admin permission, they have that access.

---

## Available capabilities

Each custom role can grant or restrict access to the following capabilities:

| **Capability**                            | **Description**                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat                                      | Access to chat on web, desktop, and mobile apps.                                                                                                                                                                                                                                                                                                                     |
| Code execution and file creation          | Ability to run code and create files in conversations.                                                                                                                                                                                                                                                                                                               |
| Memory                                    | Ability to use memory across conversations.                                                                                                                                                                                                                                                                                                                          |
| Web search                                | Ability to use web search in conversations.                                                                                                                                                                                                                                                                                                                          |
| Share projects                            | Ability to share projects with other users, groups, or your organization. Turning this off doesn't change existing shares. The new version of projects (beta) can't be shared.                                                                                                                                                                                       |
| Projects (beta)                           | Ability to use the new version of projects, where Claude coordinates work across threads.                                                                                                                                                                                                                                                                            |
| Public projects                           | Ability to share projects with everyone in your organization.                                                                                                                                                                                                                                                                                                        |
| Create skills                             | Ability to create or upload custom skills.                                                                                                                                                                                                                                                                                                                           |
| Share skills and plugins with org members | Ability to share skills and plugins with specific people in your organization.                                                                                                                                                                                                                                                                                       |
| Share skills with the full organization   | Ability to share skills with everyone in your organization at once.                                                                                                                                                                                                                                                                                                  |
| Share skills and plugins with groups      | Ability to share skills and plugins with a group in your organization.                                                                                                                                                                                                                                                                                               |
| Skill and plugin security scanning        | Ability to run a scan on skills and plugins when they’re uploaded to catch possible security concerns.                                                                                                                                                                                                                                                               |
| Claude Code                               | Access to Claude Code.                                                                                                                                                                                                                                                                                                                                               |
| Claude Code cloud sessions                | Ability to run Claude Code sessions in the cloud. When this is off, users also can't use Claude Code remote control or start fixes in Claude Security.                                                                                                                                                                                                               |
| Claude Code remote control                | Ability to control Claude Code sessions running on their own computer from claude.ai/code or Claude Mobile. Requires Claude Code cloud sessions.                                                                                                                                                                                                                     |
| Fast mode                                 | Access to faster model options for Claude Code.                                                                                                                                                                                                                                                                                                                      |
| Claude Code dynamic workflows\*           | Access to dynamic workflows in Claude Code, which let Claude run large engineering tasks—migrations, audits, codebase-wide bug hunts—from start to finish in a single session. These runs can last for hours and use more tokens than a typical session.                                                                                                             |
| Claude Security                           | Find and fix security vulnerabilities in your code with Claude.                                                                                                                                                                                                                                                                                                      |
| Artifacts                                 | Ability to create and publish artifacts from Claude Code and Cowork, and share artifacts within your organization. Users without it can still open artifacts shared with them, comment on them, and change their data, up to Contributor access. They can't create, edit, publish, or share artifacts.                                                               |
| Design                                    | Ability to create designs with Claude Design in conversations and the Artifacts tab. Users without it can still open, comment on, and use designs shared with them.                                                                                                                                                                                                  |
| Docs                                      | Ability to create docs with Claude Docs. Users without it can still open docs shared with them.                                                                                                                                                                                                                                                                      |
| Slides                                    | Ability to create slide decks with Claude Slides. Users without it can still open decks shared with them.                                                                                                                                                                                                                                                            |
| Organization artifacts in Explore (beta)  | Ability to browse artifacts shared across your organization on Explore. Requires **Artifacts**. Users without this capability can still open artifacts shared with them by link.                                                                                                                                                                                     |
| Design systems                            | Ability to create and edit design systems.                                                                                                                                                                                                                                                                                                                           |
| Motion                                    | Ability to make short motion pieces that play in place and export as video.                                                                                                                                                                                                                                                                                          |
| Claude Design [standalone]                | Ability to move or download projects from the standalone version of Claude Design, which closed on December 14, 2026. This doesn't control Claude Design in conversations and the Artifacts tab, which has its own capability, Design (under **Artifacts**).                                                                                                         |
| Cowork                                    | Access to Claude Cowork.                                                                                                                                                                                                                                                                                                                                             |
| Cowork in the cloud                       | Lets members run Cowork tasks on Anthropic's infrastructure instead of their own computer, so tasks can keep running across desktop, web, and mobile.                                                                                                                                                                                                                |
| Chat and Cowork unified                   | Let members use the new unified Claude experience, which combines chat and Cowork.                                                                                                                                                                                                                                                                                   |
| Claude Meetings (beta)                    | Let org members with this role add Claude to their meetings to take notes, create artifacts, and delegate tasks.                                                                                                                                                                                                                                                     |
| Meetings with external guests             | Let org members with this role add Claude to meetings with external guests.                                                                                                                                                                                                                                                                                          |
| Claude in Chrome                          | Access to Claude in Chrome, the browser extension that lets Claude browse and act on web pages on the user's behalf.                                                                                                                                                                                                                                                 |
| CAPTCHAs and other human checks           | Ability to let Claude try a CAPTCHA or another check that the user is human in the built-in browser and Claude in Chrome. Claude asks the user for permission first.                                                                                                                                                                                                 |
| Computer access                           | Ability to access their computer’s files, apps, and browser from scheduled tasks, Claude on the web, or Claude Mobile. This also applies to chats in the new unified Claude experience that connect to a user’s computer. Sessions run from Claude Desktop on that computer aren’t affected. Claude Code remote control is a separate capability and isn’t affected. |
| Computer use (beta)                       | Access to computer use in Chat and Cowork unified, in Claude Code (the Code tab in Claude Desktop, and the terminal on a Mac), and in Claude Duet for Mac, which lets Claude see the screen and use the apps the user allows. This is rolling out to organizations gradually.                                                                                        |
| Scheduled tasks (Was Routines)            | Ability to create scheduled and webhook-triggered routines that run Claude Code autonomously in the cloud. Turning this off also turns off scheduled tasks for Cowork in the cloud and scheduled routines in the new unified Claude experience.                                                                                                                      |

*Claude Code dynamic workflows are on for your whole organization by default. Because a single run can last for hours and use more tokens than a typical session, decide which roles should have access. For members on custom roles, this capability follows the additive model like any other—a role must grant it for those members to use it. To restrict a specific group, leave this capability off in their role.

This can be disabled organization-wide via `managed-settings.json` by adding `"disableWorkflows": true` to your managed settings.

An owner can turn it off across your entire organization by going to **[Organization settings > Claude Code](https://claude.ai/admin-settings/claude-code)** and toggling **Workflows** off.

**Note:** If your organization has a deprecation date for the separate chat and Cowork experience, **Cowork**, **Cowork in the cloud**, and **Chat and Cowork unified** will no longer be separate role capabilities after that date. Custom role members with **Chat** in any of their roles will have unified Claude, including its agentic capabilities, even if **Chat and Cowork unified** or **Code execution and file creation** was turned off. To keep a member off unified Claude after that date, remove **Chat** from all their custom roles, which removes their chat access entirely. You can still use custom roles to limit connectors, scheduled tasks, Computer access, and Claude in Chrome. Find your date in the email sent to your organization's admins.

Custom roles also govern admin permissions, connectors, and model access, which are configured on separate **Permissions**, **Connectors**, and **Models** tabs in the role editor. See **[Admin permissions](#h_536123d968)**, **[Connector permissions](#h_979e558d00)**, and **[Model access](#h_b54ed63680)** below.

**Note:** Chat is enabled by default for all custom roles, including ones created before this capability was added. If you want to restrict chat for a specific role, toggle it off when editing the role.

Custom roles that already granted Claude Code have Claude Code cloud sessions and Claude Code remote control turned on, so users' access doesn't change. To restrict either one, turn it off under **Claude Code** on the role's **Capabilities** tab.

If **Computer access** or **Routines** is on for your organization, custom roles that include Chat, Claude Code, Cowork, Chat and Cowork unified, or Claude in Chrome have that capability turned on, so users’ access doesn’t change. Roles set to “All capabilities” or “All generally available” include both automatically. To restrict either one, turn it off under **Remote sessions** on the role’s **Capabilities** tab.

### Grant all capabilities at once

Instead of toggling capabilities individually, you can grant a role every capability. When creating or editing a role, choose an option on the **Capabilities** tab for **Capability access**:

- **All capabilities:** Grants the role every capability, including capabilities in beta and research preview.

- **All generally available:** Grants the role every generally available capability.

Roles set to either option pick up new capabilities automatically as they launch. Roles set to “Only selected” only include the capabilities you select. Roles set to “All capabilities” include computer use. Roles set to “All generally available” don't include it, unless they're left selected when you turn computer use on.

---

## Create a custom role

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click “Add role.”

3. Enter a name for the role (for example, “Developer,” “Standard Access,” or “Restricted”).

4. Select the groups you want to assign to the role.

5. Toggle each capability on or off to define what this role grants, or choose "All capabilities" or "All generally available" to grant every capability at once.

6. Configure permissions. You can choose No access, Can view, and Can manage for each admin setting.

7. Configure connectors. You can choose Always allow, Always ask (previously Needs approval), or Blocked for all connectors, or customize per connector or connector tool.

8. Configure models. Select which models this role can use, optionally set a maximum effort level per model, and optionally choose a default model and default effort level for the role.

9. Click “Save role.”

## Edit a custom role

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to edit.

3. Update the name and groups, or toggle capabilities, permissions, connectors, and models as needed.

4. Click “Save role” to save your changes.

Role changes may take up to 15 minutes to take effect, and members may need to refresh their browser. All members in groups assigned to this role are affected.

## Delete a custom role

Click the menu button on any custom role and select “Delete role.” Deleting a role removes its permissions from all groups it was assigned to. Members in those groups lose the permissions the role granted, unless another role in their chain also grants them.

---

## Assign groups to custom roles

Custom roles are assigned to groups, not directly to individual members. To assign a group to a role:

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click the role you want to assign.

3. In the groups selector, select one or more groups.

4. Click "Save role."

You can also assign custom roles when creating or editing a group in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. See **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**.

---

## How permissions combine across multiple roles

If a member belongs to multiple groups with different custom roles, their permissions are **additive**—they get the union of all permissions from all roles in their chain. If any role grants a feature, the member has access to it.

This means you can't use one role to remove a permission granted by another role. This is by design — it enables a layered approach where a base role covers common features and additional roles layer on specific capabilities and admin permissions. Mobile app restrictions work differently: if any of a member's custom roles restricts mobile apps, that restriction applies. Learn more about **[restricting access to Claude Mobile apps](https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps)**.

**Example:** A member is in two groups. The "All Users" group is assigned a "Standard Access" role with web search and memory. The "Engineering" group is assigned a "Developer" role with Cowork and Claude Code. The member gets all four: web search, memory, Cowork, and Claude Code.

---

## See a member or group's effective role

When a member belongs to several groups whose roles grant different capabilities, it can be hard to tell what they can actually do. The "View effective role" option shows the combined result: every capability, admin permission, and connector the member has, with the role that grants each one.

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)** (or **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**).

2. Find the member or group and open the "⋮" menu on the right side of their row.

3. Select "View effective role."

The modal lists the member's assigned roles and three tabs:

- **Capabilities:** each capability with a "Granted by *[role name]*" label showing which role turned it on.

- **Permissions:** each admin permission area with its effective level (No access, Can view, or Can manage) and which role grants it.

- **Connectors:** each connector's effective permission level and which role grants it.

This view is read-only. To change what a member can do, edit the roles assigned to their groups.

**Note:** "View effective role" appears only for members whose role is set to "Custom" and who have at least one custom role assigned through a group. Members with a built-in role (User, Admin, Owner, or Primary Owner) get their permissions from that role directly, so there's nothing to compute.

---

## Admin permissions

Custom roles can grant admin permissions in addition to capabilities and connector permissions. Admin permissions give members access to specific administrative areas, like billing or privacy, without making them Owners. You can configure admin permissions in the **Permissions** tab of the role editor.

**Note:** Admin permissions only apply to members whose role is set to "Custom." Members with the User, Admin, Owner, or Primary Owner roles keep the access those roles grant.

### Admin permission levels

On the **Permissions** tab, you set each permission area to one of three levels:

- **No access:** The member doesn't see this area in their organization settings.

- **Can view:** View grants read-only access. The member sees the same pages and settings as someone who can manage that area, but every control is disabled or shown as read-only. Use this permission level for compliance reviewers, finance auditors, security teams, or anyone who needs to see the configuration without changing it.

  - Analytics is an exception: It has no "Can manage" level, and "Can view" isn't read-only.

  - Where surveys are available, the member can create, close, and delete surveys, and export responses with each respondent's email.

  - Where smart reports are turned on, the member can also create, share, and delete them.

  - Where Smart Reports MCP (beta) is turned on, the member can also ask Claude about usage and spend across the whole organization and, if an owner allows it, about individual sessions. To break down answers by group, the role also needs permission to view Identity & Access.

- **Can manage:** Manage grants full read and write access to the area and includes view access.

Within an area, you grant all of View or all of Manage. You can't grant or restrict individual pages or settings.

### Available admin permissions

These are the admin permission areas:

| **Area**             | **View**                                                                                                                                                         | **Manage**                                                                                                                           |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Identity & Access    | SSO and SAML configuration, verified domains, domain memberships, IP allowlist, session settings, group definitions, role definitions, and provisioning settings | Edit SSO, manage domains, edit the IP allowlist, edit session settings, create and edit groups and roles, and configure provisioning |
| Billing              | Plan details, seat counts, invoices, billing addresses, and usage spend                                                                                          | Change seats, update payment methods, edit billing addresses, and configure spend limits and extra usage                             |
| Analytics            | Usage analytics, Claude Code analytics, feature adoption metrics, and surveys (create and view)                                                                  | Not available                                                                                                                        |
| Privacy              | Data retention settings, export configuration, sharing settings, geolocation settings, and US-only inference setting                                             | Edit retention periods, run data exports, change sharing settings, and configure geolocation and US-only inference                   |
| User Management      | The Members page, read-only                                                                                                                                      | Invite members, change member roles, remove members, and manage pending invitations                                                  |
| Libraries            | Organization plugins and skills, marketplaces, publish requests, and connectors                                                                                  | Add, edit, and remove organization-shared skills, plugins, and connectors. Also includes directory management.                       |
| Directory management | Not available                                                                                                                                                    | Submit and manage directory listings, and view observability for listings your organization has published                            |

**Note:** A role with **Identity & Access** set to "Can manage" can create and edit groups and roles, including its own role definition, and can turn on Owner access. Members with this permission can expand their own access, so reserve it for trusted security and IT administrators.

### Owner access (beta)

The **Owner access** permission gives a custom role all the admin permissions of an Owner. Owners get their permissions from the Owner role directly and skip custom roles, so until now you had to choose between making someone an Owner and managing their access with custom roles. With Owner access, a user can have full admin access while their capabilities, connectors, and models are still governed by the custom roles assigned to their groups.

Owners, Primary Owners, and custom roles with **Identity & Access** set to "Can manage" can turn on Owner access. It matches the Owner role, not the Primary Owner role.

To give a role Owner access:

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open the role you want to edit, or click "Add role" to create one.

3. On the **Permissions** tab, turn on **Owner access**.

4. Click "Save role."

Owner access applies only to users whose role is set to "Custom" and who are in a group assigned to the role. Changing an Owner's role to "Custom" removes their built-in Owner access, so add them to the group before you change their role. If roles come from directory sync with group mappings, map the user's identity provider group to "Custom" rather than Owner.

### Available organization settings pages for each permission

| **Organization settings page**    | **Required permission**            | **Notes**                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Billing                           | Billing (View or Manage)           | Plan, seats, addresses, and invoices                                                                                                                                                                                                                                                                                                                                    |
| Usage                             | Billing (View or Manage)           | Spend limits, credits, and extra usage                                                                                                                                                                                                                                                                                                                                  |
| Members                           | User Management (View or Manage)   | With View, the page is read-only: no adding, editing, or removing members                                                                                                                                                                                                                                                                                               |
| Groups                            | Identity & Access (View or Manage) |                                                                                                                                                                                                                                                                                                                                                                         |
| Roles                             | Identity & Access (View or Manage) |                                                                                                                                                                                                                                                                                                                                                                         |
| Models                            | Identity & Access (View or Manage) | Default model and model access                                                                                                                                                                                                                                                                                                                                          |
| Organization and access (partial) | Identity & Access (View or Manage) | Unlocks single sign-on (SSO/SAML, group mappings, provisioning), verified domains and domain memberships, IP allowlist, session settings, restrict organization creation, and organization merger requests. Other sections on this page, like the organization name, default capability settings, and the organization-wide system prompt, still require the Owner role |
| Data and privacy                  | Privacy (View or Manage)           |                                                                                                                                                                                                                                                                                                                                                                         |
| Analytics                         | Analytics (View)                   | Reached through Analytics in the user menu, not organization settings                                                                                                                                                                                                                                                                                                   |
| Plugins & skills                  | Libraries (View or Manage)         | With View, the page is read-only: no **Add** menu, no availability settings, and no approving or denying publish requests                                                                                                                                                                                                                                               |
| Projects                          | Owner access (Manage)              | Turn the new version of projects on or off, and choose which roles can use it. Admins and custom roles that can manage members see this page as read-only.                                                                                                                                                                                                              |
| Connectors                        | Libraries (View or Manage)         |                                                                                                                                                                                                                                                                                                                                                                         |
| Directory                         | Directory management (Manage)      |                                                                                                                                                                                                                                                                                                                                                                         |
| Claude Meetings (beta)            | Owner access (Manage)              | The built-in Admin role can't open this page.                                                                                                                                                                                                                                                                                                                           |

### What admin permissions don't cover

The following remain available only to Owners and Primary Owners, even for members with admin permissions, except where noted:

- **Managing Owners and Admins.** Admin permissions can't grant or revoke the Owner, Admin, or Primary Owner built-in roles. Owner access is an exception: it can grant or revoke the Owner and Admin roles. On the Members page, only Owners, Primary Owners, and members with Owner access can change another Owner's role or remove them.

- **API keys and workspaces.** API key management, workspace settings, and Claude Console administration aren't covered by admin permissions.

- **Compliance and security keys.** Compliance API settings and security-key administration remain Owner-only.

- **Sensitivity labels.** Connecting a Microsoft Entra tenant and choosing labels to block remain Owner-only. The Privacy permission doesn't cover them.

- **Organization-level capability settings.** Which capabilities are enabled at the organization level is governed separately and isn't part of admin permissions.

### What members see when admin permissions are restricted

If a member doesn’t have access to a specific admin permission, the section doesn't appear in their organization settings. Only sections their permissions cover are shown.

---

## Connector permissions

Custom roles also control which connectors, and which tools on those connectors, a role can use. Where capabilities cover Claude’s built-in features, connector permissions cover the apps and services you’ve connected to your organization, such as Slack, Google Drive, or Jira. You set them on the **Connectors** tab of the role editor, next to the **Capabilities** and **Permissions** tabs.

**Note:** Connector permissions apply only to members whose role is set to “Custom.” Members with the User, Admin, or Owner roles see every connector enabled for your organization, subject to your organization-wide tool policies per connector. Owners and Admins always see every connector so they can configure it, regardless of any role’s connector permissions.

### Permission levels

On the **Connectors** tab, you set all connectors, each connector, or each tool on a connector, to one of three levels:

- **Always allow:** Every tool on the connector is available, and members can set their own approval to “Always allow” to skip the per-call confirmation.

- **Always ask:** Every tool is available, but members confirm each call. The "Always allow" option is removed from their personal approval menu for these tools. This level adds no confirmation in Claude Code sessions in Claude Desktop that run locally or over SSH. Unless your organization-wide tool policy is also "Always ask," Claude Code's own permission mode and saved rules decide, so a tool can run without asking. Scheduled tasks in the cloud may wait for approval or finish without tools on Always ask. Scheduled tasks on a member's computer, other than Claude Code routines, do the same once Claude Desktop is up to date.

- **Blocked:** The connector or tool is hidden. Claude can’t see it or call it.

A connector can also be set to **Custom**, which lets you set each of its tools individually. For the full setup, see **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-)**.

### How connector access is determined

A connector or tool passes through several layers before a member can use it, evaluated in this order:

1. **Role grant.** Each connector or tool on a role is set to “Always allow,” “Always ask,” or “Blocked.”

2. **Across the member’s roles.** If a member’s groups give them more than one role, the most permissive grant for each tool applies. Connector permissions are additive across roles, the same as capabilities.

3. **Organization-wide tool policy.** The per-tool policy you set under **[Organization settings > Connectors](https://claude.ai/admin-settings/connectors)** per connector is the ceiling. For each tool, Claude compares the member’s role grant to this policy and applies the stricter of the two. Role grants narrow access within the policy; they can’t widen past it. Learn more about setting tool access in **[Use connectors to extend Claude’s capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**.

4. **The member’s own setting.** The result of the steps above is the member’s effective ceiling. It limits the options in their personal per-tool approval menu (“Always allow,” “Needs approval,” or “Blocked,” plus “Always ask” if that option is available). A ceiling of “Always ask” removes “Always allow” and that option. A ceiling of “Blocked” grays the tool out.

For members using Claude Code, one more layer applies: Managed Settings policies and connector permissions compose by most-restrictive. A tool is callable without a prompt only when both allow it. In Claude Code sessions in Claude Desktop that run locally or over SSH, a role's "Always ask" adds no confirmation, as described in **[Permission levels](#h_fb6a5a0907)**. For more information, see **[Claude Code settings](https://code.claude.com/docs/en/settings#settings-files)**.

For members using Claude Cowork, write-capable connector tools pass through one more gate. See **[Cowork approval setting for write tools](#h_85bd7c30e9)** below.

This table shows how the organization-wide tool policy and a member’s role grant combine:

| **Organization-wide tool policy** | **Highest role grant across the member’s roles** | **Effective ceiling** | **Member’s personal options**                                      |
| --------------------------------- | ------------------------------------------------ | --------------------- | ------------------------------------------------------------------ |
| Always allow                      | Always allow                                     | Always allow          | Always allow, Needs approval, Blocked, and Always ask if available |
| Always allow                      | Always ask                                       | Always ask            | Needs approval, Blocked                                            |
| Always allow                      | Blocked                                          | Blocked               | Tool grayed out                                                    |
| Always ask                        | Always allow                                     | Always ask            | Needs approval, Blocked                                            |
| Always ask                        | Blocked                                          | Blocked               | Tool grayed out                                                    |
| Blocked                           | Any                                              | Blocked               | Tool grayed out                                                    |

### Cowork approval setting for write tools

Claude Cowork has a separate organization setting, **Allow "Always allow" for connector tools**, that gates write-capable connector tools. It's off by default, and custom role grants can't override it: even when the organization-wide tool policy and every role grant are set to "Always allow," members approve these tools per task in Cowork until the setting is turned on. Learn more about **[connector tool approvals in Cowork](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans#h_1bd1fa754d)**.

### Where connector permissions apply

Connector permissions are enforced on Anthropic’s servers, so they apply across every Claude surface that routes connector traffic through Anthropic:

| **Surface**                       | **Coverage**                                                                                                                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude on web and desktop         | Full enforcement. Blocked connectors are hidden, blocked tools are grayed out, and the personal approval menu is limited to what the ceiling allows.                                                          |
| Claude Mobile (iOS and Android)   | Enforced. Blocked tools are stripped from Claude’s view and calls to them are rejected. A blocked tool may still look active in mobile connector settings until interface updates ship, but it can’t be used. |
| Claude Cowork (cloud and desktop) | Same as web.                                                                                                                                                                                                  |
| Claude Code                       | Enforced. Blocked tools are rejected and appear as disabled. See **[Claude Code settings](https://code.claude.com/docs/en/settings#settings-files)**.                                                         |

Connector permissions govern connectors your organization has added under **[Organization settings > Connectors](https://claude.ai/admin-settings/connectors)**. They don’t govern connectors a member runs locally on their own machine, and they don’t govern Claude Cowork when it’s deployed on a third-party platform. For third-party Cowork deployments, use MDM instead. See **[Cowork on 3P: MCP, plugins, skills, and hooks](https://claude.com/docs/cowork/3p/extensions).**

### What members see when a connector is restricted

| **Restriction**                                                      | **What the member sees**                                                                                                                                                               |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A connector is blocked for their role                                | The connector doesn’t appear in their connector menu.                                                                                                                                  |
| A tool is blocked on a visible connector                             | The tool is grayed out in their connector settings, with the message “This tool is not enabled for your role. Contact your administrator.”                                             |
| A tool is capped at “Always ask”                                     | The tool works and shows a lock icon. The personal approval menu offers only “Needs approval” and “Blocked,” and Claude asks before each call in chats and in tasks the member starts. |
| The Cowork “Allow “Always allow” for connector tools” setting is off | In Cowork, write-capable tools work, but "Allow for all tasks" is grayed out and members approve each task.                                                                            |
| Connector permissions can’t load briefly                             | A banner reports that connectors couldn’t load, with a retry. No blocked tool ever reaches the connected service. Access fails toward denying, never toward granting.                  |

Members can’t tell which layer restricted a tool. The message is the same whether the limit comes from the organization-wide tool policy, a role grant, or both. To find the source, compare the organization-wide policy with the member’s role grants.

---

## Model access

Custom roles also control which Claude models a role can use and the maximum effort level members can select on each one. You set these on the **Models** tab of the role editor, alongside the role's default model and default effort level.

The organization-level model setting is the ceiling. A role can't grant a model that's disabled at the organization level. Across a member's roles, model access is additive and effort limits take the highest cap any role allows. Haiku models are always available and can't be disabled. If you turn on the **[model router (beta)](https://support.claude.com/en/articles/18415222)**, it overrides model access and effort limits for Haiku 5.5, Sonnet 5.5, and Opus 5.5 in the unified Claude experience for members who have Auto.

For setup steps and what members see, see **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)**. For default model behavior, see **[Set a default model for your organization](https://support.claude.com/en/articles/15330088)**.

---

## What members see when capability access is restricted

When a capability is restricted, here’s what members see. For connector and tool restrictions, see **[Connector permissions](#h_979e558d00)** above.

| **Reason**                                    | **What the member sees**                                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Feature is disabled at the organization level | The feature appears greyed out or hidden, with the message "This feature is disabled for your organization."       |
| Member's roles don't grant the feature        | The feature appears greyed out or hidden, with the message "Contact your admin to request access to this feature." |
| Member's roles don't grant any product access | The member lands on their settings page when they sign in, with no products available to use.                      |
---

SOURCE: https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans

# Set up role-based permissions on Enterprise plans

This guide walks you through setting up role-based permissions for your Enterprise organization. This lets you control which features and connectors specific teams or groups of members can access, and delegate specific admin access like billing or user management, rather than giving everyone the same permissions.

Before you start, make sure you're familiar with:

- **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)** — how to create and manage groups

- **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)** — how custom roles and capabilities work

---

## Before you begin

You'll need Owner or Primary Owner access to your Enterprise organization, or a custom role with Identity & Access set to Manage.

**Note:** Some of these steps require more than the Identity & Access custom role: enabling features at the organization level requires the Owner role, and changing member roles requires User Management set to Manage.

**Check which capabilities are enabled at the org level.** Go to **Organization settings** and ensure you know which capabilities members can access currently. For settings managed by RBAC, both the org setting and role setting are required to be on for users to get access.

**Back up your member list.** Export a CSV of your current members from **[Organization settings > Members](https://claude.ai/admin-settings/members)** before making any changes. If something goes wrong during migration, this gives you a reference to restore access. See **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans)**.

**Determine which teams or functions need each capability.** For example, Engineering gets Claude Code + Fast Mode and Marketing gets Cowork + Web Search. From here, define your custom roles.

**Dual-seat plans.** If your organization is on a dual-seat Enterprise plan (with Chat and Chat + Claude Code seats), custom roles don't override seat-level restrictions. A member assigned to a Chat-only seat can't access Claude Code even if their custom role grants it. The same applies in reverse: if a member's custom role doesn't grant the chat capability, they won't have chat access regardless of their seat type. Plan your role structure with seat assignments in mind.

**Note:** "Chat + Claude Code" refers to a seat type on legacy dual-seat plans. The "chat" capability in custom roles is separate—it governs chat access for any member whose role is set to "Custom" on any plan.

**Decide how you'll create groups.** You can create groups manually in Claude, or sync them from your identity provider (IdP) via SCIM. You can also use both methods simultaneously. If you plan to use IdP groups from Okta, Entra ID, or another provider, make sure SCIM directory sync is configured. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

**Add the connectors you plan to govern.** Connector permissions only cover connectors that an Owner or Primary Owner has already added under **Organization settings > Connectors** and connected with admin credentials. Review your organization-wide tool policy there as well, since role grants narrow within it and can’t widen past it. See **[Use connectors to extend Claude’s capabilities](https://support.claude.com/en/articles/11176164-)**.

---

## Planning your role structure

Before creating anything, decide which features each team or group of members should have access to. Here are four common patterns:

### Base plus additive roles

This is the recommended approach for most organizations. Create a "Standard Access" role for everyone with common features like web search, memory, and projects. Then create additive roles that grant specific capabilities—for example, a "Cowork Enabled" role that only adds Cowork. Assign all members to the base role through an "All Users" group, and add specific members to additional groups that layer on extra features.

Before you save an additive role, turn off everything it doesn't need to add, because new roles start with everything on. For "Cowork Enabled," set "Capability access" to "Only selected" on the Capabilities tab, click "Clear all," then turn on Cowork. Set "All connectors" to "Blocked" on the Connectors tab, and turn off every model you can on the Models tab. Haiku models always stay on. Members keep the access their other roles give them.

This pattern is flexible because permissions are additive—combining a base role with additive roles composes cleanly without conflicts.

### Tier-based roles

Create distinct tiers: "Full Access" with all features, "Standard Access" with most features, and "Restricted Access" with minimal features. Each member goes into exactly one group assigned to one tier.

### Department-based roles

Create roles that map to departments: "Engineering" with chat, Cowork, Claude Code, and code execution; "Research" with chat, web search, memory, and projects; "Business" with chat, web search and projects only. Assign each department group to its corresponding role.

### Admin delegation roles

Create roles that delegate parts of administration without granting the Owner role. A custom role with admin permissions does not need any user capabilities, and vice versa. You could create a "Finance" role that grants Billing access but no chat or Claude Code capability, or an "Engineering Lead" role that grants Claude Code plus Analytics view access. To give a role every admin permission an Owner has, turn on **Owner access** (beta). Learn more **[about admin permissions for custom roles](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans#h_536123d968)**.

---

## Step 1: Audit your current settings

1. Review which features are currently enabled or disabled at the organization level in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

2. Go to **[Organization settings > Members](https://claude.ai/admin-settings/members)** to export or review your member list.

3. Note each member's current built-in role (User, Admin, or Owner).

4. For each team or department, decide which features they need access to.

Remember: any feature you want to control per-group must be **enabled** at the organization level. If a feature is toggled off at the organization level, no custom role can grant access to it.

**Important:** Unlike members with the User role, members assigned to custom roles don't automatically inherit organization-enabled capabilities. Every capability a "Custom" role member needs must be explicitly granted by a custom role assigned to one of their groups.

---

## Step 2: Create custom roles

Create your custom roles before enabling any features or migrating members. This ensures your roles are ready to enforce access the moment features turn on.

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Click "Add  role."

3. Name the role. A new role starts with all capabilities, all connectors, and all available models. To leave out features in beta or research preview, choose "All generally available" on the **Capabilities** tab. If you turn on computer use (beta) later, clear this role in the list that opens. To narrow the role further, use the **Capabilities**, **Connectors**, and **Models** tabs. The line beside "Save" shows what the role includes.

4. On the **Permissions** tab, set admin permissions for the role. See **Step 3**.

5. On the **Connectors** tab, set connector permissions for the role. See **Step 4**.

6. On the **Models** tab, set model access and a default model for the role. See **Step 5**.

7. Click "Save."

8. Repeat for each role in your plan.

Role changes may take up to 15 minutes to take effect. Members may need to refresh their browser to see updated access.

See **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)** for details on available capabilities, admin permissions, and connectors.

---

## Step 3: Configure admin permissions (optional)

Set admin permissions on each role to delegate access to admin settings, like billing, user management, or privacy, without granting the Owner role. This step is optional. If you don't configure it, roles grant no admin access and administration stays with Owners and Primary Owners. For what each permission area covers, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

### Locate the Permissions tab

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open an existing role, or click “Add role” to create one.

3. Select the **Permissions** tab, between **Capabilities** and **Connectors**.

### Set admin permissions

The **Permissions** tab lists each admin area: Identity & Access, Billing, Analytics, Privacy, User Management, Libraries, and Directory. Set each admin area to one of the following options:

- **No access:** The member doesn't see this area in their organization settings.

- **Can view:** View grants read-only access. The member sees the same pages and settings as someone who can manage that area, but every control is disabled or shown as read-only. Use this permission level for compliance reviewers, finance auditors, security teams, or anyone who needs to see the configuration without changing it.

  - Analytics is an exception: It has no "Can manage" level, and "Can view" isn't read-only.

  - Where surveys are available, the member can create, close, and delete surveys, and export responses with each respondent's email.

  - Where smart reports are turned on, the member can also create, share, and delete them.

  - Where Smart Reports MCP (beta) is turned on, the member can also ask Claude about usage and spend across the whole organization and, if an owner allows it, about individual sessions. To break down answers by group, the role also needs permission to view Identity & Access.

- **Can manage:** Manage grants full read and write access to the area and includes view access.

Within an area, you grant all of View or all of Manage. You can't grant or restrict individual pages or settings.

The **Permissions** tab also includes **Owner access** (beta), which gives the role all the admin permissions of an Owner. Only Owners, Primary Owners, and custom roles with Identity & Access set to Manage can turn it on. Learn more about **Owner access**.

**Note:** A role with Identity & Access set to Manage can create and edit groups and roles, including its own role definition, and can turn on **Owner access**. Members with this permission can expand their own access, so reserve it for trusted security and IT administrators.

### Verify enforcement

Verify admin permissions after you’ve migrated members to "Custom" roles (Step 8). See **Step 11: Verify and monitor**.

---

## Step 4: Configure connector permissions (optional)

Set connector permissions on each role to control which connectors, and which tools on those connectors, the role can use. This step is optional. If you don’t configure it, your roles fall back to the default behavior described below. For how the permission model works end to end, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

**Important:** When Anthropic enables connector permissions for your organization, every existing custom role is seeded with the “All connectors” grant at “Always allow.” Because “Always allow” is the most permissive grant, your organization-wide tool policy alone determines each member’s effective ceiling at enablement. Members neither gain nor lose access at enablement. Your first configuration pass narrows from that baseline.

**Note:** A newly created role defaults to "Always ask" (previously "Needs approval") on every connector. The line beside "Save" shows this default. Raise a connector to "Always allow" or lower it to "Blocked" as needed. Changing a single connector sets "All connectors" to "Custom," so connectors added later are "Blocked" for this role until you set them.

### Locate the Connectors tab

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open an existing role, or click “Add role” to create one.

3. Select the **Connectors** tab, next to **Permissions**.

The default settings for new roles are permissive. When creating or modifying a role, confirm the settings on each tab to avoid granting unintended permissions.

### Set connector-level permissions

The **Connectors** tab lists an **All connectors** row at the top, followed by every connector your organization has added. Each row has a dropdown with four options:

- **Always allow:** Every tool on the connector is available, and members can set their own approval to “Always allow.”

- **Always ask:** Every tool is available, but members confirm each call. This level adds no confirmation in Claude Code sessions in Claude Desktop that run locally or over SSH. Unless your organization-wide tool policy is also "Always ask," Claude Code's own permission mode and saved rules decide, so a tool can run without asking. Scheduled tasks in the cloud may wait for approval or finish without tools on Always ask. Scheduled tasks on a member's computer, other than Claude Code routines, do the same once Claude Desktop is up to date.

- **Blocked:** The connector is hidden from members with this role.

- **Custom:** Set each tool on the connector individually. See “Set per-tool permissions” below.

Choosing “Always allow,” “Always ask,” or “Blocked” applies that level to every tool on the connector. The **All connectors** row works the same way one level up: it sets a baseline for every connector at once, including any connector you add later. Use it to set a role’s default, then override individual connectors.

### Set how members connect

The **How members connect** dropdown controls whether the role's members sign in to connectors with their own accounts or through auto-connect:

- **Individually:** Members sign in to each connector with their own account.

- **Auto-connect:** Members connect automatically through the identity source set for each connector, without signing in themselves.

- **Set per connector:** Choose Individually or Auto-connect separately for each connector, instead of one setting for all of them.

If a connector has both **Individually** and **Auto-connect** turned on, Claude tries auto-connect first. If that fails, members can still sign in individually with their own account, so they're not locked out of the connector while an identity provider issue gets resolved.

Choosing **Individually** or **Auto-connect** in the **All connectors** row sets a baseline for every connector at once, including any connector you add later. Use it to set a role’s default, then override individual connectors.

### Set per-tool permissions

Set a connector to **Custom** to reveal its tools as individual rows. You can choose "Always allow," "Always ask," or "Blocked" for each tool.

Per-tool permissions let a role reach part of a connector. For example, with Jira set to **Custom**, its `search_issues` tool set to “Always ask,” and every other Jira tool set to “Blocked,” members with the role can search Jira but nothing else. Claude only sees the tools you’ve granted, so asking it to create a ticket returns “I don’t have a tool for that” rather than an error.

### Review cross-role conflicts

Because connector permissions are additive across roles, blocking a connector in one role has no effect on a member who also holds another role that grants it. Each connector row shows a warning when other roles grant the same connector at a different level. The warning names those roles and links to them, and the most permissive grant is the one that applies.

If you have unsaved edits when you open a linked role, you’re asked to discard them first.

### Verify enforcement

Verify connector permissions after you’ve migrated members to "Custom" roles (Step 8). See **Step 11: Verify and monitor**.

**Important:** If your organization uses Claude Code, enabling connector permissions also applies your organization-wide tool policy to Claude Code. This can only narrow tool access there, never widen it, and it affects all members. Review your organization-wide tool policy before enablement if Claude Code is widely deployed. Connector permissions and Claude Code Managed Settings compose by most-restrictive. See **[Claude Code settings](https://code.claude.com/docs/en/settings#settings-files)**.

**Note:** Whether members can set "Always allow" on write-capable connector tools in Cowork is additionally controlled by the organization setting **Allow "Always allow" for connector tools**, which is off by default. Role grants can't override it. Learn more about the **[Cowork approval setting for write tools](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans#h_1bd1fa754d)**.

---

## Step 5: Configure model access (optional)

Set model access on each role to control which Claude models the role can use, cap the maximum effort level per model, and choose the model new conversations start on. This step is optional; if you don't configure it, new roles can use every model that's enabled at the organization level, at any effort level, and start on the organization default model.

For how the model access and default model settings work end to end, see **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)** and **[Set a default model for your organization](https://support.claude.com/en/articles/15330088)**.

### Locate the Models tab

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**.

2. Open an existing role, or click "Add role" to create one.

3. Select the **Models** tab, next to **Connectors**.

### Set model access

Under **Model access**, turn each model on or off for this role. Models disabled at the organization level appear but can't be enabled here until you turn them on for the organization in **[Organization settings > Models](https://claude.ai/admin-settings/models)**. Haiku models are always on and can't be disabled.

To cap the effort level a role can select on a model, click the gear icon next to the model and choose a level.

Under **Default model**, optionally select the model new conversations start on for this role. Only models the role has access to can be selected.

### Verify enforcement

Verify model access after you've migrated members to "Custom" roles. See **Step 11: Verify and monitor**.

---

## Step 6: Create groups and assign roles

1. Navigate to **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**.

2. Click “Add group” to create a group for each team or tier in your plan.

3. Assign each group to the custom roles you created in step 2.

4. Add members to the appropriate groups.

If you use SCIM directory sync, you can sync groups from your identity provider instead of creating them manually. For details on SCIM group sync, see **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**.

**Multiple organizations under the same parent organization:** Groups are managed at the parent organization level and propagate to all child organizations. You may see members from other organizations listed in a group—this doesn't mean they have access to your organization. Custom roles assigned to a group only grant capabilities to members who are part of your specific organization.

If you request to move an organization from one parent to another (this is rare in practice), groups and roles will become undefined and you will need to re-create them.

**Important:** If your organization uses Invite only or JIT provisioning, you can only use manually created groups for RBAC. SCIM-synced groups aren't supported in these modes.

---

## Step 7: Verify group and role assignments

Before migrating members to custom roles, confirm that every member you plan to migrate is in at least one group assigned to a custom role. Members who are migrated without group or role coverage will lose access to all governed features.

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Use the Role and Group filters to identify members who aren't assigned to any group.

3. Alternatively, click "Export CSV" to download the full member list with role and group columns for review.

4. Add any unassigned members to the appropriate groups before continuing.

---

## Step 8: Migrate members to custom roles

For custom role capabilities to take effect, members must have their role set to "Custom." Members with the User, Admin, or Owner roles get their permissions from those roles directly, not from custom roles.

**Important:** Complete this step only after you’ve created your custom roles, configured admin and connector permissions if you’re using them, created your groups, and verified all members are assigned to groups. Members moved to custom roles before setup is complete will immediately lose access to all governed features and their previous role. Switching an Owner or Admin to custom roles removes their Owner or Admin access, so don't migrate Owners or Admins unless you intend to replace that access with custom role permissions. To keep an Owner's admin access, add them to a group whose role has **Owner access** turned on before you change their role.

Choose the migration path based on whether your organization already enabled group mappings:

### Path A: Enable group mappings (only if already in use)

Use this path only if your organization already enabled group mappings for role assignment. If you aren't already using this setting, skip to Path B.

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. In the role mappings section, assign the IdP groups you want governed by custom roles to the "Custom" role.

3. Save your changes. Members in those IdP groups are migrated to "Custom" roles on the next sync.

Members in IdP groups mapped to "Custom" roles follow the permissions of the custom roles assigned to their groups in Claude. Members in IdP groups mapped to User follow the organization-level capability settings. If a member is in groups across both mappings, "Custom" roles take precedence.

### Path B: Bulk assignment tool

Use this path if your organization hasn’t enabled group mappings.

**Warning:** If you didn’t already enable group mappings, do not enable it during RBAC setup. Enabling it without first assigning all members to mapped groups can result in members losing access to your organization.

1. Navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**.

2. Use the Role and Group filters to select the members you want to migrate.

3. Click "Update # selected."

4. Under **Action**, select "Change role."

5. Under **Role**, select "Custom."

6. Click "Update members."

We recommend migrating a pilot group first—one team or department—and verifying their access is correct before expanding to the rest of the organization.

### Gradual rollout

Whichever path you use, we recommend migrating in stages:

1. Start with a pilot group of one team or department.

2. After migration, verify the pilot group has the correct feature access based on their group and role assignments.

3. If something isn't right, switch the affected members back to their previous role while you adjust.

4. Expand to more members once you've confirmed the setup works.

---

## Step 9: Enable features at the organization level

Only enable organization-level features after roles, groups, and member migration are complete. This ensures custom role capabilities are already in place, with no window where unauthorized members could access a feature.

For any feature you want to control per-group:

1. Navigate to the feature's settings page in **Organization settings** (for example, **[Organization settings > Cowork](https://claude.ai/admin-settings/cowork)**).

2. Enable the feature at the organization level.

Enabling a feature at the organization level doesn't mean everyone gets it—custom role permissions are already in place to control who can use it. Think of the organization-level toggle as making the feature "available for role-based assignment" rather than "on for everyone."

**Note:** This includes the Design, Slides, Docs, and Organization artifacts in Explore settings in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. Users without the **Artifacts** capability can still open artifacts shared with them, comment on them, and change their data, up to Contributor access. They can't create, edit, publish, or share artifacts.

---

## Step 10: Apply a group spend limit (optional)

To assign a per-user monthly spend limit to a group:

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Select the "By group/tier" tab under **Spend limits**.

3. Click "+."

4. Select a group, then add a custom limit. If you see "Add individual limit," click it to set the group's limit for each member, and clear the suggested pooled budget if you don't want one.

5. When you're done, click "Add spend limit" or "Add pooled budget," whichever you see.

Note the following precedence rules:

- A member's own limit always overrides group limits, regardless of which is higher.

- If a user belongs to multiple groups with different limits, the **When members have more than one limit** setting (previously **Member limit from groups**) under **Spending defaults** controls whether the highest or lowest limit applies.

- Org-wide limits remain the hard ceiling.

Membership changes take effect automatically—users inherit or lose limits as soon as their group membership changes. Group spend limits are available on usage-based Enterprise plans and on seat-based Enterprise plans with **[usage credits](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)** turned on.

---

## Step 11: Verify and monitor

1. **Spot-check access**: Open the "⋮" menu on the right side of a member's row in **[Organization settings > Members](https://claude.ai/admin-settings/members)** and select "View effective role." The modal shows every capability, admin permission, and connector the member has across all their roles, with a "Granted by" label naming which role provides each one. You can do the same for a group from **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. For details, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452)**.

2. **Test the restricted state**: Log in as (or ask) a member who should not have a feature like Cowork. They should see it greyed out with the message "Contact your admin to request access to this feature."

3. **Test the granted state**: Confirm a member who should have the feature sees it working normally.

4. **Check edge cases**: Test members in multiple groups, members with no group, and new members joining via SSO.

**If you configured admin permissions, also check:**

- **Group and role assignments:** Owners can verify a member's access by checking their group assignments on the Members page and the roles those groups are assigned to on the Roles page.

- **Organization settings:** In organization settings, the member only sees the sections their admin permissions cover. Everything else is hidden from their settings. Members with view access see pages as read-only, with controls disabled.

- **Analytics access:** Members with Analytics access will view analytics in **[Settings > Analytics](https://claude.ai/analytics/activity)**, not organization settings.

**If you configured connector permissions, also check:**

- **Connector menu:** blocked connectors don’t appear, and connectors with at least one granted tool do.

- **Connector settings:** blocked tools are grayed out with “This tool is not enabled for your role. Contact your administrator.” Tools capped at “Always ask” show as “Needs approval” with a lock icon, and members can still choose “Blocked.”

- **In a conversation:** ask Claude to use a blocked tool, and it reports it has no tool for the task. Ask it to use an “Always ask” tool, and the approval prompt appears without an “Always allow” option.

**If you configured model access, also check:**

- **Model picker:** disabled models don't appear, and the effort menu stops at the role's cap.

- **In a conversation:** ask the member to switch to a disabled model. It shouldn't be listed, and in Claude Code CLI, /model <disabled-model> returns an error.

Role changes may take up to 15 minutes to take effect across the platform. Members may need to refresh their browser to see updated access.

---

## Use SCIM with role-based capabilities

SCIM connects to your role-based capabilities through two mechanisms that work together.

**Important:** Set these up in this order. Members in groups mapped to "Custom" have no permissions until their groups are assigned to custom roles.

1. Save SCIM directory sync with **Enable group mappings** off and let the initial sync finish.

2. In **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**, click "Check for updates" and confirm the sync.

3. Assign the synced groups to your custom roles, and to group spend limits if you use them.

4. Turn on **Enable group mappings** and map the groups to "Custom."

### IdP group-to-role mapping

This controls which built-in role a member gets when they're provisioned. Map your IdP groups to "Custom" roles so that new members' access is automatically governed by custom role capabilities.

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. In the role mappings table, map your IdP groups to "Custom" roles.

### Group sync

This pulls your IdP groups into Claude so they can be assigned to custom roles.

1. Navigate to **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**

2. Click "Check for updates" in the **SCIM sync** section.

3. In the dialog that opens, review the preview, which shows changes to members but not groups. Then click "Sync." The sync covers both, so it can affect provisioning and member access.

4. Your IdP groups appear as SCIM-sourced groups in the list.

5. Assign SCIM groups to custom roles just like manually created groups.

6. In your IdP, only push the groups you actually intend to use for RBAC or spend limits. Syncing all IdP groups can slow page loads in the Groups section.

**Note:** Custom role permissions only apply to members with "Custom" roles selected in **[Organization settings > Members](https://claude.ai/admin-settings/members)**. If you map an IdP group to a different role (like User) through the group-to-role mapping but assign that same SCIM group to a custom role, the custom role's permissions have no effect—the member gets their permissions from their assigned role instead. To use custom roles, make sure the IdP group is mapped to "Custom."

### Ongoing management with SCIM

- To grant a member access to a feature, add them to the appropriate IdP group. On the next sync, they pick up the custom role assigned to that group.

- To revoke access, remove them from the IdP group. On the next sync, the permission is removed.

- Click "SCIM sync" in the Groups section to force an immediate sync rather than waiting for the next scheduled sync.

---

## Rollback plan

If you notice your role structure is misconfigured after migration:

1. Turn off any organization-level features that were enabled as part of the migration.

2. Change affected members back to their previous built-in role (for example, User).

3. They immediately regain the static permissions from that role, and custom role permissions stop applying.

4. Adjust roles and groups as needed, then re-migrate.

If you enabled group mappings during setup and lost admin access, follow the recovery steps in **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning#h_74979446b3)** under "I lost Admin/Owner access after enabling group mappings."

---

## Frequently asked questions

### Do I need to enable a feature at the organization level if I only want some members to have it?

Yes. The organization-level toggle must be on for custom roles to control per-member access. If a feature is off at the organization level, no one can access it regardless of their role. Think of it as a main switch—custom roles control who gets access underneath it. This includes the Design, Slides, Docs, and Organization artifacts in Explore settings in **Organization settings > Artifacts**.

### What happens if a member whose role is set to "Custom" isn't in any groups?

They have no custom role permissions, so all features that require permissions are greyed out or hidden. Make sure every member whose role is set to "Custom" is in at least one group that's assigned to a custom role.

### A model is missing from a member's model picker.

Either the model is disabled at the organization level (**[Organization settings > Models](https://claude.ai/admin-settings/models)**) or none of the member's custom roles grant it. Org-level disables affect everyone, including Owners and Admins.

### What if a custom role doesn't grant chat access?

Members in that role won't see Claude's chat interface. They'll land on their settings page when they sign in. If their role grants other products like Cowork or Claude Code, those remain accessible from their settings page and from the relevant apps.

Chat is enabled by default in all custom roles, so you only need to worry about this if you intentionally toggled chat off for a role.

### Can I use both built-in and custom roles?

Yes. Members with the User, Admin, or Owner roles are unaffected by custom role permissions because they get their permissions from those roles directly. Only members with a role set to "Custom" are controlled by the group-and-role system. This allows gradual migration.

### What if a member is in two groups with different roles?

Permissions are additive. If any role in a member's chain grants a feature, they have it. You can't use a role to remove a permission granted by another role.

Mobile app restrictions work differently: if any of a member's custom roles restricts mobile apps, that restriction applies. Learn more about **[restricting access to Claude Mobile apps](https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps)**.

### Can I use SCIM groups and manual groups together?

Yes. Both types can be assigned to custom roles. The difference is that SCIM group membership is managed in your identity provider, while manual group membership is managed in Claude's organization settings.

### Are Owners and Primary Owners affected by custom role permissions?

No. Owners and Primary Owners always have full access to all features.

### How does this work across parent and child organizations?

Groups and SCIM sync are managed at the parent organization level and shared across all child organizations. Role and spend limit assignments are configured independently in each child organization—changes in one child organization don't affect others. Group membership changes and SCIM resyncs propagate across all child organizations under the same parent.

### What happens to my existing custom roles when connector permissions are enabled?

Each existing role is seeded with the “All connectors” grant at “Always allow,” so members’ access doesn’t change at enablement. You narrow access from there.

### What’s the default connector permission on a new role?

"Always ask" on every connector. The line beside "Save" shows this default.

### What happens when I add a new connector after my roles exist?

A role whose “All connectors” row is set to “Always allow,” “Always ask,” or “Blocked” covers the new connector at that level automatically. A role whose “All connectors” row is set to “Custom” treats the new connector as “Blocked” until you set it.

### I blocked a connector in a role, but a member with that role can still use it. Why?

Check whether the member holds another role that grants it, since the most permissive grant wins across roles. The conflict warning on the connector row lists those roles. Also confirm the member’s role is set to "Custom."

### My organization-wide tool policy already blocks a tool. Do I need to block it in every role?

No. The organization-wide policy is the ceiling. A tool blocked there is blocked for everyone, regardless of role grants.

### A member's role and the organization-wide policy are both set to "Always allow," but "Allow for all tasks" is grayed out in Cowork. Why?

Cowork has a separate organization setting, **Allow "Always allow" for connector tools**, that gates write-capable connector tools. It's off by default. Until it's turned on, "Allow for all tasks" stays grayed out regardless of role grants and tool policies, and previously saved always-allow preferences aren't honored, except in scheduled tasks. Read-only tools are exempt only when the connector annotates them as read-only, which most custom connectors don't. For more information, see **[Connector tool approvals](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans#h_1bd1fa754d).**

### Can a role grant a tool that the organization-wide policy sets to “Always ask”?

The role can grant it, but the stricter setting wins, so the tool is capped at “Always ask.” Members see it as “Needs approval” with a lock icon. To let members set “Always allow,” raise the organization-wide policy to “Always allow” first.

### Can I grant one tool on a connector without granting the whole connector?

Yes. Set the connector to “Custom,” set the one tool to “Always allow” or “Always ask,” and leave the rest “Blocked.”

### Do connector permissions apply to built-in tools like web search or code execution?

No. Built-in features are governed on the Capabilities tab. The Connectors tab governs connectors your organization has added.

### How quickly do connector permission changes take effect?

Role changes may take up to 15 minutes to take effect. Members may need to refresh their browser.

### Can someone in a custom role with permissions give themselves more access?

Only if their role includes Identity & Access set to Manage, which covers editing roles and groups. Reserve that permission for trusted security and IT administrators, since it can be used to change role definitions including their own.

### Can I give admin permissions to a member on the User, Admin, Owner, or Primary Owner role?

No. Admin permissions only apply to members in a custom role. Members on a built-in role keep the access that role grants. To give someone specific admin permissions, change the member to a custom role and add them to a group assigned to a role with the permissions they need. Keep in mind this removes their previous built-in role access. To keep the full admin access of an Owner, use a role with **Owner access** turned on.

### Can an Owner get capabilities or model access from custom roles?

Not while their role is Owner, because Owners get their permissions from that role directly. Instead, change their role to "Custom" and add them to groups whose roles grant **Owner access** plus the capabilities and models they need. They keep an Owner's admin permissions, and their feature access follows their custom roles. Owner access doesn't cover the Primary Owner role.

### What does someone see when they don’t have permissions for a certain setting?

Organization settings only shows the sections their permissions cover. Sections they don’t have access to are hidden entirely from their organization settings.

### How do I audit who has admin access?

**[Organization settings > Roles](https://claude.ai/admin-settings/roles)** shows the admin permissions each custom role grants, and **[Organization settings > Groups](https://claude.ai/admin-settings/groups)** shows which groups are assigned to each role and who belongs to them. To check a specific member, look up their groups on **[Organization settings > Members](https://claude.ai/admin-settings/members)**, then the roles those groups are assigned to.

### What if someone needs permissions across multiple areas?

Create one role that grants access to multiple areas, or add the member to multiple groups whose roles cover the areas they need. Permissions combine additively.
---

SOURCE: https://support.claude.com/en/articles/14604406-claude-design-admin-guide-for-team-and-enterprise-plans

# Claude Design admin guide for Team and Enterprise plans

Claude Design lets your team create on-brand designs, prototypes, and interactive microsites through conversation with Claude. Presentations now have their own tool, Claude Slides.

Claude Design is available on Free, Pro, Max, Ultra, Team, and Enterprise plans. It's on by default on Team and Enterprise plans.

**Note:** Settings for artifacts, templates (including **Design**), design systems, and sharing live in one place now. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**. This guide covers how to roll out Claude Design with a design system in place.

Claude Design works best when a **design system** is set up for your organization first. This ensures every project your team creates stays true to your brand, typography, color palette, and component patterns. This guide walks you through enabling Claude Design, setting up the right foundation, and rolling it out to your team.

**[Create an artifact with Claude](https://claude.ai/artifacts)**

---

## Turn on Claude Design for your organization

### Claude Design in conversations and the Artifacts tab

To turn on the **Design** template, see the instructions in **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.

### Projects from the standalone version

The standalone version of Claude Design closed on December 14, 2026. People use the **Artifacts** page in Claude to move or download projects that haven't moved. For that to work, keep these settings on:

- **Claude Design [standalone]** in **[Organization settings > Claude Design](https://claude.ai/admin-settings/claude-design)**

- **Artifacts** in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**

- **Design systems** in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**, to move design systems. It's off by default on Enterprise plans.

On Enterprise plans with custom roles, each user's role needs these capabilities too.

With the HIPAA-ready configuration, moved projects and design systems aren't covered under your BAA, so keep protected health information (PHI) out of them.

**Important:** If your organization has a retention period that covers artifacts, a project or design system that moves, or has already moved, to Claude can be permanently deleted if nobody opens it for that period. Learn more in[**Move from standalone Claude Design to Claude**](https://support.claude.com/en/articles/17440474) and **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198)**.

Before you turn on broad access, read through the rollout approach below. Turning on Claude Design without a design system in place means your team gets functional but generic output.

---

## The design system: why it comes first

The single most important thing you can do before rolling out Claude Design is have an experienced designer set up your organization’s design system. Once in place, every project your team creates automatically reflects your brand.

This means your rollout has a natural sequence: design system setup first, then broader access.

### Who should set up the design system

For best results, we recommend pulling in designers across both brand and product design. Together they can ensure the design system covers both brand identity and product UI patterns.

### What they’ll do

1. Ask an Owner to turn on **Design systems** in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**, if it's off.

2. Gather brand assets, such as codebases, slide decks, or other design references.

3. Create the design system from a chat or from Claude Code. See **[Set up your design system in Claude Design](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)**.

4. Validate that Claude generates designs consistent with your brand.

Anyone with access to design systems can create one. Only an Owner or Primary Owner can share a design system with everyone in your organization or set the default.

---

## Recommended rollout phases

On Enterprise plans, you can phase access to Claude Design using **[custom roles](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**, with the **Design** capability (under **Artifacts**).

### Phase 1: Design system setup

- **Who:** 2–4 trusted designers and design leads across brand and product design.

- **Goal:** Create and validate your organization’s design system, including product templates everyone can use as a starting point.

- **Checkpoint:** Review generated output for brand consistency before proceeding.

### Phase 2: Design team onboarding

- **Who:** Full design team.

- **Goal:** Build familiarity with Claude Design; stress-test the design system across real projects.

- **Checkpoint:** Gather feedback on design quality and refine the design system if needed.

### Phase 3: Product and UX onboarding

- **Who:** Product managers, UX researchers, and adjacent functions.

- **Goal:** Enable faster prototyping and design collaboration beyond the design team.

- **Checkpoint:** Observe usage throughout the organization and gather feedback on usability.

### Phase 4: Broader organization

- **Who:** Entire organization or specific departments.

- **Goal:** Make design creation available widely while maintaining brand consistency.

- **Checkpoint:** Observe usage throughout the organization and gather feedback on usability.

### Rollout tips

- Announce each phase clearly so people know when their turn is coming.

- Consider running a short training session or office hours during early phases.

- Establish a feedback channel for design system improvements.

- Share examples of creative uses of Claude Design internally to help foster creativity.

---

## What your team can do with Claude Design

Once set up, your team can use Claude Design to:

- **Create prototypes and mockups:** Describe a UI and get a working interactive prototype.

- **Build presentations with Claude Slides:** Make on-brand decks from notes, reports, or an existing conversation, and export them to PowerPoint or PDF. Claude Slides has its own setting in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

- **Design microsites and landing pages:** Create polished single-page sites.

- **Iterate with inline comments:** Annotate designs directly on the canvas and ask Claude to implement changes.

- **Hand off to engineering:** Export design intent for use with Claude Code or your existing development workflow.

---

## Frequently asked questions

### Do all team members need to upload brand assets?

No. Once an Owner or Primary Owner sets your design system as the default, it's preselected when people start a new design. Team members just start creating.

### Can we have multiple design systems for different brands or sub-teams?

Yes. Organizations can have multiple design systems.

### What happens if someone starts using Claude Design before the design system is set up?

They’ll get functional designs, but the designs won’t reflect your brand. We strongly recommend completing design system setup first for the best team experience.

### How many users can we onboard at once?

There are no strict limits, but we recommend the phased approach outlined above to ensure quality and successful adoption across your organization.

### Can we export or archive generated designs?

Claude Design supports export to HTML, PDF, PNG, and ZIP, hand-off to Claude Code, and sending designs to the partner tools listed in **[Get started with Claude Design](https://support.claude.com/en/articles/14604416)**.
---

SOURCE: https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan

# Use the Claude Agent SDK with your Claude plan

**Update October 7, 2026:** Claude Max, Ultra, and Team plans now include **[monthly API credits](https://support.claude.com/en/articles/17154008)**. They cover the Claude API, Claude Managed Agents, and the Claude Agent SDK and `claude -p` when you run them with an API key from your linked Claude Console organization. Nothing changes for your plan: when you’re signed in with your Claude plan, the Claude Agent SDK and `claude -p` still draw from your subscription limits.

**Update June 15, 2026:** We’ve paused the previously-announced changes to Claude Agent SDK usage. For now, nothing has changed: Claude Agent SDK, `claude -p`, and third-party app usage still draw from your subscription limits.
---

SOURCE: https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan

# Claude Fable models on your plan

We previously ran a promotion that allowed you to use up to 50% of your weekly subscription limit on Claude Fable 5 at no extra cost. That promotion ended on July 19, 2026 at 11:59:59 PM PT, and it applied to Fable 5 only. Claude Fable 5.2 and 5.1 were never part of it.

Fable 5 models all work the same way on your plan. On Max plans, Ultra plans, premium seats on Team plans, and premium seats on legacy seat-based Enterprise plans, all three models are a standard part of your plan. On Pro plans, standard seats on Team plans, and standard seats on legacy seat-based Enterprise plans, all three models run on pay-as-you-go usage credits. This article explains how they work on each plan, how to access them, and what happens when you reach your usage limits.

Claude Fable 5.2, Claude Fable 5.1, and Claude Fable 5 are available on all paid plans (Pro, Max, Ultra, Team, and Enterprise).

**Note:** The Claude Fable 5.2 launch offer for Pro plans and standard seats on Team plans ended on November 16, 2026. On other eligible plans, Fable limit resets from the launch expire on March 8, 2027. Learn more about the **[Claude Fable 5.2 launch offers](https://support.claude.com/en/articles/17506494)**.

## How Fable models work on each plan

- **Max and Ultra plans, premium seats on Team plans, and premium seats on seat-based Enterprise plans:** Fable models are included as a standard part of your plan. You can use up to 50% of your weekly usage limits on Fable models at no extra cost. They draw from your plan's regular weekly usage limits and use them faster than other Claude models. When you reach your Fable limit, you can keep using Fable models with usage credits, or switch to another model to stay within your plan's usage limits.

- **Pro plans and standard seats on Team plans:** Fable models aren’t included in your plan's usage limits. You can use them with usage credits, which let you pay for usage beyond what your plan includes. Eligible Pro and Team standard seats qualified for a one-time credit when Fable 5 moved to usage credits in July 2026. That credit applied to the Fable 5 change only, and there's no equivalent one-time credit for Fable 5.2 or Fable 5.1. Learn more about the **[Claude Fable 5 one-time free credits promotion](https://support.claude.com/en/articles/15862783)**.

- **Standard seats on seat-based Enterprise plans:** Fable models aren’t included in your plan's usage limits. You can use them if your organization has enabled usage credits, which let you pay for usage beyond what your plan includes. Standard seats on seat-based Enterprise plans don't qualify for the one-time promotional credit.

- **Usage-based Enterprise plans:** Access to Fable models is billed at standard API rates. For current per-model pricing, see our **[API pricing page](https://www.anthropic.com/pricing#api)**.

- **Claude API:** Access to Fable models is billed at standard API rates. For current per-model pricing, see our **[API pricing page](https://www.anthropic.com/pricing#api)**.

## How to access Claude Fable models

You can access Claude Fable models on:

- Claude on the web

- Claude Mobile

- Claude Desktop

- Claude Cowork

- Claude Code

- Claude Design

- Claude for Microsoft 365

- Claude Tag

In Claude on the web, Claude Desktop, and Claude Mobile, select “Fable 5.2,” "Fable 5.1," or “Fable 5” from the model picker. In Claude Code, Fable 5.2 requires version 2.1.321 or later, Fable 5.1 requires version 2.1.255 or later, and Fable 5 requires version 2.1.170 or later. To use Fable models in Claude Cowork, you need to be on the latest version of Claude Desktop.

## When you reach your Fable usage limit

On Max and Ultra plans, premium seats on Team plans, and premium seats on seat-based Enterprise plans, once you use up to 50% of your weekly usage limits on Fable models, you can continue in one of two ways: keep using Fable models with usage credits, or switch to another Claude model to keep working within your plan's usage limits.

On Pro plans, standard seats on Team plans, and standard seats on seat-based Enterprise plans, Fable models run on pay-as-you-go usage credits from the start, since they aren’t included in your plan's usage limits.

This works the same way across Claude on the web, Claude Mobile, Claude Desktop, Claude Cowork, and Claude Code. Learn more about **[usage credits](https://support.claude.com/en/articles/12429409)**.

---

## Frequently asked questions

### Why can’t I see Claude Fable models?

Check the following:

- You’re on a paid Claude plan. Fable models aren't available on the Free plan.

- If you’re using Claude Code, you’re on version 2.1.321 or later for Fable 5.2, 2.1.255 or later for Fable 5.1, or 2.1.170 or later for Fable 5.

- If you’re using Cowork, you’re on the latest version of Claude Desktop.

- Your organization hasn't enabled the Fable model you're looking for. On Team and Enterprise plans, an owner controls which models are available.

### Will this use my regular usage limits?

It depends on your plan. On the Max and Ultra plans, premium seats on the Team plan, and premium seats on the seat-based Enterprise plan, Fable models count toward your plan's usage limits, and you can use up to 50% of your weekly usage limits on Fable models at no extra cost. On the Pro plan, standard seats on the Team plan, and standard seats on the seat-based Enterprise plan, Fable models run on usage credits rather than your plan's usage limits.

### Will I get 50% more for my weekly limit for Fable models if I’m on the Max or Ultra plan, Team plan with premium seats, or a seat-based Enterprise plan with premium seats?

No. You can use up to 50% of your weekly limit on Fable models, but your use of other models draws from the same usage limits and you can never use more than your weekly limit. You can track both in your usage settings.

### I'm on the Pro or Team plan. Why is Fable 5 no longer included?

The earlier promotion that included Fable 5 in your plan's weekly usage limits ended on July 19, 2026 at 11:59:59 PM PT. On the Pro plan and standard seats on the Team plan, you can keep using Fable 5 with usage credits or by upgrading to the Max or Ultra plan.

Fable 5.2 and Fable 5.1 work the same way on these plans: outside the limited-time launch offers, neither is included in your plan's usage limits, and neither was part of the earlier promotion.
---

SOURCE: https://support.claude.com/en/articles/16634237-claude-team-plan-for-scientists

# Claude Team plan for scientists

**Note:** Our promotional pricing has reached capacity for labs in the following fields: Computer Science, AI/ML, Data Science and Informatics, and Software, Computer and Electrical Engineering. We encourage you to check back soon as we continue to make updates to this program. Promotional pricing has limited availability and is not guaranteed; final pricing is confirmed after verification at sign up, and **[terms apply](https://www.anthropic.com/legal/team-plan-for-scientists-terms)**.

## What is the Claude Team plan for scientists?

The **[Claude Team plan for scientists](https://claude.com/programs/team-plan-for-scientists)** gives academic and non-profit research groups and labs discounted access to a Claude Team subscription plan. Standard seats are free, and Premium seats are $15 per user per month. This discounted pricing is for verified research groups, available for 12 months and offered to a limited number of groups. Final pricing is confirmed after verification at sign up; **[terms apply](https://anthropic.com/legal/team-plan-for-scientists-terms)**.

A principal investigator (PI) can sign up directly, verify their eligibility, and then invite their whole group.

## What’s included?

Every seat includes everything in Claude Team:

- Claude Science, Claude Code, and Claude Cowork

- Central billing and administration

- Single sign-on (SSO)

This plan includes Claude Science. An Owner or Primary Owner needs to turn it on in **[Organization settings > Claude Science](https://claude.ai/admin-settings/claude-science)**.

Premium seats add five times more usage and higher limits for long-running analyses.

Claude Max, Ultra, and Team plans include monthly credits for the Claude API. On the Team plan for scientists, you’ll receive $20 USD per Standard seat and $100 USD per Premium seat. Credits for all seats are pooled into one monthly balance, capped at $500. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

## What does it cost?

- **Standard seats: $0 per user per month**

- **Premium seats: $15 per user per month**, or $180 per user per year with annual billing

This discounted pricing is available for 12 months from when you sign up. After 12 months, seats renew at the then-current price for this plan. We’ll notify workspace admins before that happens. **[Terms apply](https://anthropic.com/legal/team-plan-for-scientists-terms)**.

## Who is eligible?

Principal investigators (PIs) or equivalent at accredited universities and nonprofit research institutes working in the natural sciences, mathematics, computer science, engineering, and related fields are eligible to apply. Once verified, PIs can add additional group members including postdocs, graduate students, and researchers. Eligibility as PI is verified when you sign up.

**Note:** Our promotional pricing has reached capacity for labs in the following fields: Computer Science, AI/ML, Data Science and Informatics, and Software, Computer and Electrical Engineering. We encourage you to check back soon as we continue to make updates to this program.

If you’re at a for-profit company, contract research organization, or industry R&D team, this plan isn’t the right fit—see our standard Team and Enterprise plans. Visit **[our pricing page](https://claude.com/pricing)** to compare.

## How do I sign up?

1. Go to **[the program page](https://claude.com/programs/team-plan-for-scientists)** and start an application as the PI or lab lead.

2. Verify your eligibility. You’ll confirm your institutional affiliation. Most applications are reviewed within seven business days.

3. Once approved, you’ll get an email and can set up your workspace and invite your group right away.

## How many seats can I have?

From 1 to 25 seats per group.

## Frequently asked questions

### I’m already on the discounted Team plan. What changes?

This applies only to workspaces that were already on the discounted Team plan before August 27, 2026. If you’re applying the discount to a standard Team plan for the first time, see **[Can I apply the discounted Team plan pricing to my existing Team plan?](#h_80d427d957)** below. Your plan moves to the new pricing automatically for billing charges after August 27, 2026—no action needed. Any seats you add to your plan after August 27, 2026 will be billed at the new pricing. Your workspace admin will get an email with the details.

### My university already has a Claude Enterprise agreement. Should I use this?

Check with your institution first. If your campus has a Claude agreement, contact your account administrator. This plan is for small research groups whose institutions don’t have an enterprise agreement in place. If you’re an institution interested in Claude Enterprise, please **[contact us](https://claude.com/contact-sales)** and a member of our team will get in touch.

### What if my group stops using it?

If a group has no activity for 90 days, we may return it to standard Team pricing so that discounted seats go to active researchers. We’ll email the workspace admin before that happens.

### What if my project needs more than a seat provides?

AI for Science is Anthropic’s grant program for ambitious research projects that need more capacity than a seat provides. It’s application-based and reviewed on merit. Learn more about the program and how to apply here: **[Introducing Anthropic's AI for Science Program](https://www.anthropic.com/news/ai-for-science-program)**.

### Does Claude train on my data?

By default, Anthropic doesn’t train its models on user data from Team and Enterprise plans. If you explicitly opt in or submit feedback, those conversations may be used to improve our models or products.

### Can I apply the discounted Team plan pricing to my existing Team plan?

First, you must complete the **[application flow](https://claude.ai/labs-verification/attestation)** to verify your eligibility for the discounted plan. Once you are verified, you can apply the discounted pricing to an existing plan that you manage in **Settings > Account** under **Program verifications**.

If your existing Team plan is billed annually and you apply the discounted pricing partway through your annual term, your plan switches to monthly billing at the discounted rate. The unused portion of your prepaid annual term becomes a credit on your workspace’s billing account, and it’s applied automatically to your future monthly invoices until it’s used up. This is an account credit, not a refund to your original payment method.

**Note:** If all your seats are Standard seats ($0 per user per month), your monthly invoices will be $0. The credit stays on your account until a charge is generated, for example when you add Premium seats.
---

SOURCE: https://support.claude.com/en/articles/17005973-manage-pooled-group-budgets-on-enterprise-plans

# Manage pooled group budgets on Enterprise plans

A **[pooled group budget](https://claude.com/resources/articles/smart-reports-surveys-pooled-budgets)** gives a group one shared monthly amount that all its members draw from, on top of each user's own monthly spend limit. This article explains how pooled budgets work and how to set, prioritize, and monitor them.

Pooled group budgets are available on usage-based Enterprise plans and on Standard or Premium seat plans with usage credits enabled. Primary Owners, Owners, and custom roles with the **Billing** permission set to "Can manage" can set pooled budgets in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

## How pooled budgets work

A group spend limit applies to each group member separately, so every member gets the same monthly limit. A pooled budget adds one shared amount for the whole group.

Every request counts against both the user's own monthly spend limit and the group's pooled budget. The user stops when their own limit runs out, or when every pooled budget they can use is used up. When the pooled budget is used up, usage pauses for group members with no other pooled budget left until you raise the budget or it resets for the new month. After you raise it, group members can send messages again right away.

On Standard and Premium seat plans, pooled budgets only apply to **[usage credits](https://support.claude.com/en/articles/12005970)**. Seat-included usage does not count against a pooled budget. When a member's pooled budgets are used up, they can still use what their seat includes but are unable to use usage credits.

If the **When members have more than one limit** setting is "Lowest limit," the seat-type default limit isn't counted for members of a group with an active pooled budget above $0, unless that default is $0. Those members can spend past the seat limit, up to any other limit that applies to them, such as the pooled budget. The seat-type default limit counts again if you pause or remove the budget and the member has no other such budget.

**Note:** A pooled budget isn't an equal share for each person. If you set the member monthly limit to the pooled budget divided by the number of group members, you're back to one-person limits and lose the benefit of a shared budget. Set the member monthly limit as a guard rail against unusually high use by one person.

## Before you start

Check the following before you set a pooled budget:

- The group exists in **[Organization settings > Groups](https://claude.ai/admin-settings/groups)**. Learn more about **[managing groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932)**.

- Usage credits are enabled (Standard and Premium seat plans only). The spend limits table doesn't appear until they are.

- You've picked a group to start with. A single team with a clear owner is a good first choice.

## Choose starting amounts

If the group already has limits, look for "Switch to a pooled budget" when you set the budget. It suggests a pooled budget equal to the group's current limits added together, and it doubles individual limits. If the group doesn't have limits yet, or you don't see that option, use the guidance below.

Base your first amounts on last month's actual spend, not an estimate. You need two numbers for the group. Adding or editing limits for a group can suggest these automatically. You can also verify them in **Analytics**:

- **Last month's spend for the group:** In **Analytics**, filter the members table to the group and add up the spend.

- **The group's top spender:** The first row when you sort that table by spend.

A good starting point is a pooled budget of about three times last month's group spend, and a member monthly limit of about three times the top spender's spend.

For example, if a group spent $1450 last month and its top spender used $310, set the pooled budget to $4350 and the member monthly limit to about $950. With these amounts, requests for more should be rare and the pooled budget should last the month.

## Set a pooled budget

Set the pooled budget and the member monthly limit together from the group's row in the spend limits table.

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. Scroll to **Spend limits** and select the "By group/tier" tab.

3. Find the group, click the menu button to the right, and select "Edit limit and budget" (or "Edit pooled budget," if you see it).

4. Under **Monthly pooled budget**, enter an amount. If you see "Set amount," select it first: A suggested amount based on the group's recent usage is filled in, and you can change it.

  - If you see "Switch to a pooled budget" instead, click it, then click "Create pooled budget" and skip the remaining steps. This also doubles the group's individual limit and any custom limits set for specific members, up to the pooled budget. You'll see the group's new individual limit before you confirm, but not the new custom limits, so check those afterward.

5. Under **Individual limit** (the member monthly limit), enter an amount, or click "Add individual limit" first if you see it. If you see **Member monthly limit** instead, click "Use" to apply the suggested limit, or enter your own. If you don't want a member limit, select "No member limit" or click "Remove," whichever you see.

6. Click "Save."

If the limit for each member is too low for the pooled budget, you'll see either the lowest limit you can save or a warning with an option to raise it.

If the group doesn't have a spend limit yet, you can set a pooled budget when you add one. On the "By group/tier" tab, click the add button, select the group, set the amount under **Monthly pooled budget**, and click "Add pooled budget" or "Add spend limit," whichever you see. A monthly limit is optional.

## Change, freeze, or turn off a pooled budget

- **Change the amount:** Select "Edit limit and budget" (or "Edit pooled budget," if you see it) in the group's row menu and enter a new amount.

- **Freeze the group:** Set the pooled budget to $0, if the screen accepts it. Group members can no longer spend from this pooled budget.

- **Pause the pooled budget:** Select "Paused" if you see it. The amount is kept but not enforced until you select "Set amount" again. To remove the pool, select "No pooled budget," or "Remove budget" in the group's row menu, whichever you see. If you see neither, remove the group's spend limit.

- **Remove the group's spend limit:** This also removes the group's pooled budget.

## Set the budget priority for users in several groups

If a user belongs to more than one group with a pooled budget, the largest pooled budget pays first by default. When it is used up, the next largest with usage remaining pays. To choose the order yourself:

1. Navigate to **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**.

2. In the **Pooled budget priority** row under **Spending defaults**, select "Custom order." This row appears when at least two groups have pooled budgets.

3. Use the arrows to put the groups in order, with the most specific team first.

4. Click "Save order."

With a custom order, the first pooled budget in your list with budget remaining pays.



**Note:** Budget priority only decides the order in which pooled budgets pay. To choose which group's member monthly limit applies to a user in more than one group, use the **When members have more than one limit** setting (previously **Member limit from groups**) under **Spending defaults**.

## Monitor pooled budgets

Check pooled budget usage at any time in the **Pooled budget** column on the "By group/tier" tab in **[Organization settings > Usage](https://claude.ai/admin-settings/usage)**. The column shows each group's pooled budget and how much of it has been used this month. The bar turns amber at 75% and red at 90%. A dash means the group has no pooled budget.

When a pooled budget reaches 50%, 75%, 95%, and 100% of its monthly amount, everyone with the Billing permission gets an email, and a notice for the group appears at the top of Organization settings and on the Usage page. Click "View group" in the notice to go to the group's row, or "Raise budget" if you see it, then dismiss the notice once you've acted on it.

To tell whether your amounts are right, also check the number of requests under **Review requests**. If a pooled budget is 75% used before the 20th of the month, consider raising it by 50%. If users keep requesting more, raise the member monthly limit.

## What users see

Nothing changes for users until they reach their own monthly spend limit or until every pooled budget they can use is used up. At that point, a message appears in the message box with a "Request more" button. If the pooled budget is used up, the message says their team's shared budget has run out.

Requests from users appear under **Review requests**. Users never see the group's name or the pooled budget amount.

## Limitations

- The **Billing** permission applies across your whole organization, so anyone who can edit one group's pooled budget can edit every group's pooled budget.

- Pooled budgets can only be managed in **Organization settings**. They aren't available through the Admin API yet.
---

SOURCE: https://support.claude.com/en/articles/17118092-assign-a-program-to-custom-roles-on-enterprise-plans

# Assign a program to custom roles on Enterprise plans

This article explains how to assign an Anthropic-issued program to users through custom roles on Enterprise plans.

Anthropic offers several verification programs, such as the Cyber Verification Program (CVP), or access to models that might not be generally available. To gain access to these programs, go to our **[Verification Portal](https://portal.anthropic.com/)** to see what programs are available to you, and apply.

Once you’ve applied and been approved for a program, Anthropic issues a "program" or "grant" to your organization. To use the program or grant, you must assign it to a group of people within the organization. In Claude Enterprise, a program applies to members through a custom role: you add the grant to a role, and assign the role to groups of members. Your organization settings list each grant under its program as an access level, such as Defense Access in the Cyber Verification Program. Some programs list use cases instead. A use case is a kind of work that Anthropic approved your organization for.

Available on Claude Enterprise plans.

## Before you begin

- Your organization must already have a grant. You’ll see grants only after Anthropic issues one to your organization. To apply to a specific program, go to our **[Verification Portal](https://portal.anthropic.com/)** to see what programs are available.

- You need to be an Owner or Primary Owner in a Claude Enterprise organization to give access, or have a custom role with **Identity & Access** set to "Can manage." To change users to "Custom," that role also needs **User Management** set to "Can manage."

- Users who should get access need the role type "Custom." You can change people from "User" to "Custom" while you give them access. Owners and Admins need a few extra steps (see **[Change an Owner or Admin to Custom](#h_110e887c7e)** below). The Primary Owner can't be changed to "Custom" and doesn't get access from roles.

- If your organization uses SCIM with group mappings, your identity provider (IdP) sets each user's role type, and you can't change it while you give access. To get the grant, a user needs to be in an IdP group that's mapped to the custom role (see **[Change role types with SCIM](#h_42373b27cd)** below).

## Give members access with a custom role

In Claude Enterprise, Programs and Grants are issued to your organization and apply to members through roles. For some programs, Anthropic creates a role for you: you can’t change its grants, but you can assign groups to it. For others, you add the grant to a role of your own.

### Give access from the Programs page

1. Navigate to **[Organization settings > Programs](https://claude.ai/admin-settings/programs)**.

2. Find the access level or use case, and select "Give access" in its row. If the row has "Manage in Roles" instead, follow the steps under "Give access from a role" below.

3. Under **Role**, pick a role. To make a new one, type its name and select "Create role."

4. Under **Groups**, pick a group and select "Add." Repeat for each group that should get access.

  1. If no seats are free, the group is added switched off and gets nothing unless you switch it on (see "Seat caps" below).

  2. If your organization has no groups yet, name a new group and choose its members.

5. If you're giving a use case, check the list under **Use cases**. The use case you started from is already on.

  1. Members with more than one assigned use case can **[choose one](https://support.claude.com/en/articles/16975617-what-is-the-life-sciences-verification-program#h_c4e36b51c5)** in Claude on the web and in the Claude desktop app, when **[Chat and Cowork unified](https://support.claude.com/en/articles/16761823)** is on for them. They choose in each chat, or they can select a default use case that applies to new chats, except in the places below. They can't choose their use case in incognito chats, voice conversations, scheduled tasks, Cowork tasks, Claude Code, projects with **Project coordinator** on, or chats started in the Claude mobile apps. In these places, their access usually applies automatically. If they have more than one use case and their work is blocked there, they can start a regular chat on the web or in the desktop app and choose their use case. To avoid that, give each person at most one regular use case and one High-risk use case.

6. Select "Give access."

7. If **Choose who changes to Custom** opens, some of these people don't have the role type "Custom." Select who should get access, then confirm. Anyone you leave out keeps their role type and doesn't get access, but still takes a seat.

Changes may take up to 15 minutes to take effect.

### Before you change someone to Custom

On the role type "Custom," people have only what their custom roles give them. The **Choose who changes to Custom** step marks the people to check first:

- **Would lose all access:** None of their roles includes Claude features such as chat, so you can't select them yet. Check "Include your organization's features, like chat and connectors" if it's shown, or first give them a role that includes chat.

- **May lose access:** They could have fewer features, connectors, or models than now. Check their roles before you select them.

- **Gets extra access:** A role also gives them something else, such as admin permissions. Select them only if they should have it.

If you create a new role in the **Give access** window, whether it includes your organization's features depends on who's in the groups:

- **Everyone has the role type "User":** The role includes these features, for up to 1000 people.

- **Some people are already on "Custom":** You decide with the "Include your organization's features, like chat and connectors" box. Check it if the people on "User" have no other custom role, because they need it to keep using Claude.

**Note:** If you check the box, people in these groups who are already on "Custom" get these features too.

### Change an Owner or Admin to Custom

1. Give the person a separate custom role with the admin permissions they need. For an Owner, create a role just for them and turn on **Owner access** there.

2. Make sure one of their roles includes chat.

3. On the **Members** page, change their role type to "Custom." You can't change your own role type, so ask another Owner to do it.

**Warning:** Don't turn on **Owner access** for the role that gives the program. Everyone on that role would get an Owner's admin rights.

### Change role types with SCIM

1. Check that everyone in the IdP group has a role that includes chat. A mapping changes everyone in the group, and on "Custom," people have only what their roles give them.

2. Select "Open User provisioning" in the Give access window or on the access level's page.

3. Change the group's mapping.

### Give access from a role

1. Navigate to **[Organization settings > Roles](https://claude.ai/admin-settings/roles)** on claude.ai or in Claude Desktop.

2. Select "Add role" to create a role. To edit an existing one, open the three-dot menu at the end of its row and select "Edit role."

3. In the **Details** tab, enter a **Role name**. Under **Groups**, choose the groups whose members should get access.

4. Select the **Models and programs** tab. In some organizations, it's called **Programs**.

5. Under **On this role**, turn on the switch for each access level this role should have. For a program with use cases, check the box for the use case.

6. Save your changes. If some people don't have the role type "Custom," choose who changes.

### See who has access

1. Navigate to **[Organization settings > Programs](https://claude.ai/admin-settings/programs)**. The page shows how many people have each access level or use case, which roles give it, and its status. "Active" means people have it. "Not in use" means no one has it yet.

2. Select the name of the access level or use case. Its page lists the people on its roles and its requirements, which depend on the access level. People who have it are marked "Has access."

3. If someone is marked "Needs Custom" and their role type is "User," select "Change to Custom" in their row. For Owners and Admins, follow the steps under "Change an Owner or Admin to Custom" above. If your identity provider sets role types, follow the steps under "Change role types with SCIM" above.

4. To give access to more people, select "Add people" and choose a group that already has access. They join that group and get everything else its roles give. This doesn't change their role type, so repeat step 3 for anyone marked "Needs Custom." You can't add people here to groups that your IdP syncs.

In **[Organization settings > Roles](https://claude.ai/admin-settings/roles)**, the role shows **Program role**.

### Remove access

1. Open the custom role and select the **Models and programs** tab (or **Programs**).

2. Turn off the access level's switch, or clear the use case's box.

3. Save your changes. If you're asked to confirm, select "Remove and save."

To remove one person, take them out of the role's groups.

### Seat caps

Some access levels and use cases have a cap on how many people can have them. Everyone on a role with the access takes a seat, whatever their role type. Someone on several of these roles takes one seat.

**Important:** If you go over an access level's cap, it turns off for everyone in your organization. If you go over a use case's cap, every role with that use case loses the program's access. Access comes back once you're within the cap.

Seats are counted before you save:

- **In the Give access window:** If a change goes over a cap, you see a warning and the button says "Give access over cap." Switch groups off until the total is within the cap. Groups that are already on the role can only be removed in the role.

- **In a role:** You see that an access level "would be over cap" before you save. For a use case, the warning comes when you save. Turn off the access level or use case, or remove a group in the **Details** tab.

- **If a cap can't be checked:** The Give access window says "Couldn't check the cap," and the button says "Give access anyway." In a role, you see "Couldn't check seats" when you save. Check how many people are in the groups before you continue.

## Where the model appears

Users get access to the model through the grant. Once the role has the grant, users whose role type is "Custom" and who are in one of the role’s groups can use the model. In chat, open the model menu and look under "More models." In Claude Code 2.1.251 or later, start it with `claude --model claude-mythos-5-1`, because `/model` may not list it.

A model that comes with a grant isn’t listed on the **Models** page or in a role’s **Add model** list, and you don’t add it there. Owners, Primary Owners, and Admins who keep their built-in role don’t get the model, even if they’re in one of the role’s groups.

## Troubleshooting

### The model doesn’t appear for an Owner, Primary Owner, or Admin.

Custom roles don’t apply to Owners, Primary Owners, and Admins who keep their built-in role, so a grant on a custom role doesn’t reach them. To check that the grant works, test with a user whose role type is "Custom" and who is in one of the role’s groups.

### The Programs page, or the "Models and programs" tab of the role, is missing.

Your organization doesn't have a grant yet, or your role can't view it. These pages are only available for Enterprise plans. Contact your Anthropic account team or an Owner of your organization.

### The buttons or switches are grey.

Hovering over one shows "Contact an owner to change this setting." Ask an Owner or Primary Owner.

### The role says "Managed by Anthropic."

Anthropic created this role, and you can't change its access levels. Assign your groups to it in the **Details** tab to give them access to your program.

### The role shows "Grant withheld," or the Programs page shows "Inactive" or "Action required."

"Inactive" means the access is off for everyone. "Action required" means it's off for at least one role.

Open **Programs** and select the name of the access level or use case, then fix each requirement marked "Not met." If you see "Over cap," follow the next entry. If there's nothing to fix, or you can't change a requirement, contact your Anthropic account team.

### The access level or use case is over its cap

Access is off for everyone the cap covers. To restore it:

1. Open **Programs** and select the name of the access level or use case.

2. In the **People** card, select "Fix."

3. Turn it off for one or more roles until the total is within the cap, then save.

If there's no "Fix" button, or the role is managed by Anthropic, remove groups from the role or people from its groups.

### Someone is on the role but doesn't have access

Open **Programs**, select the name of the access level or use case, and find the person:

- **Needs Custom:** Their role type has to change to "Custom" (see **[See who has access](#h_2cc0c52e17)** above).

- **Off while inactive:** The access is off for everyone (see the entry on **[Inactive](#h_a13f35a621)** above).

- **No access:** They're the Primary Owner, who can't be changed to "Custom." They can use a second account, or transfer primary ownership first.
---

SOURCE: https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans

# Monthly API credits for Max, Ultra, and Team plans

Max, Ultra, and Team plans include monthly credits for the Claude Platform. Use them to build Claude into your own apps and agents with the Claude API. This article explains who's eligible, how to claim your credit, what it covers, and what happens when it runs out.

Available on Max, Ultra, and Team plans, including discounted Team plans. Free, Pro, and Enterprise plans aren't eligible.

## Monthly credits by plan

| **Plan**                                      | **Monthly credit**                                        |
| --------------------------------------------- | --------------------------------------------------------- |
| Max                                           | $100                                                      |
| Ultra                                         | $200                                                      |
| Team (Standard seats)                         | $20 per seat\*                                            |
| Team (Premium seats)                          | $100 per seat\*                                           |
| Discounted Team plans (Nonprofit, Scientists) | $20 USD per Standard seat and $100 USD per Premium seat\* |

*On Team plans, credits for all seats are pooled into one monthly balance, capped at $500. For example, a team with three Standard seats and two Premium seats receives $260 a month. The pool is calculated from the seats on the plan when the credits are granted.

## Eligibility

- **Active plan.** Your Max, Ultra, or Team subscription must be active and in good standing.

- **Seven days on the plan.** New subscribers can claim once they've been on an eligible plan for seven days.

- **Mobile subscriptions.** You can subscribe on the web, iOS, or Android. Claim your credits on claude.ai in a web browser.

- **No payment method needed.** You don't need to add a card on Claude Platform to claim or use the credit.

## How to claim your credit

To claim your credit, you link a Claude Console organization to your plan. Credits go to that organization each month.

Before you begin, you need:

- **On your Claude plan:**

  - **Max or Ultra:** to be the subscriber

  - **Team:** to be a Primary Owner or Owner

- **In the Console organization:** the Owner, Admin, or Billing role. If you don't have a Console organization yet, you can create one during the claim flow or at **[platform.claude.com](https://platform.claude.com)**.

To claim your credit:

1. On claude.ai, go to **[Settings > Billing](https://claude.ai/settings/billing)** as a Max or Ultra subscriber, or **[Organization settings > Billing](https://claude.ai/admin-settings/billing)** as a Team Owner or Primary Owner.

2. In the **API credits** section, select "Link organization."

3. Choose the Console organization you want to receive the credits, or create a new one.

4. Review the **[Supplemental Credit Terms](https://www.anthropic.com/legal/credit-terms)**, then Link organization.

Your credits appear in that organization's balance, ready to use.

**Important:** You can link only one Console organization, and each Console organization can receive credits from only one plan. You can't change the linked organization yourself, so choose the one you plan to build in. To change it later, **[contact support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

**Tip:** Sign in to the Claude Console with the same email you use on claude.ai. If you’re seeing errors during the linking flow, please try again in a few hours.

## What the credits cover

The credits work with any available Claude model on the Claude Platform, including:

- The Claude API (Messages API and Message Batches API)

- The Playground in the Claude Console

- Claude Managed Agents

- The Claude Agent SDK

The credits don’t apply to:

- Interactive Claude Code in the terminal, IDE, desktop, or web

- Extra usage in Claude, Claude Code, or Claude Cowork

- Claude on Amazon Bedrock, Google Cloud Vertex AI, or Microsoft Foundry

- Claude usage in third-party apps that’s billed through **[linked billing](https://support.claude.com/en/articles/18467110)**

## How the credits work

- **Refreshes each billing cycle.** New credits arrive shortly after your plan payment goes through. On annual plans, credits arrive monthly.

- **Doesn't roll over.** Unused credits expire at the end of each billing cycle.

- **Used first.** For usage they cover, your monthly credits are spent before any credits you've purchased.

- **Shared across the organization.** Everyone with an API key in the linked organization draws from the same balance.

- **Separate from your plan limits.** The credits don’t change your usage limits in Claude, Claude Code, or Claude Cowork.

- **Visible in the Console.** All credits appear on the **Billing** page (platform.claude.com/spending/billing) in the Claude Console with their amount and expiry date.

## What happens when your credits run out

- **If the organization has purchased credits or auto-reload,** usage continues and draws from those.

- **If the organization has no other credits,** API requests stop until your next monthly credits arrive. Usage is never charged to your Claude plan. To keep going, buy credits or turn on auto-reload in the Console.

- **If your organization is invoiced through Anthropic sales,** usage beyond the credits is billed as usual.

## If your plan changes

- **Cancel, downgrade to an ineligible plan, or refund.** New credits stop. Credits you already have stay usable until they expire.

- **Upgrade from Max to Ultra.** You receive prorated credits right away, then $200 each billing cycle after that.

- **Move from Max or Ultra to Team.** Your Max or Ultra link ends. A Team Owner or Primary Owner can claim the team's credits once the Team plan has been active for seven days.

## For Team Owners and Primary Owners

**One claim for the whole team.** One owner links a Console organization and claims the pooled credit, up to $500 a month.

**The pool follows your seat count.** It's calculated from the seats on your plan each time credits are deposited. For example, a team with three Standard seats and two Premium seats receives $260 a month. Adding another Premium seat would increase the next cycle’s credits to $360.

**Control who spends it.** Everyone with an API key in the linked organization can use the balance. To limit usage by project or teammate, set **[workspace spend limits](https://platform.claude.com/docs/en/api/rate-limits#setting-lower-limits-for-workspaces)** in the Console.

---

## Frequently asked questions

### Why can't I use the credits for Claude Code?

The credits are for building your own apps and agents on the Claude Platform. They don't cover interactive Claude Code sessions or extra usage after you hit your plan's limits.

### Why don't I see the offer yet?

We’re rolling out API credits over a few days so we might not have gotten to you yet. The offer appears after you've been on an eligible plan for seven days. If you're past seven days and still don't see it, check that you're on a Max, Ultra, or Team plan and that you have one of the required roles. If you think you should be eligible but don’t see the API credits, **[contact support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

### Is this the same as the Agent SDK credits announced in June?

No. That credit isn't available. API credits cover the Claude API, Claude Managed Agents, and the Claude Agent SDK, and you claim it into a Console organization.

### Can I split my credits across multiple organizations?

No. Credits go to a single Console organization.

### I'm on a Pro plan. Can I get this credit?

No. The credits are available on Max, Ultra, and Team plans only.

### Does this cover claude -p ?

API credits cover `claude -p` and the Claude Agent SDK when you run them yourself with an API key from your linked Claude Console organization, because that usage is billed as Agent SDK usage. When you're signed in with your Claude plan instead, `claude -p` and Agent SDK usage still draw from your plan's usage limits and don't use your API credits. Runs started by the Claude Code GitHub Action, an IDE extension or the Claude desktop app count as Claude Code usage, so API credits don't cover them, even with `-p`.
---

SOURCE: https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan

# What is the Ultra plan?

This article explains what the Ultra plan includes, how much it costs, and how its usage limits work.

This article is about paid Ultra plans for individual consumers. If you're part of an organization looking to use Claude with your team, refer to **[Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**.

## Key benefits

- **More usage capacity:** Get 10 times the Pro plan's usage every week.

- **No five-hour limit for verified accounts:** Work at your own pace within your weekly limit. For more information, see **[What is a verified account?](#h_ff4fcea367)**

- **Priority access:** Be among the first to experience new models, features, and products.

- **Access to Claude Code:** Use Claude Code for your terminal-based coding workflows with one unified subscription.

- **Longer, multi-step tasks:** Hand Claude work like reports, spreadsheets, and presentations, and it keeps going in the background. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823)**.

- **Monthly API credits:** Ultra plans include monthly credits for the Claude API. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

- **Claude profile (beta):** Choose a username and add artifacts you've made to your profile. Public profiles aren't available in all regions. Learn more about **[creating a Claude profile and choosing a username](https://support.claude.com/en/articles/18519800)**.

## What changed from Max 20x?

The Max 20x plan is now called the Ultra plan. Existing Max 20x subscribers move to Ultra automatically, with no price change.

Ultra includes 10 times the Pro plan’s usage every week and has no five-hour limit, for verified accounts.

## How much does the Ultra plan cost?

The Ultra plan is available for $200 per month.

**Note:** This price is for web subscriptions only. Mobile pricing may vary depending on your app platform.

Price and plans are subject to change at Anthropic's discretion.

## Billing information

- The Ultra plan is currently available as a monthly subscription only.

- When moving from an annual Pro plan to an Ultra plan, if the remaining balance on your annual Pro plan is greater than your Ultra plan price, you will receive a credit to your account for the remaining balance. This credit will be applied to future subscription costs.

  - To receive your credit, the billing address used to purchase your Ultra plan must be the same as your previous subscription’s billing address.

  - If your billing address has changed, you will need to cancel your Pro subscription and wait for the subscription end date before signing up for a new Ultra subscription with a new billing address.

  - If you subscribed through Google Play, you're charged the full price of your new plan when you upgrade. The unused value of your previous plan is converted into extra days on your new plan, so your renewal date will land a few days later than a full month.

## Does the Ultra plan have any usage limits?

Yes. The Ultra plan includes 10 times the Pro plan's usage every week.

Verified Ultra accounts don't have a five-hour limit. If your account isn't verified yet, a temporary limit applies. For more information, see **[What is a verified account?](#h_ff4fcea367)**

Ultra plans have a weekly usage limit that applies across all models, and a separate weekly limit for Fable.

Additional usage limits may apply to manage capacity and ensure fair access to all users. For example, we may limit your usage in other ways, such as weekly and monthly caps or model and feature usage, at our discretion. We don't guarantee uninterrupted service.

Learn more about **[usage and length limits](https://support.claude.com/en/articles/11647753)** and **[usage limit best practices](https://support.claude.com/en/articles/9797557)**.

**Note:** If you have a limit reset, you can use it to restore your usage. Learn more **[about limit resets](https://support.claude.com/en/articles/17007452)**.

## What is a verified Ultra account?

To help prevent fraud and abuse, we automatically verify Ultra accounts using factors like your account and payment history. Verified accounts don't have a five-hour limit.

If your account isn't verified yet, a temporary limit applies. We remove it automatically once your account is verified, so there's nothing you need to do. Verifying your phone number at checkout is a separate step and doesn't remove this limit.

To check, go to **Settings > Usage**. If you don't see a Current session bar, your account is verified.
---

SOURCE: https://support.claude.com/en/articles/18466091-plan-identity-and-sign-in

# Plan identity and sign-in

A Claude Desktop on 3P deployment has several separate sign-ins, and most can use a different identity system. List them before you schedule your move. If you're also changing identity providers (IdPs), the order of the two projects matters, because by default claude.ai accepts one IdP at a time.

This guide is for admins of organizations on Claude Enterprise plans.

This article is part of **[Move from Claude Enterprise to Claude Desktop on a cloud provider](https://support.claude.com/en/articles/18426225)**, which defines the terms wave, overlap period, and cutoff date.

## Sign-ins your users will see

| **Sign-in**                                     | **Who sees it**                                                                                                                                                                                          | **What it uses**                                                                                                                                                                                                                                |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| claude.ai (your Claude Enterprise organization) | Every user, until their last import. The import wizard **[opens claude.ai in the browser to sign in and authorize](https://claude.com/docs/third-party/claude-desktop/import)**.                         | The SSO connection held by your **[parent organization](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**.                                               |
| Enterprise Admin Console                        | Only users whose app is managed from the console. With MDM, a local file, or a bootstrap server, **[users have no Anthropic account](https://claude.com/docs/third-party/claude-desktop/data-storage)**. | A Claude account under the user's work email, **[through your SSO if you connect it](https://claude.com/docs/third-party/claude-desktop/admin-console)**. SSO is recommended but not required. The sign-in expires about once a month.          |
| Your provider                                   | Every user, unless you deploy a shared key, a credentials file, or a credential helper.                                                                                                                  | IAM Identity Center, Google or Workforce Identity, or Entra ID. It's **[separate from the Claude sign-in](https://claude.com/docs/third-party/claude-desktop/admin-console)**, and the app never sends Claude credentials to your provider.     |
| Bootstrap server                                | Only deployments that use one with per-user sign-in.                                                                                                                                                     | Your own IdP. It's **[independent of the inference sign-in](https://claude.com/docs/third-party/claude-desktop/bootstrap)**, except in device-code mode, where one sign-in covers both if the gateway and the bootstrap server share an origin. |
| Connectors                                      | Each user, once per connector.                                                                                                                                                                           | **[The IdP of the connector's vendor](https://claude.com/docs/third-party/claude-desktop/mcp-sign-in)**. The app stores each connector token on the device, so users connect each one again in the new app.                                     |
| Claude Code CLI                                 | Developers.                                                                                                                                                                                              | The cloud provider's own credential chain. See **Move Claude Code CLI users**.                                                                                                                                                                  |

## Connect your IdP to your cloud provider

Each provider's setup guide explains how to connect your IdP.

- **Amazon Bedrock:** Make your IdP **[the identity source for IAM Identity Center](https://claude.com/docs/third-party/claude-desktop/bedrock)**. AWS allows **[only one identity source per organization in AWS Organizations](https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html)**. Before you change it, read AWS's **[considerations for changing your identity source](https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-considerations.html)**.

- **Google Cloud:** Use **[Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation)** with **[an OIDC provider in the pool](https://claude.com/docs/third-party/claude-desktop/vertex)**. A pool can federate one or more IdPs.

- **Microsoft Foundry:** Foundry uses **[Entra ID directly](https://claude.com/docs/third-party/claude-desktop/foundry)**. If you have Conditional Access rules, see **[Sign in through the OS identity broker](https://claude.com/docs/third-party/claude-desktop/entra-broker)**.

- **LLM gateway:** Users sign in to **[your IdP](https://claude.com/docs/third-party/claude-desktop/gateway)**, and your gateway checks each user's token.

## If you're changing IdPs

- **By default, claude.ai takes one IdP.** **[Each parent organization links to one IdP](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**, and **[all verified domains must use it](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**. The exception is parent organizations enrolled in Centralized Management that have a Claude Enterprise organization or an eligible Claude Platform organization. They can **[connect more than one IdP](https://support.claude.com/en/articles/18246779-set-up-multiple-identity-providers-and-split-domains)**. A domain can't get a second IdP while any organization uses JIT provisioning, or while Microsoft Login is turned on for that domain. Parent organizations outside that exception can't run the old and new IdPs side by side on claude.ai.

- **Follow our steps for switching IdPs.** See **[Switching to a different Identity Provider (IdP)](https://support.claude.com/en/articles/13443687-switching-to-a-different-identity-provider-idp)**. Resetting the SSO connection signs out all users. They can sign in by email link until you turn on Require SSO. For Entra ID, see **[Microsoft Entra ID SSO setup](https://support.claude.com/en/articles/13917889-microsoft-entra-id-sso-setup)**.

- **Make sure email addresses match exactly.** Claude **[matches SSO logins to seats by email](https://support.claude.com/en/articles/13917829-microsoft-entra-id-sso-scim-email-mismatch)**. A mismatch in the new IdP **[creates duplicate accounts](https://support.claude.com/en/articles/13443687-switching-to-a-different-identity-provider-idp)**, and a SCIM email change **[removes the old user and creates a new one](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**. Fix mismatches before anyone imports.

- **Check whether your Enterprise Admin Console organization shares the connection.** If it **[uses the existing SSO connection, SCIM directory, and verified domains](https://claude.com/docs/third-party/claude-desktop/admin-console)**, one IdP serves both. Before you reset SSO or close the older organization, ask your Anthropic account team how it affects the Enterprise Admin Console organization and the devices it manages.

We recommend this order:

1. Connect the new IdP to your cloud provider first, and pilot sign-in there. On AWS, if IAM Identity Center already uses the old IdP, this step replaces that organization's one identity source. You can't pilot the two side by side in the same AWS organization.

2. If the old IdP will stay in service long enough, leave the claude.ai SSO connection alone until the last wave has imported.

3. If the old IdP retires sooner, make the switch between waves. Don't switch while a wave is importing. Compare the email attributes in both IdPs first.

4. Keep claude.ai sign-in and member data export working until the final import is done.

## Settings for the overlap period

- **Sign-in screen:** Users can choose claude.ai or your provider configuration. **[`deploymentMode`](https://claude.com/docs/third-party/claude-desktop/mdm#restrict-a-device-to-one-deployment-mode)** set to `3p` hides the claude.ai option (Claude Desktop 4.16336.0 or later). Set it in a device profile that also sets your connection. For earlier versions, also set `disableDeploymentModeChooser` to `true`. You can't set either key in the console. Don't set them on a device the console manages, because they **[make the app stop using the console](https://claude.com/docs/third-party/claude-desktop/admin-console#keep-a-device-on-its-managed-profile)**.

- **Organization lock:** **[`forceLoginOrgUUID`](https://claude.com/docs/third-party/claude-desktop/admin-console#keep-a-device-on-its-managed-profile)** limits standard sign-in on the device to your organization. It also accepts **[a list of organization IDs](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**. With the console, include your Enterprise Admin Console organization's ID as well as your Claude Enterprise organization's, and update devices to 2.37337.0 or later first. Otherwise, the console's settings don't apply.

- **Network allowlist:** **[Tenant Restrictions](https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions)** uses a header that lists allowed organization IDs. Make sure it includes every organization your users still sign in to.

- **Users in two organizations:** A console user who also belongs to another organization is **[asked whether to switch, and each switch restarts the app](https://claude.com/docs/third-party/claude-desktop/admin-console)**. Turn on **Require this organization in Claude Desktop** so users can't dismiss the prompt. If your Claude Enterprise organization blocks other accounts in Claude Desktop, first add the Enterprise Admin Console organization's ID to its Allowed organizations list.

- **Claude Code CLI:** List both providers in `allowedProviders` during the overlap period. **[`CLAUDE_CONFIG_DIR`](https://code.claude.com/docs/en/authentication)** gives each account its own configuration directory.
---

SOURCE: https://support.claude.com/en/articles/18466097-plan-for-restricted-models-and-access-programs

# Plan for restricted models and access programs

Some access is granted to your organization through a verification program and then turned on for each platform you use. If your organization relies on a program or a restricted model today, plan it as a separate step and allow lead time for it.

This guide is for admins of organizations on Claude Enterprise plans.

This article is part of **[Move from Claude Enterprise to Claude Desktop on a cloud provider](https://support.claude.com/en/articles/18426225)**, which defines the terms wave, overlap period, and cutoff date.

Custom roles and model access settings are set in your Claude Enterprise organization. In Claude Desktop on 3P, **[your own configuration decides which models the picker offers](https://claude.com/docs/third-party/claude-desktop/models)**, so plan to set these up again.

## Cyber Verification Program (CVP)

For eligibility, access tiers, data retention, and how to apply, see **[Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program)**. For the move, plan for these points:

- **Link each cloud account:** In the Verification Portal, link your AWS account, Google Cloud project, or Azure subscription. The article gives the steps for each platform. You need an Anthropic account to use the portal, even if you only use a cloud provider.

- **Check availability:** On Amazon Bedrock, availability is limited. Check the program article for who's eligible. On Google Cloud's Agent Platform, accept the Advanced AI Safety Addendum, then enable advanced AI capabilities and data sharing for each model and location you use. See **[Google's enrollment steps](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/cyber-verification-program)**.

- **Allow lead time:** On cloud providers, access to the program's restricted model follows approval by about five business days. A committed contract adds a form and a private offer in the cloud marketplace.

- **Credentials:** The **[security requirements](https://support.claude.com/en/articles/17202708-cyber-verification-program-security-requirements)** don't permit long-lived cloud credentials (for Defense Access, see the article for when this applies), and each approved user must sign in as themselves. Check them before you decide how users authenticate to your provider.

- **If you're already approved:** Each Claude organization needs its own application. To add a cloud account, link it to the same Anthropic organization in the Verification Portal. You don't need a new application. Also turn on your tier for the new account.

## Other programs

Each program lists the platforms it supports. For example, the **[Life Sciences Verification Program](https://www.anthropic.com/news/life-sciences-verification-program)** is in beta and isn't yet available on third-party platforms. Access under it stays on Enterprise plans, Team plans, and the API.

## Restricted models

Some models are available only through limited access programs like these. **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)** lists them, and **[each model's page lists the platforms it's available on](https://platform.claude.com/docs/en/models/overview)**.

## Control who can use which models

| **Where**            | **Control**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Good to know**                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Claude Desktop on 3P | **[`inferenceModels`](https://claude.com/docs/third-party/claude-desktop/models)** lists what the picker offers. In the console, **[a permission policy for a group can narrow the list but can't add to it](https://claude.com/docs/third-party/claude-desktop/admin-console)**. With MDM, **[scope a separate profile to each group](https://claude.com/docs/third-party/claude-desktop/mdm)**.                                                                                                                                                                                                                                                                                                                                                                                                 | A user in several groups gets the list from the highest-ranked of their policies that sets one. The lists aren't combined. |
| Claude Code CLI      | Set **[`availableModels`](https://code.claude.com/docs/en/model-config)** in managed settings. Add `enforceAvailableModels` to cover the Default option.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | On a cloud provider, it arrives by file or OS policy, or through a Claude apps gateway.                                    |
| Your cloud provider  | **AWS:** **[Deny `bedrock:InvokeModel` by IAM policy or service control policy](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)** to block a model from the start. For a model already in use, deny all Bedrock actions on that model's ARN.<br>**Google Cloud:** See **[Control access to Model Garden models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/control-model-access)**.<br>**Azure:** **[A model must be deployed before it can be called](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry)**, and **[an Azure Policy can restrict deployments to approved models](https://learn.microsoft.com/en-us/azure/foundry/how-to/model-deployment-policy)**. That policy is checked at deployment time. | These controls apply at the provider, outside the app.                                                                     |

**Important:** Set hard limits at your provider. The Claude Desktop on 3P and Claude Code lists above set what users can pick in those apps. Sessions on a cloud provider **[authenticate against your provider, and its access policies govern them](https://code.claude.com/docs/en/authentication)**. **[Removing a user from the console doesn't end their access to the provider](https://claude.com/docs/third-party/claude-desktop/admin-console)**.
---

SOURCE: https://support.claude.com/en/articles/18467110-offer-linked-billing-in-your-platform

# Offer linked billing in your platform

This article explains how to offer linked billing, which lets your customers link their own Claude Console organization to your app. We bill them directly, and you never hold their API key.

Linked billing is in beta.

## How linked billing works

A customer links its Claude Console organization to your platform using OAuth instead of pasting in an API key. Your platform holds a connection ID, not a key. You run Claude for the customer, and we bill the customer directly.

## What linked billing covers

Linked billing covers the `/v1/messages` and `/v1/chat/completions` endpoints. You choose who pays on each request: the customer or you.

The Message Batches API and Claude Managed Agents aren't covered yet.

Customer-paid requests can't use billable code execution. The API returns a 400 error, so send those requests as platform-paid.

If only some features bill the customer, tell customers which ones. Don't say all Claude usage is billed to their organization unless it is.

Linked billing works only for customers whose Claude Console organization is billed directly by Anthropic.

The following can't be linked:

- Customers who get Claude through a cloud provider, such as Bedrock, Vertex AI, or Foundry, can't link

- Claude subscription plans (Pro, Max, Ultra, Team, and Enterprise) can't be linked

- Claude Console organizations that pay through the AWS, Google Cloud, or Azure marketplace can’t use linked billing

Requests run in your platform's organization, not the customer's. Only the billing goes to the customer. Settings in the customer's organization, such as IP allowlists, encryption keys, and data retention, don't apply, and content is handled under your organization’s agreement with Anthropic.

All of your linked customers share your organization's rate limits, model access, and service tier.

## Move customers from API keys

You can keep offering customer API keys alongside linked billing and move customers over at your own pace.

To move a customer:

1. Keep using the customer's API key until you've stored their connection ID.

2. Mark the customer's requests as customer-paid.

3. Delete the stored API key and tell the customer you did.

## Set up linked billing

To set up linked billing:

1. Create an OAuth app in the Claude Console.

2. Under **What the app can do**, select "Bill and link to organizations."

3. Accept the Linked Billing Terms when prompted.

4. On the app's **Client authentication** tab, set up client authentication, an operator service account, and a default workspace.

5. Add a button to your app that starts linking, such as "Link your Claude organization." Use our **[branding samples](https://platform.claude.com/docs/en/manage-claude/oauth-apps/branding-samples)**.

6. Create one user profile for each customer organization that will pay. Each app allows one profile per customer organization, and one customer organization per profile.

7. On each request the customer should pay for, send the customer's profile ID, the billing beta header, and `billing_policy` with `bill_to` set to `user_profile`.

8. Publish the app when you're ready for customers.

A new app starts in testing. Only the test users you list (up to 10) can link it, each with a monthly limit of $50 or less. Unless your organization has invoiced billing, you verify your app's domain, and Anthropic reviews the app before it's live.

### Linking rules

- If a customer's organization is already linked to your app through another profile, the link is refused.

- A profile that's already linked to your app can't be linked to a second organization.

- To move a link, unlink it first, and then link again.

- You can't link your app to the Claude Console organization that owns it. To test linked billing as a customer would, use a second Claude Console organization that can link.

- Use the same user profile ID to start the link and to make that customer's requests.

- A customer-paid request that names a profile with no link is refused with a 403 error, even when the customer's Console shows your platform as **Linked**.

- A customer-paid request that names another of your customers' profiles is billed to that customer.

To pay for your own usage, send requests without `billing_policy`.

For the full steps and header values, see the **[Claude Platform Docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/organization-billing-connections)**.

## What customers see when they link

When customers link their organization:

1. They click the button you added to your app, such as "Link your Claude organization."

2. They sign in to Claude. If their email belongs to more than one organization, they pick one. If they don't have a Claude account or Claude Console organization yet, they can create them here, add credits, and then come back to finish linking.

3. They read how billing works, then set a monthly spend limit for your app or continue without one. If your app is still in testing, they must set a limit of $50 or less.

4. They see an approval page with your app's name and what you're asking for. It says usage is billed under the organization's existing billing terms.

5. They approve and return to your app.

Only a user with the Admin or Billing role can approve. Learn more about **[Claude Console roles and permissions](https://support.claude.com/en/articles/10186004-claude-console-roles-and-permissions)**. If anyone else tries to approve, we send them back to your app with an access denied error. Plan a handoff, such as a way to pass the request to an administrator.

One approval covers the whole organization. The link belongs to the organization, so it stays active if the approver leaves. Each organization can have one link per app.

After the approval, the customer's Admin and Billing members usually get an email that confirms the link, and another if they unlink.

## How customers manage a link

Customers manage every link on the **[Linked platforms](https://platform.claude.com/linked-platforms)** page in the Claude Console. They can set a monthly spend limit for your platform and unlink at any time. Link to this page from your app.

You can also unlink a customer. An Admin in your organization does this on the **[User profiles](https://platform.claude.com/user-profiles)** page. The customer gets no email when you unlink them in the Console, so tell them yourself. You can also unlink a customer from your back end, and Anthropic usually emails them when you do.

You can also create, list, and update your customers' profiles with the **[User Profiles API](https://platform.claude.com/docs/en/manage-claude/user-profiles)**.

## Manage unlinked customers

Anthropic doesn't send your app a notification when a customer unlinks. You find out when a customer-paid request for that customer is refused with a 403 error, or from the **Link status** on your **User profiles** page in the Console. A 403 can also mean the customer can't be billed for another reason.

A **Linked** status only says that the link exists. A request can still be refused, for example, when the customer is out of credit or has reached a spend limit.

Unlinking usually stops new calls within about 10 seconds. Calls already running finish and are billed to the customer. Show the customer a clear message and a way to link again.

## Manage billing errors

If a customer can't be billed, we refuse the request. We don’t bill you for that request.

- If the customer has reached its spend limit or Anthropic can't currently bill it (for example, because it's out of credits or suspended), you get a 402 error.

- If Anthropic can't bill the customer for any other reason, you get a 403 error.

- If Anthropic can't confirm right now whether the customer can be billed, you may get a 503 error. Retry with backoff, and don't show the customer an error.

A 402 means that the customer has to act. Ask them to check their limits and billing in the Claude Console.

You decide what happens next. You can pause the feature until the customer acts, or you can cover the usage yourself by resending the request as platform-paid. If you cover it, tell the customer for how long.

## Monitor usage and spend

You see each customer's usage and what it costs you. You never see what the customer actually pays.

You can monitor each customer's usage in two ways:

- **In the Claude Console:** Select a customer on the **[User profiles](https://platform.claude.com/user-profiles)** page to see its usage. **Your spend** is only what you paid on the customer's behalf.

- **With the API:** Group results by `user_profile_id` in the **[Usage and Cost Analytics API](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api)**, which is in beta. The usage endpoint returns tokens. On the cost endpoint, `amount` is your cost before credits, and it's 0 for requests that your customer pays for. `list_amount` is the cost at list price, whoever pays.

Both views include every request for the customer, whoever paid. Keep your own record of which requests were customer-paid. API data typically refreshes within four hours and can take up to 24 hours.

## Frequently asked questions

### Can customers with HIPAA, FERPA, or CMEK requirements link?

Not during the beta. Linked requests run in your organization, so a customer's business associate agreement (BAA), encryption keys, and retention settings, including zero data retention, don't apply. Don't link customers who need HIPAA, FERPA, or CMEK coverage.

### Which credits can pay for linked usage?

Linked usage is billed to the customer's prepaid balance or invoice. Some promotional credits can't be used.

**What can pay**

- Credit the customer purchased (its prepaid balance)

- The customer's invoice, if it's billed monthly

- Billing corrections from Anthropic

- Credits written into the customer's agreement

**What can't pay**

- **[Monthly API credits that come with Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)**

- Sign-up credits limited to specific products

- Credits from Anthropic's partner, venture capital, and startup programs

If nothing on the customer's account can pay, its requests may be refused. After the customer adds funds, the purchase can take some time to apply. We may update this list as our credit programs change.
---

SOURCE: https://support.claude.com/en/articles/18483812-set-up-computer-use-for-team-and-enterprise-plans

# Set up computer use for Team and Enterprise plans

Computer use lets Claude see a user's screen and work in the desktop apps they allow. Claude clicks and types like you would on Claude Desktop. This article explains how admins can turn computer use on for your organization, limit it to certain users, restrict it to specific apps, and manage it with device management (MDM).

Computer use is in beta on Team and Enterprise plans, and it's off by default. This is rolling out to organizations gradually.

## Availability

Computer use works in chats in the new Claude experience, which is available where the **Chat and Cowork unified** capability is turned on. It also works in Claude Code and Claude Duet for Mac. Users can use it from:

- **Claude Desktop**, on macOS 14 or later and Windows.

- **Claude on the web and Claude Mobile**, if your organization's **Computer access** setting is on, with a computer that has Claude Desktop open.

- **Claude Code in Claude Desktop**, in the Code tab on Mac and Windows.

- **Claude Code in the terminal**, on a Mac.

- **Claude Duet for Mac**, on a Mac with Apple silicon and macOS 26.5 or later.

It doesn't work in tasks started with the separate "Cowork" option. Owners can learn more about the new Claude experience in the article that applies to your plan:

- **[Set up and manage the new unified Claude experience for your Team organization](https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization)**

- **[Set up and manage the new unified Claude experience for your Enterprise organization](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization)**

Organizations that can't turn on computer use include those with:

- The HIPAA-ready configuration

- Zero Data Retention (ZDR) for Claude Code

- Customer-managed encryption keys (CMEK)

- FERPA or K-12 settings

Computer use in Claude Duet for Mac also isn't available to organizations that have a custom data retention period or block unattended use.

**Note:** **Computer use** and **Computer access** are different settings. Computer use lets Claude see the screen and work in apps. Computer access lets users reach their computer from scheduled tasks, Claude on the web, or Claude Mobile.

## Before you turn on computer use

Review **[Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely)** and keep the following in mind:

- Computer use has no sandbox between Claude and a user's applications. Content on the screen, such as web pages or emails, could cause Claude to take unintended actions.

- Computer use isn't limited to the folders a user has connected. Through the apps a user approves, Claude can open, change, or delete files outside those folders.

- If you **[limit which folders users can connect](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**, that limit doesn't apply to computer use. Marking a folder "Read only" doesn't apply to computer use either.

- If you're on an Enterprise plan and want to keep computer use from some users, read **Limit computer use to certain users** below before you turn it on.

## Screenshots and your data

Claude takes screenshots to see and navigate the screen, and they're saved with the chat or Claude Code session. They can include personal or confidential information. The automated check that reviews Claude's actions can also see the latest screenshot, and Anthropic can keep a copy of it in its record of the check. Your data is handled according to our **[Commercial Terms](https://www.anthropic.com/legal/commercial-terms)** and **[Data Processing Addendum](https://www.anthropic.com/legal/data-processing-addendum)**.

## Enable or disable computer use

To turn computer use on or off for your organization:

1. Sign in to Claude as an Owner or Primary Owner.

2. Navigate to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

3. To use it in chats, make sure **Chat and Cowork unified** is on. Claude Code doesn't need it.

4. Under **Claude Desktop**, find **Computer use** and turn it on or off.

5. On Enterprise plans, if a list of roles opens, clear every role that shouldn't have computer use, then click "Turn on."

Only an Owner or Primary Owner can change this setting. If the setting isn't there or can't be turned on, it hasn't reached your organization yet, or your organization can't have it. See **Availability** above. This setting also covers computer use and folders in Claude Duet for Mac. Learn more about **[Claude Duet for Mac](https://support.claude.com/en/articles/18942477)**.

When you turn computer use off, the change can take about an hour, sometimes longer, to reach each user's Claude Desktop. Until then, Claude can still see their screen and use the apps they allow.

To keep computer use off on chosen computers, see **Manage computer use with device management (MDM)** below.

## Limit computer use to certain users (Enterprise plans)

Computer use is a capability in custom roles, like other features. Team plans have no custom roles, so the setting covers every user. Learn more in **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

### Users with a built-in role

Users whose role is User, Admin, Owner, or Primary Owner get computer use as soon as you turn it on. To keep it from a user, set their role to "Custom," and wait 15 minutes before you turn it on. A user that doesn't have a custom role loses all access, including chat, so add them to a group with a custom role first.

### Users with a custom role

To use computer use in chats, a user on a custom role needs a role that includes the **Chat and Cowork unified** capability. To use it in Claude Code, they need a role that includes Claude Code.

When you turn computer use on, your custom roles are listed, usually already selected. Clear every role that shouldn't have it.

You can't clear a role set to "All capabilities" in the list. To keep computer use from that role:

1. Before you turn computer use on, set the role's **Capability access** to "Only selected."

2. Turn off **Computer use** on the role.

3. Wait 15 minutes.

4. Turn computer use on for your organization, and clear that role in the list.

### Change role access later

Once computer use is on, change which custom roles have it with "Edit role access," beside the setting, or on each role's **Capabilities** tab. Taking it away can take about an hour, sometimes longer, to reach each user's Claude Desktop.

## Restrict computer use to specific apps

The **App access** setting has two lists of apps. Only an Owner or Primary Owner can change it.

- **Block these apps:** The apps on your block list, such as a password manager, are denied.

- **Allow only these apps:** Every app is denied except the ones on your allow list. Users still approve each app.

Claude can't use a denied app through computer use, except as described in **Enter an app's ID** and **What the block and allow lists don’t cover**. Choosing a list in the dropdown puts it in use, and the other list stays saved. An empty allow list goes into use when you add its first app. The apps you list are sent to your users' computers, where users can see or find them, so don't include anything confidential.

While an allow list is in use, users who aren't on the latest Claude Desktop lose computer use until they update.

### Add or remove apps

To add apps:

1. Navigate to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**.

2. Under **Claude Desktop**, find **App access**, below **Computer use**.

3. Choose "Block these apps" or "Allow only these apps."

4. Click "Add app."

5. Under **Apps**, search the list of common apps and select each app you want to add. If an app isn't in the list, type its ID in the box **App IDs, one per line**, below the search.

6. Click "Done."

If you open **Organization settings** in Claude Desktop, the search also lists most of the apps on your computer. Those apps are denied, or allowed, only on computers with the same operating system.

To remove an app, click the trash icon at the end of its row. If you remove the last app from an allow list in use, Claude can't use any app.

### Check an app

To check an app:

1. Wait a minute after your change.

2. Quit and reopen Claude Desktop on a computer that has the app.

3. In a new chat, ask Claude for the app by its exact name. See **What changes for your users** below.

A new version of an app can change its ID.

### Enter an app's ID

- **Mac:** Enter the bundle ID, such as `com.microsoft.Excel`.

- **Windows:** Enter the program's file name, such as `excel.exe`. For an app installed as a package, such as a Microsoft Store app, enter its Application User Model ID (AUMID) instead because its file name won't match. If your users could have either kind, enter both.

Nothing checks that a typed ID names a real app.

On Windows, some apps start from one program and show their window from another. For example, LibreOffice's window belongs to soffice.bin. Put the window's file name on your block list. Otherwise, Claude can still use the app once a user approves it, even if it passes the check above.

### What changes for your users

If a user asks for a denied app, Claude says that their organization blocked it, or that it isn't on their organization's list. Earlier approvals of the app stop counting. Claude can't click or type in the app, or see it in screenshots, except as described in **Enter an app's ID** and **What the block and allow lists don’t cover**.

Adding or removing an app, or switching lists, can take about an hour, sometimes longer, to reach each user's Claude Desktop. Until then, Claude can still use an app that you've just denied.

### What the block and allow lists don’t cover

- **Claude's other tools:** This includes Claude in Chrome, the built-in browser, Claude Code's other tools (such as terminal commands), and desktop extensions. Denying Google Chrome stops only computer use in Chrome.

- **Other accounts:** If a user switches Claude Desktop to a personal account or to another organization, your block and allow lists don't apply there.

- **Websites and browser extensions:** The block and allow lists don't cover these, such as a password manager's extension, in a browser that a user approves.

- **Remote desktops and virtual machines:** The block and allow lists don't cover apps inside a remote desktop or virtual machine window that a user approves.

- **Indirect effects on a denied app:** Claude can affect a denied app through what it does in apps a user approves.

- **Text copied from a denied app:** Claude can read it, such as by pasting it into an app that a user approves.

- **Recordings made with Record a skill:** A recording includes every app on the screen, including denied ones.

- **Windows notifications:** A denied app's Windows notifications stay visible in screenshots, and so do the Start menu, search, and File Explorer.

- **Screen sharing in Claude Duet for Mac:** The block and allow lists don't apply when a user shares their screen on a call.

## What your users need

For chats and the Code tab, users need the latest Claude Desktop, open on the computer Claude will use. Each user turns on **Enable computer use** there, on each computer and for each account, if it isn't already on. For the terminal, see **[Computer use in Claude Code](#h_b1acfe9d7b)** below.

### Claude on the web and Claude Mobile

Using computer use from Claude on the web or Claude Mobile also needs your organization's **Computer access** setting to be on. The chat must also be connected to the computer Claude will use. Users pick the computer when asked, or in Claude on the web, under "+" > "Devices."

### macOS permissions

On macOS, computer use needs the Accessibility and Screen Recording permissions. In **System Settings > Privacy & Security**, they appear as:

- **Accessibility** (**Device Control and Data Access** on macOS 27)

- **Screen & System Audio Recording**

Users who aren't administrators on their Mac may need an administrator's name and password to turn them on. To prepare both with your MDM tool, see **Prepare macOS permissions** below.

## Computer use in Claude Code

Computer use in Claude Code follows your organization's **Computer use** setting, role access, and app lists. If computer use is already on for your organization, you don't need to turn on anything else. Users can use it in:

- **The terminal**, on a Mac with Claude Code 2.1.336 or later.

- **The Code tab in Claude Desktop**, on Mac and Windows with Claude Desktop 18.33141.0 or later. It works in sessions that users start on their own computer.

Keep the following in mind:

- **Turning it on:** In the terminal, the first time Claude needs computer use, it asks the user to turn it on. They select "Turn on." The Code tab uses the same **Enable computer use** setting as chats.

- **App approvals:** Users approve each app. Approvals end after 2 hours without use, or after 24 hours at most.

- **App limits in the terminal:** Claude can't use the terminal app it's running in. It can see the Claude app if the user approves it, but it can't click or type in it.

- **macOS permissions in the terminal:** Users give Accessibility and Screen Recording to their terminal app, not to Claude Desktop.

### Keep computer use in chats only

To keep computer use on in chats but off in Claude Code:

1. Sign in to Claude as an Owner or Primary Owner.

2. Navigate to **[Organization settings > Claude Code](https://claude.ai/admin-settings/claude-code)** and find **Managed settings**.

3. Add the following, along with any settings you already have there:
​`{"permissions": {"deny": ["mcp__computer-use"]}, "deniedMcpServers": [{"serverName": "computer-use"}]}`

The change can take about an hour to reach each user. This also turns off computer use in Claude Duet for Mac, but not folders.

## Manage computer use with device management (MDM)

If you manage your users' computers with an MDM tool such as Jamf or Intune, you can keep computer use off on chosen computers. You can also make it easier to set up on a Mac. On Windows, computer use needs no operating system permission, so there's nothing to prepare.

### Keep computer use off on a computer

To keep computer use off on a computer, whichever account is signed in, set Claude Desktop's policy key computerUseEnabled to false. To learn how to deploy policy keys, see **[Enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667)**.

**Before you deploy the key**

The key needs Claude Desktop 5.1231.0 or later. Update Claude Desktop on all computers first. An older version doesn't know the key, so it doesn't turn computer use off.

**Warning:** On Windows, an older version rejects the whole policy if `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude` holds no setting that it knows (for example, if `computerUseEnabled` is the only value there). It then ignores settings saved in the app on that computer, such as a third-party inference setup, until you update the app or remove the key.

**Important:** Deploy the key at the computer level, not to a user. A user-level setting covers only that one user of the computer.

**macOS**

Set the key as a Boolean in a configuration profile for the preference domain `com.anthropic.claudefordesktop`. For example:

`<key>computerUseEnabled</key><false/>`

If a computer-level profile for that domain is installed, Claude Desktop ignores user-level profiles for the domain, or will after an update. If your other Claude settings are in a user-level profile, put them in the computer-level profile too.

**Windows**

Set the key as a `DWORD` value of `0` under `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude`. For example, in PowerShell run as administrator, run these commands:

```
New-Item -Path "HKLM:\SOFTWARE\Policies\Claude" -ErrorAction SilentlyContinue
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "computerUseEnabled" -Value 0 -Type DWord
```

No user-level Claude setting is read while `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude` holds any value. If your other Claude settings are under `HKEY_CURRENT_USER`, move them to `HKEY_LOCAL_MACHINE` as well.

**Check that the key works**

Claude Desktop reads the key only when it starts, so the key takes effect once Claude Desktop has been quit and reopened. Closing its window isn't enough.

To check a computer, open **Settings** in Claude Desktop on the computer. The **Enable computer use** toggle is grayed out, and when you hover over it, it says: "Your organization has turned off computer use on this computer. Ask your IT administrator for access."

If Claude Desktop finds a Claude policy on the computer but can't read it, it turns computer use off too. Users then see: "Couldn’t check whether computer use is allowed on this computer. Quit and reopen Claude to try again. If it’s still off, ask your IT administrator."

**What the key doesn't cover**

The key doesn't cover Record a skill, folders in Claude Duet for Mac, Claude in Chrome, the built-in browser, Claude Code in a terminal, local MCP servers, or desktop extensions. The key changes how Claude Desktop behaves. It isn't a lock against someone who can change the app or the computer's settings.

Like any Claude Desktop policy key, `computerUseEnabled` makes Claude Desktop treat the computer as managed, whether it's true or false. On a managed computer, users can't choose a release channel, and Claude Desktop stops reading users' own values for other app behavior settings. On a managed Windows computer, Code tab sessions in WSL are refused unless `disableWslSessions` is set to false under `HKEY_LOCAL_MACHINE`.

### Prepare macOS permissions

On macOS, the two permissions that computer use needs, Accessibility and Screen Recording, are granted to Claude Desktop itself, not to a Claude account. Claude Desktop's quick entry feature uses them too, and quick write (beta) uses Accessibility. See **What your users need** above.

You can prepare both with a Privacy Preferences Policy Control (PPPC) payload. It needs user-approved MDM enrollment, and it can't be installed by hand. Add one entry for Claude Desktop. The helper tools inside the app use its permissions.

- **Identifier:** `com.anthropic.claudefordesktop`

- **Identifier type:** `bundleID`

- **Code requirement:** `identifier "com.anthropic.claudefordesktop" and anchor apple generic and certificate 1[field.1.2.840.113635.100.6.2.6] /* exists */ and certificate leaf[field.1.2.840.113635.100.6.1.13] /* exists */ and certificate leaf[subject.OU] = Q6L2SF6YDW`

To check the code requirement, run `codesign -d -r - /Applications/Claude.app` on a Mac that has Claude Desktop. The text after `designated =>` should match the code requirement above.

| **Permission**                  | **PPPC service** | **What to set**                                                                                                | **What it does**                                                                                                                                               |
| ------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility                   | Accessibility    | `Authorization` set to `Allow`                                                                                 | On macOS 14 to 26, the user isn't asked and can't change it.                                                                                                   |
| Screen & System Audio Recording | ScreenCapture    | `Authorization` set to `AllowStandardUserToSetSystemService`, if your users aren't administrators on their Mac | A profile can't turn this permission on. This setting lets users who aren't administrators turn it on themselves, in **System Settings > Privacy & Security**. |

Keep the following in mind:

- If your users aren't administrators on their Mac, allow Accessibility in the profile. `AllowStandardUserToSetSystemService` doesn't work for Accessibility, so without the profile those users may need an administrator's name and password to turn it on.

- If two profiles give Claude Desktop different settings for the same permission, macOS uses the more restrictive one, so a Deny takes precedence.

- If a permission is already granted when a user sets up computer use, Claude Desktop should show it as granted, and the user can skip that step.

- If a user turns on Screen Recording while Claude Desktop is open, they may need to quit and reopen Claude Desktop.

- If a profile that you already deploy denies Accessibility or Screen Recording to Claude Desktop, computer use fails on those Macs. Claude Desktop can't say why. It only shows the permission as not granted.

A Deny also takes the permission away from Claude Desktop's quick entry feature (and from quick write, if you deny Accessibility), so it isn't a good way to keep computer use off. Set `computerUseEnabled` to false instead.

Preparing these permissions doesn't turn computer use on.

### What MDM can't do

- **Turn computer use on:** Your organization's **Computer use** setting, the user's role on Enterprise plans, and each user's own switch decide that. Setting `computerUseEnabled` to true does the same for computer use as leaving it unset.

- **Turn on a user's own switch:** Each user turns on **Enable computer use** in Claude Desktop, on each computer and for each account, if it isn't already on.

- **Approve apps for Claude:** Each user approves apps themselves.

- **Turn on Screen & System Audio Recording:** macOS leaves that to the person at the Mac.

## What your users see

Users who can use computer use in chats but not yet in the Code tab see this under the **Computer use** heading in **Settings** in Claude Desktop: "For your organization, computer use works in the new Claude experience. It isn’t available in Cowork tasks or Claude Code in the desktop app." The message goes away once they can use it in the Code tab.

For users who can't turn it on, the toggle is grayed out and says why when they hover over it. For each message and what to do, see **[Let Claude use your computer in Cowork](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)**.
---

SOURCE: https://support.claude.com/en/articles/18944548-manage-explore-on-team-and-enterprise-plans

# Manage Explore on Team and Enterprise plans

Explore has two sections: **Your org**, for artifacts shared in your organization, and **Everyone**, an optional public collection that Anthropic picked. You choose which sections users see. This article explains how owners and admins can set up and manage Explore (beta) on Team and Enterprise plans.

Explore is available on the web and Claude Desktop. It's on by default for Team plans and off by default for Enterprise plans.

---

## What users can do

Here's how Explore works for your organization:

- **One place to look:** Users can search and browse artifacts their coworkers shared, including ones that weren't sent to them directly, and make their own versions.

- **People share their own:** They turn on "Show on Explore" in Share, and it shows in Browse.

- **You feature the best: Select "Feature on Explore" to put artifacts at the top of Your org.**

- **Claude picks the rest:** Each user can see work that fits them.

---

## You stay in control

Here's what stays in your control when Explore is on:

- **Same access:** Users only see artifacts they could already open.

- **Inside your organization:** Explore doesn't make anything public or change who can open your artifacts.

- **People choose:** They can turn "Show on Explore" on or off for their own artifacts, unless an owner locked it.

- **Turn it off anytime:** Nothing is deleted or unshared, and links still work.

---

## How to set it up

You need to be an Owner or Primary Owner, or in a custom role (Enterprise plans) with the appropriate admin permissions. **Artifacts** and **Organization-wide sharing** must be on.

### 1. Turn on Explore for your organization

1. Navigate to **Organization settings > Artifacts**.

2. Turn on **Organization artifacts in Explore**. This lets users see Your org.

3. Choose the artifacts to include. Everything shared with your whole organization or publicly is already selected.

  1. To limit by date, use the **Shared** menu. It ranges from the last seven days to all time.

  2. To leave out specific artifacts, uncheck them.

  3. To show new artifacts by default, keep "Add new ones automatically" checked.

4. Select "Turn on and add [number]."

5. If you use custom roles on an Enterprise plan, clear any roles that shouldn't have access, then select "Turn on."

6. Keep the page open until it finishes.

**Optional:** To also show Everyone, a small collection that Anthropic picked, turn on **Public artifacts in Explore**. Leave it off to show only your organization's artifacts. It isn't available in some regions.

Most changes take effect within two minutes. Changes to role access can take up to 15 minutes.

Users can find Explore in the sidebar, either on its own or under **More**, or go to **[claude.ai/explore](https://claude.ai/explore)**.

**Important:** People aren't notified when their artifacts start showing. Tell them that coworkers can find and copy what shows, that artifacts can be featured even if they didn't add them, and that they can turn off "Show on Explore" for their own.

### 2. Set your default

Only artifacts shared with your whole organization, with a group, or by public link can appear in **Your org** on Explore. Artifacts shared with a group show only to that group. The more artifacts that appear by default, the more your users will find. Use **What shows on Explore** to choose the default:

| **Option**            | **What shows by default**                                                            |
| --------------------- | ------------------------------------------------------------------------------------ |
| Only what members add | Nothing, until the person who made it turns on "Show on Explore" or an owner adds it |
| New artifacts         | Artifacts made after you choose this option. People can add their older ones.        |
| All artifacts         | New and older artifacts. People can remove their own.                                |

Team plans start on "New artifacts," which shows artifacts made on or after December 11, 2026. Enterprise plans start on "New artifacts" if you keep "Add new ones automatically" checked when you turn on Explore, or on "Only what members add" if you uncheck it. A person's own choice in Share always wins, unless an owner locked the artifact.

Keep these in mind when you choose a default:

- People aren't notified when this setting changes. "All artifacts" asks you to confirm with "Show all."

- If you switch back to "New artifacts," only artifacts made after you switch show by default. Earlier artifacts stop showing unless someone added or featured them.

- On Enterprise plans, artifacts from **Roles left out** (custom roles you pick) show only when someone adds or features them.

- While Your org is on, this setting also limits which coworkers' decks, designs, and other template artifacts Claude can find for users who have Explore. Ones shared with a user directly still come up.

### 3. Turn on recommendations

Turn on **Personalized recommendations** to show each user Claude's picks. Users may also see artifacts from people they work with and what's trending for their role. It's on by default for Team plans and off by default for Enterprise plans. When it's off, users see Featured, Trending, Most viewed, and Browse, with nothing picked for them.

Claude helps choose each user's picks about once a day, and this counts toward that user's usage. Automatic refreshes are skipped when they would use usage credits, except on usage-based Enterprise plans. It can use a user's role, interests, and the artifacts they open and share, plus the titles, descriptions, Claude's short summaries, types, and view counts of artifacts on Explore. The order may also reflect labels, whose artifacts a user opens, who shares with them, and who opens their artifacts. On Enterprise plans, it may use groups and what coworkers open, including people in the same role.

Users see only their own picks and can turn off Claude's picks. If your organization allows ratings, they may be sent to Anthropic.

If a user has memory on, Claude may also use what it remembers about their work, unless memory is set to save sensitive topics or your organization has a custom retention period. Claude's picks don't read chats, projects, or unshared artifacts directly, but memory can include details from users' chats.

---

## Tell your team

Once Explore is on, help your team get started:

1. Ask a few people to add work they'd like to share, like weekly dashboards, calculators that replace a spreadsheet, onboarding guides, and templates.

2. Feature a few favorites.

3. Tell everyone. Change this sample note to fit your settings:
​
​*Explore is a new page in Claude where you can find what coworkers built and make your own version. It's usually under More in the sidebar. It doesn't change who can open anything.*

*To show your work, open Share, choose everyone at our organization, and turn on "Show on Explore." It may already be on. First, check for customer data, personal details, passwords, and anything we don't have the rights to share.*

*Coworkers can use and copy what shows, and it shows your name and photo. You may see who opened it. Admins can also add or feature work you shared with everyone. To take yours off, turn off "Show on Explore."*

*[If recommendations are on] Claude picks artifacts for you using your role, interests, activity, and memory if you have it on. This counts toward your Claude usage, and you can turn it off next to "Claude picked for you."*

---

## After you turn on Explore

Once Explore is on, you can curate what users see and check how it's being used. Some of these tasks are only for owners.

### Feature artifacts

Featured artifacts appear at the top of Your org. Owners, Admins, and people they pick can feature artifacts.

To feature an artifact:

1. Open the artifact's three-dot menu on Explore or on the artifact. Owners can also use **Published artifacts** or **Explore usage**.

2. Select "Feature on Explore." It appears about a minute after you turn on Explore.

3. On Enterprise plans, choose everyone or a group. A group appears once it has members and "Discover this group" and "Share resources with this group" in **Organization settings > Groups** allow it.

Keep these rules in mind when you feature artifacts:

- **Limits:** You can feature up to 15 artifacts. On Enterprise plans, the limit is 15 for everyone, 15 per group, and 45 across groups.

- **Order:** The most recently featured artifacts show first, and picks for everyone show before picks for a group.

- **What can't be featured:** Artifacts that someone turned off "Show on Explore" for, or that were edited or copied from outside your organization.

To change the order or remove a pick, select "Move to top" or "Remove from Featured" under **Featured on Explore**. You can also select "Reorder Featured" in a featured artifact's three-dot menu on Explore, drag the artifacts, then select "Save order."

To let others feature, select "Add people" under **Who can feature**. On Enterprise plans, you can add groups and limit someone to one group.

**Note:** The person who made an artifact isn't asked or notified when it's featured, even if they didn't add it to Explore. They can turn off "Show on Explore" to take it down.

### Add older artifacts later

If some shared artifacts don't show on Explore yet, Owners can add them in bulk. To add them, Owners and Primary Owners can:

1. Navigate to **Organization settings > Artifacts**.

2. Select "Review artifacts."

3. Filter by date shared, owner, or type, and uncheck anything to leave out. Only artifacts in the date range are added. Selected ones hidden by a search, the owner filter, or the type filter are still added, and the count shows how many.

4. Select "Add [number] to Explore," and keep the page open. You can add up to 5,000 at a time.

You can also add from the **Not on Explore** tab under **Published artifacts**, where "Undo" takes them back off.

These artifacts can't be added this way:

- Private artifacts

- Artifacts marked "Link only" or "Locked"

- Artifacts by people who left your organization

- Artifacts from **Roles left out**, if you've set new artifacts to show by default

The people who made them aren't notified and can turn off "Show on Explore." Artifacts that were added show the day you added them, appear on their owner's page in Your org, and stay if you change **What shows on Explore** or their owner leaves.

### Remove an artifact

Open its three-dot menu on Explore and select "Remove from Explore." Its link still works, but it's removed from Featured, its owner's page in Your org, and other people's lists, except their pins. The person who made it isn't notified and can turn it back on unless it's locked. You can't put it back yourself.

Owners can also remove artifacts under **Published artifacts**:

- **Keep it off:** "Don't let the person who made it undo this" is already checked when you remove it. Clear it to let them turn it back on. You can also select "Lock" or "Unlock" in the **All shared** tab, or "Keep off Explore" in Share.

- **Remove several:** Select up to 500 in the **On Explore** tab, then "Remove [number] from Explore."

- **Stop sharing it:** Select "Stop sharing with [organization]" (or "with everyone") in the **All shared** tab.

### See what gets used

Use the following to see how people use artifacts on Explore:

- **Explore usage:** In **Organization settings > Artifacts**, Owners see views, people, and reuses for recently opened artifacts, not who viewed them. Counts leave out the owner and the public. Select "Download CSV" for the full list. On Enterprise plans, **By group** shows how many people in each group published your most viewed Explore artifacts, for groups of 3 to 20,000 people.

- **Compliance API:** Records views, copies, sharing, featuring, and changes to Explore settings.

- **Viewer activity:** This setting, on the same page, lets an artifact's owner and editors in your organization see who opened it.

- **Pages in Your org:** Everyone with work on Explore gets a page with their name, photo, those artifacts, and view and reuse counts, so users know who to ask. If they have a username, coworkers may see it, even if their Claude profile is private. If their profile is public, the page may also show their bio, links, and a switch to that profile.

### Show achievements

In **Organization settings > Artifacts**, turn on **Achievements** to let users see achievements, like "Top 10 most viewed," on coworkers' pages, and a notice when their artifact was #1 last week. It's on by default for Team plans and off by default for Enterprise plans.

---

## Permissions, labels, and special configurations

### Limit Explore to certain roles on Enterprise plans

Select "Edit role access" next to **Organization artifacts in Explore**, or use "Edit role access" on a role's **Capabilities** tab. A role also needs Artifacts. Owners, Admins, Users, and roles set to "All capabilities" always have access.

People without access can still open artifacts by link, and "Show on Explore" is hidden for them unless their artifact is already showing. Learn more about **[managing custom roles](https://support.claude.com/en/articles/13930452)**.

### Labels

Claude writes a short list of labels for your organization (up to 25) from the artifacts on Explore, then gives most artifacts a category, a department, and up to one label. Users filter by label and category, and the department helps rank picks.

To do this, Claude reads each artifact's title and description and, for many artifacts, the start of its content, which can include saved data.

Your own list needs at least six artifacts on Explore and can take a day or more to appear. Until then, Claude uses standard categories, departments, and topics. Everyone with Explore sees the list, and labels may name your teams or projects. Labeling doesn't count toward usage.

To remove a label, Owners, Primary Owners, and Admins can select the filters icon at the top of Your org, open Labels, select only that label, then select "Remove label for everyone." It's removed from every artifact, and Claude won't use it again. This can't be undone. An artifact's owner can also remove the label from their own artifact in "Edit details."

### Turn off labels and Claude's picks

- **All picks:** Turn off **Personalized recommendations**.

- **Labels and Claude's picks:** Turn off **AI-powered artifacts** in **Organization settings > Capabilities**. This also stops artifacts from using Claude. Labels are hidden, not deleted, and users still see picks that don't use Claude.

- **Picks based on groups, what people in the same role open, or who opens a user's artifacts:** Turn off **Viewer activity**. Total views and each user's own activity still count.

### Permissions by role

| **Action**                                                        | **Owner** | **Admin** | **People added under "Who can feature"** | **Person who made it** |
| ----------------------------------------------------------------- | --------- | --------- | ---------------------------------------- | ---------------------- |
| Turn Explore on or off, choose what shows, add in bulk            | ✅         |           |                                          |                        |
| Feature artifacts                                                 | ✅         | ✅         | ✅                                        |                        |
| Choose who can feature                                            | ✅         | ✅         |                                          |                        |
| Remove from Explore                                               | ✅         | ✅         |                                          | ✅ (only their own)     |
| Keep off Explore, stop sharing, or delete someone else's artifact | ✅         |           |                                          |                        |
| See Explore usage                                                 | ✅         |           |                                          |                        |

Custom roles that manage members can do what Admins can.

### When someone leaves your organization

When someone leaves your organization, their artifacts stay shared. On Enterprise plans, they stay on Explore only if someone turned on "Show on Explore," an owner added them, or they're featured. On Team plans, any that were showing stay on Explore.

**Organization settings > Artifacts** shows the owner as "Former member." Owners, Primary Owners, and Admins can remove them from Explore. Owners can also stop sharing or delete artifacts, but can't give them to someone else. If you stop sharing one, no one may be able to open or share it again.

### Organizations with special configurations

Some Explore features are limited or unavailable for organizations with these configurations:

- **HIPAA-ready configurations:** Explore and other people's Claude profiles aren't available, and Owners can't turn them on.

- **Customer-managed encryption keys (CMEK) and zero data retention (ZDR):** Some Explore settings start off or can't be changed. Labels and Claude's picks aren't available.

- **Custom retention periods:** Labels aren't available if the period covers shared artifacts.

- **Education and K-12 organizations:** Labels and Claude's picks may not be available.

- **Other special terms:** Labels and Claude's picks may not be available.

---

## Frequently asked questions

### Does Explore share our artifacts outside our organization?

No. External sharing and email invitations have their own settings. Learn more under **[Manage sharing outside your organization](https://support.claude.com/en/articles/16994751#h_fd0c095985)**.

### Does our retention period still apply?

Yes, if it covers shared artifacts. Artifacts shared inside your organization follow your retention period, on Explore or not. It doesn't delete artifacts shared by public link.

### What if something sensitive shows?

Remove it from Explore, or stop sharing it. If you only remove it, its link keeps working. If you stop sharing it, people in your organization who were invited to it can still open it. Copies people already made stay.

### Does Anthropic choose what shows in Your org?

No. Your users and your settings do.

### What happens if we turn off Explore?

If you turn off **Organization artifacts in Explore**, users stop seeing Your org. They still see Everyone if **Public artifacts in Explore** is on. If both are off, Explore is hidden. Nothing is deleted or unshared, and links still work.

### What's copied when someone makes their own version?

The original's files and, for your organization's artifacts, any saved data they can see. The copy starts private, and it stays with them if the original stops being shared.

### Can users change an artifact's saved data from Explore?

Only if they already could. Users with Contributor access or higher can usually change it, and others who open the artifact see the change. Viewers and Commenters can't, unless the artifact is shared with anyone with the link, where everyone in your organization can usually change it. Access is set in Share. In public artifacts from outside your organization, users can see saved data but can't change it unless they were invited as an Editor.

### Do these settings control Claude profiles?

No. A Claude profile belongs to a person's own account, so organization settings don't make it public or private. Your organization's artifacts can't be added to one. If "Email invitations outside your organization" is on, anyone invited as an Editor, including a user's own personal account, can make a copy and add it to their profile. The copy includes uploaded files but no saved data, and it stays if you remove their access. Anyone signed in can do the same with an artifact shared by public link. Learn more in **[Create a Claude profile and choose a username](https://support.claude.com/en/articles/18519800)**.

Learn more about the steps users follow in **[Use Explore to find and make your own artifacts](https://support.claude.com/en/articles/18944521)**.
---

SOURCE: https://support.claude.com/en/articles/19079163-sign-in-to-other-apps-with-claude-on-team-and-enterprise-plans

# Sign in to other apps with Claude on Team and Enterprise plans

This article explains how signing in to other apps with Claude works on Team and Enterprise plans, including what those apps receive and what owners can control.

Signing in to other apps with Claude is in beta. On Enterprise plans, users can't sign up for an app while they connect it to Claude.

## What apps receive

When a user signs in to an app with their Claude account, the app gets an ID, when and how the user last logged in to Claude, and, if it asks, their name and email address. It doesn't get chats, projects, files, or memory, and it can't use or bill your plan. The link belongs to the user, not your organization.

## Who can sign in

**Team plans**

Users can sign in on an app's site.

**Enterprise plans**

Users can't sign up for an app while they connect it to Claude.

## Frequently asked questions

### Can owners turn this off or allow only some apps?

No. Owners can't turn it off or limit which apps users sign in to.

### Can owners see which apps users signed in to?

No. Owners don't see a list of these apps.

### Does this bypass single sign-on (SSO)?

No. If you require SSO, users still log in to Claude through it. To require SSO in the other app, use that app's admin settings.

### What happens when I remove a user from my organization?

Removing a user doesn't unlink the apps they signed in to or close their accounts with those apps. Remove them from each app as part of off-boarding.

Learn more about **[using your Claude account to sign in to other apps](https://support.claude.com/en/articles/19079089)**.
---

SOURCE: https://support.claude.com/en/articles/8241216-i-m-planning-to-launch-a-product-using-the-claude-api-what-steps-should-i-take-to-ensure-i-m-not-violating-anthropic-s-usage-policy

# I’m planning to launch a product using the Claude API. What steps should I take to ensure I’m not violating Anthropic’s Usage Policy?

We founded Anthropic to put safety at the frontier of AI research and AI products. Our research informs our commercial products, and our models are some of the most reliably safe and resistant to abuse available today. We are working to improve our safety filters based on user feedback - and we expect our commercial customers will hold us accountable when our safety features are failing.

But we believe safety is a shared responsibility. Our features are not failsafe, and committed partners are a second line of defense. Depending on your use case, moderation steps will look different, but here are some additional safety recommendations:

- [Use Claude as a content moderation filter](https://docs.claude.com/en/docs/about-claude/use-case-guides/content-moderation) to identify and prevent violations.

- For external-facing products, disclose to your users that they are interacting with an AI system.

- For sensitive information and decision making, have a qualified professional review content prior to dissemination to consumers.

We encourage you to send us feedback or specific proposals to <usersafety@anthropic.com>. For existing commercial partners, we’d recommend [joining our Discord server](https://discord.com/invite/6PPFFzqPDZ) and exchanging ideas with fellow developers as well.
---

SOURCE: https://support.claude.com/en/articles/8325606-what-is-the-pro-plan

# What is the Pro plan?

This article is about paid Pro plans for individual consumers. If you're part of an organization looking to use Claude with your team, refer to **[Team and Enterprise Plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**.

The Pro plan is a paid plan for our Claude chat experience. It is currently available in certain **[supported locations](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)**.

## Key benefits

The benefits of the Pro plan are:

- More usage per session than the Free plan.

- Priority access to Claude during high-traffic periods.

- Early access to new features that help you get the most out of Claude.

- **[Claude Code access](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)**

- **[Longer, multi-step tasks](https://support.claude.com/en/articles/16761823)**

Learn how to **[sign up for the Pro plan](https://support.claude.com/en/articles/8325609-how-do-i-sign-up-for-the-pro-plan)**.

**Note:**  The Pro plan does not include API usage through the Claude Console. If you're interested in both enhanced Claude features and the Claude API, you'll need to **[set up Console access](https://support.claude.com/en/articles/8114521-how-can-i-access-the-claude-api)** to pay for API usage separately.

---

## How much does the Pro plan cost?

The Pro plan is available for $20 per month (US), with pricing in your local currency where supported. Monthly pricing varies by region, and some regions include applicable taxes in the displayed price while others add tax at checkout.

You can choose to save with an annual subscription plan. Annual subscriptions are billed once yearly at a discounted rate.

Visit **[claude.ai/upgrade](https://claude.ai/upgrade)** or check your mobile app store for current pricing in your region.

Price and plans are subject to change at Anthropic's discretion.

## How can I get a free or discounted Pro plan?

We don’t offer standard discounted pricing for individual plans (Pro, Max, and Ultra), but anyone in a supported location can access the free version of Claude by navigating to **[claude.ai](https://claude.ai/)** and signing up using an email address.

We occasionally run limited-time promotions, but we don't have any standing discounts available upon request. These promotional offers are typically announced through our official channels when available. If you're interested in potential future promotions, we recommend following our official social media accounts or signing up for our newsletter to be notified of any special offers. Our Support team cannot issue one-off discounts or coupons.

Eligible nonprofit organizations can get discounted pricing on Team and Enterprise plans. Learn more about **[Claude for Nonprofits](https://claude.com/solutions/nonprofits)**.

---

## Does the Pro plan have any usage limits?

Yes. The Pro plan offers more usage per session than the Free plan. The number of messages you can send will vary based on message length, including the length of files you attach, the length of your current conversation, and the model or feature you use.

Pro plans have a five-hour limit and a weekly usage limit that applies across all models. Weekly limits reset at a fixed time each week that is assigned to your account. Your reset day and time stay the same regardless of when you start using Claude or when your subscription begins, and you receive your full weekly allowance each cycle. You can see your next reset time in **[Settings > Usage](https://claude.ai/new#settings/usage)**.

Additional usage limits may apply to manage capacity and ensure fair access to all users. For example, we may limit your usage in other ways, such as weekly and monthly caps or model and feature usage, at our discretion. We don't guarantee uninterrupted service.

For more information about usage and length limits, refer to **[Understanding usage and length limits](https://support.claude.com/en/articles/11647753-understanding-usage-and-length-limits)**. For guidance on using your Pro capacity efficiently, we also have **[Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)**.

**Note:** If you have a limit reset, you can use it to reset your five-hour session limit or weekly usage limits back to full. Learn more **[about limit resets](https://support.claude.com/en/articles/17007452)**.

### How do I increase my Pro plan usage limits?

Our Max and Ultra plans offer more usage for individuals than Pro plans. For additional information, see **[What is the Max plan?](https://support.claude.com/en/articles/11049741-what-is-the-max-plan)** and **[What is the Ultra plan?](https://support.claude.com/en/articles/17728952)**

Pro subscribers can also enable usage credits to continue working with Claude beyond the plan’s included usage limits. For more information and instructions for enabling this feature, see **[Manage usage credits for paid Claude plans](https://support.claude.com/en/articles/12429409-)**.
---

SOURCE: https://support.claude.com/en/articles/8325609-how-do-i-sign-up-for-the-pro-plan

# How do I sign up for the Pro plan?

This article applies to individual consumers signing up for paid Pro plans. If you're part of an organization looking to use Claude with your team, refer to **[Team and Enterprise plans](https://support.claude.com/en/collections/9387370)**.

## Instructions for new users

1. Navigate to Claude (**[claude.ai](https://claude.ai)**) in a web browser.

2. Enter your email address and click “Continue with email” or click “Continue with Google” if applicable.

3. Follow the Google prompts, or use the emailed login link to access your new Claude account.

4. Click on your initials or name in the lower left corner and select “Settings” from the menu.

5. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)** and click the “Upgrade plan” button.

6. After landing on **[the upgrade page](https://claude.ai/upgrade)**, click “Get Pro plan.”

7. Choose between monthly and annual billing periods.

8. Enter your payment information and click “Subscribe.”

## Instructions for existing free users

1. Log in to your free Claude account.

2. Click on your initials or name in the lower left corner and select “Settings” from the menu.

3. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)** and click the “Upgrade plan” button.

4. After landing on **[the upgrade page](https://claude.ai/upgrade)**, click “Get Pro plan.”

5. Choose between monthly and annual billing periods.

6. Enter your payment information and click “Subscribe.”

## How does subscription renewal work for Pro plans?

After subscribing for a Pro plan, your subscription will be set to automatically renew at the end of each billing period (monthly or annual) by default. This ensures uninterrupted access to Pro features. However, you have the flexibility to **[cancel your paid plan](https://support.claude.com/en/articles/8325617-how-do-i-cancel-my-paid-claude-subscription)** at any time if you choose not to continue.

## I am outside of your supported locations; can I subscribe to the Pro plan?

No. Paid plans are only available for users physically located in one of our **[supported locations](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)**, and we require a phone number from a supported location to create an account.

## Is there still a free version of Claude?

Yes. You can still access the free version of Claude without subscribing for a paid plan. Note that like Pro, the free version of Claude is only available to customers physically located in one of our **[supported regions](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)**.
---

SOURCE: https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription

# Cancel your Pro, Max, or Ultra subscription

You may cancel your Pro, Max, or Ultra plan subscription at any time by following the cancellation instructions for the platform you signed up on. Your cancellation will take effect at the end of your current billing period and you can continue using your paid plan until then. If you cancel a gifted plan, you keep it until the gift's end date, and then your account moves to the Free plan. If you resubscribe before then, the gift still ends on that date, but the paid plan you had before it won't restart.

**Note:**

- To avoid being charged for your next billing period, cancel your subscription at least 24 hours before your next billing date.

- Cancelling doesn't refund any usage credits you've purchased. Your balance stays on your account, but usage credits can only be used with an active paid plan. Learn more about **[usage credit expiration and refunds](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans#h_3499c80e6a)**.

- Monthly API credits included with Max, Ultra, and Team plans aren’t purchased, so they can’t be refunded. They expire at the end of each billing cycle. If you cancel or get a refund for your plan, new monthly credits stop, and credits you already have stay usable until they expire.

- If you have unused limit resets, use them before your plan ends. We can't guarantee they'll be available if you resubscribe. Learn more about **[limit resets](https://support.claude.com/en/articles/17007452)**.

- If you use Personal Finance, you can’t open it after your paid plan ends, and your banks stay linked until you unlink them. If you don’t plan to come back, unlink your banks before your plan ends. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.

- If you use Claude Duet, you can't open it after your paid plan ends, and your scheduled tasks are put on hold. Your Claude Duet data is kept, so it's there if you resubscribe. If you don't want us to keep it, **[delete your Claude Duet data](https://support.claude.com/en/articles/17631495#h_74900eacac)** before your plan ends.

## Cancel your Pro, Max, or Ultra subscription on Claude and Claude Desktop

If you signed up for a paid plan on the web version of Claude (**[claude.ai](https://claude.ai)**) or Claude Desktop (Mac, Windows, or Linux), start by logging into your account on a web browser or opening the desktop app. Click on your initials or name in the lower left corner and select “Settings” from the menu. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)** and click the “Cancel” button.

## Cancel your Pro, Max, or Ultra subscription on Claude for iOS

If you subscribed to a Pro, Max, or Ultra plan via Claude for iOS, your subscription and payment will be handled directly on your iOS device.

To cancel your subscription on Claude for iOS, open the side menu, tap the gear or your initials at the bottom, and then tap “Billing.” Select “Manage subscription” and follow the prompts for cancellation. If you’ve already removed the app from your device, you can also follow the instructions located in this App Store resource to unsubscribe: **[If you want to cancel a subscription from Apple](https://support.apple.com/en-us/118428)**.

You may cancel your Pro, Max, or Ultra subscription at any time from the platform you signed up on. To avoid being charged for your next billing period, cancel your subscription at least 24 hours before your next billing date.

## Cancel your Pro, Max, or Ultra subscription on Claude for Android

If you subscribed to a Pro, Max, or Ultra plan via Claude for Android, your subscription and payment will be handled directly on your Android device.

To cancel your subscription on Claude for Android, open the side menu, tap the gear (or your initials or photo) at the bottom, and then tap “Billing.” Tap “Manage subscriptions” and follow the prompts in Google Play to cancel. If you’ve already removed the app from your device, you can also follow the instructions located in this Play Store resource to unsubscribe: **[Cancel, pause, or change a subscription on Google Play](https://support.google.com/googleplay/answer/7018481?hl=en&co=GENIE.Platform%3DAndroid)**.

You may cancel your Pro, Max, or Ultra subscription at any time from the platform you signed up on. To avoid being charged for your next billing period, cancel your subscription at least 24 hours before your next billing date.
---

SOURCE: https://support.claude.com/en/articles/8325618-paid-plan-billing-faqs

# Paid plan billing FAQs

This article covers Pro, Max, and Ultra subscriptions purchased on the web. If you subscribed through Claude for iOS or Claude for Android, your payment is handled by the Apple App Store or Google Play, and you'll manage your payment method and receipts through your app store account. To cancel or manage an app store subscription, see **[Cancel your Pro, Max, and Ultra subscription](https://support.claude.com/en/articles/8325617)**.

## Where can I find the invoice or receipt for my Pro, Max, or Ultra plan payment?

If you are subscribed to a paid plan (Pro, Max, or Ultra), follow these steps to access your invoices:

1. Click on your initials or name in the lower left corner and select “Settings” from the menu.

2. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)**.

3. Find the **Invoices** section.

4. Click the "View" button next to the invoice you want to open.

Additionally, all invoices are automatically emailed to your billing email address. To find previously emailed invoices in your inbox, search by the subject line "Your receipt from Anthropic."

## How can I edit the billing details for my existing paid Claude subscription?

1. Click on your initials or name in the lower left corner and select “Settings” from the menu.

2. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)**.

3. Click the "Update" button next to your default payment method.

4. Enter your new billing details in the payment update form.

5. Click "Update" to save your changes.

6. Your updated payment method will be charged the next time your subscription renews.

## How can I change or remove the card on my Pro, Max, or Ultra subscription?

To change the card on your Pro, Max, or Ultra subscription:

1. Navigate to **[Settings > Billing](https://claude.ai/settings/billing)**.

2. Click the “Update” button next to your default payment method.

3. Enter your new card details.

4. Click “Update” to save your changes.

The new card becomes your default payment method and is charged for future renewals. Your previous card stays saved and usually still appears in your list of payment methods in **Settings > Billing** until you remove it. Depending on your account, a saved card may be charged if your default card is declined, so remove any card you don't want used.

You can also click "Add payment method" there to save another card, or open the three-dot menu (More actions) next to a saved card and choose "Set as default" to make it your default.

To remove a saved card, open the three-dot menu (More actions) next to it, then choose "Remove". Your default payment method can't be removed, so you need to make another card the default first. You also can't remove a card while your subscription or an unpaid invoice is still using it.

A removed card isn't used for future renewals or auto-reload unless you add it back. Some cards you used in the past may not appear in the list but can remain stored with our payment processor. If you need one of those removed, or need to remove your only card, please contact **[our support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

## How can I use a different name on my invoices?

If you want to use a name other than the one tied to your payment method, check the "Use a different name on invoices" box when adding or updating your payment method in **[Settings > Billing](https://claude.ai/settings/billing)**.



## How can I edit a paid invoice?

Once an invoice is paid, there isn't a way to edit the information on the finalized invoice. Additionally, our internal teams cannot reissue paid invoices or modify information on previous invoices.

## Can I change the date I'm charged for my Pro, Max, or Ultra subscription?

No, there isn't a direct way to change your subscription billing date. However, you can unsubscribe from your current plan, then resubscribe on your preferred billing date to establish your new monthly billing cycle on a different date. If you have unused limit resets, use them before your plan ends, because we can't guarantee they'll be available when you resubscribe.

## What alternate payment methods are available?

For subscriptions purchased on the web, we only accept credit or debit cards. If you subscribed through Claude for iOS or Claude for Android, available payment options are determined by the Apple App Store or Google Play.

## I have a paid plan, but my account is showing as free; how can I access my paid account?

If you've paid for a Pro, Max, or Ultra plan but are not seeing this reflected in your account, there are two things you should check:

1. You've logged in with a different email. We recommend trying to sign in with any alternative emails you may have used to create your paid account.

2. Your payment method failed and your account was downgraded. To check this, navigate to **[Settings > Billing](https://claude.ai/settings/billing)** to confirm your recent payment status and update your payment method or billing details if needed.

## Where can I see my monthly API credits?

In the Claude Console. All credits appear on the **[Billing page](https://platform.claude.com/spending/billing)** in your linked Console organization, with their amount and expiry date. Usage is never charged to your Claude plan. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.
---

SOURCE: https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans

# How large is the context window on paid Claude plans?

This article explains how large the context window is on paid Claude plans (Pro, Max, Ultra, Team, Enterprise) when you chat with Claude, or use Claude Code or Claude Cowork.

## Chatting with Claude

| **Model**         | **Context window**                                                    |
| ----------------- | --------------------------------------------------------------------- |
| Claude Fable 5.2  | 1M tokens                                                             |
| Claude Fable 5.1  | 1M tokens                                                             |
| Claude Fable 5    | 500K tokens                                                           |
| Claude Opus 5.6   | 1M tokens                                                             |
| Claude Opus 5.5   | 1M tokens                                                             |
| Claude Opus 5     | 1M tokens                                                             |
| Claude Opus 4.8   | 500K tokens                                                           |
| Claude Opus 4.7   | 500K tokens                                                           |
| Claude Opus 4.6   | 500K tokens                                                           |
| Claude Sonnet 5.6 | 1M tokens                                                             |
| Claude Sonnet 5.5 | 1M tokens                                                             |
| Claude Sonnet 5   | 1M tokens                                                             |
| Claude Sonnet 4.6 | 500K tokens
​**Note:** Available on Team and Enterprise plans only. |
| Claude Haiku 5.5  | 1M tokens                                                             |

If chat and Cowork are combined in your account, Claude Sonnet 5.6 and Claude Sonnet 5.5 have a 500K token context window, including in regular chats.

Outside of these models, Claude’s context window size is 200K, meaning it can ingest 200K+ tokens (about 500 pages of text or more) when using a paid Claude plan to chat with Claude.

## Claude Code

| **Model**         | **Context window**                                                                                                                                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Fable 5.2  | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Fable 5.1  | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Fable 5    | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 5.6   | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 5.5   | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 5     | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 4.8   | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 4.7   | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Opus 4.6   | 1M tokens<br>**Note:** 1M context window available by selecting `claude-opus-4-6[1m]` with `/model`; on Pro, usage credits must be enabled to access                                                                                                                         |
| Claude Sonnet 5.6 | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Sonnet 5.5 | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Sonnet 5   | 1M tokens                                                                                                                                                                                                                                                                    |
| Claude Sonnet 4.6 | 1M tokens<br>**Note:**<br>In the model list, Sonnet 4.6 is available on Team and Enterprise plans only.<br>1M context window available by selecting `claude-sonnet-4-6[1m]` with `/model`; usage credits must be enabled to access (except for usage-based Enterprise plans) |
| Claude Haiku 5.5  | 1M tokens                                                                                                                                                                                                                                                                    |

## Claude Cowork

| **Model**         | **Context window**                                                                     |
| ----------------- | -------------------------------------------------------------------------------------- |
| Claude Fable 5.2  | 1M tokens                                                                              |
| Claude Fable 5.1  | 1M tokens                                                                              |
| Claude Fable 5    | 1M tokens                                                                              |
| Claude Opus 5.6   | 1M tokens                                                                              |
| Claude Opus 5.5   | 1M tokens                                                                              |
| Claude Opus 5     | 1M tokens                                                                              |
| Claude Opus 4.8   | 1M tokens                                                                              |
| Claude Opus 4.7   | 1M tokens                                                                              |
| Claude Opus 4.6   | 200K tokens                                                                            |
| Claude Sonnet 5.6 | 500K tokens                                                                            |
| Claude Sonnet 5.5 | 500K tokens                                                                            |
| Claude Sonnet 5   | 1M tokens<br>**Note:** Sonnet 5 automatically compacts the conversation at 500K tokens |
| Claude Sonnet 4.6 | 200K tokens
​**Note:** Available on Team and Enterprise plans only.                  |
| Claude Haiku 5.5  | 500K tokens                                                                            |
| Haiku 4.5         | 200K tokens                                                                            |

## Automatic context management

For users on paid plans with code execution enabled, Claude automatically manages your conversation context. When your conversation approaches the context window limit, Claude summarizes earlier messages to make room for new content. This allows conversations to continue indefinitely in most cases. Longer conversations that trigger automatic context management use more of your usage limit.

Your full chat history is preserved so Claude can reference it, even after earlier portions have been summarized. You may occasionally notice Claude "organizing its thoughts" during long conversations—this is the automatic context management at work.

**Note:** Code execution must be enabled for automatic context management to work. In rare edge cases (such as very large first messages or system errors), you may still encounter context window limits.

## Maximize your context window

While context is managed automatically for most conversations, you can still optimize how you use your available context space:

- **Utilize projects effectively:** Projects use retrieval-augmented generation (RAG), which allows Claude to work with larger amounts of information by only loading relevant content into the context window.

- **Keep project instructions concise:** Claude performs best when you use project instructions for general context around your project, key guidelines, and Claude's role.

- **Manage tools and connectors:** These features are token-intensive, so being mindful of how many you have active helps maximize your available context.
---

SOURCE: https://support.claude.com/en/articles/9266767-what-is-the-team-plan

# What is the Team plan?

The Team plan is a paid plan for our Claude chat experience built for ambitious teams. It is currently available in certain **[supported locations](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)**.

## What’s included in the Team plan?

Users with Standard seats on the Team plan can access the following:

- **Increased usage:** A larger per-session usage allowance than the Pro plan, so every team member can get what they need from Claude.

- **Option to purchase usage credits:** Prepay for usage credits, allowing team members to continue working after reaching limits.

  - Read more here: **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**

- **Admin tools and billing management:** Manage access and billing in a centralized place.

- **Advanced identity and access management:**

  - **Single-Sign-On (SSO) and Domain Verification:** Enhance authentication security and user experience.

  - **Just-in-Time Provisioning (JIT):** Streamline user authentication and manage access across your organization.

  - **Role-based permissioning:** Customize access levels and control user privileges across your organization.

- **Spend controls:** Set spending caps for your organization, and for individual users where available.

- **Enterprise search capabilities:** Dedicated search project for unified knowledge access.

  - Pre-configured with optimized search instructions

  - Automatic provisioning for all organization members

  - Search across Slack, Microsoft 365, and custom connectors

  - For more details, see **[Use enterprise search](https://support.claude.com/en/articles/12489464)**

- **Connectors for your workplace tools:** Connect Claude to Google Drive, Gmail, Google Calendar, GitHub, Microsoft 365, and Slack to search and retrieve context from your existing documents, emails, calendars, and team communications—without manual uploads.

- **Monthly API credits:** Claude Max, Ultra, and Team plans include monthly credits for the Claude API. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

- **Everything in Pro, including:**

  - Access to all available models.

  - Access to Claude Code to delegate coding tasks from concept to completion directly from your terminal.

  - Access to **[Cowork](https://support.claude.com/en/articles/13345190-get-started-with-cowork)**.

  - Access to projects, knowledge bases, and collaboration features.

  - Up to a 1M-token context window, **[depending on the model](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)**. Room to process long documents, discuss complex topics, and maintain multi-step conversations.

  - Priority access during high-traffic periods, early access to new features, more usage, and more.

---

## Premium seats for Team plans

In addition to all features of Standard seats listed above, Premium seats offer significantly more usage than Standard seats. This makes Premium seats ideal for power users who need extended capacity for demanding workloads.

Organizations can mix and match seat types, assigning Premium seats to power users who need more usage while keeping other team members on Standard seats.

Refer to this article for more information about Premium seats: **[Purchase and manage seats on Team plans](https://support.claude.com/en/articles/12004354)**.

---

## How much does the Team plan cost?

Team plans require a minimum of two members. Pricing varies by seat type and billing interval:

- **Standard seats:** $25 per member per month, billed monthly

- **Premium seats:** $125 per member per month, billed monthly

Monthly prices are subject to change at Anthropic's discretion. Annual billing is also available, currently $20 per member per month for standard seats and $100 per member per month for premium seats. Annual prices are also subject to change.

Prices shown are for US customers and exclude applicable taxes. Pricing, currency, and tax handling vary by region. Visit **[claude.ai/upgrade](https://claude.ai/upgrade)** to see current pricing for your location.

For more details on billing, see **[How is my Team plan bill calculated?](https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated)**

Team plans support up to 150 seats. If your organization is on the Team plan and needs more than 150 seats, you can upgrade to the **[Enterprise plan](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)**. For more information, see **[Migrate your organization from Team to Enterprise](https://support.claude.com/en/articles/13779868-migrate-your-organization-from-team-to-enterprise)**.

Price and plans are subject to change at Anthropic's discretion.

---

## Do Team plans have any usage limits?

Yes. For both Standard and Premium seats, weekly limits reset at a fixed time each week that is assigned to your account. Your reset day and time stay the same regardless of when you start using Claude or when your subscription begins, and you receive your full weekly allowance each cycle. You can see your next reset time in **[Settings > Usage](https://claude.ai/new#settings/usage)**.
​
Usage limits differ between Standard and Premium seats in the following ways:

**Standard seats:** Team plan Standard seats include 1.25x the Pro plan's per-session usage allowance and have a weekly usage limit that applies across all models.

**Premium seats:** Team plan Premium seats include 6.25x the Pro plan's per-session usage allowance and have a weekly usage limit that applies across all models.

**Note:** If you have a limit reset, you can use it to reset your five-hour session limit or weekly usage limits back to full. Learn more **[about limit resets](https://support.claude.com/en/articles/17007452)**.

### Do usage limits apply across the team or to individual members?

Each member of a Team plan has their own usage limits. Some Team plans also have shared daily and weekly limits on the whole team's total usage.

This means:

- Each team member has their own set of usage limits.

- If one team member reaches their seat's included usage limit, it does not affect the limits of other team members.

- Other team members can continue to use the service even if one member has reached their seat's included limit.

- Usage limits can't be transferred or shared between team members. Each seat is for one named individual. Learn more about **[who can use a seat](https://support.claude.com/en/articles/12004354-purchase-and-manage-seats-on-team-plans#h_b8a7d07129)**.

If your team reaches a shared limit, you'll continue on usage credits if they're turned on. Otherwise, you'll need to wait until the limit resets, even if you have usage left on your own limits.

### How do I increase my Team plan usage limits?

Your Team plan organization can enable usage credits to allow team members on all seat types to continue working with Claude, Cowork, and Claude Code after reaching their included usage limits. For more information, see **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**.
---

SOURCE: https://support.claude.com/en/articles/9267247-get-started-with-the-team-plan

# Get started with the Team plan

## Requirements to sign up for a Team plan

- The account creator must use a business email address. Public domains like @gmail.com, @yahoo.com, and @hotmail.com aren't allowed—but you can **[add them as permitted domains](https://support.claude.com/en/articles/13325567-account-management-faqs#h_b54c41c86c)** for other members of your organization.

- All team members must have an email address with one of your organization's allowed email domains to be invited to the account.

- During sign-up, you can choose between monthly or annual billing options.

  - Refer to this article for more information: **[How is my Team plan bill calculated?](https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated)**

- Team plans require a minimum of two members and are not intended for individual use.

## Create a new Team organization

To get started with the Team plan, navigate to **[claude.ai/login](https://claude.ai/login)** and enter your work email address. Follow the onboarding prompts and select the Team plan.

**Note:** If you already use Claude with a personal email address, your Team is a separate account under your work email address. Your existing chats and projects stay under your personal email address. Log in with that address to see them. Learn more in **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_909699092e)**.

## Upgrade from an individual plan to the Team plan

If you already have a Free, Pro, Max, or Ultra account on your work email and want to upgrade to Team, sign in to your account and visit **[claude.ai/upgrade](https://claude.ai/upgrade)**. Follow the steps to create your Team.

If you see the **Keep your personal account separate** checkbox, then upgrading to Team upgrades your existing organization in place by default. Your organization ID stays the same and your content stays.

**Note:** Once content has been moved into an organization, it can't be moved back to a personal account.

If you don’t see the **Keep your personal account separate** checkbox, then this upgrade process will create a separate Team plan with a new organization ID instead. This applies to subscriptions purchased via the Apple App Store, paused plans, and plans using unsupported currencies.

What else happens during an in-place upgrade:

- If you bought it directly from us, your individual Pro, Max, or Ultra subscription is cancelled automatically and you receive a prorated refund for the unused portion of your billing period. The refund is issued about 24 hours after your Team payment goes through, and depending on your bank, it can take several more business days to appear on your statement. For Google Play, see "Google Play Store subscribers" below.

- Any credits you bought directly from us are refunded.

- Public projects in your account become private once the upgrade is complete. Project owners can give others in their organization access to the project from its **Share** menu. For details, see **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**.

- If you’ve claimed monthly API credits on your Max or Ultra plan, your Max or Ultra link ends. A Team Owner or Primary Owner can claim the team’s credits once the Team plan has been active for seven days.

**Note:** If you'd rather keep your personal Claude account active alongside your new Team plan, check this box in the team-creation flow before completing your upgrade: **Keep your personal account separate**. We’ll set up a new workspace for this team and your existing chats and projects stay in your personal account. If you check this, your individual subscription stays active and your personal data stays in your individual account instead of moving into the Team org.

### Apple App Store subscribers

Because Apple doesn't allow third-party cancellation of App Store subscriptions, in-place upgrades work differently if you signed up for Pro, Max, or Ultra through the Apple App Store. By default, you will upgrade to a new, separate Team organization. If you'd prefer to upgrade in place, you’ll need to **[cancel your iOS subscription](https://support.claude.com/en/articles/8325617-cancel-your-pro-or-max-subscription#h_54384c9962)** first and wait for the billing period to end.

### Google Play Store subscribers

Subscriptions purchased through the Google Play Store are eligible for in-place upgrade. We ask Google Play to cancel your subscription and refund your unused time. Refunds usually take 1 to 2 weeks. Check Google Play, and cancel there if your plan is still active.

### If you decline the in-place upgrade

If you choose to keep your personal account, your Team plan creates a separate Claude organization. You can switch between your personal account and the Team org by clicking your initials or name in the lower left corner and selecting the account you want to access. Data isn't shared between separate accounts.

To use only your Team plan after upgrading separately, switch to your Team and go to **[Settings > Account > Close your personal account](https://claude.ai/settings/account)**. Choose "Bring what you can" (what can move goes into your Team) or "Start fresh" (nothing moves). Either way, your personal account closes and will be deleted, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

If you bought your personal subscription directly from us, it's canceled for you. If you bought it through Google Play, we ask Google Play to cancel it. Check Google Play, and cancel there if your plan is still active. If you subscribed through the Apple App Store, **[the steps differ](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_02f3b1af17)**. See **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**.

## Claim your team’s API credits

Claude Max, Ultra, and Team plans include monthly credits for the Claude API. One owner links a Claude Console organization and claims the pooled credit, up to $500 a month. New subscribers can claim once they’ve been on an eligible plan for seven days.

To claim, you need to be a Primary Owner or Owner on your Team plan and have the Owner, Admin, or Billing role in the Console organization.

1. Go to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

2. In the **API credits** section, select "Link organization."

3. Choose the Console organization you want to receive the credits, or create a new one.

4. Review the **[Supplemental Credit Terms](https://www.anthropic.com/legal/credit-terms)**, then select "Link organization."

Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.
---

SOURCE: https://support.claude.com/en/articles/9267289-how-is-my-team-plan-bill-calculated

# How is my Team plan bill calculated?

Prices shown are for US customers and exclude applicable taxes. Pricing, currency, and tax handling vary by region. Visit **[claude.ai/upgrade](https://claude.ai/upgrade)** to see current pricing for your location.

For current pricing by seat type and billing interval, see **[What is the Team plan?](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)** or our **[pricing page](https://claude.com/pricing)**.

For information on seat types and what's included, see **[Purchasing and managing seats on Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)**.

---

## How does adding or removing members affect my bill?

**Adding members or upgrading seats:** You will be charged the prorated amount immediately.

**Removing members:** You will not receive an immediate credit or refund. The seat becomes available to assign to another member.

For instructions to add and remove members, see **[Manage members on Team and Enterprise plans](https://support.claude.com/en/articles/13133750)**.

---

## Usage credits

If usage credits are enabled, your bill may include charges for usage beyond seat limits. For details on how usage credits work and how they're billed on your plan, see **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970)**.

### Monthly API credits

Claude Max, Ultra, and Team plans include monthly credits for the Claude API. On Team plans, credits for all seats are pooled into one monthly balance, capped at $500. Usage is never charged to your Claude plan.

The pool follows your seat count. It’s calculated from the seats on your plan each time credits are deposited. For example, a team with three Standard seats and two Premium seats receives $260 a month. Adding another Premium seat would increase the next cycle’s credits to $360. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

---

## Billing examples

### Monthly plans

On January 1 (the first day of your billing cycle), your Team plan has 10 standard seats. The amount charged would be $250 ($25 × 10 seats) due on January 1st.

On January 15th, you decide to upgrade five standard seats to premium seats. Since there are 16 days remaining in January, the prorated cost for the seat upgrades would be: ($100 × 5 seats × 16 days) ÷ 31 days in January = $258.06. Your payment method will be charged $258.06 on January 15th for the seat upgrades in January.

You will be charged for the number of seats on your plan at the beginning of each billing cycle. If you remove members in the middle of a billing cycle, their seats will become available to assign to other team members.

Taxes are not included in this example. This example uses current monthly prices, which are subject to change.

### Annual plans

Annual plans work the same way: you're charged for the year up front, and seat upgrades are prorated for the days left in your subscription year. If you remove members during your subscription year, their seats will become available to assign to other team members.

**Note:** The "Projected total" displayed on **[your organization’s Billing page](https://claude.ai/admin-settings/billing)** is not inclusive of taxes.

Price and plans are subject to change at Anthropic's discretion.
---

SOURCE: https://support.claude.com/en/articles/9267323-cancel-your-organization-s-team-plan-subscription

# Cancel your organization's Team plan subscription

An Owner or Primary Owner can cancel Team plan access by navigating to **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. Canceling your Team plan subscription means that your organization won't be charged for the next billing cycle. Your team will continue to have access to Claude until the end of the current billing cycle.

After you cancel, the option to remove members from **[Organization settings > Members](https://claude.ai/admin-settings/members)** will no longer be available. If you need members removed from your organization while your subscription is cancelled (for example, before resubscribing at a lower seat count), **[reach out to our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

If your team has claimed monthly API credits, new monthly credits stop when you cancel, and credits you already have stay usable until they expire at the end of each billing cycle. Monthly API credits included with Max, Ultra, and Team plans aren’t purchased, so they can’t be refunded.
---

SOURCE: https://support.claude.com/en/articles/9796617-can-you-delete-data-that-i-sent-via-team-and-enterprise-plans

# Can you delete data that I sent via Team and Enterprise plans?

*This article is about our commercial products such as Claude for Work and the Anthropic API. For our consumer products such as Claude Free, Pro, Max, Ultra and when accounts from those plans use Claude Code, see [here](https://privacy.claude.com/en/collections/10663362-consumers).*

While using Team and Enterprise plans, prompts and conversations in the product are maintained so you can see your conversation history in the product. You can [delete your chats](https://privacy.claude.com/en/articles/11117329-how-can-i-delete-or-rename-a-conversation) to remove them from your visible history. On Team plans, owners can also delete their organization's Claude Duet data, although some regulated organizations don't have this option. Learn more about [deleting your organization's Claude Duet data](https://support.claude.com/en/articles/17631495#h_c49ce5386d).

We also retain data in our backend systems as described [here](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data).

Read more [here](https://privacy.claude.com/en/articles/7996875-can-you-delete-data-that-i-sent-via-api) about deleting data sent via API.

Enterprise plan customers can also set [custom retention timelines](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-claude-enterprise) for their organization’s data.
---

SOURCE: https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan

# What is the Enterprise plan?

The **[Enterprise plan](https://claude.com/solutions/enterprise)** is designed for organizations that need advanced security, compliance controls, and scalable AI across their teams. It includes everything in the **[Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)**, plus additional security and compliance features. Enterprise plan pricing works differently than Team plans: the seat fee covers access only, and all usage is billed separately at API rates.

For more information on Enterprise plan pricing, refer to **[our pricing page](https://claude.com/pricing/enterprise)**.

Enterprise plans are available two ways:

- **[Self-serve](https://claude.ai/create/enterprise?utm_source=support&utm_medium=article&utm_content=enterprise-plan_self-serve_intro)** — purchase directly online without sales involvement.

- **[Sales-assisted](https://claude.com/contact-sales?utm_source=support&utm_medium=article&utm_content=enterprise-plan_contact-sales_intro)** — work with our Sales team for advanced options and dedicated support.

**Important:** If your organization currently uses **Chat** and **Chat + Claude Code** seats, or **Standard** and **Premium** seats, refer to the sections at the end of this article for information specific to your plan.

---

## What's included in the Enterprise plan?

Enterprise includes everything in the Team plan, plus the following:

- **Security features** to ensure the safety and compliance of your organization's data including:

  - **Audit logs:** capture key information about user actions, system events, and data access.

  - **System for Cross-domain Identity Management (SCIM)**

  - **Custom data retention controls**

  - **Compliance API:** programmatically access Claude usage data including activity logs, chat histories, and file content, with filtering capabilities by user and time range.

  - **Analytics API:** Programmatically access aggregated engagement and adoption metrics for your organization.

  - **Customer-managed encryption keys:** Provision an encryption key in your own cloud provider that your organization controls, and have Anthropic use it to protect your team's chats, projects, and files in Claude.

  - **US-only inference:** Keep your organization's inference within the United States.

- **Usage-based pricing**

  - The seat fee only covers access to the platform and doesn't include any usage. All usage across Claude, Claude Code, and Cowork is billed separately at standard API rates, based on what your team actually consumes. There are no per-seat usage limits and no included token allowance.

  - Admins can set spend limits at the organization and individual user levels to manage costs.

- **Connectors for workplace tools**

  - Connect Claude to Google Drive, Gmail, Google Calendar, GitHub, Microsoft 365, and Slack to search and retrieve context from your existing documents, emails, calendars, and team communications without manual uploads.

- **HIPAA-readiness**

  - Eligible organizations can enable a HIPAA-ready configuration and accept a BAA from organization settings. Learn more about **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**.

---

## Pricing

Enterprise uses a single seat type, priced per user per month and billed annually. The seat fee gives each user access to Claude on web, desktop, and mobile, plus Claude Code and Cowork.

**Usage isn't included in the seat fee.** Every token your team uses—in Chat, Claude Code, or Cowork—is billed at standard API rates on top of your seat cost. For full details on how usage billing works for your plan, see **[How am I billed for my Enterprise plan?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**

Price and plans are subject to change at Anthropic's discretion.

---

## Do Enterprise plans have any usage limits?

Usage-based Enterprise plans—including the single Enterprise seat described above—have **no plan or seat-level usage limits**. Usage is billed based on actual consumption rather than capped at a fixed amount.

If your organization is on a seat-based plan with Standard and Premium seats, usage limits do apply. See the **[Standard and Premium seats section](#h_f8351870fb)** below for details, including how to enable usage credits on those plans.

### How does usage apply across the team?

On usage-based Enterprise plans, there's no token allowance to divide up. Instead, every team member's usage is metered and billed to the organization at API rates. On sales-assisted plans, one person's heavy usage doesn't reduce what's available to anyone else, because nothing is allocated in the first place. On self-serve plans, everyone's usage draws from the same credit balance, so one person's heavy usage depletes credits faster for everyone. When the balance hits zero, usage stops for the whole organization. If you need cost predictability, admins can set spend limits at the organization or user level.

---

## Self-serve vs. sales-assisted Enterprise

Both self-serve and sales-assisted Enterprise plans include the same features and the same seat pricing. The differences are in how you purchase, pay, and manage your plan:

|                             | **Self-serve**                                                                                                                       | **Sales-assisted**                                                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **How to purchase**         | **[Online](https://claude.ai/create/enterprise?utm_source=support&utm_medium=article&utm_content=enterprise-plan_self-serve_intro)** | Through our **[Sales team](https://claude.com/contact-sales?utm_source=support&utm_medium=article&utm_content=enterprise-plan_contact-sales_intro)** |
| **Minimum number of seats** | 20                                                                                                                                   | 50                                                                                                                                                   |
| **Payment methods**         | Credit card, ACH\*                                                                                                                   | Credit card†, ACH, invoicing                                                                                                                         |
| **Accepted currency**       | USD only                                                                                                                             | USD only                                                                                                                                             |
| **Usage billing**           | Credits purchased upfront                                                                                                            | Billed monthly in arrears                                                                                                                            |
| **HIPAA-readiness / BAA**   | Available                                                                                                                            | Available                                                                                                                                            |

*New self-serve Enterprise organizations can choose ACH bank transfer, credit card, or debit card at signup. Organizations upgrading from a Team plan start on credit card and can switch to ACH bank transfer afterward in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

†For sales-assisted invoices of $50,000 or more, only bank transfer (ACH or wire) is available.

**When to contact Sales:** If your organization needs invoicing or dedicated customer success management, reach out to our **[Sales team](https://claude.com/contact-sales)** to set up a sales-assisted Enterprise plan.

**Billing currency:** Enterprise is billed in USD on both self-serve and sales-assisted plans. If your Team plan is billed in another currency, **[contact our Sales team](https://claude.com/contact-sales)** to upgrade.

---

## How to get the Enterprise plan

### Self-serve Enterprise plans

Visit **[claude.ai/create/enterprise](https://claude.ai/create/enterprise)** to purchase an Enterprise plan directly. You can pay with a credit card or ACH bank transfer (USD only).

**About ACH bank transfers**

New self-serve Enterprise organizations can choose to pay by ACH bank transfer instead of credit card. ACH is a push-based payment method, which means you initiate the transfer from your bank's interface to send funds to Anthropic's virtual bank account number (VBAN). You select your payment method when you create your organization, and you can switch between ACH bank transfer, credit card, or debit card at any time in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**.

Here's what to know about ACH payments:

- **Activation timing:** If you choose ACH as your payment method, your plan won't be activated until we receive the payment, which can take up to five business days.

- **No auto-reload for credits:** Auto-reload isn't available with ACH payments. To set up auto-reload for credits, you can add a credit card to your account.

- **Subscription and credits:** ACH organizations can pay both their subscription invoices and credit purchases via ACH. If you purchase credits with ACH, the credits won't be added to your account until the payment settles.

- **Adding seats:** If you increase your seat count, we'll generate an invoice for the additional seats, but the new seats are available to use right away.

- **Upgrading from Team:** Organizations upgrading from a Team plan pay by credit card during the upgrade. Once the upgrade is complete, you can switch to ACH in **Organization settings > Billing**.

### Sales-assisted Enterprise plans

**[Contact our Sales team](https://claude.com/contact-sales)** to discuss your organization's needs.

### AWS Marketplace

Enterprise is also available through the **[AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-nnvi6wff6ef6m)**.

If your organization is currently on a Team plan and you're interested in upgrading to Enterprise, see this article for more information: **[Migrate your organization from Team to Enterprise](https://support.claude.com/en/articles/13779868-migrate-your-organization-from-team-to-enterprise)**.

---

## Information for organizations on Chat and Chat + Claude Code seats

**Note:** Organizations currently using usage-based Enterprise plans with Chat and Chat + Claude Code seats will not be able to continue with this billing model past your next contract renewal.

Some existing usage-based Enterprise organizations currently have two seat types: **Chat** and **Chat + Claude Code**. If you see these seat types in **[Organization settings > Members](https://claude.ai/admin-settings/members)**, this section applies to you.

Your current seat types and pricing will remain in place until your next contract renewal. At renewal, your plan will automatically transition to the single Enterprise seat model described above—all users will move to the all-inclusive **Enterprise seat** **priced** **per user per month**, which includes Claude Code access.

For details on how seat management works on your current plan, see **[Purchase and manage seats on Enterprise plans](https://support.claude.com/en/articles/13393991-purchasing-and-managing-seats-on-enterprise-plans#h_2673e097fb)**.

---

## Information for organizations on seat-based Enterprise plans

**Note:** Organizations currently using seat-based Enterprise plans with Standard and Premium seats will not be able to continue with this billing model past your next contract renewal.

Some Enterprise organizations are on older seat-based plans that use **Standard** and **Premium** seats with per-seat usage limits, rather than the usage-based model described above. If you see "Standard" and "Premium" seats when you navigate to **[Organization settings > Members](https://claude.ai/admin-settings/members)**, this section applies to you.

Seat-based Enterprise plans haven't changed; your seat types, usage limits, and usage credit options will remain as they are until you migrate to the current usage-based billing model. For details on how usage credits work on your plan, see **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-)**.

If you're interested in migrating to the current usage-based model, reach out to your Anthropic Contact or **[our Sales team](https://claude.com/contact-sales)**.
---

SOURCE: https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan

# Why is Claude API usage billed separately from my paid Claude plan?

Claude paid plans and the Claude Console are separate products designed for different purposes:

- Claude paid plans give subscribers access to Claude on the web, desktop, and mobile, and offer enhanced features like more usage and priority access during high-traffic periods.

- The Claude Console is our developer platform providing API keys and access to Claude models for building applications and integrations.

A paid Claude subscription enhances your chat experience, and the Claude API is billed separately. Claude Max, Ultra, and Team plans include monthly credits for the Claude API. Learn more about **[monthly API credits for Max, Ultra, and Team plans](https://support.claude.com/en/articles/17154008)**.

If you're interested in both enhanced chat features and API access, you'll need to sign up for a paid Claude plan and separately **[set up Console access](https://support.claude.com/en/articles/8114521-how-can-i-access-the-anthropic-api)** for API usage. This allows you to benefit from both offerings based on your specific needs.

Refer to this article to learn more about Claude Console billing: **[How do I pay for my API usage?](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-api-usage)**
---

SOURCE: https://support.claude.com/en/articles/9927624-add-or-update-your-team-plan-s-tax-or-vat-id

# Add or update your Team plan's tax or VAT ID

## Add your tax or VAT ID during signup

When you sign up for a Team plan, you may have the option to enter your Tax or VAT ID depending on your location:

1. During the signup process, enter your address information.

2. If your address is eligible for tax purposes, an optional field for your Tax or VAT ID will appear.

3. Enter your Tax or VAT ID in the provided field.

4. If the ID is entered correctly, you'll be able to proceed with your signup.

**Important**: If you're signing up as a business and want to use a name other than the one tied to your payment method, an organization Owner should check the "Use a different name on invoices" box when adding or updating your payment method in **[Organization settings > Billing](https://claude.ai/admin-settings/billing)**. Then, enter your company name in the "Bill to" field to ensure it is reflected correctly on your invoice.

## Update your tax or VAT ID after signup

**Note**: Updates to your billing details will only apply to future billing cycles. Previously completed invoices cannot be updated retroactively.

If you need to add or update your Tax or VAT ID after you've already signed up, follow these steps:

1. Navigate to your **[Billing Settings](https://claude.ai/settings/billing)**.

2. Click on the "Update" button next to your payment method.

3. In the payment update form, you should see a field to enter or update your Tax or VAT ID.

4. Enter or modify your Tax or VAT ID as needed.

5. Save your changes.

**Note:** Your billing address determines your tax jurisdiction. See **[Understanding your billing address and tax calculation](https://support.claude.com/en/articles/12997130-understanding-your-billing-address-and-tax-calculation)** for details on how to view or update your billing address.