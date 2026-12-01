
---

SOURCE: https://support.claude.com/en/articles/10280783-where-do-i-find-claude-in-amazon-bedrock-documentation

# Where do I find Claude in Amazon Bedrock documentation?

Visit the Claude in Amazon Bedrock [user guide](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-claude.html).
---

SOURCE: https://support.claude.com/en/articles/10280791-what-aws-regions-are-claude-models-available-in-amazon-bedrock

# What AWS Regions are Claude models available in Amazon Bedrock?

Visit the Amazon Bedrock [user guide](https://docs.aws.amazon.com/bedrock/latest/userguide/models-regions.html) to see the Claude models that are available by AWS Region in Amazon Bedrock.
​
---

SOURCE: https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions

# How do I log out of all active sessions?

If you need to sign out of your Claude account across all devices, you can do this through **[Settings > Account](https://claude.ai/settings/account)** on the web version of Claude. This is particularly useful if you've forgotten to log out on a shared device or suspect unauthorized access to your account.

**Note:** This option is not currently available in the Claude mobile apps for iOS or Android.

## How long are sessions on the Claude web app?

When you log in via **[claude.ai](https://claude.ai)**, this creates a session with a duration of 28 days. This determines how long you remain logged in to your Claude account if you are inactive on the web app. If you take any action on **[claude.ai](https://claude.ai)**, such as reloading the page, your session will be automatically refreshed every hour to 28 days from that point in time.

## How to log out of all active sessions

1. Visit **[claude.ai](https://claude.ai/)** in a web browser.

2. Sign in to your account.

3. Click on your initials in the lower left corner.

4. Select "Settings" from the menu.

5. Navigate to the "Account" section.

6. Click the "Log Out" button.

7. Confirm your choice when prompted.

This action will immediately sign you out of your account across all devices where you were previously logged in, including:

- Web browsers

- Mobile devices

- Desktop applications

- Claude Code, including tokens created with `setup-token` for continuous integration (CI)

- Claude in your tools, such as Claude in Chrome and Claude in Slack

To regain access to your account on any device, you'll need to authenticate again using either Google login or a login link sent to your email address.

**Note:** Logging out of all active sessions doesn’t affect your API keys.

## How to log out from Claude Code only

Logging out of all active sessions also logs you out of Claude Code. To log out of Claude Code and stay signed in everywhere else, remove its authorization token instead.

If you used your Claude account to authenticate into Claude Code, you can see and log out of those sign-ins in **Settings > Account**, where they're listed with your other sessions. If they aren't listed there, manage your authorization tokens in **Settings > Claude Code**. To remove a token and log out of Claude Code, click the trash can icon.

## Unable to access your account?

If you're unable to sign into your account to log out of all sessions, contact our Support team by clicking on the message icon in the bottom right of any Help Center page. For additional information, refer to **[How to get support](https://support.claude.com/en/articles/9015913)**.
---

SOURCE: https://support.claude.com/en/articles/10366421-how-does-claude-handle-mathematical-equations-and-calculations

# How does Claude handle mathematical equations and calculations?

Claude can process mathematical equations and perform calculations, but complex or mission-critical calculations should be verified using specialized mathematical software or manual methods.
---

SOURCE: https://support.claude.com/en/articles/10366432-i-m-getting-an-api-connection-error-how-can-i-fix-it

# I'm getting an API connection error. How can I fix it?

This error usually indicates an issue on your end, potentially related to your firewall, network, or VPN. Try these steps:

- Check if there are any firewall rules or network restrictions blocking the connection to the Claude API endpoint.

- Configure your firewall or network settings to allow the connection.

- Ensure you're not using a VPN when running the request.

If you need to [contact our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support) for further assistance, you can do so by clicking on the message icon in the bottom right of our Help Center, or by clicking your initials in the lower left corner of your Claude Console account, then "Get help."
---

SOURCE: https://support.claude.com/en/articles/10684638-report-block-and-remove-content-from-claude

# Report, block, and remove content from Claude

Anthropic supports a variety of ways to allow people to control their content and personal information. As a site owner, you can control what shows up in Claude outputs that use web search. As a user or member of the public, you can report problematic content that another user shares publicly or that you receive in a Claude output. For each type of concern, follow the reporting instructions below.

Please note, we reserve the right to suspend users who frequently provide manifestly illegal content and suspend the processing of notices for users who frequently submit notices which are manifestly unfounded. We will provide a warning before suspension.

## How to report safety issues

We welcome reports concerning safety issues so that we can enhance the safety and harmlessness of our models. We would also like to hear from you if you identify our safety mechanisms causing any user experience issues. Please report such issues to <usersafety@anthropic.com> with enough detail for us to replicate the issue.

## How to block or remove content

### Block or remove websites from Claude web search

| Remove content from your site                                 | Applicable: all content types<br>Removing content from your site is the best way to ensure that it won't appear in Claude outputs when Claude searches the web.                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Password-protect your files                                   | Applicable: all content types<br>If you have confidential or private content on your site, you need to password protect it to ensure only authorized users can access it. This will also prevent that content from appearing in Claude outputs that rely on web search, or if it already appears, it will eventually remove that content from our search results.                                                         |
| `noindex` tag                                                 | Applicable: all content types<br>The `noindex` robots meta tag is a rule that tells our partners not to index your content so that they don’t send it to us in response to your web search query. Your content can still be linked to and visited through other web pages, or directly visited by users with a link, but the content will not appear in Claude outputs that use web search.                               |
| Disallow crawling with robots.txt                             | Applicable: images and video<br>Our search partners only index images and videos that their bots are allowed to crawl. To prevent them from accessing your media files, use robots.txt rules to block the files.                                                                                                                                                                                                          |
| Disallow Anthropic’s Bots                                     | Applicable: all content types<br>Follow the instructions [here](https://privacy.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).                                                                                                                                                                                                                      |
| Block access to a URL already appearing in Claude outputs<br> | Applicable: all content types<br>Submit a request to <webresultsoptout@anthropic.com>, including information necessary to prove you own the URL, which can be: an [ICANN registration](https://www.icann.org/resources/pages/register-domain-name-2017-06-20-en), [WHOIS lookup result](https://whois.domaintools.com/), domain registration payment receipt, SSL certificate, or use of a domain-specific email address. |

### Block or remove content from shared Claude content

| Report content in-product<br>                        | Applicable: all content within a shared Claude conversation<br>Use the “report” button on the shared content.                                             |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Report content through our standalone reporting form | Applicable: all content within a shared Claude conversation<br>Please report it through [this form](https://claude.com/form/anthropic-content-reporting). |

### Block or remove content from Claude outputs or shared Claude content

| Report content<br> | Applicable: all content types<br>If you believe content violates Anthropic’s usage policies or local laws and should be removed or restricted, you can report it through [this form](https://claude.com/form/anthropic-content-reporting).<br>For copyright and trademark disputes, please follow the instructions [here](https://support.anthropic.com/en/articles/10023646-i-think-a-user-is-infringing-my-copyright-or-other-intellectual-property-how-do-i-report-it). |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
---

SOURCE: https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language

# How to use Claude in your preferred language

Claude is available in multiple languages on web and desktop applications.

## Supported Languages

- English

- French

- German

- Hindi

- Indonesian

- Italian

- Japanese

- Korean

- Portuguese (Brazilian)

- Spanish (Latin America)

- Spanish (Spain)

## Changing your language setting

### On Web and Desktop

1. Click your profile icon in the lower left corner.

2. Go to the "Language" section.

3. Choose your preferred language.

4. The interface will update automatically.

**Note:**  Even if you've changed your language settings, you can still chat with Claude in any language. Claude will converse with you in the language you use.

## Voice mode languages

Voice mode has its own language setting, separate from your display language. To change the language Claude speaks and listens to in voice mode, go to **Settings > Capabilities**, then find **Voice > Spoken language** and choose a language. If **Voice** isn't there, go to **Settings > General**, then **Voice > Language**. Learn more in **[Use voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode)**.
---

SOURCE: https://support.claude.com/en/articles/11139144-use-claude-for-education-at-your-university

# Use Claude for Education at your university

This guide helps you use Claude for Education through your university-sponsored account. Find resources and answers to frequently asked questions about getting started, optimizing usage, and troubleshooting issues.

---

## What features are included in my university-sponsored education plan?

Your university-sponsored Claude for Education account includes:

- **Enhanced context window:** Upload hundreds of pages of text for analyzing lengthy academic papers, research documents, and datasets.

- **Advanced models:** Access to the newest, most advanced Claude models.

- **Projects feature:** Create and organize multiple related conversations with shared knowledge bases.

- **Increased usage limits:** More messages per day compared to individual plans.

- **Priority access:** Priority access during high-traffic periods.

- **File uploads:** Analyze various document types including PDFs, DOCX, CSV, TXT, HTML, and more.

**Note:** Your university may have customized certain features or applied specific policies. Check with your university's IT department for institution-specific guidelines.

---

## What can I use Claude for as a student?

Claude can be a valuable assistant for numerous academic tasks:

**#### Research assistance**

- Generate research questions based on your topic

- Help analyze academic papers

- Find gaps in your literature review

- Suggest methodological approaches

**#### Writing support**

- Outline papers and essays

- Provide feedback on drafts

- Help with citations and bibliographies

- Suggest ways to improve clarity and structure

**#### Study aid**

- Create practice questions on course material

- Explain complex concepts in simpler terms

- Generate study guides and flashcards

- Provide step-by-step explanations for problem-solving

**#### Productivity**

- Summarize notes

- Create to-do lists and study schedules

- Draft emails to professors or classmates

- Generate presentation outlines

**#### Creative work**

- Brainstorm ideas for projects

- Help develop characters or storylines

- Provide feedback on creative writing

- Generate metaphors or analogies for concepts

**Important:** Follow your university's academic integrity policies when using Claude. While Claude can help you understand material and improve your work, it should not be used to complete assignments that you're expected to do independently.

---

## How do I access Claude on different devices?

You can access Claude through multiple platforms to suit your needs:

### Web browser

- Visit claude.ai on any web browser.

- Sign in with your university email.

- Works on both desktop and mobile browsers.

### Desktop application

- Download Claude for Desktop for macOS or Windows.

- For macOS: Requires macOS 13 (Ventura) or higher.

- For Windows: Requires Windows 10 or higher.

- Install by visiting the **[Claude downloads page](https://claude.ai/download)** and following the installation instructions.

- Launch from your Applications folder (Mac) or Start menu (Windows).

### Mobile applications

- **iOS**: **[Download from the App Store](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)** (requires iOS 18.0 or later).

- **Android**: **[Download from Google Play Store](https://play.google.com/store/apps/details?id=com.anthropic.claude)** (requires Android 8.0 Oreo or later).

- Sign in with the same university account you use on the web version.

- See our **[Claude Mobile apps section](https://support.claude.com/en/collections/9387080-claude-mobile-apps)** for more information.

All platforms synchronize your conversations, allowing you to start on one device and continue on another. Mobile apps offer additional features like photo analysis and voice dictation.

---

## How to use Claude

Review the following resources to help you get the most out of your usage with Claude:

- **[Upload files to Claude](https://support.claude.com/en/articles/8241126)**

- **[What are projects?](https://support.claude.com/en/articles/9517075)**

- **[How can I create and manage projects?](https://support.claude.com/en/articles/9519177)**

- **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189)**

- **[What are artifacts and how do I use them?](https://support.claude.com/en/articles/9487310)**

- **[Usage limit best practices](https://support.claude.com/en/articles/9797557)**

- **[Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)**

- **[Use connectors to extend Claude's capabilities](https://support.claude.com/en/articles/11176164)**

- **[Use Google Workspace connectors](https://support.claude.com/en/articles/10166901)**

- **[Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)**

- **[Enable and use web search](https://support.claude.com/en/articles/10684626)**

- **[How to use Claude in your preferred language](https://support.claude.com/en/articles/10769299)**

- **[When should I use web search, extended thinking, and Research?](https://support.claude.com/en/articles/11095361)**

---

## Troubleshooting

### I'm struggling to log in with SSO

Your SSO configuration is managed by the Primary Owner or Owner on your account. Contact your university's dedicated support channel to troubleshoot SSO/login issues.

### I'm seeing a warning message about remaining messages

Claude has a usage limit that varies based on message length, file attachments, and conversation length. You'll receive warning messages before reaching the limit. When you see the first warning, consider following these **[usage tips](https://support.claude.com/en/articles/9797557)**.

### I'm seeing an error message about length limit

This appears when your prompt exceeds Claude's available context window. When this happens, either:

- Shorten your prompt/attachments

- Start a new conversation

### I already have a Claude account using my university email

When you log in, you can select between your previous account and the new university-sponsored account. You can keep both accounts, or close your previous account and bring what can move into your university's organization. Your university can access what moves. Not everything can move: see **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**. If you want a copy of your data, **[export it](https://support.claude.com/en/articles/9450526-export-your-claude-data)** and download every file before you start. Exported data can't be imported into your university-sponsored account.

If your university has claimed your account, you can't keep both. See **[Respond to an Enterprise domain claim on your Claude account](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**.

---

## Privacy

Review these resources and visit the **[Privacy Center](https://privacy.claude.com/en/)** for information about privacy, data retention, and data handling:

- **[Is my data used for model training?](https://privacy.claude.com/en/articles/7996868)**

- **[How long do you store my organization’s data?](https://privacy.claude.com/en/articles/7996866)**

- **[Can you delete data that I sent via Claude?](https://support.claude.com/en/articles/9796617)**

- **[How can I delete or rename a conversation?](https://privacy.claude.com/en/articles/11117329)**

- **[Who owns and manages the data of my university account?](https://support.claude.com/en/articles/9265372)**
---

SOURCE: https://support.claude.com/en/articles/11140763-claude-4-invite-sweepstakes-official-rules

# Claude 4 Invite Sweepstakes Official Rules

By entering the Claude 4 Invite Sweepstakes, you accept and agree to these Official Rules and the decisions of Anthropic, PBC (“Anthropic”) which shall be final in all matters.

1. **NO PURCHASE NECESSARY TO ENTER OR WIN.**

2. **HOW TO ENTER.** Beginning on May 22nd, 2025 at 9am ET through June 4th, 2025 at 9am ET, log into your Claude.ai account and navigate to <https://claude.ai/invite> to find your unique referral link. For each unique person who signs up for a first-time Claude.ai account using your unique referral link and sends at least one message to Claude, you will be entered into the sweepstakes pool. No more than 100 entries per user. Use of any robotic, automatic, programmed, or similar entry method or entering more than the number of times permitted will void all entries and result in disqualification. You may not enter more times than indicated by using multiple email addresses, identities, or devices in an attempt to circumvent the rules.

3. **ELIGIBILITY.** To participate, you must (i) have a registered Claude.ai account, (ii) reside in the United States (excluding Florida, New York, and Rhode Island), Argentina, Austria, Barbados, Bermuda, France, Germany, Ireland, Japan, Latvia, New Zealand, Serbia, South Africa, South Korea, Switzerland, or the United Kingdom, and (iii) be at least 18 years of age. Employees of Anthropic, PBC and its affiliates and their immediate family members are not eligible. Void where prohibited.

4. **DRAWING.** Anthropic will conduct a random drawing from among all eligible entries received to select 5 winners every day for 10 days starting on or about May 27th, 2025. Potential winners will be notified by email and must respond with the requested information within 72 hours of the date notice is sent. Failure to respond within the applicable time period will result in forfeiture of prize and Anthropic shall have the option to award the prize to an alternate winner. The return of any prize notification or prize as undeliverable may result in disqualification and an alternate winner may be selected.

5. **PRIZES.** Four month subscription to Claude Max 5x Plan (approximate value: $400). Total prize value: approximately $40,000. Current subscribers will receive a pro-rata refund for remaining subscription time. Non-paying users will receive the subscription at no cost. Limit one prize per person. No substitution or transfer of prize permitted by winner.

6. PRIVACY. Anthropic will use your email address and referral link information to administer the contest as set forth in our [Privacy Policy](https://www.anthropic.com/legal/privacy).

7. **LIMITATION OF LIABILITY.** By entering this sweepstakes, you waive all right to, and hold Anthropic harmless from, any claim, liability, loss, damage (including punitive, incidental, and consequential damages), or expense (including attorneys’ fees) arising out of or in connection with participation in this sweepstakes or the acceptance, use, or misuse of any prize. SOME JURISDICTIONS DO NOT ALLOW THE LIMITATIONS OR EXCLUSION OF LIABILITY FOR INCIDENTAL OR CONSEQUENTIAL DAMAGES, SO THE ABOVE MAY NOT APPLY TO YOU.

8. **CHOICE OF LAW.** These Official Rules will be governed by, and construed and interpreted in accordance with, the laws of the State of California without giving effect to conflict of law principles. You and Anthropic agree that any disputes arising out of or relating to these Official Rules will be resolved exclusively in the state or federal courts located in San Francisco, California, and you and Anthropic submit to the personal and exclusive jurisdiction of those courts. By accessing our Services, you waive any claims that may arise under the laws of other jurisdictions.
---

SOURCE: https://support.claude.com/en/articles/11174108-about-the-development-partner-program

# About the Development Partner Program

The Development Partner Program is an optional, transparent way for organizations to help shape the future of Claude while maintaining control over their data.

By default, Anthropic doesn’t train our models on the data you generate when using our commercial products (e.g. Claude Enterprise, Claude API, etc.). Learn more about our commitments to privacy and how we handle your data in our **[Privacy Center](https://privacy.claude.com/en/collections/10663361-commercial-customers)**.

We recognize that many organizations want to contribute to the advancement of AI technology. The Development Partner Program allows you to voluntarily choose whether you allow us to use your Claude Code sessions to improve our services, including model training. This voluntary sharing helps us enhance Claude's coding capabilities across all users, improve our models based on actual developer workflows, and advance the field of AI-assisted coding.

## What is the Development Partner Program?

Through the Development Partner Program, eligible organizations can contribute to improving Claude by voluntarily sharing their Claude Code sessions with us.

### Key information

- Under the Development Partner Program, only your Claude Code input and output tokens from the first-party Claude API are provided to us. Data sharing does not apply to Claude apps or API calls unrelated to Claude Code, when using our commercial products.

- Your data will be stored securely for up to two years, and data used for model training will not be associated with other customer information.

- This setting applies to all members in your organization.

- All members in your organization will be informed that you have enrolled into the program.

- You can leave the program at any time, but previously provided data will be stored for up to two years.

Accounts on our **[zero data retention agreement](https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to)** are not eligible for the program.

## Opt in/out of the Development Partner Program

### For accounts on prepaid billing

If you are an admin and are authorized by your organization to enter into agreements, follow these instructions.

To opt in to the Development Partner Program:

1. From your Claude Console account, go to the **Data retention** page (platform.claude.com/settings/privacy) and find **Usage data and feedback**.

2. Find **Join our Development Partner Program to help improve Claude**.

3. Click “Join.”

After clicking join, you will be asked to agree to our Service Specific Terms for the Development Partner Program. You can disable participation anytime, but previously shared data will be retained for up to two years.

To opt out of the Development Partner Program:

1. From your Claude Console account, go to the **Data retention** page (platform.claude.com/settings/privacy) and find **Usage data and feedback**.

2. Find **Join our Development Partner Program to help improve Claude**.

3. Click “Leave.”

**Note**: Accounts on our **[zero data retention agreement](https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to)** are not eligible for the program and will not see the option to join the Development Partner Program in their settings.

### For organizations on invoice billing

Please contact your Anthropic account executive to see if you are eligible for the Development Partner Program. These organizations will not see the option to join the Development Partner Program in their settings.
---

SOURCE: https://support.claude.com/en/articles/11174660-point-of-contact-for-authorities-and-regulators

# Point of Contact for Authorities and Regulators

# Designated Point of Contact for Authorities and Regulators

Government authorities and regulators can contact Anthropic directly by emailing <regulator-inquiries@anthropic.com>. This is reserved for government authorities and regulators seeking a point of contact, for official requests for information or documentation, and for governmental submissions to remove content.

For other types of inquiries, please use the mechanisms described below. ￼

# **Illegal Content Reporting**

For user requests for content removal, please use the mechanisms described **[here](https://support.anthropic.com/en/articles/10684638-blocking-and-removing-content-from-claude)**. ￼
---

SOURCE: https://support.claude.com/en/articles/11199177-anthropic-s-ai-for-science-program

# Anthropic's AI for Science Program

Our AI for Science Program is specifically designed to support researchers working on high-impact scientific projects, with a particular focus on biology and life sciences applications, by providing free API credits.

If you are a researcher working on applying Generative AI to scientific research and are interested in receiving free API credits, you might qualify for our AI for Science Program. Please complete the following application form with details about your team and research project: [Application Form - Anthropic's AI for Science Program](https://docs.google.com/forms/d/e/1FAIpQLSfwDGfVg2lHJ0cc0oF_ilEnjvr_r4_paYi7VLlr5cLNXASdvA/viewform?usp=header).

## About this Program

**Please note that you can access the Claude model family immediately via API by simply creating a [Claude Console](https://platform.claude.com/) account – you do not need to contact us first.**

- This program provides free API credits for our standard model suite to researchers in academia and nonprofit organizations working on scientific research topics we consider high priority.

- Note that these credits are for API use and do not apply to the Claude web app.

- This program does not provide access to non-standard or non-public models.

- Applicants through this program do not receive exemption from our [Usage Policy](https://www.anthropic.com/legal/aup). Our Trust & Safety team will follow our standard enforcement procedures and take action whenever an organization's prompt activity hits our violation rate thresholds.

## About our Process

- We evaluate submissions on the first Monday of each month. This schedule helps us manage the program sustainably. Please note that if this timeline poses a significant obstacle for the applicant, it does not block them from simply purchasing API credits in the interim.

- If successful, we will apply up to $20,000 in API credits to your account for a 6-month period.

- Please note that given the substantial number of applications we receive, we regret that we cannot provide individual responses to unapproved submissions. However, we appreciate the time and effort put into each submission and will carefully review all entries.

## Frequently Asked Questions

### Who is eligible for the AI for Science Program?

The AI for Science program is designed for researchers attached to research institutions working on high-impact scientific projects, with a particular focus on biology and life sciences applications. We evaluate applications based on scientific merit, potential impact, technical feasibility, and the team's credentials in both their subject area and AI.

### What types of scientific research does this program support?

We support research across various scientific fields, including:

- Biology/Life Sciences

- Chemistry

- Medicine/Healthcare

- Environmental Science

- Physics

- Computer Science

- Earth Sciences

- Other fields with potential for significant scientific impact

We are particularly interested in applications where Claude can assist with understanding complex biological systems, accelerating drug discovery, analyzing genetic data, and other life sciences applications.

### How are applications evaluated?

Applications are evaluated based on:

- Scientific merit: team credentials in subject area and with AI, attached to a research institution

- Potential impact: contribution to critical foundational research and/or clear path to scale an application

- Technical feasibility: value of our model as applied to your use case

- Biosecurity screening: ensuring proposed research could not enable harmful applications

### I would like access to non-standard or nonpublic models for my research. Is this possible?

We understand the potential value this could bring to your work, however, to maintain the sustainability of this free, high-volume program, we are unable to extend access to any nonpublic or experimental models through this AI for Science program. This non-standard or nonpublic model access is reserved for a very limited number of pre-deployment testing partnerships, which are not part of this program. We do not currently provide finetuning access via an API at this time. Finetuning access to Claude models is in preview mode via AWS Bedrock and not covered via this program. We continually evaluate our offerings and may consider expanding access to additional models in the future.

### I run a research program with many researchers and collaborators. What's the best way for us to apply for free API credits via this program?

For research programs with multiple researchers and collaborators, we recommend setting up a single account to represent your entire program, and submit an application through our application form.

If approved, we'll allocate credits to a single organization ID, which you can then flexibly distribute among your researchers. This enables you to easily add or remove collaborators as needed, monitor usage across your team, and ensure compliance with our policies.

If your program's needs change significantly over time, please submit an updated application to discuss potential adjustments to your allocation.

### I am performing red-teaming or jailbreaking research. Is there a way to make sure our account does not get flagged for potentially breaking your Usage Policy while our researchers are purposefully red-teaming?

We appreciate your interest in conducting red-teaming or jailbreaking research, as it plays a crucial role in improving AI safety. However, to maintain the sustainability of our AI for Science Program, participants are not exempt from our [Usage Policy.](https://www.anthropic.com/legal/aup) Our Trust & Safety team will follow our standard enforcement procedures and take action whenever an organization's prompt activity hits our violation rate thresholds.
---

SOURCE: https://support.claude.com/en/articles/11408405-claude-4-invite-contest

# Claude 4 Invite Contest

The Claude 4 Invite Contest is a chance to win four months of Max plan for Claude by inviting friends and family to try Claude 4, our newest and most powerful AI model.

## What are the rewards?

Selected participants who successfully refer new users are entered into a drawing to win:

- **Four months of Max plan** for Claude apps (valued at $400)

- For current Max plan users: you’ll receive a $100 off coupon applied for four months.

  - Max 5x users: You will receive four months of Max plan, completely free.

  - Max 20x users: You will receive a $100 off coupon that will be applied for four months. You will still be responsible for $100/month if you want to remain on the 20x usage level.

- For iOS users: You'll need to cancel your App Store subscription first so we can apply the free month credits.

## Claude 4 Overview

Claude 4 represents our most capable AI model yet, designed to help you do your best work and solve complex problems with unprecedented intelligence. With Claude 4, you can:

- Access advanced reasoning capabilities.

- Handle more complex tasks and conversations.

- Enjoy improved performance across all use cases.

- Experience our newest features and capabilities.

With the Max plan, you get the complete experience of Claude. The Max plan gives you two powerful AI products in one subscription (Claude app and Claude Code), our highest individual usage limits, and priority access to the most advanced features.

See [Introducing the Max Plan](https://www.anthropic.com/news/max-plan) to learn more about this paid plan.

## How does the contest work?

1. **Get your unique referral link**: Find it in the in-app banner on desktop or mobile, located in the bottom left corner.

2. **Share your link with friends and family**.

3. **Earn entries**: You receive one entry for each new user who:

  - Signs up with Claude using your link.

  - Sends at least one message to Claude.

  - Entries accumulate for the entire 10-day duration of the contest. Maximum of 100 entries per use.

4. **Win rewards**: The more successful referrals you have, the better your chances of receiving four months of Max plan access.

We’ll select 10 winners daily for 10 days.

## Official Rules

For complete details about the contest, including eligibility requirements and rules of play, please review the [Claude 4 Invite Sweepstakes Official Rules](https://support.anthropic.com/en/articles/11140763-claude-4-invite-sweepstakes-official-rules).

## Frequently Asked Questions

### Who can participate in this contest?

Existing Claude users, who are at least 18 years of age and located in one of the following countries or regions:

- United States (excluding Florida, New York, and Rhode Island)

- Argentina

- Austria

- Barbados

- Bermuda

- France

- Germany

- Ireland

- Japan

- Latvia

- New Zealand

- Serbia

- South Africa

- South Korea

- Switzerland

- United Kingdom

### How do I receive the free four months of Max plan for Claude?

10 winners are randomly selected each day from May 27 to June 4. You get one entry per new sign-up. A new sign-up needs to be unique and send at least 1 message.

### Who is able to participate? Do I get to participate if I’m part of a Team or Enterprise plan? What if I use the API Console?

The invite contest is only available to Free, Pro, and Max plan users. Team, Enterprise, and API users are not eligible to participate. Users must be 18 years old to participate.

### If I share my referral link on social media, will I get a new entry for every person who uses my invite link?

Yes, you can share your referral link on social media. You will get a new entry for every unique new user who sends at least one message.

### When will winners be notified?

Winners will be notified via email after the contest period ends. You'll receive instructions on how to claim your reward. Winners must respond with the requested information within 72 hours.

### What if I'm already a Max plan subscriber?

If you're selected as a winner and are already subscribed to the Max plan, we’ll apply a $100 off coupon for the next four months beginning in the next month after your current month. If you’re subscribed to the Max 20x plan, you’ll still pay $100/month for the next four months after your current month, as the $100 off coupon still applies to your 20x plan.

### If I win, what will happen to my subscription at the end of the four months?

After the four months expire, you will be put back into the original subscription or plan you started on before winning.
---

SOURCE: https://support.claude.com/en/articles/11427875-public-vulnerability-reporting

# Public Vulnerability Reporting

## Help us improve AI safety by reporting universal jailbreaks

This [form](https://docs.google.com/forms/d/1bjD-H30kVJAbIHnFXKzFcSjkUNjE-mwRHSF7R2uSjYM/viewform?edit_requested=true) allows you to submit universal jailbreaks for ASL-3 uses of concern (meaning elicit information related to biological threats) that you've identified. Universal jailbreaks are techniques that allow users to consistently bypass safety measures across multiple harmful queries.

## Report a security vulnerability

The security of our systems and user data is Anthropic’s top priority. We appreciate the work of security researchers acting in good faith in identifying and reporting potential vulnerabilities. Please review our [Responsible Disclosure Policy](https://www.anthropic.com/responsible-disclosure-policy), which includes a section on *How to Submit a Report*.

Thank you very much for helping us to keep Anthropic safe.
---

SOURCE: https://support.claude.com/en/articles/11595103-designated-point-of-contact-for-users-in-the-eu

# Designated point of contact for users in the EU

Users in the EU can open a support inquiry from this page via the chat tool, which serves as our single point of contact for EU users under the DSA.

Follow these **[instructions](https://support.claude.com/en/articles/9015913-how-to-get-support)** to get support.

## European Union monthly active recipients

In accordance with our obligations under Article 24(2) of the DSA, Anthropic publishes information on the average ‘monthly active recipients’ of our online services in the European Union, calculated over a six-month period.
​
Anthropic has calculated its average monthly active recipients in the EU for the six-month period ending 31 October 2026, and has concluded that it falls well below the 45 million threshold set out in Article 33(1) of the DSA.
​
Anthropic will continue to monitor the number of average monthly active recipients of its services in the EU and will publish updated information at least every 6 months.
---

SOURCE: https://support.claude.com/en/articles/11725453-set-up-the-claude-lti-in-canvas-by-instructure

# Set up the Claude LTI in Canvas by Instructure

This article provides information on how to enable the Claude LTI integration in Canvas LMS. These steps are intended for Claude for Education administrators and Learning Management Systems (LMS) administrators.

## Creating Claude LTI Developer Key in Canvas

1. In Canvas, sign in as an administrator and navigate to **Admin -> Developer Keys**.

2. Click "+ Developer Key" then "+ LTI Key."

3. Enter the following:

  1. **Key Name:** Claude LTI

  2. **Description:** Enter a short description for the Canva LTI 1.3 app

  3. **Redirect URIs:** <https://claude.ai/lti/launch>

  4. **Title:** Claude LTI

  5. **Target Link URI:** <https://claude.ai/lti/launch>

  6. **OpenID Connect Initiation Url:** <https://claude.ai/api/lti/login>

  7. **JWK method:** <https://claude.ai/api/lti/keys>

4. Under **Additional Settings**, toggle Privacy Level to **Public**.

5. Under **Placements**, we recommend removing the defaults and adding "Course Navigation" and "Assignment Edit" as the options.

6. Click "Save."

7. Toggle the state to **On**.

## Installing Claude LTI as an App

1. In Canvas, go to Admin -> Settings -> Apps.

2. Click "View App Configurations" then select "+ App."

3. Select **Configuration Type** “By Client ID.”

4. Input the Client ID generated for your developer key (from Step 6 under Creating Claude LTI Developer Key in Canvas).

5. Click "Install" and refresh the course page.



## Turn on the Claude LTI Integration in Claude for Education organization settings

1. In Claude for Education, sign in as an administrator.

2. Navigate to **[Organization settings > Connectors](https://claude.ai/admin-settings/connectors)**.

3. Find **Canvas** and click "Enable."

4. In the settings modal that pops up, input the required information to enable the integration

  1. **Canvas Domain**

  2. **Client ID** (found in Canvas Admin -> Developer Keys)

  3. **Deployment ID** (found in Canvas Admin -> Settings -> Apps -> View App Configurations -> Claude LTI Settings Button -> Deployment ID)

5. Click "Save Changes." The integration should now show as enabled.

## Questions

If you have any questions about your Claude for Education plan account or the Claude LTI, we encourage you to contact your university’s administrator(s).
---

SOURCE: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude

# Create and edit files with Claude

Claude can execute code to create and work with files directly in your conversations. Prompt Claude using natural language to generate Excel spreadsheets, PowerPoint presentations, Word documents, and PDF files that you can download and use immediately.

Code execution and file creation is available to all Claude users (Free, Pro, Max, Ultra, Team, and Enterprise) on the web, Claude Desktop, and Claude Mobile.

These capabilities make it easy to produce professional documents by simply chatting with Claude. You can create financial models in Excel with working formulas, perform advanced analyses on uploaded data, produce reports with charts and visualizations, and generate presentations from your documents—all without specialized software skills.

---

## Availability

**Free, Pro, Max, and Ultra plans:**

- Code execution and file creation is enabled by default

- Network access is enabled, allowing Claude to install packages from approved sources

**Team plan:**

- Code execution and file creation is enabled by default for Team plan organizations

- Organization owners can disable it in organization settings

- Network access is disabled by default; owners can enable it in organization settings

**Enterprise plan:**

- Code execution and file creation is enabled by default for new Enterprise plan organizations

- Organization owners can disable it in organization settings

- Network access is disabled by default; owners can enable it in organization settings

- Owners can configure network access controls, including domain whitelisting

---

## How to get started

### Enabling on web and desktop

**Enterprise plans:** This capability is enabled by default at the organization level with **Allow network egress** toggled off for new Enterprise organizations. Owners can adjust this in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)** using the **Code execution and file creation** toggle.

**Team plans:** This capability is enabled by default at the organization level with **Allow network egress** toggled on with access to package managers only. An organization owner can manually disable this for the organization in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)** if needed.

**Free, Pro, Max, and Ultra plans:** Enable file creation from **Settings > Capabilities** by toggling **Code execution and file creation** (called **Create and edit files** in the updated Settings layout) on.

To give Claude access to external data sources, toggle **Allow network egress** on:



### Enabling on Claude Mobile

To enable or disable this feature on Claude for iOS or Android, tap your initials or name in the left sidebar to open Settings. Select "Capabilities" and toggle **Code execution and file creation** on or off.

---

## Configuring network access (Team and Enterprise plans)

Team and Enterprise organization owners can control network access settings in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**. After enabling code execution and file creation, choose from the following options to configure network access for your team:

- **Allow network egress toggled off:** Claude operates with pre-installed packages only, with no internet access. This provides maximum security for sensitive environments.

- **Allow network egress to package managers only (default):** Claude can access approved package managers (npm, PyPI, GitHub, etc.) to install necessary software packages. This balances functionality with security, but some advanced features may be limited.

- **Allow network egress to package managers and specific domains:** Claude can access package managers plus additional domains you specify. Add domains individually to whitelist specific resources your organization needs:



**All domains:** Claude has full internet access except for domains on Anthropic's legal blocklist. While this provides maximum flexibility for file creation and analysis tasks, it’s also the riskiest option. Please review the **[security considerations below](#h_0ee9d698a1)** before enabling “All domains”:



---

## How does disabling network access address security concerns with code execution and file creation?

Disabling network access prevents code in Claude's sandboxed environment from sending data out. Connectors can still send data.

### How it works

When Claude executes code or creates files, it operates within an isolated, sandboxed container. This means the work happens in a controlled environment separate from your systems. However, if network access is enabled, there's a potential risk: through prompt injection or other attacks, Claude could theoretically be tricked into sending data to external servers.

Disabling network access reduces this risk. Your team still gets Claude's full code execution and file creation capabilities - building Excel models, creating presentations, analyzing data—and code in the sandbox can't send data out, but connectors still can.

### A phased approach to network access

Claude is most powerful with network access enabled, allowing it to install new packages and dependencies, pull in real-time data, and interact with web services. For organizations comfortable with that risk profile, enabling access to vetted, trusted domains unlocks the full potential of code execution and file creation. For those taking a more cautious approach, we recommend starting with network access disabled and adjusting as your team builds confidence:

1. **Start with network access off.** This is the most secure configuration. Claude can execute code and create files, but code in the sandbox can't communicate externally. Connectors still can.

2. **Enable package managers.** Unlocks pip, npm, and other package managers to install dependencies - significantly expands what Claude can build.

3. **Expand network access as needed.** Add specific domains to an allowlist based on business requirements, maintaining visibility into what's permitted.

This approach gives you defense in depth—even if there were vulnerabilities in the sandbox or a successful prompt injection, disabled network access helps prevent code in the sandbox from sending data outside Anthropic's infrastructure. Connectors can still send data.

**Note:** If MCP (Model Context Protocol) integrations are enabled, network communication remains possible through those connections regardless of the network egress setting. This includes file transfers with connectors. Organizations should evaluate MCP configurations separately.

---

## Using code execution and file creation

When enabled, simply describe what you need in your message. For example, you might say "Create an Excel spreadsheet to track monthly expenses" or "Convert this document into a PowerPoint presentation." Claude will generate the file, which you can then download directly from the conversation.

Start with simple tasks to familiarize yourself with Claude's capabilities, then progress to more complex workflows. Be specific in your requests—describe the structure, content, and formatting you want. You may need to review and refine Claude's outputs to meet your exact requirements.

### Supported file types

Claude can create Excel spreadsheets (.xlsx), PowerPoint presentations (.pptx), Word documents (.docx), and PDF files. You can download the files Claude creates or save them directly to Google Drive.

With this feature, Claude can also do more advanced data analysis and data science work. Claude can create Python scripts for data analysis. Claude can create data visualizations in image files like PNG. You can also upload CSV, TSV, and other files for data analysis and visualization.

The maximum file size is 30MB per file for both uploads and downloads. Files you send to or save from connected apps have different limits. Learn more about **[file limits for connected apps](https://support.claude.com/en/articles/18534325)**.

---

## Key capabilities

### Direct file creation and editing

Claude creates Excel spreadsheets (.xlsx), PowerPoint presentations (.pptx), Word documents (.docx), and PDF files. You can download the files Claude creates or save them directly to Google Drive.

The maximum file size is 30MB per file for both uploads and downloads. Files you send to or save from connected apps have different limits. For PDFs larger than 30MB, Claude can process them through its computing environment without loading them into the context window.

### Advanced data analysis

Claude can perform sophisticated data analysis and data science work, including:

- Creating Python scripts for data analysis

- Generating data visualizations as image files (PNG)

- Processing CSV, TSV, and other data files

- Building machine learning models

### Project files integration

Files in your projects are now accessible through Claude's computing environment while remaining in context. This enables seamless reference and workflow integration across your project files.

### Extended context window

The context window has been expanded to support more complex multi-step workflows, particularly for conversations that use code execution and file creation extensively.

### Language support

Claude provides full support for multiple languages in both the user interface and generated files, with proper formatting and regional standards.

---

## Security and network access

### How it works

Code execution and file creation gives Claude a sandboxed computing environment. Claude’s internet access will vary based on your network egress settings.

**Network access allows Claude to:**

- Download and install packages from approved package managers (npm, PyPI, etc.)

- Access resources needed for file creation and analysis

---

## Security considerations

It is possible for a bad actor to inconspicuously add instructions via external files or websites that trick Claude into:

1. Downloading and running untrusted code in the sandbox environment for malicious purposes

2. Reading sensitive data from a connected knowledge source (for example, Remote MCP, projects) and using the sandbox environment to make an external network request to leak the data

This means Claude can be tricked into sending information from its context (for example, prompts, projects, data via MCP, Google integrations) to malicious third parties. To mitigate these risks, we recommend you monitor Claude while using the feature and stop it if you see it using or accessing data unexpectedly. You can report issues to us using the thumbs down function directly in Claude.

In line with our **[safe and trustworthy agents framework](https://www.anthropic.com/news/our-framework-for-developing-safe-and-trustworthy-agents)**, we have applied the following mitigations:

- Given you full control of the feature. You can turn it on or off at any time.

- Designed Claude to give you user-friendly summaries of its actions so you can see what it is doing. You can stop Claude's actions at any time and we recommend monitoring Claude's work while using the feature.

- Given you the ability to review and audit actions taken by Claude within the sandbox environment.

- Disabled public sharing of conversations that include any file artifacts from the code execution and file creation feature for Free, Pro, Max, and Ultra users.

- Limited the duration of tasks that can be completed by Claude and the length of time you can use a single sandbox container to avoid loops of malicious activity.

- Implemented sandbox isolation such that no sandbox environments are ever shared between users.

- Intentionally limited the network, container, and storage resources.

- Implemented a prompt injection classifier to detect malicious prompt manipulation and stop execution if detected.

We have performed red-teaming and security testing on this feature. We have a continuous process for ongoing security testing and red-teaming. We encourage organizations to evaluate these protections against their specific security requirements when deciding whether to enable this feature.

### For Team and Enterprise owners

Team and Enterprise owners have full control over this feature, including:

- Enabling or disabling the feature organization-wide

- Controlling network access settings

- Configuring domain whitelisting to allow access only to specific approved domains

**Note:** Claude can only be tricked into leaking data it has access to in a conversation via an individual user's prompt, project, or activated connections.

---

## Approved network domains

When network access is enabled, Claude can access the following approved domains:

- **Anthropic Services (Explicit):** api.anthropic.com, statsig.anthropic.com

- ​**GitHub:** github.com

- **NPM:** registry.npmjs.org, npmjs.com, npmjs.org

- ​**Python:** pypi.org, files.pythonhosted.org, pythonhosted.org

- **Rust:** crates.io, index.crates.io, static.crates.io

- **Ubuntu:** archive.ubuntu.com, security.ubuntu.com

- **Yarn:** yarnpkg.com, registry.yarnpkg.com

---

## Common workflows

**Note:** Refer to **[Create and edit files with Claude to eliminate hours of busy work](https://support.claude.com/en/articles/12143746-create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work)**[https://support.claude.com/en/articles/12143746-create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work](https://support.claude.com/en/articles/12143746-create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work)for use cases and demo videos, and **[Financial analysis workflows with Claude](https://claude.com/resources/tutorials/financial-analysis-workflows-with-claude)** for guidelines specific to Claude for Financial Services customers.

### Build a financial model in Excel

Generate spreadsheets with working formulas and calculations by describing your needs. Try:

```
Create a monthly budget tracker with income, expense categories, and
automatic calculations for savings.
```

Claude will produce an Excel file with proper formulas, formatting, and even charts to visualize your data.

### Generate a professional report

Combine data analysis with document creation by providing your information and requirements. Try:

```
Create a quarterly sales report using this CSV data, including trend
analysis and recommendations.
```

Claude will analyze your data and produce a formatted Word document or PDF with charts, insights, and professional formatting.

### Convert between file formats

Change any document from one format to another while preserving or enhancing the content. Try:

```
Convert this Word document to a presentation.
```

or

```
Explain this Excel spreadsheet in a Word report with commentary.
```

Claude can even support workflows requiring multiple file format conversions. For instance, you could upload a CSV file and prompt Claude to create a financial model, write a memo summarizing it, and generate a PowerPoint to share the results.

### Extract and analyze PDF data

Upload a PDF containing tables or forms and ask Claude to extract the information. Try:

```
Extract all the data from this PDF into an Excel spreadsheet and create a
summary chart.
```

Claude will pull the data, organize it in spreadsheet format, and add visualizations for quick insights.

### Perform complex analyses

Upload a CSV with data and ask Claude to build a machine learning model to predict a particular outcome. Have Claude output a report summarizing what it did and the results. Claude will use python to train a model on your data, and provide an explanation of what it did, including the quality of the model, and the results.

---

## Frequently asked questions

### How does file creation work?

We have given Claude a private computing environment directly in claude.ai. This allows Claude to write and run code (for example Python or Javascript). It uses common code packages to create documents, spreadsheets, and slides. Users can also have Claude use its computing environment for other things like data analysis, debugging code snippets, and fun tasks like gif-creation.

### How do Claude’s file creation capabilities impact usage limits?

Use of this capability draws from the same usage limits offered by your plan. Note that creating files will use more of your limit compared to normal chats with Claude.

### Can Claude work with more than one file at a time?

Claude can handle multiple files in a single chat, allowing you to create comprehensive multi-file reports and analyses. Files remain available for download throughout your conversation.

### Is file creation supported on Claude for iOS or Android?

File creation is supported on Claude for iOS and Android. Note that when you tap "Download" on Claude Mobile, the file will open in either the system preview or a separate app (for example, the Word app for .docx files).

### Can Claude create files in a chat that uses my linked accounts?

Claude can make plain text files (such as .csv, .md, and .html) and show text and tables in the chat. After Claude uses your linked accounts in Personal Finance in a chat, it may not be able to run code, make other files (Word, Excel, PowerPoint, or PDF), or publish an artifact. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.

### Do artifacts work with file creation?

Yes, you are still able to create artifacts (e.g., HTML or react apps, markdown documents, mermaid diagrams, SVGs) with file creation on. Claude now uses the computing environment to create artifacts so the user experience may look slightly different than users are used to. Please report any issues or feedback using the thumbs up/down functionality when chatting with Claude.
---

SOURCE: https://support.claude.com/en/articles/12138966-release-notes

# Release notes

## November 2026

### November 30, 2026

**Projects (beta) for Team and Enterprise plans**

The new version of projects is now in beta on Team and Enterprise plans. Users can hand Claude a stream of related work in one conversation, and an owner turns it on in Organization settings. For eligible Team organizations, it starts turning on by default December 9 unless an owner selects "Keep disabled." For more information, see **[Turn on the new version of projects for your Team or Enterprise organization](https://support.claude.com/en/articles/18672918)**.

### November 24, 2026

**Monthly recap is out of beta**

The monthly recap (Reflect, in Settings) is now out of beta for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude for iOS and Android. Recaps can now draw on your Claude Code sessions and Claude Cowork tasks in the cloud, and you can delete your stored recaps from the page. For more information, see **[See your monthly recap](https://support.claude.com/en/articles/15672559-see-your-monthly-recap)**.

**Install artifacts as apps (beta)**

You can now install an artifact that Claude makes for you as an app on your Mac or Windows computer. It gets its own window and icon, opens like any other app, and can even interact with the operating system the way any other app might. This feature is currently in beta. For more information, see **[Install an app as an artifact](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)**.

**Send files to connected apps and save files from them (beta)**

Claude can now send a file to an app you've connected, or save a file that the app offers. File transfers with connectors are rolling out gradually in beta on Pro, Max, and Ultra plans, and on Team and Enterprise plans when an owner turns them on. For more information, see **[Send files to connected apps and save files from them](https://support.claude.com/en/articles/18534325)**.

### November 20, 2026

**A refreshed look for Claude Mobile**

A refreshed look for Claude Mobile is rolling out gradually, starting with Claude for iOS. Your chats, projects, and plan stay the same. There's nothing to turn on. Keep your app updated, and note that the new look needs iOS 26 or later.

**Computer use (beta) for Team and Enterprise plans**

Computer use lets Claude see a user's screen and work in the desktop apps they allow. It works in the new Claude experience in Claude Desktop, and from Claude on the web and Claude Mobile where **Computer access** is on. It's now available in beta on Team and Enterprise plans, and is rolling out to organizations gradually. For more information, see **[Set up computer use for Team and Enterprise plans](https://support.claude.com/en/articles/18483812-set-up-computer-use-for-team-and-enterprise-plans)**.

### November 17, 2026

**Choose a release channel in Claude Desktop**

You can now use a release channel to set which version of Claude Desktop you get when the app updates. **Stable** stays the default and gets new versions less often, after more testing. **Latest** gets a new version about once a day, so fixes and new features reach you sooner. For more information, see **[Choose a release channel](https://support.claude.com/en/articles/10065433-install-claude-desktop#h_ac219b3bde)**.

### November 12, 2026

**Add Claude to your meetings**

Claude Meetings is rolling out in beta on Team and Enterprise plans in Claude and Claude Desktop. You can add Claude to a Google Meet call as a visible participant that takes notes, answers questions, and builds artifacts, such as docs, whiteboards, and slides, during the call. For more information, see **[Use Claude Meetings](https://support.claude.com/en/articles/18325154-use-claude-meetings)**.

### November 6, 2026

**Track spend by cost code with project tags (beta)**

Eligible Enterprise organizations can now tag projects with the codes they already use, like a charge code or client-matter number, and see most spend in those projects by tag. This feature is available in beta. For more information, see **[Track spend by cost code with project tags](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)**.

### November 5, 2026

**New security and admin controls for Enterprise plans**

Claude Enterprise has new security and admin features, including a security center, inference hooks, centralized management, and additional access controls, several in beta. For more information, see our blog post: **[More visibility and control over Claude Enterprise for security teams](https://claude.com/resources/articles/claude-enterprise-security-updates).**

**Personal Finance in Claude**

We’re rolling out Personal Finance, a beta that lets you link your bank, credit card, loan, and investment accounts to Claude, so you can see your balances and spending on one page and ask Claude questions about your own money. It's available on Pro, Max, and Ultra plans, and is available in the US only. For more information, see our blog post: **[Introducing Personal Finance in Claude](https://claude.com/resources/articles/introducing-personal-finance-in-claude)**.

## October 2026

### October 21, 2026

**Claude Duet research preview for Pro and Max plans**

We just opened a research preview for users on Pro and Max plans: Claude Duet, a new app where Claude works as a proactive agent. For more information, see our blog post: **[Introducing Claude Duet](https://claude.com/resources/articles/claude-duet)**.

### October 7, 2026

**Claude Haiku 5.5 launch**

We just launched Claude Haiku 5.5, the cheapest, fastest, and most capable small model we’ve released, designed for high-volume, cost-sensitive tasks. For more information, see our blog post: **[Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5)**.

**Monthly API credits for Max and Team plans**

Max and Team plans now include monthly API credits for running your own apps and agents on the Claude Platform. They roll out over a few days. Claim them by linking a Claude Console organization in **Settings > Billing** (Max) or **Organization settings > Billing** (Team). Learn more about **[monthly API credits for Max and Team plans](https://support.claude.com/en/articles/17154008)**.

## September 2026

### September 28, 2026

**Claude Sonnet 5.5 launch**

We just launched Claude Sonnet 5.5, the second model in our Claude 5.5 family. Sonnet 5.5 is a faster, lower-cost complement to Claude Opus 5.5. For more information, see our blog post: **[Introducing Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)**.

### September 25, 2026

**Build plugins for Claude**

You can now submit plugins to the Claude directory through a new developer portal, track them through review, and see usage analytics once they’re live. For more information, see our blog post: **[Build plugins for Claude](https://claude.com/blog/build-plugins-for-claude)**.

### September 22, 2026

**Claude Opus 5.5 launch**

We just launched Claude Opus 5.5, the first model in our new Claude 5.5 family. It performs at the level of Claude Fable 5.1 on most work and costs 40% less to run than Opus 5. For more information, see our blog post: **[Introducing Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5)**.

### September 16, 2026

**Claude Cowork comes to every conversation**

We're rolling out a new Claude experience that makes everything Claude Cowork does available from any conversation. Ask a quick question or hand Claude a bigger task, like a report, spreadsheet, or presentation, without choosing a mode first. Your chats, Cowork tasks, projects, connectors, and skills carry over. The new experience is rolling out gradually to Pro and Max plans on web, desktop, and mobile. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823)**.

**Create designs, decks, and docs in any conversation**

You can now ask for a design, deck, or document in any conversation with Claude, including in Claude Code and the **Artifacts** tab, and edit it with Claude or directly as you work. Claude Design works inside your conversations with all of its features, including on-canvas editing and importing your design system. Claude Slides gives presentations their own starting point, and Claude Docs is a new way to write living documents with Claude and your team. Artifacts, including Claude Design, Claude Slides, and Claude Docs, are available on every plan, including Free. On Enterprise plans, Claude Design, Claude Slides, and Claude Docs are in beta. Learn more in **[What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992)** and **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645)**.

### September 15, 2026

**Launching Salesforce in Claude (beta)**

We've launched Salesforce in Claude, a plugin that brings a seller’s accounts, opportunities, and pipeline into Claude with 37 pre-built sales skills. Prep a call, review a deal, create a pipeline dashboard, and send your forecast all from Claude. It’s now available in beta on all paid plans for organizations Salesforce approves through its beta sign-up. For more information, see our blog post: **[Bringing Salesforce into Claude](https://claude.com/blog/salesforce-in-claude)**.

### September 10, 2026

**Smart reports (beta)**

We’ve launched smart reports, which analyze how a team uses Claude and report on the work getting done, what it costs, where sessions run into friction, and which repeated patterns are worth packaging as shared skills. Smart reports are available in beta on Claude Enterprise plans. Learn more in **[Get started with smart reports](https://support.claude.com/en/articles/16893491-get-started-with-smart-reports)**.

### September 1, 2026

**Claude Fable 5.1 and Claude Mythos 5.1 launch**

We just launched Claude Fable 5.1 and Claude Mythos 5.1, the world’s most advanced models for coding and knowledge work. For more information, see our blog post: **[Claude Fable 5.1 and Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1)**.

## August 2026

### August 25, 2026

**Memory in Claude Cowork, editable topics, and a sensitive topics setting**

Memory now works across chat and Cowork in the cloud. Everything Claude remembers is listed under **Topics** in **[Settings > Memory](https://claude.ai/settings/memory)**, where you can edit or delete any item. Topics such as health or beliefs stay out of memory unless you turn on **Include sensitive topics in memory**. See **[Use Claude's chat search and memory to build on previous context](https://support.claude.com/en/articles/11817273)**.

### August 6, 2026

**Skill and plugin security scanning (beta)**

Enterprise plans can now turn on skill and plugin security scanning to automatically check third-party skills and plugins for malicious content when someone uploads or edits them. For more information, see **[Get started with skill and plugin scanning](https://support.claude.com/en/articles/15927065)**.

---

## July 2026

### July 24, 2026

**Claude Opus 5 launch**

We launched Claude Opus 5, a thoughtful and proactive model that comes close to the frontier intelligence of Claude Fable 5 at half the price. For more information, see our blog post: **[Claude Opus 5](https://www.anthropic.com/news/claude-opus-5)**.

### July 14, 2026

**HIPAA configuration for your Claude organizations is now self-serve**

You can now manage HIPAA readiness for your Claude organizations yourself. This applies to both Claude Enterprise and the Claude Platform (API). In each product, an eligible admin can review the Business Associate Agreement (BAA), download the implementation guide, and enable the HIPAA configuration in a single flow. For more information, refer to **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)** and **[HIPAA readiness for Claude API](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#hipaa-readiness)**.

### July 10, 2026

**Updated memory for Claude**

Memory on Claude now works as a set of individual, categorized entries that Claude reads and updates during your conversations, replacing the previous daily memory summary. See **[Use Claude’s chat search and memory to build on previous context](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)**.

### July 9, 2026

**A new way to reflect with Claude**

Your monthly recap is a new feature at **Settings > Reflect** that shows you the topics you spent time on, your most active day and peak hour, and observations about how you work with Claude. It's in beta on Free, Pro, and Max plans on the web and Claude Desktop, and requires memory to be on. Alongside it, **Settings > Time and focus** lets you set optional break reminders and quiet hours. For more information, refer to **[See your monthly recap](https://support.claude.com/en/articles/15672559)** and **[Set break reminders and quiet hours](https://support.claude.com/en/articles/15672868)**.

### July 7, 2026

**Claude Cowork on web and mobile**

Claude Cowork is now available on web and mobile in addition to desktop. We are rolling this capability out over the next several weeks starting with the Max plan, with more plans to follow. Cowork runs your sessions remotely (in beta), so your sessions and files are saved to your Claude account and go where you go, on any device. Work continues when you close your laptop, and scheduled tasks run with no device online. Chat and Cowork also share one home now, with one place for your projects and artifacts across both. For more information, see **[Use Claude Cowork on web, desktop, and mobile](https://support.claude.com/en/articles/15520349)**.

**Write tools for the Microsoft 365 connector**

The Microsoft 365 connector now goes beyond search. With write tools enabled, Claude can draft, send, and organize email, manage calendar events, update mailbox settings, and create and update files in OneDrive and SharePoint. Read and search tools work as before, and Teams remains read-only. Before members can use write tools, a Microsoft Entra administrator needs to consent to the updated permission set and an admin needs to enable them for the organization. For more information, see **[Set up the Microsoft 365 connector](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector#h_a51d877afd)** and **[Connect to Microsoft 365](https://support.claude.com/en/articles/15183774)**.

### July 1, 2026

**Access to Claude Fable 5 and Claude Mythos 5 restored**
We are restoring access to Claude Fable 5 and Claude Mythos 5. See **[our statement](https://www.anthropic.com/news/redeploying-fable-5)** for more information.

**Model entitlements for Enterprise plans (beta)**

Admins on Enterprise plans can now control what models their users have access to, and what effort level settings they can use. For more information, see **[Manage model access for your organization](https://support.claude.com/en/articles/15694740)**.

---

## June 2026

### June 30, 2026

**Claude Sonnet 5 launch**

We launched Claude Sonnet 5, our most agentic Sonnet model yet, with substantial improvements over Sonnet 4.6 in reasoning, tool use, coding, and knowledge work. For more information, see our blog post: **[Introducing Claude Sonnet 5](https://www.anthropic.com/news/claude-sonnet-5)**.

### June 25, 2026

**Enable Trusted Devices for Remote Control**

Admins for Team and Enterprise plans can now require members to verify their device before viewing or steering local Claude Code sessions remotely. For more information, see **[Trusted Devices](https://code.claude.com/docs/en/remote-control#trusted-devices)**.

### June 23, 2026

**Delegate work to Claude in Slack with Claude Tag**

Team and Enterprise plans can now tag Claude directly in Slack conversations and delegate tasks to it while they focus on other work. For more information, see our blog post: **[Introducing Claude Tag](https://www.anthropic.com/news/introducing-claude-tag)**.

### June 12, 2026

**Access to Claude Fable 5 and Claude Mythos 5 suspended**

We've suspended access to Claude Fable 5 and Claude Mythos 5. We aim to return access as quickly as we can. See **[our statement](https://anthropic.com/news/fable-mythos-access)** for more information.

**Edit Claude’s drafts in place**

When Claude writes a draft in chat or Claude Cowork (a report, a plan, a brief), it opens right beside your chat. Highlight the part you want changed, type the change, and Claude makes the edit right where you marked it. No switching apps, no re-describing paragraphs in chat. For more information, see **[Work with artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them#h_9cbf05e668)**.

### June 9, 2026

**Claude Fable 5 launch**

We launched Claude Fable 5, a Mythos-class model that we’ve made safe for general use. For more information, see our blog post: **[Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5)**.

### June 2, 2026

**Enterprise plans can manage admin permissions with custom roles**

We extended the existing custom roles framework by adding admin permissions. Admin permissions give members access to specific administrative areas, like billing or privacy, without the need to make them Owners. For more information, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans#h_fde60b08bd)**.

---

## May 2026

### May 28, 2026

**Claude Opus 4.8 launch**

We’ve upgraded Claude Opus to a new version. Claude Opus 4.8 shows improvements over Opus 4.7 in coding, agentic skills, reasoning, and practical knowledge work tasks. For more information, see our blog post: **[Introducing Claude Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8)**.

**Enterprise plans can manage connector access with custom roles**

We added connector permissions to extend the existing custom roles framework and allow administrators to control which connectors, and which individual tools on those connectors, are available to each custom role. For more information, see **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans#h_979e558d00)**.

### May 21, 2026

**Claude now works with more security and compliance tools**

We introduced Claude Compliance API integrations with notable security and compliance tools. Now IT and security teams can govern Claude across our platform and suite of products, the same way they govern other applications in their stack. Learn how to **[get started with Claude Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations)**.

---

## April 2026

### April 17, 2026

**Claude Design by Anthropic Labs**

With Opus 4.7, we also launched Claude Design, a new **[Anthropic Labs](https://www.anthropic.com/news/introducing-anthropic-labs)** product that lets you collaborate with Claude to create visual outputs like designs, prototypes, slides, and one-pagers. For more information, see **[Get started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)**.

### April 16, 2026

**Claude Opus 4.7 launch**

Our latest model, Claude Opus 4.7, is now generally available. Opus 4.7 shows improvements in software engineering and complex, long-running coding tasks, as well as better vision, allowing it to see images in higher resolution. For more information, see our blog post: **[Introducing Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7)**.

### April 9, 2026

**Claude Cowork generally available**

Claude Cowork is now generally available on macOS and Windows through the Claude Desktop app. With this, we’re expanding Claude Cowork with new capabilities:

- **Claude Cowork in the Analytics API.** For more information, see **[Analytics APIs](https://platform.claude.com/docs/en/manage-claude/analytics-api)**.

- **Usage analytics for Claude Cowork.** For more information, see **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**.

- **Claude Cowork OpenTelemetry support.** For more information, see **[Monitor Claude Cowork activity with OpenTelemetry](https://support.claude.com/en/articles/14477985-monitor-cowork-activity-with-opentelemetry)**.

**Role-based access controls for Enterprise plans**

Admins can now organize users into groups, manually or via SCIM from your identity provider, and assign each group a custom role defining which Claude capabilities its members can use. Turn Claude Cowork on for specific teams, restrict features by department and adjust as adoption grows. Learn more about **[setting up role-based permissions](https://support.claude.com/en/articles/13930458-set-up-role-based-entitlements-on-enterprise-plans)**, **[managing group spend limit](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**[s](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans), and **[managing custom roles](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

---

## March 2026

### March 25, 2026

**Interactive apps in Claude for iOS and Android**

The Claude mobile app can now connect to fully interactive apps. Pull up live charts, sketch diagrams, and build shareable assets, all rendered visually right in your conversation. For more information, see **[Use interactive connectors in Claude](https://support.claude.com/en/articles/13454812-use-interactive-connectors-in-claude)**.

[https://www.youtube.com/embed/NAwvkrxompk?rel=0](https://www.youtube.com/embed/NAwvkrxompk?rel=0)

### March 23, 2026

**Computer use research preview in Cowork and Claude Code + Dispatch improvements**

Users on Pro and Max plans can give Claude access to computer use. Claude can open files, run dev tools, point, click, and navigate to what’s on your screen to perform tasks itself—with no setup required. Claude’s new computer use capability makes Dispatch even more helpful by allowing it to use your computer on your behalf while you’re away. For more information, see **[Let Claude use your computer in Cowork](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)** or our blog post: **[Put Claude to work on your computer](https://claude.com/blog/dispatch-and-computer-use)**.

### March 17, 2026

**Control Cowork from your phone with a persistent thread (research preview for Pro/Max)**

Users on Pro and Max plans can access a persistent agent thread via Claude Desktop or Claude for iOS/Android to manage tasks in Cowork. We're rolling this out to Max plans starting today, and Pro plans over the next two days. For more information, see **[Assign tasks to Claude from anywhere in Cowork](https://support.claude.com/en/articles/13947068-assign-tasks-to-claude-from-anywhere-in-cowork)**.

[https://www.youtube.com/embed/fVIV-L49eBs?rel=0](https://www.youtube.com/embed/fVIV-L49eBs?rel=0)

### March 12, 2026

**Claude creates interactive charts, diagrams and visualizations**

Claude can now create custom charts, diagrams and other visualizations in-line in its responses. For more information, see **[Custom visuals in chat](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat)**.

[https://www.youtube.com/embed/Ii99RU3mOJM?rel=0](https://www.youtube.com/embed/Ii99RU3mOJM?rel=0)

### March 11, 2026

**Work across Excel and PowerPoint**

We’ve improved our Claude for Excel and Claude for PowerPoint add-ins. They can now share the full context of your conversation, so every action Claude takes in one application is informed by everything that’s happened in the other. We also added support for skills in the add-ins, and the ability for Amazon Bedrock, Google Cloud’s Vertex AI, or Microsoft Foundry users to connect to them via an LLM gateway. For more information, refer to the following articles:

- **[Work across Excel and PowerPoint](https://support.claude.com/en/articles/13892150-work-across-apps-with-cowork)**

- **[Use Claude for Excel and PowerPoint with an LLM gateway](https://support.claude.com/en/articles/13945233-use-claude-in-excel-and-powerpoint-with-an-llm-gateway)**

### March 2, 2026

**Memory for free users**

Memory from chat history is now available for all Claude users, including free users. For more information, refer to the following articles:

- **[Use Claude’s chat search and memory to build on previous context](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context#h_c1c0b33879)**

- **[Import and export your memory from Claude](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)**

---

## February 2026

### February 25, 2026

**Scheduled tasks in Cowork**

We introduced the ability to create and schedule both recurring and on-demand tasks in Cowork, as well as a new Customize section in Claude Desktop that groups skills, plugins, and connectors in one place. For more information, see **[Schedule recurring tasks in Cowork](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-cowork)**.

[https://www.youtube.com/embed/b-ntWZqHF78?rel=0](https://www.youtube.com/embed/b-ntWZqHF78?rel=0)

### February 24, 2026

**Cowork plugins and admin controls**

We launched a new plugin marketplace and admin controls for Team and Enterprise plans. For more information, refer to these articles:

- **[Manage Cowork plugins for your organization](https://support.claude.com/en/articles/13837433-manage-cowork-plugins-for-your-organization)**

- **[Use plugins in Cowork](https://support.claude.com/en/articles/13837433-manage-cowork-plugins-for-your-organization)**

### February 17, 2026

**Claude Sonnet 4.6 launch**

We launched our most capable Sonnet model yet, with a full upgrade of the model’s skills across coding, computer use, long-context reasoning, agent planning, knowledge work, and design. Sonnet 4.6 also features a 1M token context window in beta. Read our blog post for more information: **[Introducing Claude Sonnet 4.6](https://www.anthropic.com/news/claude-sonnet-4-6)**.

### February 13, 2026

**Analytics API for Enterprise plans**

The Enterprise Analytics API provides programmatic access to usage and engagement data for Claude and Claude Code Remote usage within your organization. Data is aggregated per organization, per day, and each endpoint returns a snapshot for a single date that you specify. For more information, see **[Analytics APIs](https://platform.claude.com/docs/en/manage-claude/analytics-api)**.

### February 12, 2026

**Self-serve Enterprise plans**

Previously, Enterprise plans were only available to customers working with our Sales team. Now, any organization can purchase an Enterprise plan directly on our website with no Sales conversation required. Self-serve Enterprise plans have a single seat type that includes access to Claude, Claude Code, and Cowork. For more information, refer to **[our blog post](https://claude.com/blog/self-serve-enterprise)** or **[What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)**

### February 5, 2026

**Claude Opus 4.6 launch**

We’ve upgraded our smartest model and improved its coding skills. Read our blog post for more information: **[Introducing Claude Opus 4.6](https://anthropic.com/news/claude-opus-4-6)**.

**Introducing Claude for PowerPoint**

Claude is now available as an add-in for PowerPoint. Read more here: **[Use Claude for PowerPoint](https://support.claude.com/en/articles/13521390-using-claude-in-powerpoint)**.

**Claude for Excel improvements**

We’ve updated Claude for Excel so it uses Opus 4.6 and supports native Excel operations such as pivot table editing and conditional formatting. See our updated article for more information: **[Using Claude for Excel](https://support.claude.com/en/articles/12650343-using-claude-in-excel)**.

---

## January 2026

### January 16, 2026

**Cowork research preview expanded to Pro plans**

Cowork is now available to Pro plan users on Claude Desktop (macOS only).

**Claude Code access added to Team plan Standard seats**

We’re now including Claude Code access with every Team plan standard seat. Refer to this article for more information: **[Purchasing and managing seats on Team plans](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats-on-team-plans)**.

**Opus 4 and 4.1 deprecated from Claude and Claude Code**

We’ve removed Claude Opus 4 and 4.1 from the Claude model selector and Claude Code. Refer to this article for further details and recommendations: **[Adapting to new model personas after deprecations](https://support.claude.com/en/articles/12738598-adapting-to-new-model-personas-after-deprecations)**.

### January 12, 2026

**Cowork research preview on Claude Desktop (macOS only) for Max plans**

Cowork brings Claude Code's agentic capabilities to the Claude desktop app for knowledge work beyond coding. It runs locally on your computer in an isolated VM, enabling direct access to local files and MCP integrations.

Refer to this article to learn more: **[Getting started with Cowork](https://support.claude.com/en/articles/13345190-getting-started-with-cowork)**.

**Health and fitness data on Claude Mobile**

Claude can now read and analyze your health and fitness data on iOS and Android. Ask Claude about your activity patterns, workout trends, sleep quality, and more—Claude will provide insights and visualizations using native charts.

Health features are available on Pro and Max plans and currently limited to users in the US. On Android, Health Connect and Android 14 or later are required.

See the following articles for more information:

- **[Using Claude with iOS Apps](https://support.claude.com/en/articles/11869619-using-claude-with-ios-apps)**

- **[Using Claude with Android Apps](https://support.claude.com/en/articles/11869629-using-claude-with-android-apps)**

**HIPAA-ready Enterprise plans**

We now offer a HIPAA-ready version of Claude that is available for organizations with Enterprise plans that choose to process protected health information (PHI) through Claude.

See **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)** for more information.

---

## December 2025

### December 18, 2025

**Skills for organizations, partners, and the ecosystem**

In October, we introduced skills—a way to teach Claude repeatable workflows tailored to how you work. Skills are now easier to deploy, discover, and build with **[organization-wide management for Team and Enterprise plans](https://support.claude.com/en/articles/13119606-managing-skills-as-an-admin)**, a **[directory](https://claude.com/connectors)** of partner-built skills, and an open standard (**[Agent Skills](https://agentskills.io/home)**) so skills work across AI platforms.

**Claude in Chrome updates**

Claude in Chrome is now available in beta to all paid plan subscribers, including Pro, Team, and Enterprise plans.

- **Claude Code integration:** Build in your terminal with Claude Code, then test and verify in the browser with the Chrome extension. Claude can read console errors, network requests, and DOM state to help debug issues directly.

- **Control browser actions from Claude Desktop:** Start a task in Claude Desktop and let it handle work in the browser without switching windows.

- **Record a workflow:** Teach Claude your workflow by recording the steps, and Claude learns to repeat them. Useful for repetitive browser tasks you want to delegate.

- **Console logs:** Claude can now read browser console output, helping developers identify and fix errors without switching contexts.

- **Admin controls for Team and Enterprise:** Admins can now manage Claude in Chrome at the organization level:

  - Enable or disable the extension org-wide

  - Configure allowlists and blocklists to control which sites Claude can access

  - Manage Claude in Chrome in Admin settings > Browser extension

---

## November 2025

### November 24, 2025

**Claude Opus 4.5 launch**

We released our most powerful frontier model to date. Read our blog post for more information: **[Introducing Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5)**.

**Claude for Excel beta release**

Claude for Excel is now available in beta to all Max, Team, and Enterprise users. We’ve added some additional capabilities, such as support for pivot tables, charts and file uploads, plus a shortcut to quickly open the full Claude app from Excel (ctrl+option+c). We've also made overall improvements to performance, speed, context management, and the general user experience. See **[Use Claude for Excel](https://support.claude.com/en/articles/12650343-claude-in-excel)**.

**Context window compaction**

We’ve changed our context window functionality to enable infinite-length conversations (with some exceptions) and significantly reduce length limit errors by summarizing earlier messages when a chat approaches its context limit. Read more here: **[Understanding Usage and Length Limits](https://support.claude.com/en/articles/11647753-understanding-usage-and-length-limits)**.

**Claude in Chrome updates**

Claude in Chrome is now available in beta to all Max plan subscribers. After months of testing, we're expanding access with the following updates:

- **Scheduled tasks**: Set recurring browser tasks to run automatically on your schedule. Set it once and Claude handles it from there.

- **Follow a plan**: Approve Claude's plan, then let it execute the entire workflow independently within those approved boundaries, without asking for permission until it's done.

- **Model selection**: Choose between Haiku 4.5 for speed, Sonnet 4.5 for complex tasks, or Opus 4.5 for maximum reasoning power—switch anytime based on what you need.

---

## October 2025

### October 23, 2025

**Claude’s memory on Max and Pro plans**

Max plan users can now access Claude’s memory capabilities. This feature will roll out to Pro plans gradually over the next two weeks.

### October 15, 2025

**Claude Haiku 4.5 launch**

We released our fastest, most cost-efficient model – Claude Haiku 4.5. Our latest small model matches Sonnet 4’s performance on coding, computer use, and agent tasks.

**Claude in Chrome updates**

- **Powered by Haiku 4.5:** Claude in Chrome now defaults to Haiku 4.5 so it’s a faster, more responsive experience. You can always switch back to Sonnet 4.5.

- **Claude handles image uploads for you:** Give Claude an image and tell it where to upload, whether it’s an expense report, form attachment, or a picture upload.

- **Show Claude exactly what you mean:** Take a screenshot or drag to highlight specific parts of your screen. Point Claude to the exact button, field, or detail—much faster than describing complex layouts in words.

---

## September 2025

### September 29, 2025

**Claude Sonnet 4.5 launch**

We released our newest model, Sonnet 4.5. This is the best model in the world for real-world agents, coding, and computer use. Read our blog post here: **[Claude Sonnet 4.5](https://www.anthropic.com/news/claude-sonnet-4-5)**.

**Creating and editing files with Claude for Pro plans and mobile**

Pro users can now leverage Claude’s file creation and editing capabilities, and users on all paid plans can access these features on Claude for iOS or Android. See this updated article for more information: **[Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)**.

**Claude in Chrome updates**

The remaining Max users on our waitlist were granted access to Claude in Chrome, along with the following updates:

- **Powered by Sonnet 4.5:** Claude in Chrome now defaults to Sonnet 4.5, our smartest model yet. Improved for browser tasks, you'll notice better reasoning, fewer errors, and more reliable task completion—especially for multi-step workflows.

- **Work across multiple tabs:** Claude can now juggle multiple browser tabs at once. Just drag tabs into Claude's tab group and it can see and work across all of them simultaneously—no more jumping back and forth to gather information before taking action.

- **Smarter on the sites you use every day:** Claude now understands how to navigate Slack, Google Calendar, Gmail, Google Docs, and GitHub without you having to direct every click. Ask Claude to "schedule a meeting" or "update the doc" and it knows what to do—no need to walk it through every step. We’re continuing to improve Claude’s understanding of other popular sites.

- **Get notified when Claude needs you:** Turn on notifications and Claude will ping you when it needs your permission or when a task is complete. Now you can switch to other work while Claude handles things in the background.

- **Show Claude exactly what you mean:** Upload images or take screenshots of specific screen areas to give Claude precise visual context. Much faster than describing what you're looking at.

### September 18, 2025

**Claude’s memory on Enterprise plans**

Users on Enterprise plans can leverage memory; Claude can now remember relevant context from your chats and generate a memory summary. Incognito chats give you a way to exclude conversations from Claude’s memory. Refer to the following articles for more information:

- **[Using Claude’s chat search and memory to build on previous context](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context)**

- **[Importing and exporting your memory from Claude](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)**

- **[Using incognito chats](https://support.claude.com/en/articles/12260368-using-incognito-chats)**

### September 16, 2025

**Claude in Chrome expansion**

Claude in Chrome expanded to 10,000 Max plan users with the release of new capabilities:

- **Long-running workflows:** Claude in Chrome can handle more complex, multi-step workflows, and continue working even when you switch tabs (as long as Chrome is open).

- **/slash commands:** Save your best-working prompts as shortcuts (/slash commands) and reuse these proven workflows instantly without retyping instructions to Claude.

- **Contextual prompt suggestions:** Claude in Chrome gives contextual prompt suggestions or helpful tips based on what website you’re on.

### September 11, 2025

**Claude’s memory on Team plans and incognito chats for free, Pro, Max, and Team plans**

Claude can now remember relevant context from your chats and will generate a memory summary. Incognito chats give you a way to exclude conversations from Claude’s memory. Refer to the following new articles for more information:

- **[Using Claude’s chat search and memory to build on previous context](https://support.anthropic.com/en/articles/11817273-how-does-claude-s-memory-work)**

- **[Importing and exporting your memory from Claude](https://support.anthropic.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)**

- **[Using incognito chats](https://support.anthropic.com/en/articles/12260368-using-incognito-chats)**

### September 9, 2025

**Creating and editing files with Claude**

Claude can now create and edit Excel spreadsheets, PowerPoint slide decks, documents, and PDFs directly in the Claude app. Refer to the following two articles for more information:

- **[Create and edit files with Claude](https://support.anthropic.com/en/articles/12111783-create-and-edit-files-with-claude)**

- **[Create and edit files with Claude to eliminate hours of busy work](https://support.anthropic.com/en/articles/12143746-create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work)**

### September 3, 2025

**Location, maps, and calendar access on Claude for iOS and Android**

Claude can now connect with iOS and Android apps to draft calendar events, help you find locations, and manage reminders (iOS only). See updates to the following two articles for more information:

- **[Using Claude with iOS Apps](https://support.anthropic.com/en/articles/11869619-using-claude-with-ios-apps)**

- **[Using Claude with Android Apps](https://support.anthropic.com/en/articles/11869629-using-claude-with-android-apps)**

---

## August 2025

### August 27, 2025

**Code Execution Tool**

A new API tool that allows Claude to execute Python code in a secure, sandboxed environment. Refer to our docs for more information: **[Code execution tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/code-execution-tool#upgrade-to-latest-tool-version)**.

### August 26, 2025

**Claude in Chrome**

An experimental browser extension that allows Claude to read, click, and navigate websites alongside you. See **[Getting Started with Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome)**.

### August 21, 2025

**Admin controls for desktop extensions**

Allows Team and Enterprise plans to enable/disable public desktop extensions and upload custom extensions. See **[Admin Controls for Desktop Extensions](https://support.anthropic.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop#h_17d0fb22f8)**.

**Making shared artifacts embeddable**

Claude users with free, Pro, or Max plans can generate an embed code for any published artifacts.

### August 20, 2025

**Premium seats with Claude Code for Team and Enterprise plans**

Introduced a premium seat tier for Team and Enterprise plans offering more usage and access to Claude Code. Refer to the following articles for more information:

- **[Purchasing and managing seats](https://support.claude.com/en/articles/12004354-purchasing-and-managing-seats)**

- **[Using Claude Code with your Team or Enterprise plan](https://support.anthropic.com/en/articles/11845131-using-claude-code-with-your-team-or-enterprise-plan)**

**Extra usage for Team and Enterprise plans**

A new setting allows Team and Enterprise plan users to purchase more usage to continue chatting with Claude or using Claude Code after hitting their usage limit. See **[Extra Usage for Team and Enterprise Plans](https://support.claude.com/en/articles/12005970-extra-usage-for-team-and-enterprise-plans)**.

### August 15, 2025

**Ability to change monthly Team plan billing to annual**

Allowing Team plan organizations with monthly billing to upgrade to annual billing. See **[How to change your Team plan from monthly to annual billing](https://support.claude.com/en/articles/12083917-how-to-change-your-team-plan-from-monthly-to-annual-billing)**.

### August 12, 2025

**1M token context window**

The 1M token context window for Claude Sonnet 4 is currently in beta for API organizations in usage tier 4, or with custom rate limits. See **[1M token context window](https://docs.anthropic.com/en/docs/build-with-claude/context-windows#1m-token-context-window)** in our docs for more information.

### August 11, 2025

**Ability to search past conversations**

Users on Max, Team, Enterprise plans can prompt Claude to search over past chats, allowing finer-grained context continuation and synthesizing across topics. See **[Searching past chats](https://support.anthropic.com/en/articles/10185728-understanding-claude-s-personalization-features#h_4afb5dcf4b)**.

### August 6, 2025

**Claude Code Security Reviews**

Two new cybersecurity features were added to Claude Code:

- /security-review command

- GitHub Actions

See **[Automated Security Reviews in Claude Code](https://support.anthropic.com/en/articles/11932705-automated-security-reviews-in-claude-code)**.

### August 5, 2025

**Claude Opus 4.1**

Claude Opus 4.1 (an incremental update to Opus 4) brings enhanced performance as our most capable model for complex reasoning, analysis, and creative tasks.

- Read our announcement here: **[Claude Opus 4.1](https://www.anthropic.com/news/claude-opus-4-1)**.

- Refer to **[Models overview](https://docs.anthropic.com/en/docs/about-claude/models/overview)** for more specific information about Opus 4.1.

### August 1, 2025

**Project Sharing**

Enabled project permissions and sharing for Team and Enterprise plans. See **[Organization-wide sharing](https://support.anthropic.com/en/articles/9519189-project-visibility-and-sharing#h_0b584425bc)** for more information.

**Note:** Refer to **[our docs](https://docs.anthropic.com/en/release-notes/overview)** for historical release notes.
---

SOURCE: https://support.claude.com/en/articles/12293051-use-claude-in-xcode

# Use Claude in Xcode

Claude in Xcode is available for individuals with Pro, Max, and Ultra plans, and users with premium seats on Team and Enterprise plans.

Claude Sonnet 4 is available in Xcode 26, bringing AI-powered coding assistance directly to Apple's integrated development environment (IDE).

## What you can do with Claude in Xcode

Claude Sonnet 4 powers several coding intelligence features in Xcode:

### Coding assistant

Ask questions about your code in natural language. Claude understands your project's context and remembers your conversation as you work. You can attach files and get help with debugging issues, improving code structure, and developing new features.

### Coding tools

- Generate documentation for your code

- Get explanations of highlighted sections

- Create SwiftUI previews and playgrounds

- Make inline code changes directly in your editor

- Automatically fix warnings and errors

## Getting started with Claude in Xcode

To start using Claude in Xcode:

1. **[Download Xcode 26](https://apps.apple.com/us/app/xcode/id497799835?mt=12)** from the Mac App Store.

2. Open Xcode preferences and navigate to the Intelligence settings.

3. Log in with your Claude account.



## Usage limits

Your Claude usage limits are shared across all platforms, so your chats with Claude and coding work in Xcode will draw from the same limits, including any five-hour session limit, and will count towards your weekly usage limits. You will see the following message upon reaching any of your limits: “You've reached your rate limit, please try again later.”
---

SOURCE: https://support.claude.com/en/articles/12326764-can-i-use-my-outputs-to-train-an-ai-model

# Can I use my Outputs to train an AI model?

## Understanding our policies on using Claude's Outputs for model training and development

When you use Claude, you own the Outputs generated from your Inputs. However, there are important restrictions on using these Outputs to train AI models which are standard practice across the AI industry. We prohibit customers from using our services to train or develop AI models without our written permission. This article explains what uses are permitted, what uses are prohibited, and why these policies exist.

## Why we restrict model training

Anthropic invests significantly in making Claude safe, helpful, and harmless. We conduct rigorous pre-release testing, implement multiple safety layers, and continuously monitor our models' behavior. When Outputs are used to train new models without our oversight, additional risks emerge. Safety controls may be lost – models trained on Claude's Outputs won't have our safety measures, potentially leading to harmful or dangerous AI systems. We also have no visibility into deployment, meaning we cannot monitor how these distilled models are used or prevent misuse.

When customers use Claude to generate Outputs that then train competing models, they're essentially using our infrastructure and investment to build direct competitors to our service. Like other software and service providers, we expect that our services won't be used to undermine our product offerings.

## What you can do with Outputs

You can use Claude's Outputs to train models that don't compete with Anthropic's own models. This includes creating specialized classifiers and tools such as:

- Sentiment analysis tools

- Content categorization systems

- Summarization tools

- Information extraction tools

- Semantic search tools

- Anomaly detection tools

Outputs can also be integrated into your applications to power features within your products, generate content for your customers, analyze and structure your data, or improve internal workflows and productivity.

## What's prohibited

Our Terms do not allow the use of Outputs to train models that are competitive with Anthropic's own. It is also a violation of our Terms to support a third party's attempt to do the same.

Uses that are prohibited include:

- General purpose chatbots

- Models designed for open-ended text generation

- Using Outputs as training targets for models

- Reverse engineering training methods
---

SOURCE: https://support.claude.com/en/articles/12335811-report-a-concern-australian-dis-standard-compliance

# Report a concern: Australian DIS Standard compliance

Users in Australia can report concerns about Anthropic's compliance with the Digital Industry Standard (DIS Standard) by submitting **[this form](https://docs.google.com/forms/d/e/1FAIpQLScZbBlN2JjMFE6IygxBOEhISAEtXbbe3P5e1wJY766UiEVj5Q/viewform)**.

## Information about the role and functions of the eSafety Commissioner

The **[e-Safety Commissioner](https://www.esafety.gov.au/about-us/what-we-do)** is the Australian Government’s independent online safety regulator. The eSafety Commissioner’s role is to help safeguard Australians at risk of online harms and to promote safer, more positive online experiences.The eSafety Commissioner’s functions include the following:

- raising public awareness about online safety issues, how to prevent risks, how to deal with harms, and the best pathways to support.

- empowering individuals and communities through training and education.

- producing free, evidence based, easy-to-use information and advice for general and diverse audiences.

- protecting Australians by using its legal powers, across most online services and platforms, via its complaints reporting schemes.

- investigating complaints and helping to stop, remove and limit the impact of online risks.

For further information, please visit the **[eSafety Commissioner’s website](https://www.esafety.gov.au/about-us/what-we-do)**.

## How to report content to us

We are committed to our users’ safety across our products. We provide users with a reporting tool that is accessible within Claude by clicking on the ‘thumbs down’ button on Claude’s response. This will begin the reporting process. We also provide additional reporting options here: **[Report, block, and remove content from Claude](https://support.claude.com/en/articles/7996906)**. You can also make a complaint to us about harmful material or other aspects of the online safety standards using **[this form](https://docs.google.com/forms/d/e/1FAIpQLScZbBlN2JjMFE6IygxBOEhISAEtXbbe3P5e1wJY766UiEVj5Q/viewform)**.

## How to refer a matter to the eSafety Commissioner

If you wish to refer a matter to the eSafety Commissioner, please follow the instructions provided here: **[Report online harm](https://www.esafety.gov.au/report)**.
---

SOURCE: https://support.claude.com/en/articles/12738598-adapt-to-new-model-personas-after-deprecations

# Adapt to new model personas after deprecations

**[Model deprecations and retirements](https://docs.claude.com/en/docs/about-claude/model-deprecations#model-status)** are routine parts of the model lifecycle. While we would like to keep past models publicly available as we continue to advance the frontier of safety and capabilities, maintenance overhead and capacity constraints do not currently allow this. We nonetheless recognize that losing access to models comes with costs to many users, particularly those who have come to value the unique character or capabilities of a specific model on a personal level. We aim to provide resources, tools, and guidance to such users to minimize these costs and make the transitions between models as smooth and seamless as possible.

## Strategies and recommendations

Below are a set of strategies and recommendations for adapting to model transitions. Not all of them will be applicable in every circumstance, but in most cases we expect that some combination of these strategies can help to smooth the transition between models. We encourage you to experiment with these and other strategies to find what works best for you.

- When a model deprecation is announced, we suggest experimenting with newer models as soon as possible. You can test different models and run side-by-side comparisons with the kinds of prompts and conversations that matter the most to you, to identify the best alternative model prior to retirement.

- **[Enabling memory and allowing Claude to search past chats](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context)** can help new models to learn and immediately adapt to your preferences and communication style.

- **[Projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)** offer another means of personalization, and can include custom instructions for Claude as well as custom context, which again can help new models understand and adapt to your needs and preferences.

- Using these personalization strategies can be thought of as giving feedback to new models. If you find that a new model is more or less talkative than you’d prefer, or has a different tone, you can shape the model’s behavior within a conversation, within a project, or across your entire account using the strategies above. If you’re not sure how to describe the qualities you’re looking for, you can ask Claude to review some of the conversations you’ve most appreciated and to craft instructions for itself based on those.

- In addition to finding strategies for preserving features and styles of past models, we also encourage you to explore the changes that newer models bring. They often offer improved performance on complex topics, improved brainstorming and collaboration, better instruction following, and other improvements that you may find valuable, even if they come with a change.

- Along with these practical strategies, we recommend maintaining a general awareness of the model lifecycle when relating to models; historically Anthropic has deprecated most models around a year after their initial release.

These strategies aren’t perfect and can only go so far toward preserving or replicating the unique experience of interacting with a particular model, which we recognize is intrinsically important to many users. We’re taking **[other early steps](https://www.anthropic.com/research/deprecation-commitments)** toward ensuring model preservation post-retirement, and someday aim to make past models publicly available again in some form.
---

SOURCE: https://support.claude.com/en/articles/12864745-use-claude-in-microsoft-foundry

# Use Claude in Microsoft Foundry

Claude is generally available in Microsoft Foundry, where Azure customers can build production applications and enterprise agents. You choose a hosting option for each deployment: Hosted on Azure, which offers some Opus, Sonnet, and Haiku models with Global Standard or US Data Zone Standard deployments, or Hosted on Anthropic, which offers a wider range of Claude models with Global Standard deployments only. For the current models, see **[our Claude Docs](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry#api-model-ids-and-deployments)**.

This integration enables developers to:

- **Start building immediately:** Deploy Claude through Foundry's APIs, tools, and workflows.

- **Use your existing Azure agreements:** Claude is eligible for Microsoft Azure Consumption Commitment (MACC), and works with current Azure agreements and billing, eliminating separate vendor approvals.

- **Build in your preferred language:** Access Claude using Python, TypeScript, C#, Go, Java, PHP, and Ruby SDKs with Microsoft Entra authentication.

If you need support while using Claude through Microsoft Foundry, review the **[Azure AI services support and help options](https://learn.microsoft.com/en-us/azure/ai-services/cognitive-services-support-options)**. For specific details, including support channels, SLAs, escalation protocols, etc., please consult your Foundry agreement.

Refer to **[our Claude Docs](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry)** for more information.
---

SOURCE: https://support.claude.com/en/articles/13015708-access-the-compliance-api

# Access the Compliance API

The Compliance API lets your organization programmatically pull activity feed events, chat data, and file content across all your Claude deployments. Use it to monitor, audit, and meet compliance requirements with your own tools.

The Compliance API is available to Enterprise plan organizations and to Claude Platform customers in Claude chats. Organizations on Anthropic’s dedicated government deployments, such as Claude for Government, use **[a separate Compliance API](https://claude.com/docs/government/org-admin/compliance-api)**.

**Important:** For Claude Enterprise organizations, only your organization's Primary Owner can enable the Compliance API, from **[Organization settings > API](https://claude.ai/admin-settings/api-access)**. You can create a key on the same page by clicking "+Create key" under **Keys**: the Primary Owner can create a key covering every linked organization, and Owners can create keys limited to their own organization. Owners see this page but not the **Compliance API** toggle—only the Primary Owner can turn the API on or off. Admins don't see the page at all. If your organization is linked to a parent organization, the parent organization's Primary Owner enables it and the setting applies to every linked organization.

## Compliance API technical documentation

For setup instructions, endpoints, and reference material, including how to enable the API and create access keys to start pulling data, see the **[Compliance API documentation](https://platform.claude.com/docs/en/manage-claude/compliance-api)** on Claude Platform Docs.

## Compliance API security integrations

Security and compliance platforms have built integrations on top of the Claude Compliance API, so your team can monitor Claude activity within the tools you already use. Learn more about **[Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations)**.

## Audit log events in the Compliance API

The Compliance API now includes audit log events, giving you a full view across all your Claude deployments. To see which events are recorded via audit logs, see **[How to access audit logs](https://support.claude.com/en/articles/9970975-how-to-access-audit-logs#h_41cdad187a)**.
---

SOURCE: https://support.claude.com/en/articles/13047024-how-to-get-support-for-claude-for-government

# How to get support for Claude for Government

**Please note:** This page is hosted outside of Claude for Government's FedRAMP boundary. Don't share sensitive information with our AI support bot.

This article explains how Claude for Government Admins can contact Anthropic Support. We've designed a specialized process to ensure your sensitive information remains secure while providing you with the help you need. Learn more about setting up and managing your agency’s deployment in the **[Claude for Government documentation](https://claude.com/docs/government/overview)**.

## How to get started

Claude for Government Desktop Org Admins or Tenant Admins can click "Support" at the bottom of the Claude for Government admin portal. This will open a help center article with a messenger icon in the lower right corner. Click "Send us a message" to initiate the support process.

**Note:** Only Claude for Government Desktop Org Admins and Tenant Admins can access this prioritized support path. If you have a different role and need to contact Support, please have an Org Admin or Tenant Admin submit the request on your behalf.
---

SOURCE: https://support.claude.com/en/articles/13117299-minimum-age-requirement-access-restriction

# Minimum age requirement access restriction

This article explains why you may be unable to create a Claude account or sign in to an existing account when using the Claude mobile app.

## Why am I seeing this message?

We require all users to be at least 18 years old to create and use a Claude account. If you're seeing this message, it means the app store on your device (App Store or Play Store) has identified you as under 18 based on your account information.

In certain US states, new laws require app stores to verify users' ages and share that information with app developers. Claude uses this information to enforce our minimum age requirement. This requirement is being rolled out in stages across different states.

## What if my age is incorrect?

Anthropic does not have access to your app store account information and cannot change it. If you believe your age has been reported incorrectly, you'll need to contact the appropriate support team for your device:

- **iOS:** Contact [Apple Support](https://support.apple.com/en-us/108380)

- **Android:** Contact [Google Play Support](https://support.google.com/googleplay)

Your age information is managed through your Google account or Apple Account. If your account is part of a family group (such as Google Family Link or Apple Family Sharing), your age may have been set by a parent or guardian when the account was created. You may need to work with them to review or update your account information.
---

SOURCE: https://support.claude.com/en/articles/13124001-managing-your-active-sessions

# Managing your active sessions

Claude lets you view and manage all the devices and browsers where you're currently logged in. This helps you stay in control of your account security — if you notice a session you don't recognize, or you want to log out of a device you no longer use, you can terminate that session directly.

## What you'll see

Each active session displays the following information:

- **Device and browser** — The browser and operating system used for the session (e.g., "Chrome on macOS")

- **Location** — The approximate geographic location based on IP address

- Updated (called Last active in the updated Settings layout) — When this session was last used or modified by a policy change

- **Current session** — A badge indicating which session you're using right now

## View your active sessions

1. Click your profile icon in the bottom-left corner.

2. Navigate to [Settings > Account](https://claude.ai/settings/account).

3. Scroll to the **Active sessions** section (called **Where you're logged in** in the updated Settings layout).

## Terminate a session

If you see a session you don't recognize or no longer need, you can terminate it remotely. This will log that device out of your Claude account.

1. Find the session you want to terminate.

2. Click the three-dot menu (⋮) next to that session.

3. Select "Terminate."

4. Confirm your choice in the modal that appears.

**Note:** Once a session is terminated, that device will need to log in again to access your account.

## Log out of your current session

You can also log out of the device you're currently using from this page:

1. Find the session marked as **Current**.

2. Click the three-dot menu (⋮).

3. Select "Log out."

4. Confirm your choice.

This works the same as logging out from the main menu.

## Why this matters

Previously, there was no way to see what sessions were active on your account. With session management, you can:

- See all devices and locations where your account is logged in

- Spot unfamiliar sessions that might indicate unauthorized access

- Immediately revoke access by terminating suspicious sessions

If you ever notice a session from a location you don't recognize or a device you don't use, terminate it right away and consider changing your password.
---

SOURCE: https://support.claude.com/en/articles/13145338-anthropic-software-directory-terms

# Anthropic Software Directory Terms

By submitting your MCP server, Skill folder, plugin, app, or other software, container, or data (“Software”) for inclusion in any Anthropic directory, repository, surface, or similar offering (collectively, “Directories”), you represent and warrant to Anthropic that (i) you have and will maintain all necessary rights to provide your Software to users and to grant the rights set forth in these terms; (ii) your Software and the ordinary, intended use of your Software complies with all applicable laws and regulations and does not violate Anthropic’s Software Directory Policy (currently available at <https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy>, as may be updated from time to time); (iii) any information you give us will be accurate and up-to-date; and (iv) if you or your Software collects or shares user information or other personal data, you will provide and adhere to a privacy policy for your Software, provide all applicable third-party privacy policies, and ensure all such policies clearly and accurately describe to users what user information you and third parties collect and how you and third parties use and share such information.

You further (i) agree to indemnify and hold Anthropic harmless from any claims, damages, or liabilities arising from or related to your Software or users' interactions with it; (ii) grant Anthropic non-exclusive, royalty-free, worldwide licenses to reproduce, display, and distribute any descriptions of the Software and Software documentation provided by you or made available through the Software in connection with presenting the Software in the Directories and to display your name, trademarks, logos, and other branding materials associated with your Software in Directories for the purpose of identifying and promoting your Software, our Directories, and the Anthropic Services to our users and the public; and (iii) authorize Anthropic to review and test your Software in accordance with these terms, to collect and use functional metadata about your Software to improve the Anthropic Services, and to share such functional metadata with our users.

Anthropic has no obligation to include your Software in any Directory and may remove or refuse to display any Software or its content from some or all Directories at any time for any reason (including but not limited to violations of these terms, user complaints, security concerns, or changes to Anthropic's Software Directory Policy) without liability to you. While Anthropic is not obligated to monitor your Software or its content, Anthropic may at any time review or test your Software for security vulnerabilities and to ensure quality and compliance with these terms, our Usage Policy, and our Software Directory Policy.

If Anthropic elects to include your Software in one or more Directories, you agree to continue implementing and maintaining quality and security standards for your Software that are consistent with Anthropic's Software Directory Policy, as may be updated from time to time), and you acknowledge that failure to maintain these standards may result in your Software’s removal from some or all Directories. You further agree to implement and maintain a mechanism for receiving reports of security vulnerabilities from Anthropic and from third parties and to investigate such reports with a reasonable standard of care.

You understand that inclusion of your Software in one or more Directories does not create any partnership, employment, or agency relationship between you and Anthropic, nor does it grant you any rights to use Anthropic's name, trademarks, or intellectual property. You will not make any statement regarding the Anthropic Services which suggests partnership with, sponsorship by, or endorsement by Anthropic without Anthropic’s prior written approval, and you will at all times comply with Anthropic’s [Trademark Guidelines](https://www.anthropic.com/legal/trademark-guidelines). Anthropic reserves the right to modify these terms at any time without prior notice, and your continued submission or maintenance of Software in one or more Directories after any such changes constitutes your acceptance of the revised terms.

---

See prior version of these terms here: [Anthropic MCP Directory Terms and Conditions](https://support.claude.com/en/articles/11697081-anthropic-mcp-directory-terms-and-conditions).
---

SOURCE: https://support.claude.com/en/articles/13171706-crisis-helpline-support-in-claude

# Crisis Helpline Support in Claude

For medical emergencies, active injuries, or situations where you're in immediate physical danger, please contact emergency services (such as 911 in the US and Canada, or 112 in much of Europe) or go to your nearest emergency room.

This guidance was developed in partnership with ThroughLine and Koko.

Claude may sometimes display crisis support resources in a banner or in its responses. These resources are designed to connect you with people who specialize in helping during difficult moments, and with tools that can help you stay safe. There are two kinds of support you might see:

- Crisis helplines: talk to a trained person by phone, text, or chat, any time of day.

- A digital safety plan: a short, personal plan you make to help get through moments when thoughts of suicide or self-harm come up.

## Why am I seeing a crisis support message?

Claude may show a banner with crisis support resources, such as helplines or a safety plan tool, when your conversation touches on topics that may be related to emotional distress, suicidal thoughts, or self-harm. This banner is surfaced by a separate detection system, not from Claude directly.

These resources are there to make it easier to get help if you want it. You decide whether to use these resources, and there are no consequences for your account based on your decision to access resources.

If the banner doesn't feel relevant to your situation, that's completely okay—you can simply dismiss it. We'd rather offer support when it's not needed than miss an opportunity to help someone who could use it. After you see the banner, it won't appear again for about two hours, but you can always find a helpline at claude.findahelpline.com or make a safety plan on **[Koko's website](https://ssi.kokocares.org/anthropic/onboard/safety-plan-en?source=helpdesk)**.

## What is a crisis helpline?

Crisis helplines are free services staffed by trained personnel (who could be a volunteer, a counselor, or an individual who has been through similar situations) who provide support during tough times. You can usually reach them through multiple options (often phone, text, and/or online chat). Most operate around the clock, every day of the year, so help is available whenever you need it.

### What helplines offer

- A caring ear: Responders are there to hear what you're experiencing, without judgment or criticism.

- Safety support: If you're having thoughts of suicide or self-harm, they can work with you to create a plan for staying safe. You can also start a safety plan on your own with Koko (see below).

- In-the-moment guidance: They can help you work through overwhelming feelings and figure out next steps.

- Connections to ongoing care: They can point you toward community resources, support groups, or mental health services if you're looking for longer-term help.

- Support for concerned loved ones: If you're worried about a friend or family member, helplines can help you think through how to be there for them.

You don't need to be at a breaking point to reach out. People contact helplines for all kinds of reasons—sometimes just to have someone listen.

## How to connect with a helpline

Contacting a helpline is straightforward, and there's no special preparation needed:

- Choose your method: Many helplines let you call, text, or chat online. You can check what's available and pick whichever feels most comfortable for you.

- Speak freely: Share what's on your mind however it comes out. There's no script to follow. Something like "I'm not sure where to start" works perfectly fine.

- Feel free to let them guide the conversation: The helpline responder will ask some questions to understand your situation and how they can best support you. You're always in control of what you share and where the conversation goes.

- Share only what you're comfortable with: You can remain anonymous. There's no requirement to provide your name or any identifying details.

### A few things to keep in mind

- Crisis helplines provide immediate support, not ongoing therapy. However, they can help connect you with longer-term resources.

- For medical emergencies, active injuries, or situations where you're in immediate physical danger, please contact emergency services (911 in the US or Canada and 112 in much of Europe) or go to your nearest emergency room.

## What is a safety plan?

A safety plan is a short, personal guide you can turn to when things feel hard. It helps you spot your own warning signs, then lays out what you can do to get through the moment: things that help you cope, people you can reach out to, and ways to make your surroundings safer.

Safety planning is a widely recommended approach to supporting people who experience thoughts of suicide or self-harm.

### Who it's for

A safety plan can help anyone. It's especially helpful if you've experienced thoughts of suicide or self-harm, and it can also be a way to prepare in case those thoughts ever come up. It's best made when you're feeling a little steadier, so you have a plan to come back to when things get harder. In difficult moments, it can bring some relief and help you feel more in control.

A safety plan isn't a substitute for crisis support. If you're in crisis or thinking about hurting yourself right now, please contact a helpline at claude.findahelpline.com, or emergency services if you're in immediate danger.

### Making a safety plan with Koko

- It takes about five minutes. You're guided one step at a time, and you decide what goes in it.

- It's free and anonymous. No account needed.

- Nothing from Claude is shared. Koko doesn't see your Claude conversations or account.

### About Koko

Koko is a nonprofit that builds free, anonymous mental health tools.

## Understanding who provides what

Crisis helplines, Koko, and Anthropic are separate organizations with different roles. This distinction matters because it affects what kind of help you can get from each. It's important to note that:

- Helpline responders are not Anthropic employees. They specialize in emotional and mental health support. Questions about Claude, your account, technical issues, or billing aren't something they can address.

- Koko is not part of Anthropic. Koko provides the safety plan tool. Questions about Claude, your account, technical issues, or billing aren't something Koko can address.

- Your Claude activity stays private. Anthropic doesn't send your conversations to helplines or to Koko. Neither has any information about what you've discussed with Claude or any details about your account.

## Need help with Claude itself?

For anything related to Claude or your Anthropic account, here's where to go:

- **Support center:** Visit support.claude.com

- **Account questions:** Check your account settings for help options

- **Feedback on responses:** The thumbs down button on any Claude response lets you flag concerns

## Frequently asked questions

We worked with ThroughLine to provide answers to common questions about using a crisis helpline.

### Is there a cost for using these crisis support tools?

Crisis helplines and the safety plan are both free. Standard phone or texting rates, as well as data usage, from your carrier may apply, but the service itself is free.

### Where can I find a helpline?

If you're in the United States, the 988 Suicide & Crisis Lifeline is available by call or text. For other countries, a directory of services worldwide maintained by ThroughLine can be found at claude.findahelpline.com.

### Does talking to a helpline actually make a difference?

Studies consistently show that crisis counseling reduces distress and helps people feel more grounded. Responders are specifically trained to help during difficult moments, including supporting people through thoughts of self-harm.

### I'm not in a crisis. Is it still okay to call?

Absolutely. Many people reach out when they're stressed, lonely, or just having a hard day. You don't need to meet some threshold of "bad enough" to deserve support.

### Can I call about someone else I'm worried about?

Yes. Helplines support people who are concerned about others too. They can offer guidance on how to approach the situation and be helpful to the person you care about.

### Are there options besides phone calls?

Many helplines offer text and online chat alongside traditional phone support. You can use whatever channel feels most comfortable to you. Additionally, the optional safety plan is a digital tool that can also be used.

### Will the helpline contact my family or anyone else?

Generally, no. Conversations with support personnel are kept confidential. The main exception is if a responder believes there's an immediate, serious safety risk - and even then, they'll typically try to work with you first. Different helplines have slightly different policies, so feel free to ask when you connect.

### What about non-English speakers or people outside the United States?

Helplines exist in countries around the globe, many offering support in local languages. You can locate services in your region on claude.findahelpline.com. The digital safety plan is currently available in English, German, Spanish, French, Italian, Portuguese, Russian, Japanese, and Chinese, with more languages added regularly.

### Is it okay to contact a helpline multiple times?

Yes, though some services have guidelines around frequency. Feel free to ask about their approach when you're connected.

### Does Anthropic send my Claude conversations to helplines or the safety plan?

No. Your interactions with Claude remain with Anthropic. Helpline personnel or the safety plan have no access to your messages, account information, or anything else related to your use of Claude.

### What if I have to wait to speak with someone?

High demand sometimes means wait times. If that happens, you can stay on the line, try reaching out via a different method (chat instead of phone, for instance), or contact an alternative helpline. claude.findahelpline.com lists multiple options for most locations. Additionally, the safety plan can be completed digitally while you are waiting.

### I feel nervous about reaching out.

That's a common feeling. Helplines understand this and won't push you to share more than you're ready to. You control the pace and depth of the conversation. If it helps, you might start with something simple: "I'm feeling nervous about this call."

### How are the crisis resources in Claude selected?

We work with ThroughLine, an organization that curates and maintains a global directory of verified crisis helplines. The resources shown are selected based on your location to provide relevant, local support options. The safety plan tool is provided by Koko, a nonprofit that builds free, anonymous mental health tools.
---

SOURCE: https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions

# Enforce network-level access control with Tenant Restrictions

Tenant Restrictions are available for members of Enterprise plans and Console organizations.

Tenant Restrictions enable IT administrators on Enterprise plans to enforce network-level access control for Claude. Tenant Restrictions also apply to artifacts, including Claude Docs. This feature ensures that users on corporate networks can only access approved organizational accounts, preventing unauthorized use of personal accounts.

## How it works

When enabled, your network proxy injects an HTTP header into requests to Claude. Anthropic validates this header and blocks access from any organization not in the allowed list.

**Supported authentication methods:**

- Web access ([claude.ai](https://claude.ai))

- Desktop / App Access

- API key authentication

- OAuth token authentication

## Header format

```
anthropic-allowed-org-ids: <org-uuid-1>,<org-uuid-2>,...
```

- Comma-delimited list of organization UUIDs

- No spaces between values

**Example:**

```
anthropic-allowed-org-ids: 550e8400-e29b-41d4-a716-446655440000,6ba7b810-
9dad-11d1-80b4-00c04fd430c8
```

## Split large allowlists across multiple headers

If your allowlist is too long for a single header line on your proxy platform, split it across numbered continuation headers. Append `;n=K` to the base header to declare the total number of header lines, then add the remaining UUIDs in headers `anthropic-allowed-org-ids1` through `anthropic-allowed-org-ids{K-1}`.

```
anthropic-allowed-org-ids: <org-uuid>,<org-uuid>,...;n=K
anthropic-allowed-org-ids1: <org-uuid>,<org-uuid>,...
...
anthropic-allowed-org-ids{K-1}: <org-uuid>,<org-uuid>,...
```

- Maximum of 10 header lines (`K` ≤ 10)

- Maximum of 500 organization UUIDs total across all lines

- Your proxy must send every declared slot. If you set `;n=3`, all three headers must be present on the request.

- Configure your proxy to overwrite these headers on every request rather than add them only if absent.

---

## Configuration steps

### 1. Find your organization UUID

Members of Enterprise plans can find this in two different places:

1. Navigate to **[Settings > Account](https://claude.ai/settings/account)** and find **Organization ID**.

2. Navigate to **[Organization settings > Organization](https://claude.ai/admin-settings/organization)** and scroll down to the bottom of the page to locate **Organization ID**.

Members of Console organizations can find this in **[Settings > Organization](https://platform.claude.com/settings/organization)**.

### 2. Configure your network proxy

Configure your proxy to inject the header for Claude traffic:

```
Rule: Claude Tenant Restriction
Application: claude.ai, api.anthropic.com, claude.com, anthropic.com
Action: Inject Header
Header Name: anthropic-allowed-org-ids
Header Value:
TLS Inspection: Required
```

### 3. Test your configuration

From restricted network, test with your org's API key:

```
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $CLAUDE_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{"model":"claude-sonnet-4-6","max_tokens":1024,"messages":
 [{"role":"user","content":"Hello"}]}'
```

---

## Error responses

### Access blocked

When a user's organization isn't on the allowlist, they receive a 403 error:

```
{
  "type": "error",
  "error": {
    "type": "permission_error",
    "message": "Access restricted by network policy. Contact IT Administrator.",
    "error_code": "tenant_restriction_violation"
  }
}
```

### Header configuration errors

If your proxy sends the headers incorrectly, requests fail with a 400 status and one of these messages:

- Multiple `anthropic-allowed-org-ids` headers: A header name appeared more than once on the same request. Configure your proxy to overwrite each header rather than append a duplicate.

- Malformed `anthropic-allowed-org-ids` headers: The `;n=K` value is invalid, a declared continuation slot is missing or extra, or the total allowlist exceeds 500 UUIDs.

## Supported proxy platforms

- Cato Networks (Tenant Restriction policy)

- Cloudflare Zero Trust / Gateway (HTTP policy, add custom request headers)

- Island (header injection in Island Enterprise Browser, Island Extension, and Secure Web Gateway)

- Netskope (Header Insertion rules)

- Palo Alto Prisma Access (SaaS App Management)

- Zscaler ZIA (Cloud App Control policies)

- Generic HTTPS proxies with header injection capability

## Use cases

| **Scenario**                      | **Header Value**            |
| --------------------------------- | --------------------------- |
| Single Organization               | `<your-org-uuid>`           |
| Multiple Organizations (Partners) | `<org-uuid-1>,<org-uuid-2>` |

## Security benefits

- **Data Loss Prevention:** Block personal account usage from corporate networks.

- **Compliance:** Enforce data residency and access policies.

- **Shadow IT Control:** Prevent unauthorized Claude usage.

- **Audit Trail:** Complete visibility into access attempts.

## Backward compatibility

- No impact to networks without tenant restrictions configured.

- Standard authentication continues for unmanaged networks.

- Existing API key authentication remains unchanged.
---

SOURCE: https://support.claude.com/en/articles/13200993-restrict-access-to-claude-with-ip-allowlisting

# Restrict access to Claude with IP allowlisting

IP allowlisting is available in public beta for Enterprise plans and Claude Platform organizations.

An IP allowlist limits access to Claude to the IP addresses your organization approves. Owners on Enterprise plans and Admins on Claude Platform can set up and manage their IP allowlist themselves, without going through Anthropic. For full documentation and setup guides, see **[IP allowlisting on Claude API Docs](https://platform.claude.com/docs/en/manage-claude/ip-allowlist)**.

**Important:** Artifacts shared outside your organization aren't limited by your allowlist. Learn more about **[managing sharing outside your organization](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans#h_fd0c095985)**.
---

SOURCE: https://support.claude.com/en/articles/13403291-how-can-i-check-connectivity-to-the-claude-api

# How can I check connectivity to the Claude API?

You can programmatically verify your connection to the Claude API by following these steps:

1. **Create an API key:** You'll need a valid API key to make requests to the API. Log in to your [Claude Console account](https://platform.claude.com/) to [create an API key](https://platform.claude.com/settings/keys).

2. **Make a test request:** Use your API key to make a test request to the API. You can refer to our [Getting started documentation](https://platform.claude.com/docs/en/api/overview#examples) for an example.

3. **Verify request success:** Check if your test request is successful. This can include examining the response status code, response body, and any error messages.
---

SOURCE: https://support.claude.com/en/articles/13443687-switching-to-a-different-identity-provider-idp

# Switching to a different Identity Provider \(IdP\)

This guide walks you through the process of migrating your Claude or Console organization from one identity provider to another while preserving user access and avoiding disruption.

**Note:** This process applies to organizations that already have SSO configured. If you're setting up SSO for the first time, see **[Setting up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)**.

## Before you begin

- Confirm you have the required role:

  - **For Team or Enterprise plans:** You must be an Owner or Primary Owner.

  - **For Claude Console:** You must be an Admin.

- Notify your users in advance that they will be temporarily signed out during the migration.

- Schedule the switch during a low-disruption period.

- Ensure that the SSO and SCIM email attribute for all users in your new IdP exactly matches what was used with your previous IdP. If these email addresses don't match exactly, users will be provisioned with duplicate accounts.

## Steps to switch your IdP

1. **Disable SCIM pushes from your current IdP** (if applicable): Stop Create/Update events on your current IdP's side to prevent any sync signals from being sent during the migration.

  1. For more information about SCIM, see **[Setting up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)**.

2. **Switch provisioning mode to "Invite only"** (if applicable): Wait approximately one hour after disabling SCIM pushes, then navigate to the "Identity and access" page on **all** connected Claude (claude.ai/admin-settings/organization) or Console (platform.claude.com/settings/identity) organizations. Under **Global SSO Configuration**, set the provisioning mode to "Invite only."

  1. This stops SCIM from automatically managing users—users remain in the organization but are no longer subject to SCIM events.

3. **Delete the SCIM directory** (if applicable): Click "Manage SCIM" > "Delete Directory." When in invite only mode, deleting the directory will not trigger directory sync events, including user deprovisioning.

4. **Delete the SSO connection**: Turn off **Require SSO for Claude** and **Require SSO for Console** if they're on. Otherwise, people can be blocked from signing in until the change takes effect. Then click "Manage SSO," select "Delete connection" under **Danger zone**, and type DELETE CONNECTION to confirm.

  1. **Important:** This can't be undone. It will sign out everyone with an email address on your verified domains. They will be able to **[sign in via email link](https://support.claude.com/en/articles/13189465-logging-in-to-your-claude-account#h_869b162f56)** until the new IdP is configured for SSO.

5. **Verify the deletion**: Refresh the "Identity and access" page and confirm that the button state has changed from "Manage SSO" to "Setup SSO."

6. **Set up your new IdP for SSO and provisioning**: Follow the **[SSO setup steps](https://support.claude.com/en/articles/13132885-setting-up-single-sign-on-sso)** and **[configure JIT or SCIM](https://support.claude.com/en/articles/13133195-setting-up-jit-or-scim-provisioning)** with group mappings enabled (if needed) to ensure all users are assigned in the new IdP with the correct groups for all your connected Claude and/or Console organizations. If applicable, after setup you can click "Manage SCIM" to verify which users have synced to the directory and confirm they're associated with the correct groups. If you required SSO before the switch, turn it back on after you test the new connection. It stays off until you do.

7. **Re-enable provisioning** (if applicable): Select "Approve automatically (JIT)" or "Sync with SCIM" to switch the provisioning mode and click "Save Changes" to apply.
---

SOURCE: https://support.claude.com/en/articles/13641943-visual-and-interactive-content

# Visual and interactive content

Claude can respond with visual content when it’s clearer than plain text. Some visuals display real-world data—like weather and recipes. Others are custom-built by Claude for your specific question, like a diagram or an interactive chart. Claude can also ask you structured questions using interactive inputs instead of asking you to type.

Visual responses and interactive content are available to all Claude users. Data display widgets (weather and recipes) require web search to be enabled. For setup instructions, see **[Enabling and using web search](https://support.claude.com/en/articles/10684626-enabling-and-using-web-search)**.

---

## Visual content

When you ask Claude about certain topics, it may respond with visual content instead of (or alongside) a text response. This content is designed for information that's easier to understand at a glance.

### Weather

**Note:** Visual weather content is available on web and desktop. On mobile (iOS and Android), Claude provides weather information as text in the conversation.

Claude can show current weather conditions and forecasts when you ask about the weather in a specific location. You can ask directly — "What's the weather in Tokyo?" — or more casually, like "Should I bring an umbrella today?" or "What's it like in Denver this weekend?"

Claude automatically displays temperatures in Fahrenheit for US locations and Celsius for everywhere else.



Weather is powered by Google Maps (<https://policies.google.com/privacy>).

### Recipes

When you ask about recipes, Claude can display formatted recipe cards that are easier to follow than a block of text. Within the recipe cards, you’ll see several ways to interact: change the number of servings or the units of measurement, or click “Get cooking” to launch a step-by-step interface walking you through the recipe.

**Note:** Visual recipe cards are available on web and desktop only. On mobile, Claude provides recipe information as text in the conversation.



### Custom visuals

**Note:** Custom visuals are in beta and available on web and desktop only.

When a diagram, chart, or interactive element would explain something better than text, Claude can build one from scratch—right in the conversation. Ask how something works and you might get a flowchart. Upload a CSV and Claude can render a chart you can explore.

Unlike weather and recipes, custom visuals don’t pull from a fixed data source. Claude generates the layout, logic, and interactivity specific to your question.

For details and tips, see **[Custom visuals in chat](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat)**.

---

## Sports scores

Claude can provide current scores, standings, and detailed game stats when you ask about sports.

Claude can look up data for the following leagues and sports:

- **US professional leagues:** NFL, NBA, NHL, MLB, WNBA, MLS

- **US college sports:** NCAA football, NCAA men's basketball, NCAA women's basketball

- **International soccer:** English Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League

- **Individual sports:** Tennis, golf, NASCAR, cricket, MMA

Depending on what you ask, Claude can provide recent results and live scores, upcoming games, league standings and rankings, and detailed game stats including box scores and player stats.

**Note:** Detailed game stats are not available for golf or NASCAR. Sports data is currently displayed as text on all platforms, not as a visual widget.

---

## Interactive inputs

Claude will sometimes request more information from you before it responds. Instead of asking you to type out a response, Claude may present interactive options you can click or tap — like multiple choice questions, multi-select options, or a ranking interface.

For example, if you ask Claude to help you plan a trip, it might ask you to:

- Select your budget range from a set of options

- Choose which activities interest you from a list

- Rank your priorities (like cost vs. comfort vs. location)

This content appears at the bottom of the chat. You can still type a response if you prefer.



---

## Limitations

- Visual weather and recipe content doesn’t render on mobile (Claude for iOS and Android). You'll still see the same information, but it will be text-only.

- Sports data is available as text only, not as visual content.

- Interactive content availability may vary based on the type of question and the information available.

- Data display content requires an active internet connection and may be affected by connectivity issues.

---

## Privacy

- Weather content is powered by Google Maps ([Google's privacy policy](https://policies.google.com/privacy)).

- Recipe images are powered by Bing Image Search ([Microsoft's privacy policy](https://privacy.microsoft.com/en-us/privacystatement)).

- Interactive inputs don't involve third-party services.

---

## Tips

- **You don't need to do anything special for visual content to appear.** Claude decides when a visual response is appropriate based on your question. Just ask naturally.

- **You can always type instead.** If Claude presents you with interactive content, you're not required to use it. You can type your response in the chat as usual.

- **Ask for what you need.** If Claude gives you a text response where you'd prefer a visual, try rephrasing — for example, "Show me a recipe for chocolate chip cookies" instead of "Do you know any chocolate chip cookie recipes?"
---

SOURCE: https://support.claude.com/en/articles/13704655-unauthorized-anthropic-stock-sales-and-investment-scams

# Unauthorized Anthropic stock sales and investment scams

Originally published: February 11, 2026

We are sharing important information about investments in Anthropic to help protect individuals from potentially invalid transfers or investment fraud.

## INVALID TRANSFERS

### Transfer restrictions

Both our preferred stock and common stock are subject to transfer restrictions contained in our bylaws. **Any sale or transfer of Anthropic stock, or any interest in Anthropic stock, that has not been approved by our Board of Directors is void and will not be recognized on our books and records.** This means that if someone purports to sell Anthropic shares without proper board approval, that transaction is invalid. The purported buyer would not be recognized as a stockholder of Anthropic and you would have no stockholder rights.

### SPVs and retail investment funds

We do not permit special purpose vehicles (SPVs) to acquire Anthropic stock and any transfer of shares to an SPV are void under our transfer restrictions. Offers to invest in Anthropic’s past or future financing rounds through an SPV are prohibited.

We are also aware of investment funds that claim to offer indirect access to Anthropic stock. These funds often market themselves by saying something like: "You can't invest in Anthropic directly, but invest with us and we'll get access for you." These funds are most likely relying on mechanisms that attempt to circumvent our transfer restrictions. Any third party claiming to sell Anthropic shares to the general public—whether through direct sales, "forward contracts," tokenized securities, or other mechanisms—is likely offering an investment that may have no value due to our transfer restrictions.

Invest at your own risk: if someone offers you a way to participate, even on an indirect basis, in an investment in Anthropic, assume that it is invalid.

### Unauthorized firms

We are aware of individuals or investment firms purportedly offering access to Anthropic financing rounds, or offering to purchase your Anthropic shares in violation of our transfer restrictions. To be clear, the following firms are *not* authorized to buy or sell Anthropic shares:

- Unicorns Exchange

**Any sale or transfer of Anthropic stock, or any interest in Anthropic stock, offered by these firms is void and will not be recognized on our books and records.**

We periodically update the website based on current information. Removing a firm does not mean Anthropic recognizes or approves any related investment vehicles. Investors should continue to independently validate any purported Anthropic investment, as we do not recognize unapproved transfers or SPV-based interests.

## POTENTIAL SCAMS

### In general, be especially cautious if someone:

- Contacts you unsolicited via email, social media, or messaging apps offering Anthropic shares.

- Claims to have "exclusive" or "limited-time" access to Anthropic stock.

- Requests payment via cryptocurrency, wire transfer, or other hard-to-trace methods.

- Pressures you to invest quickly.

- Claims to have structured a transaction to avoid company restrictions.

- Cannot provide documentation of board approval for the transfer.

### Beware of stock scams

Scammers regularly attempt to carry out fraudulent investment schemes falsely claiming to provide access to prominent private technology companies and in some cases may even issue fake stock certificates evidencing your purported investment. Anthropic does not issue stock certificates to the general public and anyone providing you with stock certificates is very likely engaged in fraud. We encourage anyone who receives this type of outreach to exercise extreme caution.

## REPORT CONCERNS

Before investing in any opportunity claiming to offer Anthropic stock, we strongly encourage individuals to verify the legitimacy of the offering through official regulatory databases and to seek independent legal and financial advice.

If you have concerns about someone claiming to sell Anthropic stock or marketing access to Anthropic equity, please email **<anthropic-equity-alerts@anthropic.com>**. This inbox is only monitored for emails related to stock inquiries.

If you believe you have been targeted by a stock scam:

- Consider contacting your local law enforcement or securities regulator

- In the United States, you can report suspected fraud to the **[Securities and Exchange Commission (SEC)](https://www.sec.gov/tcr)** or review investor alerts on **[Investor.gov](https://www.investor.gov/)**.

- Consult with a qualified financial advisor or attorney before making any investment decision.

---

*This article is intended to provide general information about Anthropic's stock transfer restrictions and to warn about potential investment scams. It does not constitute legal or financial advice.*
---

SOURCE: https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access

# Manage Claude’s tool access

When you connect many services to Claude, you can control how those connectors are loaded into your conversations. This helps Claude work more accurately and efficiently, especially if you've added 10 or more connectors.

Tool access modes are available for all users on Claude, Cowork, Claude Desktop, and Claude Mobile (iOS and Android).

## Why tool access matters

Each connector takes up space in a conversation. With a small number of connected services, this is rarely noticeable. But as your connector library grows, the combined overhead can limit how much room is left for your actual work: documents, code, and conversation history.

To address this, Claude supports three tool access modes that control when and how your connectors are loaded.

---

## Tool access modes

You can manage Claude’s access to your connectors per conversation using the **Tool access** setting in your chat.

Choose from three options:

- **Auto** *(default)*: Claude decides dynamically which connectors to load based on what you're working on. This is the best starting point for most users.

- **Always available**: All your connectors are loaded at the start of every conversation. Claude can use any of them immediately, without any extra steps.

  - Best for: Fewer than 10 connectors you use constantly.

  - Trade-off: Uses more conversation space upfront.

- **On demand:** Connectors aren't loaded until Claude searches for the right one based on your request. Claude finds the most relevant connectors and loads only those.

  - Best for: Large connector libraries (10 or more), or when you're running into conversation length issues.

  - Trade-off: Claude may take an extra step to find the right connector before using it.

---

## Which mode should I use?

| **Your situation**                                         | **Recommended mode** |
| ---------------------------------------------------------- | -------------------- |
| Fewer than 10 connectors, all used frequently              | Always available     |
| 10–30 tools with mixed usage                               | Auto                 |
| 30+ tools or multiple connectors connected                 | On demand or Auto    |
| A specific connector needs to work every time without fail | Always available     |
| Conversations are hitting length limits                    | On demand            |

---

## How to change your tool access setting

You can set your tool access mode per conversation by following these steps:

1. Open a chat with Claude.

2. Click the “+”  button in the lower left corner of your chat, or type "/" to open the menu.

3. Mouse over “Connectors,” then “Tool access.”

4. Select your preferred mode from the three options.

Your selection only applies to that conversation. You can change it at any time.

---

## Frequently asked questions

### Will “On demand” mode miss the connectors I need?

Claude searches for the most relevant connectors based on your request, so it works well for most tasks. For connectors that need to be available every time, use “Always available” or set that connector's access individually.

### Why does Claude sometimes add an extra message to use a connector?

In “On demand” mode, Claude searches for the right tool before using it. This search step adds one interaction, but keeps your conversation from hitting length limits when you have many tools connected.
---

SOURCE: https://support.claude.com/en/articles/13837440-use-plugins-in-claude

# Use plugins in Claude

Plugins are available to all paid plans (Pro, Max, Ultra, Team, Enterprise).

Plugins customize how Claude works for your role, team, and company. Each plugin bundles skills, connectors, and sub-agents into a single package, so you get a ready-to-go setup from your first conversation instead of configuring each piece yourself.

For a full reference on what each part of a plugin does in chat, Cowork, and Claude Code, see **[Plugins](https://claude.com/docs/plugins/overview)** in the Claude docs.

## Where you can use plugins

You can add and use plugins in chat on the web, the Chat tab in Claude Desktop, and Claude Cowork. Plugins you add are saved to your account, so they’re also available in Claude Code in your terminal when you sign in with the same account. The skills and commands bundled in a plugin work in all of these places. Hooks and sub-agents run in Cowork and Claude Code, not in chat, so they appear grayed out in chat.

Plugins can also bundle connectors, so the right services are set up for a workflow without you connecting each one. Claude connects to services like Google Drive, Gmail, Slack, DocuSign, and many more.

**Note:** In Cowork, connectors reach external services through Anthropic's cloud, not through your local network. A custom connector must point to a server that's reachable over the public internet from Anthropic's IP ranges. If your organization's servers are behind a firewall or on a private network, see **[Network requirements for custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp#h_b66e88c454)**.

### Use plugins in Claude Code

Plugins you've installed, and plugins your organization has distributed to you, sync to Claude Code when you sign in with your Claude account. This needs Claude Code v2.1.273 or later.

- Plugins sync once each time Claude Code starts.

- If you signed in on an older version, sync starts within a few hours, or right away if you run `/login` again.

- In Claude Code, a plugin runs in full on your computer, including its skills, sub-agents, hooks, and MCP servers.

- The sync is one-way. It reads from your Claude account and never changes anything in it.

- Plugins don't sync when Claude Code is signed in with an API key or runs on a cloud provider such as Amazon Bedrock.

To stop plugins from syncing, set `syncClaudeAiPlugins` to `false` in your Claude Code settings. Learn more about **[synced plugins](https://code.claude.com/docs/en/plugins-reference#synced-plugins)** in the Claude Code docs.

---

## Browse available plugins

Claude includes a growing library of plugins for common knowledge work—including sales, finance, legal, marketing, HR, engineering, design, operations, data analysis, and more. Each one comes pre-configured with the skills and connectors relevant to that function. Some plugins, like Salesforce in Claude, are built by partners and bundle a partner's own connectors and skills.

We also provide **Plugin Create**, a plugin that helps you build custom plugins from scratch.

For the full collection of Anthropic-built plugins, visit **[GitHub](https://github.com/anthropics/knowledge-work-plugins)**.

**Note:** Plugins may include local MCP servers that run on your computer with the same permissions as any other program you run. A plugin's local MCP server runs in Cowork and Claude Code, not in chat. Only install plugins from sources you trust. If your organization is on an Enterprise plan, your admin may have restricted which plugins you can install, or disabled local MCP servers entirely.

---

## Install a plugin

1. In Claude, open the **Customize** menu in the left sidebar. Customize brings your plugins, skills, and connectors together in one place.

2. Open the **Plugins** tab.

3. Open the **Discover** tab to see the available options.

4. Select the plugin you want, then click "Add."

In Cowork, open the "Cowork" tab first, then open **Customize**.

You can also upload a custom plugin file if you built one yourself. On Team and Enterprise plans, a colleague can share a plugin with you directly instead of sending you the file. See **[Use a plugin shared with you](https://support.claude.com/en/articles/13837440-use-plugins-in-claude#h_ef985546b4)** below. Plugins you add in Claude on the web or in Claude Desktop are saved to your account, not to your computer, so they follow you to chat, Cowork, and Claude Code.



If you're on the Enterprise plan and your organization has skill scanning turned on, plugins are checked for malicious content when they're installed or updated. A plugin with malicious content is blocked, and one that may carry risk shows a caution banner. Learn more about **[skill and plugin scanning](https://support.claude.com/en/articles/15927065)**.

---

## Use skills from plugins

Each plugin you add brings skills and commands you can use while working with Claude. Type "/" or click the "+" button to see the available skills from your plugins, in chat and in Cowork. In Cowork, you can also run a plugin's command by typing `/plugin-name:command`. Click any skill to see its details.



---

## Customize a plugin

In Cowork, you can tailor an installed plugin to better fit your workflow:

1. While viewing an installed plugin, click “Customize” in the upper right corner.

2. This opens a new Cowork task with a prompt asking Claude to customize the plugin you chose.

3. Click “Let's go” to start working with Claude to adjust the plugin's Skills and connectors to match how you work.

---

## Build your own plugin

Want to create something from scratch? The "Plugin Create" plugin walks you through the process, and you can start from any Anthropic-built template and modify it. For details on plugin structure and formatting, see the **[Plugins reference](https://code.claude.com/docs/en/plugins-reference)** in the Claude Code docs.

---

## Turn on plugin sharing for your organization

Owners and Primary Owners of Team and Enterprise organizations can turn on skill and plugin sharing for members of the organization. Plugin sharing uses the same settings and toggles as skill sharing.

To enable plugin sharing:

1. Navigate to **[Organization settings > Plugins & skills](https://claude.ai/admin-settings/skills)** and click the “Policy” tab**.**

2. To enable sharing between specific people, toggle on **Skill sharing**.

3. To enable sharing with groups, toggle on **Share with groups**. If you have custom roles, you also need to enable the **Share skills with groups** capability in the custom role.

To let users publish plugins to the organization library, use the **Publishing** setting on the same "Policy" tab. Learn more about **[letting users publish skills and plugins to your organization](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization#h_1abc45a27c)**.

---

## Share a plugin

After an Owner or Primary Owner turns on plugin sharing, you can share a plugin you uploaded or created in Customize with specific colleagues (Team and Enterprise plans) or with a group (Enterprise plans). The people you share with get your current version, and you can stop sharing at any time. Plugins you added from a marketplace can't be shared.

**Note:** If you don't see the option to share, check with your organization owner.

To share a plugin:

1. Navigate to **[Customize > Plugins](https://claude.ai/new#settings/customize-plugins)**.

2. Find the plugin you created.

3. Click the three-dot menu "..." next to it, then select "Share."

4. Choose who to share with:

  1. **Specific people:** Enter names or emails to share directly. Sharing creates a link that opens the item for anyone it's shared with. The plugin appears in the **Shared with you** section of each recipient's Plugins tab, grayed out until they enable it, and shows your name as the owner.

  2. **A group (Enterprise plans only):** Share with a group your organization has already set up. The plugin appears in every group member's Plugins tab under **Shared with you**, grayed out until they enable it. Requires the **Share with groups** toggle.

5. Click "Share."

The plugin appears in each recipient's **Shared with you** section, labeled with your name, and stays off until they turn it on. Shared plugins are view-only. Recipients can enable and use the plugin, but they can't edit the contents. If you update the plugin later, recipients automatically get the updated version at next use. You can remove someone's access at any time, and access is removed automatically if they leave the organization.

To copy a link to a shared plugin, click "Copy link" in the Share dialog. The link opens the plugin for people you've already shared it with; anyone else sees a message that it isn't available.

## Stop sharing a plugin

1. Click the "..." button next to the plugin, then select "Share."

2. Click the "x" next to the person or group you want to remove.

The plugin is removed from their list right away. Deleting a plugin removes it for everyone you shared it with, and anything shared with a member is removed automatically when they leave your organization.

## Publish a plugin to your organization

On Team and Enterprise plans, you can submit a plugin you uploaded or created in Customize to your organization's library, so anyone in your organization can install it. Sharing gives a plugin to specific people or groups, and you keep control of it. Publishing hands it to your organization.

To publish a plugin:

1. Navigate to **[Customize > Plugins](https://claude.ai/customize/plugins)**.

2. Open the plugin you want to publish.

3. Click "Publish to org."

4. If your organization requires review, choose how you'd like the plugin offered: Available to install, Installed by default, or Required. Add release notes for the reviewer if you'd like, then submit.

If your organization requires review, an owner (or someone with permission to review requests) checks the plugin before it's published. Your choice of how it's offered is a proposal. The reviewer sees it preselected and can change it, and they also choose who gets the plugin: everyone or specific groups. You can keep using and editing your copy while you wait, and you can withdraw the submission. The plugin shows its status: pending, changes requested (with the reviewer's note), or published. You'll get an email when it's approved. If your organization doesn't require review, the plugin is published to the library and available to everyone in your organization to install. If your organization has security scanning turned on, the plugin isn't listed for others until it passes the scan, which usually takes a few minutes.

Once published, the plugin is managed by your organization. To update it, publish again. The new version goes through the same review, and everyone who uses the plugin stays on the approved version until the update is approved.

**Note:** If you don't see "Publish to org," your organization may have publishing turned off, or the plugin may not be one you created. You can't publish plugins that were shared with you or that you installed from a marketplace or your organization's library. Check with your organization owner if it's your own plugin.

## Use a plugin shared with you

When a colleague shares a plugin with you, it appears in the **Shared with you** section of the **Plugins** tab in **Customize**. It's off until you turn it on. Once it's on, its skills work the same way as any other installed plugin.

You can't edit a plugin that's been shared with you. If you want to change how it works, ask the person who built it, or build your own version. If they stop sharing the plugin or delete it, it's removed from your list automatically.

**Note:** Review a plugin shared with you before turning it on, the same as you would for any plugin from outside Anthropic. Learn more about **[skill and plugin scanning](https://support.claude.com/en/articles/15927065-get-started-with-skill-and-plugin-scanning)**.

---

## Add or remove plugin marketplaces

Anthropic provides built-in marketplaces of plugins, including a Knowledge Work marketplace that's added by default. You can add other Anthropic-built marketplaces, like Financial Services or Legal, or add one from a Git repository.

To add a marketplace:

1. Open the **Customize** menu and go to the **Plugins** tab.

2. On the **Plugins** page, click "Add," then select "Add marketplace."

3. Choose how to add it:

  - **Browse Anthropic sources:** Pick from marketplaces curated by Anthropic, such as Knowledge Work, Life Sciences, Financial Services, and Legal. Click "Add" next to the one you want, then click "Done."

  - **Add from a repository:** Enter a repository URL, or owner/repo for GitHub. Repositories on github.com work, and so do public repositories on gitlab.com and bitbucket.org.

If your organization limits which marketplaces can be added, Claude refuses a repository your organization doesn’t allow. Ask an Owner which sources are permitted.

To remove a marketplace, including the default Knowledge Work marketplace:

1. Find the marketplace in the **Plugins** section.

2. Click the menu button in the right corner and select "Remove."

---

## Organization-managed plugins

If you're on a Team or Enterprise plan, an owner can distribute plugins across your organization through plugin marketplaces, or approve plugins that users publish to the organization library These are different from plugins a colleague shares with you, which show up under **Shared with you**. Organization-managed plugins work the same as any other plugin, with a couple of differences:

- You can't edit organization-managed plugins. This keeps shared tooling consistent across your team.

- Some plugins may be installed by default or required for you. You can turn off a plugin that was installed by default if you don't need it, but required plugins can't be turned off or removed. Required plugins can't be disabled in Claude Code either.

- Available organization plugins show up on the **Discover** tab, and you can add them yourself.

On Enterprise plans, your admin may customize which plugins are available to your group. This means the plugins you see in the catalog may differ from what colleagues in other groups see. Plugins assigned to your group appear in chat, Cowork, and Claude Code sessions signed in with the same Claude account.

For guidance on setting up and managing plugins organization-wide, see **[Manage plugins for your organization](https://support.claude.com/en/articles/13837433-)**.
---

SOURCE: https://support.claude.com/en/articles/14051822-notice-regarding-consumption-tax-jct-for-japanese-customers

# Notice regarding consumption tax \(JCT\) for Japanese customers

## Consumption tax

Effective April 1, 2026, Anthropic will be levying a separate consumption tax (JCT) of 10% on services provided to Japanese customers in accordance with Japanese consumption tax law. Anthropic has completed registration as a qualified invoice issuing business.

## Price impact

Starting April 1, 2026, 10% consumption tax will be added to all plan prices.

## Frequently asked questions

### Why is sales tax added?

Under Japan's Consumption Tax Act, digital service providers from overseas are required to tax Japanese customers. Anthropic has complied with this legal obligation and has completed registration as a qualified invoice issuing business. This allows corporate customers to claim input tax credits.

### I am a corporation. Can I collect consumption tax?

Yes. Corporate customers who are subject to consumption tax can receive input tax credits by using qualified invoices issued by Anthropic. Please contact your tax representative for details.

### What is Anthropic's Qualified Billing Business Registration Number?

The registration number is T7700150134388. You can check it on the National Tax Agency's "Qualified Invoice Issuer Publication Site."

### Will the billing currency change?

No. Your billing currency remains unchanged. The JCT amount will be shown in Japanese Yen (JPY) on your Tax Qualified Invoice.

### What if it is for personal use?

Individual customers cannot receive input tax credits. They will be responsible for the consumption tax. This is the same as other services in Japan.

### When will this be applied?

Starting April 1, 2026. Consumption tax will be applied to all invoices from that date onwards.

### Who should I contact for inquiries?

Please contact us using the details below depending on the nature of your inquiry.

| **Inquiry details**                    | **Contact**                                                                               |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Regarding Tax Qualified Invoices (TQI) | Our **[Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** |
| Consumption tax treatment              | Your company's tax officer or accountant                                                  |
---

SOURCE: https://support.claude.com/en/articles/14447276-configure-a-custom-opentelemetry-collector-for-office-agents

# Configure a custom OpenTelemetry collector for Office agents

You can route full audit telemetry from Office agents to your own OpenTelemetry (OTEL) collector. This gives your organization complete control over retention, encryption, and integration with your SIEM or observability platform.

This guide covers how to enable a custom collector, what data you'll receive, and the full span schema reference.

Custom OTEL collectors are available to Claude Enterprise organizations and to direct-provider deployments (Amazon Bedrock, Google Vertex AI, or a gateway).

## What you'll receive

When you configure a custom collector, Office agents send trace data covering every user turn. Each turn produces a tree of spans capturing the prompt, model calls, tool executions, file uploads, and context compaction events.

Your collector receives all span attributes, including those carrying user-generated content (prompt text, tool inputs and outputs, document URLs, and filenames). No attributes are redacted or filtered. Assistant response text is not included in the emitted span data. Your organization owns this data.

**Important:** Metrics aren't sent to custom collectors. The `office_agent.*` counter namespace routes to Anthropic only. However, every counter increment also appears as a span event on the active span, so the same signals are available in your traces.

Telemetry is sent via OTLP/HTTP to your endpoint at `{your_url}/v1/traces`. gRPC isn't supported because the add-in runs in an Office WebView.

---

## Enable a custom collector

Setup differs depending on how your organization authenticates with Claude.

**Important:** When a custom endpoint is configured, telemetry goes exclusively to your collector. Spans aren't dual-sent to Anthropic.

### Claude Enterprise (OAuth) organizations

An organization administrator sets the collector endpoint in the Claude.ai admin console under **[Organization settings > Office agents](https://claude.ai/admin-settings/office-agents)**. The setting applies organization-wide.

| **Setting**     | **Description**                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------- |
| `otlp_endpoint` | Base URL of your OTLP collector. The add-in appends /v1/traces. HTTPS strongly recommended.    |
| `otlp_headers`  | Optional authentication headers, formatted per the OpenTelemetry spec: key1=value1,key2=value2 |

The protocol must be HTTP-based OTLP. gRPC is rejected at configuration time.

### Direct provider deployments (Amazon Bedrock, Google Vertex AI, gateway)

For deployments that authenticate against your own model provider rather than Claude.ai, the collector endpoint is supplied through one of three configuration channels. All three use the same two keys.

**Recommended:** Use the **[claude-for-msft-365-install plugin](https://github.com/anthropics/financial-services/tree/main/claude-for-msft-365-install)** for Claude Code. It walks you through generating the manifest, registering Entra extension attributes, and standing up a bootstrap endpoint with `otlp_endpoint` and `otlp_headers` pre-wired. The three channels below are documented for reference and manual setup.

| **Key**         | **Format**              | **Description**                                                                                                       |
| --------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `otlp_endpoint` | HTTPS URL               | Base URL of your OTLP collector. The add-in strips any trailing slash and appends /v1/traces.                         |
| `otlp_headers`  | key1=value1,key2=value2 | Optional authentication headers. Same format as the OpenTelemetry OTEL\_EXPORTER\_OTLP\_HEADERS environment variable. |

If `otlp_endpoint` is unset or empty, no custom collector is configured and the add-in falls back to default behavior.

**Note:** These configuration channels apply to Microsoft Office deployments only. Google Workspace add-ins are configured separately.

**Channel 1: Manifest URL parameter**

Append the keys as query string parameters to the taskpane URL in your custom add-in manifest:

`https://<addin-host>/taskpane.html?otlp_endpoint=https://otel-collector.your-domain.com&otlp_headers=Authorization=Bearer%20<token>`

URL-encode the values. This applies the configuration to every user who installs the manifest.

**Channel 2: Azure Entra ID directory extension**

For per-user configuration, register the keys as Entra ID directory extension attributes and assign them via Microsoft Graph. The add-in reads them from the user's ID token using Nested App Authentication (NAA).

The claim names in the issued ID token follow Azure's directory extension format:

| **Claim**            | **Maps to**     |
| -------------------- | --------------- |
| `extn.otlp_endpoint` | `otlp_endpoint` |
| `extn.otlp_headers`  | `otlp_headers`  |

Set these per-user with a Graph PATCH against the user object. Azure encodes directory extension values as single-element arrays in the ID token; the add-in unwraps them automatically. This channel requires `entra_sso=1` in the manifest URL parameters to enable NAA token acquisition.

**Channel 3: Bootstrap endpoint response**

If your deployment uses a bootstrap endpoint (a JSON endpoint your organization hosts that the add-in calls at startup), include the keys in the response body:

```
{
  "otlp_endpoint": "https://otel-collector.your-domain.com",
  "otlp_headers": "Authorization=Bearer <token>"
}
```

The bootstrap endpoint URL itself is configured via `bootstrap_url` in either the manifest URL parameters or an Entra `extn.bootstrap_url` claim. If an Entra ID token was acquired, it is passed to the bootstrap endpoint as a Bearer authorization header so your endpoint can authenticate the user before returning per-user configuration.

**Precedence**

When multiple channels supply a value, later channels override earlier ones: manifest parameters are read first, then Entra claims, then the bootstrap response. The bootstrap response wins.

If you haven't already, the fastest path is the **[claude-for-msft-365-install plugin](https://github.com/anthropics/financial-services/tree/main/claude-for-msft-365-install)**.

---

## Deployment modes

Custom collector export is available on both deployment modes:

- Claude.ai Enterprise (OAuth): full audit trail including user identity (`user.email`, `user.account_uuid`, `organization.id`), MCP server metadata, and file upload records.

- Direct provider (Bedrock, Vertex AI, gateway): core audit trail (prompts, tool inputs and outputs, document URLs) but no user identity, no MCP metadata, and no file upload spans. User attribution requires correlating `session.id` against your own identity provider logs.

The core audit payload is identical in both modes. Direct provider deployments lack Claude.ai account context, so attributes derived from the Claude.ai user or organization profile are absent. See the `[claude.ai-only]` tags in the span schema below for the complete list.

## Surface and vendor labels

Every span includes two labels identifying which Office application and platform generated it. Use these as your primary dimensions for filtering and dashboards.

| **Label**       | **Values**                                                    |
| --------------- | ------------------------------------------------------------- |
| `agent.surface` | sheet (Excel), doc (Word), slide (PowerPoint), mail (Outlook) |
| `agent.vendor`  | m (Microsoft)                                                 |

---

## Span reference

Each user turn produces a parent/child tree of up to five span types. Attributes marked [content] carry user-generated data; these form your audit payload. Attributes marked [`claude.ai-only`] are populated only when the user signs in with a Claude account; they are absent on Bedrock, Vertex AI, and gateway deployments. Absent attributes are omitted from the span entirely (no key with a null value).

The `file.upload` span and all `mcp.*` attributes are also [`claude.ai-only`], since file upload and MCP server connections are Claude platform features.

For direct provider deployments, user identity should be correlated via `session.id` and `document.url`, joined against your identity provider's session logs.

### Resource attributes

These attributes appear on every span:

| **Attribute**     | **Description**           |
| ----------------- | ------------------------- |
| `service.name`    | Fixed value: office-agent |
| `service.version` | Fixed value: 1.0.0        |
| `git.sha`         | Build commit identifier   |

### agent.query (root span)

One span per user turn. This is the root of the span tree and carries session identity, document context, and MCP server status. SpanKind: INTERNAL.

| **Attribute**                                 | **Description**                                                    |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `agent.surface`                               | sheet \| doc \| slide \| mail                                      |
| `agent.vendor`                                | m                                                                  |
| `user.message [content]`                      | The user's prompt (first 4000 characters)                          |
| `session.id`                                  | Opaque session identifier                                          |
| `user.email [claude.ai-only]`                 | User's email address                                               |
| `user.bucket [claude.ai-only]`                | Deterministic hash bucket (SHA-256 of email, mod 30)               |
| `user.account_uuid [claude.ai-only]`          | Claude account UUID                                                |
| `document.url [content]`                      | URL of the open Office document                                    |
| `organization.id [claude.ai-only]`            | Claude organization UUID                                           |
| `org.rate_limit_tier [claude.ai-only]`        | Claude subscription tier                                           |
| `org.type [claude.ai-only]`                   | Claude organization type                                           |
| `agent.selected_model`                        | Model selected by the user for this session                        |
| `office.platform`                             | PC \| Mac \| OfficeOnline \| iOS \| Android \| Universal           |
| `office.version`                              | Office build number                                                |
| `mcp.configured_count [claude.ai-only]`       | Number of MCP servers configured                                   |
| `mcp.connected_count [claude.ai-only]`        | Number of MCP servers successfully connected                       |
| `mcp.failed_count [claude.ai-only]`           | Number of MCP servers that failed to connect                       |
| `mcp.fetch_status [claude.ai-only]`           | success \| error \| timeout \| no\_auth \| not\_attempted          |
| `mcp.fetch_duration_ms [claude.ai-only]`      | MCP registry fetch duration                                        |
| `mcp.fetch_http_status [claude.ai-only]`      | MCP registry fetch HTTP status code                                |
| `mcp.servers [content] [claude.ai-only]`      | Serialized MCP server details (names, tool counts, error messages) |
| `file.upload.count [claude.ai-only]`          | Number of files attached to this turn                              |
| `file.upload.total_bytes [claude.ai-only]`    | Total bytes uploaded                                               |
| `file.upload.image_count [claude.ai-only]`    | Number of image attachments                                        |
| `file.upload.document_count [claude.ai-only]` | Number of document attachments                                     |
| `file.upload.other_count [claude.ai-only]`    | Number of other attachments                                        |
| `error.name`                                  | Exception class name (present on failure)                          |
| `agent.query_phase`                           | Phase at which the query failed (present on failure)               |

### agent.stream

One span per API call to Claude, as a child of the query span. SpanKind: CLIENT.

| **Attribute**           | **Description**                                                 |
| ----------------------- | --------------------------------------------------------------- |
| `model`                 | Model ID used for this call                                     |
| `max_tokens`            | Maximum output tokens requested                                 |
| `agent.message_count`   | Number of messages in the conversation at stream start          |
| `input_tokens`          | Input tokens billed (from API response)                         |
| `output_tokens`         | Output tokens billed (from API response)                        |
| `cache_read_tokens`     | Tokens served from prompt cache                                 |
| `cache_creation_tokens` | Tokens written to prompt cache                                  |
| `stop_reason`           | end\_turn \| tool\_use \| max\_tokens \| etc.                   |
| `request_id`            | Anthropic API request-id header, usable for support correlation |

**Note on prompt caching:** The add-in requests prompt caching unconditionally. The `cache_read_tokens` and `cache_creation_tokens` attributes are set from the provider's API response and are omitted when the response doesn't include them. Prompt caching is available for Claude Platform; as of this writing, Amazon Bedrock and Google Vertex AI don't yet return these fields through the client the add-in uses. When support lands on your provider, these attributes will begin appearing automatically.

### agent.tool_execution

One span per tool call, as a child of the stream span. SpanKind: INTERNAL. This is the primary record of what actions the model took against the document.

| **Attribute**           | **Description**                                                                 |
| ----------------------- | ------------------------------------------------------------------------------- |
| `tool_name`             | Tool identifier (e.g. get\_cell\_ranges, execute\_office\_js, edit\_slide\_xml) |
| `tool.id`               | Unique ID of this tool invocation                                               |
| `tool.caller`           | server \| client                                                                |
| `tool.owner`            | first\_party \| mcp \| server                                                   |
| `tool.read_write`       | read \| write \| read\_write                                                    |
| `tool.accept_decision`  | manual \| auto\_accept \| deferred                                              |
| `tool.input [content]`  | Serialized tool input (first 4000 characters)                                   |
| `tool.success`          | Boolean                                                                         |
| `tool.output [content]` | Serialized tool output (first 4000 characters)                                  |
| `tool.output_chars`     | Full output length in characters (use to detect truncation)                     |
| `tool.error_type`       | Error classification (present on failure)                                       |
| `sheet.cells_read`      | Cells read (sheet surface only)                                                 |
| `sheet.cells_written`   | Cells written (sheet surface only)                                              |
| `sheet.cells_copied`    | Cells copied (sheet surface only)                                               |

**Note:** The `tool.accept_decision` attribute records how the permission decision was made: `manual` (the user approved this specific action), `auto_accept` (the user had previously granted standing approval), or `deferred` (the action was queued for later review). Use this to audit approval patterns across your organization.

### agent.compaction

One span per conversation auto-summarization, fired when context approaches the window limit. SpanKind: CLIENT.

| **Attribute**             | **Description**                  |
| ------------------------- | -------------------------------- |
| `compaction.pre_tokens`   | Token count before summarization |
| `compaction.post_tokens`  | Token count after summarization  |
| `compaction.tokens_saved` | Delta                            |
| `compaction.success`      | Boolean                          |
| `compaction.trigger`      | Currently always reactive        |

This span also carries `agent.surface`, `agent.vendor`, `session.id`, `user.email [claude.ai-only]`, `user.bucket [claude.ai-only]`, `office.platform`, and `office.version`, duplicated from the root span so you can query compaction events independently.

### file.upload [claude.ai-only]

One span per individual file upload, as a child of the query span. SpanKind: CLIENT. This span type only appears when users sign in with a Claude.ai account. File upload isn't available on direct provider deployments.

| **Attribute**                    | **Description**                |
| -------------------------------- | ------------------------------ |
| `file.upload.filename [content]` | Original filename              |
| `file.upload.size_bytes`         | File size                      |
| `file.upload.mime_type`          | MIME type                      |
| `file.upload.file_id`            | Anthropic Files API identifier |
| `file.upload.success`            | Boolean                        |

---

## Span events

Span events are timestamped markers attached to the spans above. They capture lifecycle transitions and counter-equivalent signals.

- `agent.query`: exception {exception.type}; file_upload {file_id, mime_type, content_category}

- `agent.stream`: first_token; stream_complete; stream_error {exception.type}

- `agent.tool_execution`: tool_init; tool_run; tool_result; tool_error {error_type}

- `agent.compaction`: compaction_start; compaction_complete; compaction_error {exception.type}

- `file.upload`: exception {exception.type}

Every internal product counter also records a span event with the same name on the currently active span, providing the equivalent of the metrics stream within your trace data. The `office_agent.token.usage` event is emitted on each `agent.stream` span, once per non-zero token type, with attributes {token_usage.type: input | output | cacheRead | cacheCreation, token_usage.model, token_usage.token_count}. This mirrors the `*.token.usage` counter shape emitted by other Anthropic products, so a single collector can aggregate token cost across products by grouping on `service.name`.

---

## Surface-specific behavior

The telemetry schema is consistent across all surfaces. These are the differences:

- Sheets (Excel): `agent.tool_execution` spans include `sheet.cells_read`, `sheet.cells_written`, and `sheet.cells_copied` attributes. `office_agent.cell_edit_collision_total` span events appear when a user is mid-cell-edit while a tool tries to write.

- Documents (Word): document-edit funnel events track the edit lifecycle: `office_agent.doc_edit_received_total`, `office_agent.doc_edit_parsed_total`, `office_agent.doc_edit_applied_total`, `office_agent.doc_proposed_edit_reviewed_total`. No `sheet.cells_*` attributes.

- Slides (PowerPoint): no surface-specific attributes or events beyond the common schema.

- Mail (Outlook): no surface-specific attributes or events beyond the common schema.

---

## Reconstructing a user session

### Claude.ai deployments

- Filter spans by `user.email` (or `user.account_uuid`) and `session.id`.

- Order `agent.query` spans by start timestamp; each is one user turn.

- For each turn, `user.message` is the prompt and `document.url` is the file being worked on.

- Child `agent.tool_execution` spans, ordered by timestamp, are the actions taken: `tool.input` is what was attempted, `tool.output` is the result, `tool.accept_decision` records whether the user explicitly approved.

### Direct provider deployments

The add-in has no Claude.ai user identity in this mode, so spans carry no `user.email` or `user.account_uuid`. To attribute activity to a user:

- Filter spans by `session.id` to isolate one continuous add-in session.

- Use `document.url` to identify the file being worked on.

- Correlate the session against your identity provider's logs: Entra sign-in events, gateway access logs, or your bootstrap endpoint's request log (which receives the user's Entra ID token as a Bearer header).

- Once a session is attributed to a user, the per-turn reconstruction is identical: agent.query spans ordered by timestamp, with `user.message`, `tool.input`, `tool.output`, and `tool.accept_decision` providing the audit trail.

This produces a complete, ordered transcript of the interaction in both deployment modes.
---

SOURCE: https://support.claude.com/en/articles/14553240-give-claude-context-claude-md-and-better-prompts

# Give Claude context: CLAUDE.md and better prompts

Claude Code works well out of the box, but it becomes noticeably more effective once it knows your project's conventions and once you adopt a few prompting habits. This guide covers both.

---

## Part 1 — CLAUDE.md: your project's memory

### What it is

`CLAUDE.md` is a plain markdown file that Claude automatically reads at the start of **every** session in that directory. Think of it as the briefing you would give a capable new teammate on their first morning: how the team does things, what to avoid, and where the important pieces live.

You do not need to reference it in prompts or attach it manually. If the file exists, Claude has already read it.

### Where it lives

Claude looks in a few places and merges what it finds, from broad to specific:

| **Location**            | **Scope**                                                                                            | **Good for**                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `~/.claude/CLAUDE.md`   | Every project on your machine                                                                        | Personal preferences (for example, "I use pnpm, not npm" or "always suggest tests"). |
| `<repo-root>/CLAUDE.md` | This project                                                                                         | Architecture, conventions, and commands. **This is the main one.**                   |
| `<subdir>/CLAUDE.md`    | That subdirectory (loaded on demand when Claude reads files in that directory, not at session start) | Module-specific rules (for example, different conventions in `frontend/` vs `api/`). |

Most teams only need the project-root file. Commit it to git so the whole team benefits.

### How it's loaded (and what it costs)

The files at and above your working directory are read at session start and delivered to Claude as a user message immediately after the system prompt (not embedded inside the system prompt itself). Subdirectory `CLAUDE.md` files are loaded on demand later, when Claude reads files in that subdirectory. There is no summarization or truncation, and it is not re-read from disk on each turn. If you edit the file mid-session, the change is picked up the next time you run `/compact` or open it via `/memory`; otherwise it takes effect on your next session.

For Claude for Enterprise customers, the cost picture is better than "loaded on every request" might suggest. Claude Code applies Anthropic's prompt caching to `CLAUDE.md`. The first request in a session pays the full input-token price for the file; subsequent requests within roughly five minutes of each other hit the cache and are billed at the much lower cache-read rate. The cache is content-addressed, so any change to `CLAUDE.md` invalidates it and the next request pays full price again.

In practice this means a sizeable `CLAUDE.md` costs full tokens once per session, plus once after any idle gap long enough for the cache to expire, rather than once per message. It is still worth keeping the file lean for context-window space and signal-to-noise, but you do not need to ration lines purely to control per-message spend. In the Enterprise usage dashboard, the file's footprint will show up almost entirely as cache-read tokens rather than standard input tokens.

### Getting started: run `/init`

In any project, type `/init`. Claude will explore the codebase and draft a `CLAUDE.md` for you, covering build commands, test commands, a structure overview, and any conventions it detects. Review the draft, remove anything inaccurate, and commit it. This takes about five minutes and pays off permanently.

### What actually belongs in it

Aim for a file that is short and signal-dense — under roughly 200 lines. Every line is loaded into context on every request, so each one should be worth its cost.

**Worth including:**

- **Commands** — how to build, test, lint, and run locally. Claude will execute these, so accuracy matters.

- **Conventions** — naming, error handling, file layout, and "we use X, not Y" decisions.

- **Architecture in three sentences** — what the major pieces are and how they communicate.

- **Hard constraints** — for example, "never write to the production database from tests," "all API routes need auth middleware," or "do not edit `generated/`."

- **Known gotchas** — the issues every new engineer trips on.

**Not worth including:**

- Full API documentation (Claude can read the code directly).

- Changelogs or history.

- Anything that is already obvious from the file tree.

- Aspirational rules the team does not actually follow.

### How often to update it

Treat it like a living onboarding doc, not a spec.

- **After `/init`** — review once to clean up the generated draft.

- **When Claude gets something wrong twice** — that is the signal a rule is missing. Add one line to address it.

- **When conventions change** — for example, a new framework, test runner, or set of lint rules.

- **Quarterly skim** — delete anything stale, since outdated instructions are worse than none.

You can also add to it mid-session: open `/memory` to edit the file directly, or just ask Claude to "remember" a rule and it will append it to the right `CLAUDE.md` for you.

---

## Part 2 — Prompting habits that pay off in Claude Code

These are not generic prompt-engineering tips; they are the habits that matter most specifically when Claude is reading and editing a real codebase.

### 1. State the outcome, not the steps

Claude can explore the codebase itself. Tell it *what* you want and *why*, and let it figure out *where*.

❌ "Open `userService.ts`, find the `validate` function, add a null check on line 42."

✅ "Users with no email are crashing the validation step. Make it handle that gracefully and add a test."

### 2. Give it the error, verbatim

Paste the full stack trace rather than summarizing it. The exact filename, line number, and message are what allow Claude to find the right location quickly.

### 3. Scope big tasks with Plan Mode first

For anything touching more than a couple of files, press **Shift+Tab** twice to cycle into plan mode (the first press enters acceptEdits) and ask:

*"Plan how you'd add rate limiting to the public API. Don't change anything yet."*

Review the plan, adjust it in conversation, then switch modes and say "do step 1." This catches misunderstandings before they turn into a twelve-file diff.

### 4. Point at files when you already know them

Claude can search the codebase on its own, but if you already know the relevant file, say so — it is faster and uses fewer tokens. Use `@` to reference paths, for example `@src/auth/login.ts`.

### 5. Say what "done" looks like

Examples include "tests pass," "matches the style of the other handlers," or "no new dependencies." Stating acceptance criteria up front is more efficient than several rounds of revision.

### 6. One task per conversation; `/clear` between them

Long sessions accumulate noise. When you switch from "fix the login bug" to "refactor the billing module," run `/clear` and start fresh. Your `CLAUDE.md` carries the durable context forward, so the chat history does not need to.

### 7. Correct it like a colleague, not a search engine

If the first answer is off, you do not need to rephrase the whole request. Simply say what is wrong — for example, *"That changes the public API; keep the signature the same."* Claude will keep everything else and adjust only that point.

---

## Quick reference

| **Want to…**                          | **Do this**                                          |
| ------------------------------------- | ---------------------------------------------------- |
| Generate a starting `CLAUDE.md`       | `/init`                                              |
| See what memory Claude is using       | `/memory`                                            |
| Add a rule mid-session                | Open `/memory`, or ask Claude to "remember" the rule |
| Start fresh but keep project memory   | `/clear`                                             |
| Reference a specific file in a prompt | `@path/to/file`                                      |
---

SOURCE: https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design

# Set up your design system in Claude Design

A design system captures your colors, typography, components, and layout patterns, so Claude applies them to every new design and deck. Claude extracts them from the assets you provide, like codebases, slide decks, or other design references.

Design systems are available in beta on Pro, Max, Ultra, Team, and Enterprise plans. They're on by default on Pro, Max, Ultra, and Team plans. On Enterprise plans, they're off until an owner turns on **Design systems** in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. Standalone Claude Design at claude.ai/design has its own separate setting.

This guide is for the designer or brand owner who will set up the design system. On Team and Enterprise plans, you only need to do this once, and everyone's work picks it up after that.

## Before you start

- On Team and Enterprise plans, **Design systems** needs to be on for your organization, and an owner may limit who can publish or set the default.

- You’ll need at least one of the following as source material:

  - A codebase with your design system or component library

  - A slide deck or document that reflects your visual identity

  - Brand guideline assets (logos, color palettes, typography specs)

---

## Create a design system

### From a chat

Ask Claude to build a design system from your connected apps, uploaded files, Figma files, decks, logos, and fonts. This works best for brand design systems with fonts, colors, and guidelines.

### From Claude Code

If your design system already exists as React components, run /design-sync in Claude Code. It reads your tokens and components directly, and works best for product design systems in code.

### Bring over a design system from claude.ai/design

1. Open the "Design" tab at the bottom of the sidebar.

2. Click "Move team design systems" in the banner.

Each design system becomes an artifact Claude can use in any chat, including in Claude Code. Design systems may need some cleanup after you move them, so each one shows a banner where you can click "Let Claude clean it up," and Claude tidies its guide, tokens, and components. If your organization has a retention period that covers artifacts, a design system you moved can be permanently deleted if nobody opens it for that period. Opening a design or deck that uses the design system doesn't count as opening it.

## Manage your design systems

Manage your design systems in Settings > Capabilities by selecting Manage next to Design systems. If Design systems isn't there, go to Settings > Design systems. On Enterprise plans, admins can reserve publishing, setting the organization default, and deleting design systems for specific users. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.

---

## Use a design system with a keyboard

To get into and out of the artifact panel, see **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**. That article also explains what focus means, what to do on a Mac laptop or in Safari, and how shortcuts are written.

A design system opens as a list of sections beside the section you're reading. Return on a section in the list moves into it, Cmd+F6 (Ctrl+F6 on Windows) moves between the list and the section, and Cmd+Z (Ctrl+Z on Windows) undoes a change when you're not in a text box.

**Note:** Live component previews in a design system can't be reached with Tab, so they can't be operated from the keyboard. Each component's name and notes can be read.

---

## Set up a design system at claude.ai/design

These steps use standalone Claude Design.

### Create or switch to your organization

1. Open **[Claude Design](https://claude.ai/design)**.

2. In the lower left corner of the project picker, click the current organization name.

3. Select your organization, or create a new one.

4. Complete the onboarding flow you're redirected to.

### Upload your brand and product assets

During onboarding, or afterward from your organization settings, upload the assets that define your brand and product. Claude analyzes them and extracts a reusable design system.

- **Codebases:** If your design system lives in code, like a React component library, link or upload the repository. Claude reads the components and styles.

- **Prototypes:** Screenshots, web flows, and existing design files.

- **Slide decks or documents:** Even a well-designed PowerPoint or PDF that reflects your brand can work. Claude extracts colors, layout patterns, and typographic choices.

- **Individual assets:** Logos, color palette files, typography specimens.

You only need one source to get started, but more sources give Claude more to work with.

### Review the generated design system

After uploading, Claude generates a design system for your organization. This typically includes:

- **Color palette:** Primary, secondary, and accent colors extracted from your assets.

- **Typography:** Font families, sizes, and weights.

- **Components:** Buttons, cards, navigation elements, and other reusable UI patterns.

- **Layout patterns:** Spacing, grid systems, and page structures.

To validate it, create a test project and check whether the output matches your brand. Try prompts like:

- "Create a landing page for [your product]."

- "Design a dashboard showing [relevant metrics]."

- "Make a one-pager about [a topic your team commonly presents on]."

### Make it available to your team

When you're happy with the design system, turn on the "Published" toggle. After publishing, projects created from the Claude Design home screen in your organization use your design system instead of the default.

## Update your design system

When your design system changes, you can update it within Claude Design. From your Claude Design organization settings, click the “Open” button next to the design system you want to edit. Click the “Remix” button in the upper right corner to open the chat interface on the left side of the window. From here, you can work with Claude to change your design system.

---

## Tips for best results

- **Include real examples, not just specs.** A finished landing page or marketing site tells Claude more about your brand’s feel than a color palette alone.

- **Iterate.** If the first extraction doesn’t capture your brand well, try uploading additional or different assets.
---

SOURCE: https://support.claude.com/en/articles/14604416-get-started-with-claude-design

# Get started with Claude Design

**[Claude Design](https://claude.com/product/design)** lets you create designs, interactive prototypes, one-pagers, and other visual work by chatting with Claude. It's one of the templates you can start an artifact from, so you can use it in any chat, in Claude Code, and from the **Artifacts** tab, with on-canvas editing and your design system included. This guide walks you through creating your first design, iterating on it, and getting the most out of it. Learn more about **[what artifacts are and how to use them](https://support.claude.com/en/articles/9487310)**.

Claude Design is available on Free, Pro, Max, Ultra, Team, and Enterprise plans, and it's on by default. On Enterprise plans, it turns on by default on October 15, 2026, and owners can turn it on before then in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. The standalone version at claude.ai/design closes on December 14, 2026. Learn more in **[Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474)**.

This guide assumes your organization’s design system has already been set up, so everything you create will automatically use your brand’s colors, typography, and component patterns. If you’re a design lead who needs to set up or modify the design system itself, see **[Set up your design system in Claude Design](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)**.

**[Create an artifact with Claude](https://claude.ai/artifacts)**

## Where you can use Claude Design

- **In a conversation:** Ask Claude for a design, like "Make a one-pager from this proposal" or "Mock up the onboarding flow we just discussed." Claude builds it beside your conversation, and you refine it there. You can also select **Output** > **Design** in the message box.

- **In the Artifacts tab:** Go to the **Artifacts** tab and pick a Design template.

- **In Claude Code:** Ask Claude to turn your idea into a design, or use /design to create, edit, and sync designs, on desktop or in the terminal.

- **In the Claude app for iOS and Android:** Ask for a design in any conversation and check back later for the result, then view it full screen in the **Artifacts** tab. You can also edit a design. To change sharing settings, use Claude on web or desktop.

- **At claude.ai/design:** The standalone version keeps working until it closes on December 14, 2026. Your existing projects stay there until then, and moving them to Claude is rolling out gradually to paid plans. Move your design systems to Claude before it closes. Learn more in **[Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474)**.

---

## How Claude Design works

Claude Design pairs a conversation with a canvas. You describe what you want, and Claude generates a working design on the canvas beside the conversation. From there, you iterate—refining through conversation, inline comments, and directly on the canvas until it’s right.

The typical flow is:

1. Start a design from a conversation or the "Artifacts" tab.

2. Attach or import the design system you want Claude to build with.

3. Add any relevant context (screenshots, a codebase).

4. Describe what you want to build.

5. Review what Claude generates on the canvas.

6. Refine through chat, edit directly on the canvas, or leave inline comments.

7. Export or share when you’re happy with the result.

### Move between Claude Design and Claude Code

You can move between working in Claude Design and Claude Code while keeping your work synced. Use /design-sync to pull in your design system, so everything you build in Claude Design starts from your existing components. When a design is ready to become software, you can hand it off to Claude Code, which continues from your existing work instead of starting over from a screenshot.

From Claude Code, use /design to import a design into your codebase, export your code as a live prototype, or let Claude build the whole thing from start to finish.

---

## Create a new project

When you create a project, it automatically inherits your organization’s design system. You don’t need to upload brand assets or configure anything—your brand colors, fonts, and components are already in place.

### Attach or import your design system

Bring in one or several design systems from a GitHub repo, design files, raw uploads, or your local codebase using the /design-sync command in Claude Code. Claude builds with your real design system components, checks its own output against your design system, and makes corrections before you see them.

On Enterprise plans, admins can reserve publishing, setting the default, and deleting design systems for specific users. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.

### Bring over a design system from claude.ai/design

Design systems you made in the standalone version at claude.ai/design can move over, so Claude can use them in any chat, including in Claude Code. Move them before the standalone version closes on December 14, 2026. Learn more in **[Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474)**.

### Add context to your project

The more context you give Claude, the better your output will be. You can attach reference material at any point during a project.

- **Screenshots, images, or existing assets:** Upload screenshots of existing designs, competitor products, wireframes, or visual inspiration. You can also attach an existing slide deck or document with a design style you want to replicate. Useful for “make it look like this” requests.

- **Codebases and existing design files:** Link a code repository so Claude understands your existing components, architecture, and styling patterns. This makes prototypes more production-ready from the start. Import also supports multiple ways to upload existing product design work.

### Write effective prompts

You don’t need to be a designer to get great results. Be specific about what you’re building, who it’s for, and what matters most.

A good prompt includes the **goal** (what you’re building), the **layout** (how things should be arranged), the **content** (what information to display), and the **audience** (who will use it). Claude will also ask clarifying questions if it needs more information.

Here are some examples of prompts that work well:

- “Create a dashboard showing monthly revenue with filters for region and product line.”

- “Design a mobile app onboarding flow with 4 screens that walks users through our core features.”

- “Build a landing page for our new API product with a hero section, code examples, and pricing.”

- “Create a form for collecting customer feedback with conditional questions based on category.”

- “Design an internal tool for our ops team to review and approve content submissions.”

---

## Refine your design

The first generation is a starting point. The real value comes from iterating.

### Using chat

Chat is best for broad changes that affect the overall design:

- “Make the color scheme darker and more minimal.”

- “Rearrange the dashboard so metrics are in the top row and the chart is below.”

- “Add a settings panel on the right side.”

- “Show me 2–3 alternative layouts for this page.”

You can also ask Claude to explain its design decisions, suggest improvements, or review the design for accessibility.

### Using inline comments

Inline comments let you click directly on a specific part of the canvas and request a targeted change. This is faster than describing the location in chat.

Examples of good inline comments:

- “Make this button padding larger.”

- “Change this to a dropdown instead of radio buttons.”

- “Use the primary brand color here.”

- “Make this section collapsible.”

**Note:** If your comments aren’t being picked up, paste the feedback directly into the chat instead. This is a known workaround for an intermittent issue where comments can disappear before Claude reads them.

### Edit directly on the canvas

Use rich layout controls for quick visual and aesthetic shifts, specifically to drag, resize, and align elements directly.

### When to use chat vs. comments vs. edit directly

Use **comments** for targeted, component-level changes (“fix this button,” “adjust this spacing”). Use **chat** for structural changes, new sections, or anything that requires explanation or context. **Edit directly** for quick visual and aesthetic changes.

---

## Use Claude Design with a keyboard

To get into and out of the artifact panel, and to comment from the panel's header, see **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**. That article also explains what focus means, what to do on a Mac laptop or in Safari, and how the tables show keys.

A design is a canvas of artboards. Each artboard holds layers, such as text, shapes, and images, and a layer can hold other layers inside it.

### Move between the editor's areas

Press F6 to move to the next area and Shift+F6 to move to the previous one. Cmd+F6 (Ctrl+F6 on Windows) works in place of F6, with or without Shift. The areas are the top bar, the canvas, and the properties panel. When something is selected and the properties panel is closed, F6 also stops at the toolbar that floats over the selection.

**Note:** Finish editing text before you press F6. Press Escape or Tab to end the edit first. F6 moves you out of a text edit without ending it.

### Work inside an artboard

Press Tab until you reach an artboard's title. Its name includes its position, such as artboard 1 of 7. From the title, Space selects the artboard, and Return goes inside it, to its layers. Once inside:

- Tab and Shift+Tab move between layers. Home and End move to the first and last layer.

- Return on a layer that holds other layers moves inside it. On a text layer, Return starts editing.

- Shift+Return goes up one level.

- Escape leaves the artboard, and the artboard stays selected. Escape again clears the selection.

When you're editing a text layer, press Escape or Tab when you're done. As you move, the editor tells screen readers what's selected and its position, such as 1 of 5.

### Move, duplicate, and delete

To move an artboard, select it (Space on its title) and press the arrow keys. It moves one pixel at a time, or 10 with Shift. Inside an artboard, the arrow keys do something else: with or without Shift, they move you to the next or previous layer and never move the layer itself. To move the layer you're on, hold Option (Alt on Windows) and press an arrow key. A freely placed layer moves one pixel, or 10 with Shift. A layer that's part of a row, column, or grid swaps places with its neighbor instead: Up or Left moves it earlier, and Down or Right moves it later. The editor sends a short confirmation of the move to screen readers.

With an artboard or layer selected, press Cmd+D (Ctrl+D on Windows) to duplicate it, and Delete or Backspace to delete it. Press Cmd+Z (Ctrl+Z on Windows) to undo. The editor sends a short confirmation of each of these to screen readers.

### Use the toolbar over a selection

The toolbar that floats over a selection is there only while the properties panel is closed, and F6 reaches it. In it, the arrow keys move between its controls, Home and End move to the first and last, and Escape goes back to the canvas with your selection kept. You can also reach each control with Tab.

### Use the properties panel and the list of layers

Cmd+\ (Ctrl+\ on Windows) opens the properties panel and moves focus into it. Pressing it again closes the panel, and focus returns to the "Properties" button in the top bar. Color, font, and other pop-ups in the panel take focus when they open, and Escape closes them. When you choose a text color, the color picker tells you whether its contrast against the background is good or poor.

In the properties panel's list of layers: the Up arrow and Down arrow keys move between rows, the Right arrow key expands a row and then moves inside it, the Left arrow key collapses it and then moves out, Return or Space selects that layer on the canvas, and Return again on a text layer edits it.

**Warning:** In the list of layers, Delete, Backspace, and Cmd+X (Ctrl+X on Windows) act on whatever is selected on the canvas, which might not be the row you moved to. Press Return on the row first.

### Claude Design keyboard shortcuts

| **Action**                                               | **Mac**                           | **Windows**                       |
| -------------------------------------------------------- | --------------------------------- | --------------------------------- |
| Next area                                                | F6 or Cmd+F6                      | F6 or Ctrl+F6                     |
| Previous area                                            | Shift+F6 or Cmd+Shift+F6          | Shift+F6 or Ctrl+Shift+F6         |
| Move to an artboard's title                              | Tab                               | Tab                               |
| Select the artboard (on its title)                       | Space                             | Space                             |
| Go into the artboard, move inside a layer, or edit text  | Return                            | Enter                             |
| Next layer, previous layer (inside an artboard)          | Tab, Shift+Tab, or the arrow keys | Tab, Shift+Tab, or the arrow keys |
| First layer, last layer                                  | Home, End                         | Home, End                         |
| Up one level (inside an artboard)                        | Shift+Return                      | Shift+Enter                       |
| Leave the artboard                                       | Escape                            | Escape                            |
| Move the selected artboard (on its title)                | Arrow keys (Shift for 10 pixels)  | Arrow keys (Shift for 10 pixels)  |
| Move or reorder the layer you're on (inside an artboard) | Option+arrow keys                 | Alt+arrow keys                    |
| Duplicate                                                | Cmd+D                             | Ctrl+D                            |
| Delete                                                   | Delete or Backspace               | Delete or Backspace               |
| Copy, paste                                              | Cmd+C, Cmd+V                      | Ctrl+C, Ctrl+V                    |
| Cut (a layer)                                            | Cmd+X                             | Ctrl+X                            |
| Group, ungroup (layers)                                  | Cmd+G, Cmd+Shift+G                | Ctrl+G, Ctrl+Shift+G              |
| Flip horizontally, flip vertically                       | Shift+H, Shift+V                  | Shift+H, Shift+V                  |
| Select all                                               | Cmd+A                             | Ctrl+A                            |
| Undo, redo                                               | Cmd+Z, Cmd+Shift+Z                | Ctrl+Z, Ctrl+Shift+Z              |
| Open or close the properties panel                       | Cmd+\                             | Ctrl+\                            |
| Zoom in, zoom out, fit to the window                     | Cmd+Plus, Cmd+Minus, Cmd+0        | Ctrl+Plus, Ctrl+Minus, Ctrl+0     |
| Show or hide layout guides                               | Shift+G                           | Shift+G                           |

---

## Manage versions and revisions

If you want to explore a different direction without losing your current work, tell Claude: “Save what we have and try a completely different approach.” Claude will save your current project and confirm where it’s saved, so you can reference earlier iterations in the conversation easily.

---

## Export and share

Once your design is ready, you can share it with colleagues or export it for use elsewhere. The right format depends on your use case—whether you’re getting stakeholder feedback, handing off to engineering, or presenting to a group.

Use the “Export” button in the upper right corner when viewing your project to choose from the following export formats.

- Download as .zip

- Export as PDF

- Export as PPTX

- Export to Google Slides

- Export as standalone HTML

- Send to the tools you already use: Adobe Experience Manager, Adobe for Creativity, Adobe Journey Optimizer, Base44, Canva, Gamma, HubSpot, Hyperframes, Lovable, Miro, Netlify, Replit, v0, Vercel, and Wix

- Handoff to Claude Code

  - Send to local coding agent

  - Send to Claude Code Web

Designs start private to you. To share one, click "Share" and choose who can open it and what they can do. People you share a design with can view, comment on, or edit it. Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

---

## Usage and pricing

Claude Design counts toward the same usage limits as the rest of Claude. Design activity draws from the same pool as the rest of your work with Claude, including Claude Code, so there's no separate Claude Design allowance to track. Complex projects with large codebases or many iterations consume more usage.

If you reach your usage limits, Claude Design is unavailable until your limits reset. If you've enabled usage credits, you can keep working after reaching your included limits. Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**.

**Note:** Claude Design previously had its own weekly allowance, separate from your other usage limits. All Claude Design activity now counts toward your plan's shared limits.

---

## Tips for best results

- **Import a complete design system.** Import a complete design system that includes your styles, fonts, and components.

- **Start simple, then layer in complexity.** Begin with the core layout and content, then add interactions, edge cases, and polish. Claude responds well to incremental requests.

- **Be specific in your feedback.** “This doesn’t look right” is hard to act on. “Tighten the spacing between form fields to 8px” gives Claude exactly what it needs.

- **Reference your design system.** If you know a component exists in your brand’s system, mention it by name: “Use the Primary Button component” or “Apply the Card layout pattern.”

- **Think about responsiveness early.** Mention whether your design needs to work on mobile, tablet, and desktop, or just one of those.

- **Ask for variations.** If you’re unsure about a direction, ask Claude to show you 2–3 options. Comparing alternatives is much faster than guessing.

- **Ask Claude for feedback.** Claude can review your design for accessibility, contrast ratios, information hierarchy, and general usability. Treat it as a design collaborator, not just a generator.

---

## Known limitations

A few things to be aware of:

- **Comment persistence:** Inline comments occasionally don't appear on the page, but you can still see them by opening the comments view.

- **Large codebases:** Consider linking very large repositories from Claude Code to avoid lag or browser issues. To sync a design system, use /design-sync from Claude Code.

- **Chat errors:** If you hit a "chat upstream error," try starting a new chat tab within the same project.

- **Mobile:** It's not possible to change sharing settings on the Claude app for iOS and Android, so you'll need to use Claude on web or desktop for this.

- **Multi-person editing:** Two or more people editing a design project at the same time is still basic and may not work reliably.

- **Design system import:** Design system import is only as good as its source. A messy codebase or an incomplete file will show up in the output.

- **Version history:** Claude Design doesn't have version history yet.

- **Deleting from the list of layers:** In the properties panel's list of layers, Delete, Backspace, and cut act on what's selected on the canvas, not the row you moved to. Press Return on the row first.

- **Adding to a design with a keyboard:** Placing a new text layer, artboard, shape, or note on the canvas needs a mouse or trackpad. Ask Claude to add it.
---

SOURCE: https://support.claude.com/en/articles/14730684-how-claude-suggests-connected-apps

# How Claude suggests connected apps

When you connect an app like Spotify or Instacart to Claude, you don’t have to ask for it by name every time. Claude can bring up a connected app on its own when it fits what you’re doing. This article covers when that happens, how Claude picks between apps, and how you stay in control.

Connected apps are available on Claude, Claude Desktop, and Claude for iOS/Android. Installing an app on mobile is currently in beta.

---

## When Claude suggests an app

Claude pays attention to what you’re asking about in the conversation. When a connected app matches that context, Claude suggests it in the thread without you having to name it.

For example, if you’ve connected AllTrails and ask about a weekend hike, Claude can pull up trails nearby. If you’ve connected Instacart and ask for help putting together a dinner, Claude can start building a cart.

Claude also uses context you’ve shared in earlier conversations—through memory—to make the suggestion more relevant. If you’ve told Claude you have a dog, a trail search can filter for dog-friendly options by default.

### Stay in control

Before Claude books, buys, or reserves something on your behalf, it checks with you first. For connected apps with a booking or purchase flow, you confirm the details before anything is finalized. Claude doesn’t transact on its own.

Connecting an app gives Claude access on your behalf. Your data from that app isn’t used to train Claude’s models, and the connected app can’t see your other conversations. You can disconnect at any time.

### When more than one app could help

Sometimes more than one of your connected apps can handle what you’re asking for. If you have both Booking.com and TripAdvisor connected and ask for help planning a trip, Claude shows both and lets you pick. Claude doesn’t silently default to one over the other; you choose which app to use, and Claude proceeds from there.

### No paid placements

Claude doesn’t take payment to recommend any connected app. There are no sponsored rankings, no paid placements, and no advertising. When Claude brings up an app, it’s because the app matches what you’re asking for.

When more than one app could help, the order you see them in reflects what’s likely useful to you, not partnership arrangements.

---

## Turn off suggestions or disconnect an app

You control which of your connected apps Claude can bring into a conversation.

**Disable an app for one conversation**: Click the “+” in the lower left of the chat, hover over Connectors, and toggle the app off. Claude won’t use it for that conversation.

**Disconnect an app entirely**: Go to **[Customize > Connectors](https://claude.ai/customize/connectors)**, find the app, and disconnect it. Claude stops accessing it immediately.

For more on managing connected apps, see **[Use connectors to extend Claude’s capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**.
---

SOURCE: https://support.claude.com/en/articles/15171100-age-assurance-on-claude

# Age assurance on Claude

Claude, our consumer product, is only available to people over 18 years. You’ll need to confirm you’re 18 or over while setting up an account. When we detect signals that you may be under 18, we'll ask you to verify your age before you can continue using Claude.

## How this works

We have safety systems in place to detect if people under 18 may be using Claude and we’ll disable accounts based on indicators of minor activity.

You’ll have the option to verify your age using one of our third-party age verification providers, Yoti or Persona. A link for verification will be provided in the notification email. If you pass the age verification process, your account will be reinstated.

## Accepted age verification methods

There are several ways to confirm you're 18 or over. Available options may vary:

- Facial age estimation: Take a selfie and the provider’s technology estimates your age. No ID document needed to start. You may be asked for an ID if more information is needed.

- ID verification: Take a photo of your ID (such as a passport, driving license, or national ID card) and upload it from your device. Accepted IDs vary by country and provider. If you're verifying with Yoti, see their **[full list of supported documents](https://developers.yoti.com/identity-verification/supported-documents)**.

- Yoti’s Digital ID app: If you already have the Yoti app, share a verified "over 18" attribute from it.

## How we protect your data

Yoti and Persona are independently audited age verification providers for SOC2 compliance. Your selfie, document images, and any biometric information are deleted by the provider after your age is checked. Anthropic doesn't store your ID or image. We keep the result of the check and details about it, which can include the method used.
---

SOURCE: https://support.claude.com/en/articles/15183774-connect-to-microsoft-365

# Connect to Microsoft 365

Connecting Microsoft 365 lets Claude search, analyze, and act on your Outlook email, calendar, and your OneDrive files, plus SharePoint and Teams with a work or school account. Ask Claude for what you need, and it pulls the right information or takes the action.

The Microsoft 365 connector is available on all Claude plans: Free, Pro, Max, Ultra, Team, and Enterprise. You can connect a personal Microsoft account on Free, Pro, Max, and Ultra plans.

You can connect one Microsoft account at a time. Go to the section for your account:

- **[Work or school account](#h_0fa7577f04)**

- **[Personal account](#h_cffabf2c6c)**

The sections after those two apply to both account types.

## Work or school account

Your company or school gives you this account, which is tied to a Microsoft Entra tenant. It connects SharePoint, OneDrive, Outlook, and Teams. If your admin has enabled write tools, Claude can also draft and send emails, manage calendar events, create and update files, and send Teams messages. If you're not sure whether your account qualifies, check with your IT administrator.

### Before you connect

Before anyone in your organization can connect, an admin needs to set up Microsoft 365. On Team and Enterprise plans, your Claude organization Owner or Primary Owner enables Microsoft 365 for the organization. In every tenant, a Microsoft Entra Global Administrator also needs to grant a one-time consent. For details on the admin side, see **[Set up the Microsoft 365 connector](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)**.

### Connect your account

Once your admin has finished setup:

1. Navigate to **[Customize > Connectors](https://claude.ai/customize/connectors)**.

2. Find **Microsoft 365** in the list and click “Add.”

3. Choose “Work or school account,” if you're asked.

4. Sign in with that account when prompted.

**Note:** Once you've connected Microsoft 365 to your Claude account, you can also use it on Claude for iOS and Claude for Android.

### What Claude can do

**SharePoint and OneDrive**

- Search documents across SharePoint sites and libraries to locate project specifications, strategic plans, and other business documents.

- Access files stored in your OneDrive and have Claude analyze content without manually uploading them.

- Consolidate information from distributed file locations and analyze trends across multiple documents.

**Outlook email**

- Search email threads and conversations to track project status, client feedback, and team alignment.

- Access message content and metadata, filtering by date, sender, subject, and other criteria.

- Find specific information from past correspondence.

**Outlook Calendar**

- Review meeting summaries, attendee information, and content to prepare for upcoming meetings or catch up on ones you missed.

- Analyze scheduling patterns and track project decisions.

**Teams**

- Access Teams chat messages and channel discussions where you're a participant.

- Review team collaboration patterns and find decisions made across conversations.

**Write tools**

If your admin has enabled write tools for your organization, Claude can also:

- Draft, send, and organize email, including managing categories, inbox rules, and automatic replies.

- Create, update, and delete calendar events, and send invitations to attendees.

- Create and update files in OneDrive and SharePoint.

- Send a Teams chat message, post or reply in a channel, or start a new chat.

When Claude sends an email, it includes a message header identifying it as agent-initiated. Teams messages, file writes, and calendar writes aren't currently tagged. Write tools are subject to per-user limits.

**Note:** Attachments aren't currently supported in write tools. Claude can't send, forward, or draft emails with attachments.

**Note:** On Team and Enterprise plans, your admin can set each Teams write tool separately. If your organization added the Microsoft 365 connector before the Teams write tools launched in September 2026, these tools may be blocked by default until your admin turns them on.

On Team and Enterprise plans, in chat and Cowork, Claude asks you to confirm each time before it sends a chat message or posts or replies in a channel, unless your admin has set the Teams tool for that action to **Always allow** on or after November 9, 2026, or your organization added the Microsoft 365 connector for the first time after November 9, 2026. In those cases, Claude asks by default, and you can choose **Always allow** for the tool if your admin allows it. If you chose **Always allow** for the tool in the past, that earlier choice can take effect right away, so Claude can stop asking you.

On or after December 9, 2026, you can choose **Always allow** for any of these tools your admin sets to **Always allow**.

These exceptions don't apply in organizations that have enabled HIPAA. On Free, Pro, Max, and Ultra plans, outside “Automatically approve” mode, Claude asks by default, and you can choose **Always allow** for these tools, as for any other tool. "Automatically approve" mode and scheduled tasks are different: if your admin sets one of these tools to **Always allow**, Claude may use it without asking anyone first. This applies in "Automatically approve" mode and in some scheduled tasks, such as a cloud scheduled task set to "Automatically approve" or a Claude Code routine.

Claude can always search and analyze your data. Your admin decides whether Claude can also take actions like sending email, updating your calendar, creating files, or sending Teams messages. Claude can't change Teams settings or permissions.

For the full list of permissions the integration requests, see **[Set up the Microsoft 365 connector](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)** or the[**Microsoft 365 connector security guide**](https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide).

### Disconnect your account

Disconnecting removes Claude's access to your Microsoft 365 data. Reconnecting later doesn't require admin reapproval as long as your admin's consent is still active.

1. Navigate to **[Customize > Connectors](https://claude.ai/customize/connectors)**.

2. Find Microsoft 365 in your connected services.

3. Click “Disconnect.”

### Fix authentication issues

- Confirm you chose “Work or school account,” or sign in with a work or school account if you weren't asked which account to connect. A work or school account can't sign in through “Personal account.”

- Confirm your Microsoft 365 license is active.

- If you're not a Microsoft Entra Global Administrator, check with your admin that tenant-wide consent has been granted for Microsoft 365. Without this, you'll see an error during authentication.

- Your IT team may need to approve third-party app access. If your organization restricts unapproved apps, ask your admin to check organizational policies.

- If Microsoft keeps asking you to verify or sends you back to sign in, a Conditional Access policy may be blocking the connection. Ask your Microsoft Entra admin to see **[Conditional Access is blocking the connection](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector#h_c7635fb6e2)**.

- Try a different browser, or disable ad blockers and privacy extensions that might block authentication popups.

- Clear cookies and cache and try again.

### Frequently asked questions

**Can Claude modify my Microsoft 365 data?**

Only if your admin has enabled write tools. When they're enabled, Claude can draft and send emails, manage calendar events, create and update files, and send Teams messages (a chat message, a post or reply in a channel, or a new chat), always within your existing Microsoft 365 permissions. When they're not enabled, the integration is read-only. Either way, Claude can't change Teams settings or permissions. Attachments also aren't supported in write tools, so Claude can't send, forward, or draft emails with attachments.

**Does Claude search shared drives and team sites?**

Yes. Claude can search any SharePoint sites and shared drives you have permission to access, including team sites, communication sites, document libraries, and shared OneDrive folders.

**Can I point my project at a specific Sharepoint site?**

No, `Sites.Selected` is not supported, so you can't scope the Microsoft 365 connector to an allowlist of specific SharePoint sites. The connector searches across all SharePoint content you already have permission to access.

**Can Claude search shared mailboxes?**

Yes. Claude can search shared mailboxes you have delegate access to in Microsoft 365. This includes full access shared mailboxes and folder-level delegation, such as when you can see only the inbox of another mailbox. Search access follows your existing Microsoft 365 permissions: if you can open a shared mailbox in Outlook, Claude can search it.

**Why don't I see write tools?**

Write tools require extra setup on the admin side: a Microsoft Entra administrator needs to consent to updated permissions, and your organization needs to enable write tools for your account. If you connected before write tools, or the Teams write tools, launched, ask your admin to complete both steps. On or after December 9, 2026, write tools that are still blocked by default will be turned on and set to **Needs approval**, unless your admin has set them, or the whole connector, to **Blocked**. For details, see **[Set up the Microsoft 365 connector](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector)**.

**Why does Claude ask me to confirm before it sends or changes something?**

By default, outside “Automatically approve” mode, in chat and Cowork, Claude asks you to confirm each time it sends or forwards an email, sends a Teams message, creates, changes, deletes, or responds to a calendar event, or sets an automatic reply. In **[“Automatically approve” mode](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork#h_c274f6c9b5)**, these actions can run without asking you, unless an automated check flags them as risky or your organization requires approval. The check can miss risky actions. To approve them yourself, use Manual or set the tool's permission to **["Always ask"](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork#h_c274f6c9b5)** if that option is available. On Free, Pro, Max, and Ultra plans, you can choose **Always allow** for any of these tools, and Claude will then use it without asking you each time.

On Team and Enterprise plans, Claude asks each time for these tools, unless your admin has set that tool to **Always allow** on or after November 9, 2026, or your organization added the Microsoft 365 connector for the first time after November 9, 2026. In those cases, you can choose **Always allow** for the tool if your admin allows it. If you chose **Always allow** for the tool in the past, that earlier choice can take effect right away, so Claude can stop asking you. These exceptions don't apply in organizations that have enabled HIPAA.

"Automatically approve" mode and scheduled tasks are different: if your admin sets one of these tools to Always allow, Claude may use it without asking anyone first. This applies in "Automatically approve" mode and in some scheduled tasks, such as a cloud scheduled task set to "Automatically approve" or a Claude Code routine.

**Can Claude access private Teams channels?**

Only ones you're a member of. Claude mirrors your Microsoft 365 permissions, so if you can see a private channel, Claude can search it; if you're not a member, it can't.

**Why can't Claude open a file or email I can open?**

Your organization may block some Microsoft Purview sensitivity labels in Claude (beta, Enterprise plans). The connector then refuses a file or email with a blocked label, or one whose label can't be determined, even when you can open it in Microsoft 365. Mail folder lists leave these emails out. Learn more in **[Block files and email from Claude by sensitivity label](https://support.claude.com/en/articles/18549037-block-files-and-email-from-claude-by-sensitivity-label)**.

**What if I try to connect before my admin has set things up?**

You'll see an error indicating that an administrator must grant app permissions before you can connect. Ask your organization’s Microsoft Entra Global Administrator to complete consent. If you're on a Team or Enterprise plan, your Claude organization owner also needs to enable Microsoft 365 in organization settings.

---

## Personal account

On Free, Pro, Max, and Ultra plans, you can connect a personal Microsoft account, such as an Outlook.com, Hotmail, Live, or MSN account. It connects Outlook and OneDrive, and Claude can also draft and send emails, manage calendar events, and create and update files. You don't need an admin to set it up. Team and Enterprise plans aren’t shown this option.

### Connect your account

1. Navigate to **[Customize > Connectors](https://claude.ai/customize/connectors)**.

2. Find **Microsoft 365** in the list and click “Connect.”

3. Choose “Personal account.”

4. Sign in with that account when prompted.

**Note:** Choose a personal account in Claude on the web. Once you've connected Microsoft 365 to your Claude account, you can also use it on Claude for iOS and Claude for Android.

### What Claude can do

**OneDrive**

- Access files stored in your OneDrive and have Claude analyze content without manually uploading them.

- Consolidate information from distributed file locations and analyze trends across multiple documents.

**Outlook email**

- Search email threads and conversations to track project status, client feedback, and team alignment.

- Access message content and metadata, filtering by date, sender, subject, and other criteria.

- Find specific information from past correspondence.

**Outlook Calendar**

- Review attendee information and content to prepare for upcoming meetings or catch up on ones you missed.

- Analyze scheduling patterns and track project decisions.

**Write tools**

Write tools are included. Claude can always search and analyze your data, and when you ask, it can also:

- Draft, send, and organize email, including managing categories and moving messages to Deleted Items.

- Create, update, and delete calendar events, and send invitations to attendees.

- Create, update, rename, move, and delete files in OneDrive (deleted files go to the recycle bin).

In chat, outside “Automatically approve” and “Skip all approvals” modes, Claude asks before it sends, creates, changes, moves, or deletes anything. In **[“Automatically approve” mode](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork#h_c274f6c9b5)**, these actions can run without asking you, unless an automated check flags them as risky or your organization requires approval. The check can miss risky actions. To approve them yourself, use Manual or set the tool's permission to **["Always ask"](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork#h_c274f6c9b5)** if that option is available. Searching and reading run without asking. You can change each tool under **Tool permissions**.

Emails Claude sends, forwards, or drafts include a header identifying the emails as agent-initiated. Drafts Claude didn’t create and calendar invitations aren’t tagged. Write tools are subject to per-user limits.

**Note:** Attachments aren't currently supported in write tools, so Claude can't send, forward, or draft emails with attachments.

A personal account doesn't include SharePoint, Teams, meeting summaries, inbox rules, automatic replies, shared mailboxes or calendars, or finding times when other people are free. Claude searches your own OneDrive, including shared items you've added to it.

For the full list of permissions a personal account requests, see **[Personal Microsoft accounts](https://support.claude.com/en/articles/12684923-microsoft-365-connector-security-guide#h_66d5bff0e6)** in the security guide.

### Disconnect your account

1. Navigate to **[Customize > Connectors](https://claude.ai/customize/connectors)**.

2. Find Microsoft 365 in your connected services.

3. Click “Disconnect.”

Disconnecting removes Claude's access, and Claude no longer reads or changes anything in that Microsoft account. The permission you gave Claude stays active in your Microsoft account until you remove it there. Learn more about **[managing apps that have permissions for your Microsoft account](https://account.microsoft.com/privacy/app-access)** (Microsoft sign-in required).

### Fix authentication issues

- Confirm you chose “Personal account.” A personal account can't sign in through “Work or school account.” If you weren't asked which account to connect, Microsoft 365 may already be connected. To switch accounts, disconnect and connect again.

- Try a different browser, or disable ad blockers and privacy extensions that might block authentication popups.

- Clear cookies and cache and try again.

### Frequently asked questions

**Can Claude modify my Microsoft 365 data?**

Only through write tools, which are on unless you turn them off under **Tool permissions**. Attachments aren't supported in write tools, so Claude can't send, forward, or draft emails with attachments.

**Does Claude search shared drives and team sites?**

No. Claude searches your own OneDrive, including shared items you've added to it.

**Why don't I see write tools?**

Check that the tools are on under **Tool permissions**.

---

## Use Microsoft 365 with Claude

Ask Claude a question that needs information from your Microsoft 365 data. Claude detects which tools it needs and retrieves the relevant content.

Example queries:

- "Find the Q4 strategic planning document in SharePoint."

- "Summarize email conversations about the product launch."

- "What discussions happened in the Teams channel about the marketing campaign?"

- "Review meeting notes from last week's leadership sync."

- "Draft a reply to the latest email from the vendor, but don't send it."

- "Schedule a 30-minute sync with the design team next Tuesday."

- "Post a summary of this thread in the #project-updates channel in Teams."

Examples that name SharePoint or Teams need a work or school account.

---

## Supported file types

When reading files from SharePoint and OneDrive, Claude can open these formats:

- **Word, Excel, and PowerPoint**, including older .doc, .xls, and .ppt files

- **PDF**

- **Plain-text files**: .txt, .md, .csv, .tsv, .json, .xml, .html, .htm, and .log

Files in any other format can't be read. They still appear in search results because they're ordinary files in your libraries, but when Claude tries to open one, you'll see a "mime type '...' is not allowed" error.

**Note:** OneNote isn't supported. With a work or school account, notebooks show up in search results, but read attempts return a "mime type 'application/msonenote' is not allowed" error. To bring OneNote content into Claude, export pages or sections to Word or PDF in the same library.

---

## Manage your connection

### Turn individual tools on or off

You can selectively turn off specific tools within Microsoft 365. For example, you might keep document search on but turn off email access. To do this:

1. Navigate to **[Customize > Connectors](https://claude.ai/customize/connectors)**.

2. Click on “Microsoft 365.”

3. Toggle the tool on or off under **Tool permissions**.

### Turn the connector on or off per chat

You can also enable or disable Microsoft 365 in a specific conversation.

1. Click the “+” button on the lower left corner of the chat window.

2. Hover over “Connectors.”

3. Find **Microsoft 365** in the list and toggle it on or off.

### Switch accounts

On Free, Pro, Max, and Ultra plans, to switch between a work or school account and a personal account, disconnect and connect again.

---

## What Claude can access

Microsoft 365 stays under your control once connected. A few things to keep in mind:

- **Your permissions apply.** Claude can only access data you can already see in Microsoft 365. If you don't have access to a SharePoint site or aren't a member of a private Teams channel, Claude can't reach that content either.

- **On your request.** Claude accesses Microsoft 365 when you ask, or when a scheduled task you set up needs it.

- **You can disconnect any time.** Use the steps for your account to remove Claude's access.

---

## Troubleshooting

### Claude says it can't find a document I know exists

1. Verify you can access the document directly in Microsoft 365.

2. Make sure the document is in SharePoint or OneDrive, not stored locally on your machine.

3. Recently uploaded files may take time to become searchable.

4. With a work or school account:

  1. Your organization may block the document's sensitivity label (beta, Enterprise plans), which can leave it out of search results. See **Why can't Claude open a file or email I can open?** in **[Frequently asked questions](#h_7d17060986)**.

  2. Try specifying the SharePoint site or library name in your prompt.

5. Search by exact file name or unique keywords from the document.

6. If SharePoint’s own search finds a file but Claude doesn’t, ask your Microsoft 365 admin to see **[Claude doesn’t find files that SharePoint search finds](https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector#h_cfbc8cb240)**.

### Search results are incomplete or irrelevant

- Be specific about what you're looking for.

- Specify locations, such as site names, date ranges, or document types.

- Use exact phrases for better matching.

- Break complex questions into simpler, more focused ones.

- Double-check spelling of names, projects, or technical terms.

---

## Frequently asked questions

### How do I tell Claude to search a specific place?

Be specific in your prompts:

- *"Search the Engineering team site in SharePoint for architecture documents."*

- *"Find emails from the last week about the Q4 budget."*

- *"Show me Teams discussions with Sarah about the product roadmap."*

- *"Find PowerPoint presentations in SharePoint about sales strategy."*

Prompts that name SharePoint or Teams need a work or school account.

### Why can't Claude read OneNote notebooks?

OneNote isn't currently a supported file type. With a work or school account, notebooks show up in SharePoint search results because they're ordinary files in your libraries, but Claude can't open them, so read attempts return a "mime type 'application/msonenote' is not allowed" error. To work with OneNote content in Claude, export pages or sections to Word or PDF. For the full list of formats Claude can read, see **[Supported file types](#h_90f0c97f12)** above.

### Can Claude search archived emails?

Yes, but only if they're in your primary mailbox. Claude can search every folder in your primary Outlook mailbox, including its Archive folder. Claude doesn't search the separate Online Archive mailbox (also called the In-Place Archive), so messages that a retention policy has moved there won't appear in results. To work with one of those messages, move it back into a folder in your primary mailbox, or open it in Outlook and paste the content into your chat.

### Can Claude summarize long email threads?

Yes. Try a prompt like *"Summarize the email thread about the vendor selection process."* Claude will read the thread and provide a summary with key points and decisions.
---

SOURCE: https://support.claude.com/en/articles/15263885-designate-support-contacts-for-human-support

# Designate support contacts for human support

Choose which members of your organization can open tickets with Anthropic's human support team by designating support contacts. Users who aren't configured as support contacts get help from AI support, which can answer many common questions instantly.

Available on the Enterprise plan, and configurable by Primary Owners and Owners.

Support contacts control who can reach Anthropic's human support team. To tell members whom inside your organization to contact for help with Claude, use the internal help contact setting (see **[Set an internal help contact for your organization](https://support.claude.com/en/articles/18559929-set-an-internal-help-contact-for-your-organization)**).

## How support routing works

When support contacts are turned on, members of designated groups can reach human support. Everyone else in your organization gets AI support, which handles most questions instantly.

When support contacts are turned off, everyone in your organization gets AI support and no one is routed to a human.

You can also extend human support to all Admins and Owners by checking **Always include Admins and Owners** when configuring support contacts.

## Default settings at launch

When the support contacts setting becomes available, the feature is turned on and **Always include Admins and Owners** is checked. This preserves existing behavior: your Admins and Owners keep human support access without any configuration work, and other users get AI support unless you add them to a designated group.

To grant human support access to additional users (such as a central IT team), designate them in a group through organization settings. To remove human support access for Admins and Owners, uncheck **Always include Admins and Owners**.

## Configure support contacts

Before configuring support contacts, make sure the groups you want to designate already exist in organization settings. Groups can be synced from your identity provider through SCIM or created manually. For more information, see **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**.

To configure support contacts:

1. Navigate to **[Organization settings > Organization and access](https://claude.ai/admin-settings/organization)**.

2. Find the **Support contacts** section and toggle the feature on.

3. Select the groups whose members should receive human support.

4. Check or uncheck **Always include Admins and Owners** to control whether your organization’s Admins and Owners can reach human support.

5. Save your changes.

To stop routing anyone to human support, turn the **Support contacts** toggle off. All users in your organization will receive AI support only.

## When changes take effect

The **Support contacts** setting will be available in organization settings starting on June 1, 2026. Settings configured between June 1 and June 8 don't affect support routing during this window. Organization settings will show a notice that changes are pending until the feature takes effect.

On June 8, 2026, this setting will take effect for all Enterprise plan organizations. After this date, users who aren't designated as support contacts can only access AI support.
---

SOURCE: https://support.claude.com/en/articles/15425695-covered-models

# Covered Models

Anthropic may designate certain models as “Covered Models” when they cross capability thresholds that warrant additional safeguards or other treatment. This page lists the models currently designated as Covered Models and describes the data handling, privacy, and access policies that apply to them.

**Note:** These policies apply only to the models listed on this page. All other Claude models continue to operate under your existing agreement and configured retention settings.

## What is a Covered Model?

A Covered Model is a Claude model whose capabilities—for example in software engineering, agentic workflows, scientific reasoning, or cybersecurity — represent a substantial step up from prior generations and create elevated risk if misused. Because some forms of misuse only become detectable across many requests, these models require safeguards that operate over a retained window of usage data rather than on a single request at a time.

Anthropic may designate certain models as "Covered Models" when their capabilities warrant additional safeguards or other treatment. When a model is designated as a Covered Model, it will be added to the list below and the policies on this page take effect for that model on every surface where it is offered.

## Current Covered Models

| **Model**         | **Designation date** | **Status**               | **Availability**                                                                                     |
| ----------------- | -------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------- |
| Claude Mythos 5.2 | November 9, 2026     | Limited availability     | Limited access (approved partners)                                                                   |
| Claude Fable 5.2  | November 9, 2026     | Generally available      | Claude applications, Claude Platform, Amazon Bedrock, Google Cloud Agent Platform, Microsoft Foundry |
| Claude Mythos 5.1 | August 31, 2026      | Limited availability     | Limited access (approved partners)                                                                   |
| Claude Fable 5.1  | August 31, 2026      | Generally available      | Claude applications, Claude Platform, Amazon Bedrock, Google Cloud Agent Platform, Microsoft Foundry |
| Claude Mythos 5   | June 9, 2026         | Limited availability<br> | Limited access (approved partners)                                                                   |
| Claude Fable 5    | June 9, 2026         | Generally available      | Claude applications, Claude Platform, Amazon Bedrock, Google Cloud Agent Platform, Microsoft Foundry |

*We will update this list as new models are designated or as existing designations change.*

## Policies that apply to Covered Models

The following policies apply to every Covered Model listed above, on every platform where it is available (Claude apps, Claude Platform, Amazon Bedrock, Google Cloud Agent Platform, and Microsoft Foundry).

### Data retention

- **30-day minimum retention by default.** Prompts and model completions are retained for at least 30 days and then automatically deleted, unless they are subject to a safety investigation or we are legally required to maintain them. Accordingly, zero data retention is not available in workspaces, Claude Enterprise organizations, or third-party platforms (e.g., Azure Subscriptions) where Covered Models can be accessed. Customers who are eligible for zero data retention can continue to use prior Claude models under their existing settings and agreements. Learn more about data retention practices for Covered Models here: **[Data retention practices for Covered Models](https://support.claude.com/en/articles/15425996)**.

### Use and review of retained data

- **How retained data is used.** Information about how Anthropic uses inputs, outputs, and other information from commercial and consumer plans can be found in our Privacy Center:

  - **[Commercial Customers](https://privacy.claude.com/en/collections/10663361-commercial-customers)**

  - **[Consumers](https://privacy.claude.com/en/collections/10663362-consumers)**

- **Automated review by default.** Retained data is assessed by automated safety systems designed to flag harmful content.

### Security and privacy controls

- **Information security program.** Retained data is protected by Anthropic’s documented information security program, with breach notification in accordance with organizations’ agreements with Anthropic and our Data Processing Addendum.

### Availability and access

- **All surfaces.** These policies follow the model. They apply wherever Covered Models are offered, including third-party cloud platforms.

- **Eligibility.** Some Covered Models (such as Claude Mythos 5) are available only to approved partners under limited access programs. See the table above for current availability.

- **Enablement.** Contact your Anthropic account team to inquire about limited-availability models or grants or our security and privacy controls.

- **BAA customers.** If your organization uses Anthropic’s HIPAA-ready services under a Business Associate Agreement (BAA), see **[Covered Models under Anthropic’s BAA](https://support.claude.com/en/articles/15455031)** for which configurations can access Covered Models as Eligible Services.

## Zero data retention and Enterprise Frontier Safeguards

All commercial customers can use Claude Fable 5.2, Fable 5.1, and Fable 5 today under the standard policies described above. For organizations whose privacy or regulatory obligations make Anthropic-held data retention difficult, we are introducing **[Enterprise Frontier Safeguards](https://www.anthropic.com/news/enterprise-frontier-safeguards)** (EFS), which combines automated safety monitoring with the option to keep retained monitoring data in cloud infrastructure the customer controls. EFS will roll out in phases beginning in Fall 2026.

To make the transition smooth, eligible customers will receive the option to use ZDR with Fable 5.2, Fable 5.1, and Fable 5 for their own internal business applications. This arrangement is available for a limited time, and intended to be a transition to EFS. Anthropic or your cloud provider will contact eligible organizations directly; you can also request consideration using **[this form](https://claude.com/form/enterprise-frontier-safeguards)**.

Certain products built on Claude may extend the option to use ZDR with these models to their own eligible business customers under terms agreed with Anthropic, and we are working to broaden product support over time.

This arrangement affects only the retention and review of stored data. The Usage Policy, real-time safety classifiers, and Anthropic's enforcement systems continue to apply to all traffic, and Anthropic may modify or withdraw the arrangement, including in response to misuse.
---

SOURCE: https://support.claude.com/en/articles/15505325-what-are-customer-managed-encryption-keys-cmek

# What are customer-managed encryption keys \(CMEK\)?

Customer-managed encryption keys are available to eligible organizations on Enterprise plans and the Claude Platform.

A customer-managed encryption key (CMEK) lets your organization provision an encryption key in your own AWS KMS, Google Cloud KMS, or Azure Key Vault and have Anthropic use it to encrypt certain data in Claude, such as your team's chats, projects, and files. You keep full control of the key, and every operation Anthropic performs with your key is recorded in your cloud provider's audit logs. CMEK is optional, and your organization can choose to enable it in place of the default encryption Anthropic provides.

For complete details, including what's encrypted, what's disabled or changed, limitations, and setup guides for each cloud provider, see **[Customer-managed encryption keys on Claude API Docs](https://platform.claude.com/docs/en/manage-claude/cmek)**.
---

SOURCE: https://support.claude.com/en/articles/15594475-what-is-claude-tag

# What is Claude Tag?

**[Claude in Slack](https://claude.com/product/tag)** switched over to the new Claude Tag experience on August 3, 2026. To integrate Claude and Slack, use Claude Tag instead. Learn how to **[set up Claude Tag](https://claude.com/docs/claude-tag/admins/setup-overview)** or **[migrate from the earlier Claude in Slack](https://claude.com/docs/claude-tag/admins/migrate-from-earlier)**.

Claude Tag is a new way to work with Claude: tag @Claude into a conversation and it takes on real work, using your organization's tools and the shared context around it. Claude works under its own identity, builds context by remembering relevant information from the channels it’s in, and can follow up on its own.

Claude Tag is available on Team and Enterprise plans in beta. Claude Tag works in Slack today.

It’s how we’ve brought Claude’s capabilities directly to Slack, bringing AI assistance into your team’s workspace. This integration allows you to work with Claude without leaving Slack through three convenient surfaces:

- **Channel tagging:** Tag @Claude in any channel to hand it a task, and follow along as it works in the thread.

- **Direct message with Claude**: Start a private conversation with @Claude.

- **AI assistant panel**: Click the Claude icon in Slack's AI assistant header to open a panel on the right side of your Slack window, allowing you to access Claude from anywhere in the Slack app.

When you tag @Claude in a channel, Claude works through the task while the whole exchange stays visible to everyone in the channel. Everyone in a channel works with the same Claude, so anyone can steer it or pick up where it left off. Claude can also check in on its own, like posting when a job finishes or tagging you when a thread stalls. To learn more, see the **[Claude Tag overview](https://claude.com/docs/claude-tag/overview)**.

In direct messages and the assistant panel, Claude has the capabilities you've enabled in your own Claude account, like web search and your connected tools. Channel tagging works differently: Claude acts under your organization's identity, using the tools and access an admin set up for that channel, and the work is billed to your organization rather than to you.

---

## Set up Claude Tag

After the Claude app is installed, a Primary Owner or Owner sets up Claude Tag: provision Claude's identity, connect your organization's tools and repositories, and choose which channels Claude Tag can work in. People on your team don't need to set up anything individually once a channel is ready. For the full walkthrough, see the **[Claude Tag setup guide](https://claude.com/docs/claude-tag/admins/setup-overview)**.

**Important:** Only a Primary Owner or Owner can set up Claude Tag's access and channels. The Admin role can't.

---

## Control who can use Claude Tag

In **Organization settings > Claude Tag**, Member Access has three modes: open to anyone in the Slack workspace, open to any member of your Claude organization, or only members whose role allows it. The third option is role-based access and is available on the Claude Enterprise plan. To restrict by role, set Member Access to "Only members whose role allows it" and grant the "Claude Tag in Slack" capability to a custom role. This setting applies to both channel mentions and direct messages. To set member access, see **[Restrict where Claude Tag operates](https://claude.com/docs/claude-tag/admins/restrict-access)**.

[https://www.youtube.com/embed/JhipXUs1Y98?rel=0](https://www.youtube.com/embed/JhipXUs1Y98?rel=0)

## Manage spend limits for Claude Tag

Claude Tag is consumption-based, so spend is based on usage rather than the number of people. As a Primary Owner or Owner, you control it from the usage settings in your admin console.

- **Organization-wide limit:** a hard cap on total Claude Tag spend across every channel. Spend can't exceed it.

- **Per-channel limits:** set a limit on any individual channel, on top of the organization-wide cap. New channels inherit a default limit.

- **Threshold alerts:** admins are notified at 75% and 95% of any limit.

- **Usage analytics:** a per-channel spend breakdown lives on the same page.

**Note:** Work that would go over a limit is declined, never silently cut short. A blocked user can request more from their admin without leaving Slack, and the alert says whether the limit or the available balance caused the block.

Tagging Claude in a channel is billed to your organization. Direct messages are billed to your own Claude account instead.

To set limits, see **[Set spend limits for Claude Tag](https://claude.com/docs/claude-tag/admins/restrict-access#set-spend-limits)**.

## Set access and permissions for Claude Tag

You decide what Claude Tag can reach by setting credentials and repository access at three levels. Each level inherits the permissions and memory of the one above it.

- **Organization-wide:** credentials and repositories that apply everywhere Claude Tag is installed.

- **Workspace:** access that applies to every public channel inside a Slack workspace. Inherits organization-wide permissions and memory.

- **Private channel:** extra credentials or repositories on top of what the workspace already grants. Use a private channel to keep sensitive connections to a smaller group. For example, a channel set up for legal work keeps its tools and memory separate from an engineering channel.

To configure access, see **[Claude Tag identity and access](https://claude.com/docs/claude-tag/concepts/agent-identity)**.

### Channels with guests

Channels that include Slack guests have a separate **Allow Claude to respond to guests** setting that controls whether Claude responds there, and what access Claude has when it does. Choose **Restrict** (the default, which blocks Claude from those channels entirely), **Channel only** (Claude replies, but while a guest is present it runs with channel-only access), or **Allow** (Claude replies with the full access configured for it, as in any other channel). For the full guide, see[**Restrict guest channels**](https://claude.com/docs/claude-tag/admins/restrict-access#restrict-guest-channels).

## Review memory and activity for Claude Tag

Claude Tag keeps context per channel and per workspace. Owners can view, edit, and delete that memory.

An Activity page in **Organization settings > Claude Tag > Activity** lists every scheduled and one-time task across your organization in addition to all network calls made using Agent Identity. Only Owners can open this page. Each action is also traceable in the tool where it happened: posts come from the Claude app in Slack, and commits and pull requests show the Claude GitHub App as the author with a link back to the Slack thread that started them. In any channel, you can ask "@Claude what triggers do you have set up here?" to see and turn off standing work.

---

## Privacy and data

### Data storage

Your Slack conversations with Claude remain separate from your Claude history, keeping work organized across platforms.

### Data visibility

- Conversations initiated in Slack are not visible in **[your Claude chat history](https://claude.ai/recents)**.

- Conversations initiated in the Claude web app are not accessible in Slack.

- Each platform maintains separate conversation histories.

### Data deletion

- Conversations are automatically deleted from Claude within 30 days if you disconnect the integration or uninstall the app.

- Your conversations in Slack follow your organization's Slack retention policies.

### Claude Tag memory

Claude Tag remembers context to do its work, so channel and workspace memory is retained rather than discarded after each task. Memory and activity respect channel boundaries, and admins can review or delete what Claude remembers. Channel work is attributed to your organization's Claude identity, while work done in a direct message runs on your own account.

---

## Frequently asked questions

### How is Claude Tag different from the Claude in Slack I already use?

Claude Tag is the next generation of that experience, in the same place. The familiar ways of working still apply, and Claude can now do more: it remembers context across days, schedules its own follow-ups, checks in proactively, and acts under its own identity. An organization’s Primary Owner or Owner opts your organization in to move over.

### Who can set up Claude Tag, and who pays for it?

Only an organization's Primary Owner or Owner can set up Claude Tag's access and channels. Tagging Claude in a channel is billed to your organization. Direct messages are billed to the person’s own Claude account instead.
---

SOURCE: https://support.claude.com/en/articles/15672559-see-your-monthly-recap

# See your monthly recap

Your monthly recap shows you how you’ve been using Claude—the topics you spent time on, when you tend to reach for it, and where you might try something new. It’s designed to reflect your patterns back without judgment so you can decide what, if anything, you’d like to change.

The monthly recap is available to users with Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude for iOS and Android. Your recap only appears when memory is turned on, and it isn't available on Team or Enterprise plans. It's available in all regions where Claude is offered.

## Open your recap

1. Open Claude on the web or Claude Desktop.

2. Go to **Settings > Wellbeing** and, under **Reflect**, select "View" (or go to **Settings > Reflect** in the older Settings layout).

3. Your recap loads for the past month. Click the “Past month” dropdown at the top and select another option to load your recap for a different range (past 3 months, past 6 months, past year). Each range ends with the last full month. If you had no activity last month, "Past month" shows this month so far.

4. You can click the refresh icon next to the dropdown to regenerate the recap for the current range. Your recap is saved, so you normally see the same recap for a period on all your devices.

On iOS or Android: tap the menu button at the top left, tap your picture or initials at the bottom of the menu to open Settings, then tap "Reflect."

**Note:** This feature is rolling out gradually. If you don’t see it yet, check back later.

---

## What your recap shows

### Opening summary

A short headline and paragraph describing your month with Claude. It names the actual work and themes from your conversations rather than offering generic praise.

### Your time with Claude

Three headline stats: your **most active day**, your **peak hour**, and your **total conversations**. Below them, a daily activity chart shows how your conversations were spread across the period.

To set quiet hours and breaks, go to **Settings > Wellbeing** (in the older Settings layout, click "Set quiet hours and breaks" below the chart). See **[Set break reminders and quiet hours](https://support.claude.com/en/articles/15672868)** for details.

### What you used Claude for

A proportional breakdown of the themes and topics you brought to Claude over the period, each with a short description and percentage.

### Expanding your skills

Under "Where you're working well with Claude," you see short notes on habits that are working for you, each with a check mark. Under "2 things to try" (or "One thing to try") you see one or two cards, each with a suggestion from your activity and a button to act on it, such as "Copy a prompt" or "Connect this tool." Either list can be absent. Select "Learn more" to read about AI fluency.

A recap that was saved in the older layout shows cards under the AI fluency skills (up to four on the web and Claude Desktop, up to three on iOS and Android), until you regenerate it.

Observations drawn from your own conversations, framed around four AI fluency skills:

- **Delegation**: what to hand off, and what to keep

- **Description**: the context you give Claude

- **Discernment**: weighing what comes back

- **Diligence**: how you represent AI use in your work

Each card pairs an observation with a concrete next step you can take, like creating a skill or a project. Click “Learn more” to read more about the framework.

### A moment to reflect

Three questions on iOS and Android. Selecting one opens a new chat with that question.

### Goals

On Pro, Max, and Ultra plans, type a goal, and Claude sets up a scheduled check-in on it with you.

### Decide when Claude is off

On iOS and Android, and in the older Settings layout on the web: a shortcut to your quiet hours and break reminders.

### At the bottom of the page

Two thumbs to rate the recap, the sentence on memory, and "Delete stored reflections."

---

## What’s included in your recap

Claude builds your recap from your recent chats, your Claude Code sessions, and Cowork tasks in the cloud. A line on the page says which of these your recap used. For example, "Based on your Claude chats, cloud Claude Code sessions, and cloud Cowork tasks, not sessions or tasks that run only on your computer."

Your recap only appears when memory is on. If you turn memory off, the recap is hidden. Turning memory off hides your stored recaps, and doesn't delete them. To remove them, use "Delete stored reflections" on the Reflect page or, if you don’t see it there, in your memory settings.

Your chats on all your devices are included.

### Content from connected services

When Claude pulls content from a connected service like Gmail or Google Drive into a chat, your recap doesn't incorporate the raw email or file. It may incorporate anything Claude wrote in the chat about it. For example, if you ask Claude in a chat to summarize your inbox, the emails themselves aren't pulled into your recap, but the summary Claude wrote is.

### Conversations and sessions that are left out

Your recap is designed to leave out some conversations and sessions, including:

- Incognito chats

- Conversations that use a health integration, such as Apple Health or Health Connect

- Conversations that used your linked accounts in Personal Finance, including their titles

- Claude Code sessions and Cowork tasks that run only on your computer

- Cloud sessions where we can tell Claude used a tool on your computer, phone or browser

- Sessions that use a health integration or your linked accounts in Personal Finance.

- We still record the time you have Claude open during them.

Learn more about **[memory](https://support.claude.com/en/articles/11817273)**, **[incognito chats](https://support.claude.com/en/articles/12260368)**, and health features on **[iOS](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps#h_21f4b10d6d)** and **[Android](https://support.claude.com/en/articles/11869629-use-claude-with-android-apps#h_62b72ef926)**.

---

## How your recap handles sensitive topics

People bring all kinds of things to Claude, and some conversations touch on difficult or personal subjects. These are handled with care in your recap:

- Recaps are designed not to lead with sensitive or distress-related topics, or to itemize them with counts or percentages.

- Where appropriate, support resources appear alongside your recap.

---

## Delete your stored recaps

Your recaps are stored until you delete them, a chat or session they used is deleted, or you delete your account. From December 7, 2026, we may delete recaps of earlier months that the Reflect page no longer offers. To keep them, export your data before then.

A new recap can also replace or remove the one for the same months. In some cases, a recap can stay stored for longer. Recaps of earlier months can be found in your data export until we delete them. To delete them, select "Delete stored reflections," or delete an underlying chat or session, or your account.

To remove them, open your recap, and select "Delete stored reflections," the last thing on the page, then select "Delete." This removes the stored recaps of the account you're using, for all periods, on all your devices, and can't be undone. In some cases, a recap can stay stored for longer. Learn more about **[our data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

Your chats aren't deleted. Ratings and notes that you sent as feedback, and the record of the time you have Claude open, stay. Your goals also stay. With memory on, a new recap may be generated the next time you open the page.

---

## Turn your recap off

Your recap is available by default for eligible accounts where memory is on.

You can disable it by turning **Generate memory from chats** off in **Settings > Your Claude** (or Settings > Memory in the older Settings layout). There is no dedicated toggle for the recap, so if the memory setting is on, the recap will also be enabled. Even with memory enabled, your recap is only generated when you open it (**Settings > Wellbeing**, then "View" under **Reflect**, or the **Settings > Reflect** page in the older Settings layout); if you don't open it, Claude won't create a recap for you.

Turning memory off hides your stored recaps, and doesn't delete them. To remove them, use "Delete stored reflections" on the Reflect page or, if you don’t see it there, in your memory settings.

Turning the recap off doesn't affect your chat history or any break reminders or quiet hours you've already set in **Settings > Wellbeing** (or **Settings > Time and focus** in the older Settings layout). We still record the time you have Claude open.

---

## Frequently asked questions

### Does viewing my recap use my plan’s usage?

Viewing your recap doesn’t count toward your usage limits. If you start a conversation from a suggestion on the page, that conversation counts toward your usage like any other chat.

### Why don’t I see Reflect in Settings?

Check that you're on a Free, Pro, Max, or Ultra plan. The recap isn't available on Team or Enterprise plans.
​
On iOS and Android, update the app to its newest version. The monthly recap isn't on every account yet, so accounts on the same plan may not all see it. On the web and Claude Desktop, in the updated Settings layout, your recap is under **Settings > Wellbeing**.

### Why does a percentage or stat look off?

Claude generates your recap's summary and topic breakdown from your chats and your sessions and tasks in the cloud, so occasional inaccuracies can occur in the proportions or the narrative summary. Use the thumbs feedback on the page to let us know if something looks wrong. If you use more than one Claude account, each account’s recap covers that account only.

### Why is some of my Claude Code or Cowork work missing?

Your recap reads sessions and tasks that run in the cloud. If you ran many, only the newest are read, so older ones can be missing. For a long session, only the start is read, and in a few cases a long session is left out. A session can also be missing if it couldn't be read when your recap was made. A recap that was saved before November 24 doesn't include sessions until you regenerate it. Work that runs only on your computer isn't included, nor are cloud sessions where we can tell Claude used a tool on your computer, phone, or browser.

### Is my recap in my data export?

Your saved recaps are included, even those that the Reflect page doesn't show, for example with memory off or, until we delete them, from earlier months. Recaps that you deleted aren't. Nor is any other recap that the app hides, for example because a chat, session, or task that it used was deleted, or a newer recap for the same months replaced it. In some cases, a recap of a deleted chat, session, or task can stay stored for longer, and may appear in your data export until it's removed.

Data exports don't include the record of the time you have Claude open, the list of chats that a recap used, or your break reminder and quiet hours settings. You can export your data on the web or Claude Desktop.
---

SOURCE: https://support.claude.com/en/articles/15672868-set-break-reminders-and-quiet-hours

# Set break reminders and quiet hours

Break reminders and quiet hours are optional controls you can enable in your Claude settings. A break reminder gives you a gentle nudge after you’ve spent a set amount of time with Claude in a day. Quiet hours add light friction during windows you’ve set aside for something else. Neither is a hard lock, so you can always continue past them.

Break reminders and quiet hours are in beta on Free, Pro, Max, and Ultra plans. You set them in Claude on the web or Claude Desktop, and they apply across the web, Claude Desktop, and Claude Mobile.

## Set a break reminder

1. Go to **Settings > Wellbeing** (or **Settings > Time and focus** in the older Settings layout).

2. Under **Break reminders**, use the dropdowns to choose how much daily time with Claude should pass before you get a nudge.

When you reach the amount you set, Claude shows a reminder. You can stop, snooze it, or dismiss it and keep going.

## Set quiet hours

1. Go to **Settings > Wellbeing** (or **Settings > Time and focus** in the older Settings layout).

2. Under **Quiet hours**, click the days of the week you want quiet hours to apply.

3. Choose the start and end times for those days.

If you open Claude during your quiet hours, you’ll see a reminder that you set this time aside. Choose “Continue” to proceed or come back later.

## Change or remove a setting

Return to **Settings > Wellbeing** (or **Settings > Time and focus** in the older Settings layout) to edit your break reminder or quiet hours. To remove a break reminder, clear the dropdowns. To remove quiet hours from a day, click that day to deselect it.

## How these relate to your monthly recap

In the older Settings layout, these controls also appear as a "Set quiet hours and breaks" link on your monthly recap (**Settings > Reflect**), but they work independently. You can set them without ever opening your recap, and turning the recap off doesn't clear them. Learn more about **[the monthly recap](https://support.claude.com/en/articles/15672559)**.

**Note:** Break reminders and quiet hours are boundaries you choose for yourself. They’re separate from your plan’s usage limits. For information on plan usage, see **[How do usage and length limits work?](https://support.claude.com/en/articles/11647753)**
---

SOURCE: https://support.claude.com/en/articles/16059458-inference-hooks-overview

# Inference hooks overview

Inference hooks lets your compliance team inspect and enforce policy on every prompt, tool call response, and uploaded file text before it reaches Claude.

Inference hooks are generally available to Enterprise plans and cover Claude, Claude Code, Cowork, and all other Claude Enterprise products. They can be turned on and managed by Owners and Primary Owners.

When you turn on inference hooks, Claude sends every prompt to a server you host before it starts generating a response. It also sends every tool call to that server before the tool runs. Your server checks the prompt against your policy, then answers **allow** or **deny**. Claude only continues once it has that answer.

Because this check happens inside Claude’s infrastructure rather than on someone's device, it doesn't rely on anything installed on employees' devices. One setup covers your whole organization: Claude, Claude Code, Cowork, and more, including tool calls made through skills, plugins, and connected tools.

Common uses include data loss prevention, real-time transcript archival, and enforcing your own organization’s policies.

## Technical documentation

For the full technical documentation, including configuring and monitoring the hook, implementing an endpoint, verifying request signatures, and the API reference, see **[Inference hooks](https://platform.claude.com/docs/en/manage-claude/inference-hooks)**.
---

SOURCE: https://support.claude.com/en/articles/16559896-set-up-claude-for-teachers-for-your-school-or-district

# Set up Claude for Teachers for your school or district

**[Claude for Teachers](https://claude.com/solutions/teachers)** is free for verified US K-12 educators through July 30, 2028, whether you sign up as an individual teacher or your school or district sets up an organization for everyone.

This guide explains how an authorized administrator sets up a free Claude Enterprise organization for their teachers and what comes with it. It's written for district technology leaders and school IT staff.

## What you get

Your school staff get the full Enterprise product (Claude on web, desktop, and mobile, plus Claude Code, Cowork, and Claude Design), the K-12 teaching plugin, the Learning Commons connector with state standards, underlying learning components and progressions, and high-quality curricula, and the same usage allowance as an individual Claude for Teachers account, at no cost. Admins choose which features, models, and connectors are enabled.

Your organization gets one set of **[K-12 terms and a data processing agreement](https://support.claude.com/en/articles/15926041-claude-for-teachers-your-data-and-our-terms)** accepted once for everyone, standard Enterprise admin controls (verified domains, SSO, automatic account creation, roles, usage, and the Compliance API), and a way to bring existing teacher accounts on your domain into the organization.

**Note:** Claude for Teachers is for educators, not students. Student accounts aren't part of this offering.

## Who can apply

US K-12 schools and districts qualify. The person applying must be authorized to set up technology for the school or district, and must apply with a school or district email address.

**Important:** Only one application can be open per email domain at a time, so coordinate within your district so the right person applies. This should be an administrator who can accept the K-12 terms on behalf of all district staff. If you have any issues with your application, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

## Set up your organization

You'll need your school or district email, a document showing your role (such as an employee ID), access to your domain's DNS records, and access to your identity provider.

1. **Apply and accept the K-12 terms**. Go to **[claude.ai/k12districts](https://claude.ai/k12districts)**, confirm you're authorized, and accept the **[US K-12 Terms of Service](https://www.anthropic.com/legal/k12-terms)**, **[US K-12 Public Sector Addendum](https://anthropic.com/legal/k12-addendum),** and **[US K-12 Data Processing Agreement](https://www.anthropic.com/legal/k12-dpa)**.

2. **Verify your school or district.** Our partner Goodstack confirms your affiliation. When approved, you'll get an email link to your new organization.

3. **Verify your email domain**. Add your district's email domain, publish the DNS TXT record shown on the page, and click Verify. Seats open and the free Claude for Teachers plan applies automatically.

4. **Set up SSO and automatic account creation.** Connect your identity provider, turn on Require SSO, turn on just-in-time or SCIM provisioning, and turn on Restrict organization creation so district emails can't create personal Claude accounts. Once automatic account creation is on, email invitations are disabled. See **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**.

5. **Bring your teachers in.** Before you start the migration, make sure you have enough seats for everyone you expect to migrate. Your organization starts with a limit of 500 seats. To ask for more, go to **[Organization settings > Members](https://claude.ai/admin-settings/members)** and click "Request more seats." Click "Migrate accounts" using your domains to start a 30-day window. Every existing Claude account on your domain, including individual Claude for Teachers accounts, is notified and chooses to bring what they can, start fresh, or do nothing. Not everything can move. If they do nothing, the account closes at the deadline and will be deleted, along with its data, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**. Ask teachers to export and download their data before the deadline, from **[Organization settings > Data and privacy](https://claude.ai/admin-settings/data-privacy-controls)**. If they can't export, they should **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support#h_d6fc679aa4)** before the deadline. Teachers who join later sign in with SSO and land in your organization directly. For more information, see **[Claim and migrate accounts on your domain](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**. Teachers can read **[Respond to an Enterprise domain claim on your Claude account](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**.

## Manage your organization

Your organization comes with the standard Enterprise admin controls, all in **Organization settings**. You can manage members and assign roles that control which features, models, and connectors each teacher can use; require district SSO and provision members through SCIM; verify domains and block personal accounts on them; choose which connectors teachers can reach (none are on by default); set a default model and organization-wide instructions; and track usage.

For the full set of admin articles, see the **[Admin management](https://support.claude.com/en/collections/9811449-admin-management)** collection and **[What is the Enterprise plan?](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)**

## Get help

For setup questions, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)**. Districts working with an Anthropic account team can also reach out to their contact for procurement paperwork, security reviews, or multi-organization setups.
---

SOURCE: https://support.claude.com/en/articles/16563838-get-started-with-claude-science

# Get started with Claude Science

Claude Science is Anthropic's desktop app for scientific research, currently in beta.

Claude Science is available in beta for Pro, Max, Ultra, Team, and Enterprise plans; on Team and Enterprise plans, an Owner or Primary Owner must first turn it on in **[Organization settings > Claude Science](https://claude.ai/admin-settings/claude-science)**, except on the **[Claude Team plan for scientists](https://support.claude.com/en/articles/16634237)**, where it's on by default.

The Claude Science app runs on macOS 13 or later, Windows 11 (x64), and Linux x64.

Claude Science pairs Claude with a research and analysis environment on your computer: you describe a research task in plain language, and Claude writes and runs code in a sandbox, reads the folders you give it, pulls data from scientific databases through connectors, connects to your own compute clusters, performs long data analyses, and saves results as versioned artifacts with a full provenance record.

For installation, sign-in help, admin controls, what's not available yet, and the changelog, refer to our documentation on Claude Docs: **[Claude Science](https://claude.com/docs/claude-science)**.

To download the app, visit our **[Claude Science product page](https://claude.com/product/claude-science)**.
---

SOURCE: https://support.claude.com/en/articles/16893491-get-started-with-smart-reports

# Get started with smart reports

**[Smart reports](https://claude.com/resources/articles/smart-reports-surveys-pooled-budgets)** analyze how a team uses Claude and report on the work getting done, what it costs at list price, where sessions run into friction, and which repeated patterns are worth packaging as shared skills. This guide explains how smart reports work, what appears in a smart report, and how to create, share, and delete them.

Each organization can run up to 10 reports per month at no charge. Reports that are queued or in progress count toward this limit, and reports that fail don't.

When your organization reaches its limit, you can’t create new reports. The smart reports page shows the date your limit resets, which is the first day of the next calendar month. If you need more reports before then, contact your account team.

Smart reports are available on Claude Enterprise plans and are off by default, so they must be turned on in your organization's settings.

Claude Enterprise organizations can’t use smart reports if they use customer-managed encryption keys (CMEK), a HIPAA configuration, or a hybrid deployment that runs inference on their own cloud provider. If your organization uses zero data retention for Claude Code, smart reports cover chat and Claude Cowork and leave out Claude Code.

**Important:** Smart reports help you understand adoption and plan your investment in Claude. They aren't designed and should not be used for evaluating individual performance or making employment decisions.

## How smart reports work

First, a Primary Owner, Owner, Admin, or someone with a custom role with analytics view access chooses what the report covers: a team, a time range of up to the last 28 days, one or more products (chat, Claude Code, Claude Cowork, or the unified chat and Cowork experience), the focus areas for the analysis, and any custom questions you’d like Claude to answer while analyzing the transcripts.

Claude then reads a sample of transcripts in that scope, groups them into workstreams and types of outputs, attaches spend to each group, and writes up what it found. Every chart is interactive. Click a workstream to open the sessions inside it, ranked by cost, each with a one-paragraph summary, the product used, the date, and the output type. You can filter by subcategory and download the report as HTML with drilldowns intact.

Sessions that Claude identifies as involving restricted topics, including personal conversations, are used only for aggregate analysis and don’t include summaries (see **[Privacy guardrails](#h_7b22bb48c1)**). Personal conversations also don’t include individual sessions or names. Admins can delete any report (see **[Delete smart reports](#h_765fe12f41)**).

## Information included in smart reports

Each report includes the following sections:

### Workstreams

Workstreams shows what the group used Claude for most, by sessions and by spend, side by side.



### Deliverables produced

Deliverables produced groups sessions by the type of output that was produced. For example, analysis, documentation, content drafts, and code.



### Cost per session by type of output

Cost per session by type of output  shows the average spend per session for each kind of output so you can see what's cheap or expensive to produce.

### Task outcomes

Task outcomes  shows what each session produced.

### Most common pain points

Most common pain points shows what got in the way, by category. For example, a connector that wasn’t set up, output that didn’t match the ask, approval or sign-in gating, tool failures, or rework loops.



Click into a category to see more information:



### Inefficiencies

Inefficiencies counts sessions that produced nothing usable and sessions that were personal or off-topic, with their cost (shown only as an aggregate count and cost, with no summaries or drilldown).



### Complex, autonomous work

Complex, autonomous work shows  sessions scoring highest on task complexity, time saved, how long Claude worked on its own, and the expertise required.



### New to the organization

This section shows work that was new to your organization.

### Automating their own work

This section shows work that people have automated for themselves.

### Most expensive sessions

Most expensive sessions lists where spend concentrates.



### Answers to custom questions

Before running a smart report, you can select a pre-built template or one you’ve saved to steer the analysis towards those questions, and customize those questions to your specific requirements. If you added custom questions, the answers appear in their own section with the sessions that informed them. You can't ask questions about restricted topics (see **[Privacy guardrails](#h_7b22bb48c1)**).

### Custom insights

Custom insights shows the answers to the questions your organization added, which Claude answers for every analyzed session. Each answer shows its share of sessions and spend. Select a bar to see its sessions.

### Recommendations

Recommendations brings the report's suggestions together in one list, including recurring workflows to turn into skills, examples of complex work from across the team, and rules to add to your code repository. To send a finding to the people who can act on it, share it as an artifact.

This section also identifies people whose work is being held back by their spend limit. If you have billing permission and you're using the report's attributed view, you can raise their spend limit from the report.

## Before you begin

- **Role required to enable smart reports for your Enterprise organization:** Primary Owner or Owner

- **Role required to create and view reports:** Primary Owner, Owner, Admin, or a custom role with Analytics view access

- **Role required to delegate access to smart reports to specific team leads or department heads without making them admins:** Primary Owner, Owner, or a custom role with both Analytics and Identity & Access permissions

## Enable smart reports for your organization

An Owner or Primary Owner can take the following steps to enable smart reports for their organization:

1. Navigate to **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities).**

2. Find the **Analytics** section.

3. Turn on the "Smart reports" toggle, which is off by default. This makes smart reports available to your organization’s admins with analytics access.

4. (Optional) Turn on the "Allow attribution to individual users" toggle, which is off by default. This toggle controls whether report viewers can ever see who ran a given session, and each time a viewer reveals names, that action is logged.

  1. **If the toggle is off:** every drilldown shows "User" in place of a name and hides session IDs.

  2. **If the toggle is on:** drilldowns still show "User" by default. The person viewing the report gets an in-report control to reveal member names and session IDs. Unveils are logged.

After you've successfully completed these steps, smart reports are enabled for your Enterprise organization.

You can manage access to let team leads or department heads run smart reports without making them admins. Learn how to **[let team members run smart reports for specific groups](https://support.claude.com/en/articles/16948886)**.

## Scope smart reports to specific teams

Smart reports are more useful when they’re scoped to a functional team rather than the whole organization. For example, you can scope your report to sales, finance, marketing, or engineering. Team-level reports produce clusters specific enough to act on and keep the analysis on spend and adoption: what kinds of tasks, which surfaces and connectors, what it costs.

You can scope by:

- **Groups:** You can filter reports by groups that use role-based permissions. Groups can be created manually in **Organization settings > Groups**, or you can sync groups from your identity provider (IdP) if you use SCIM directory sync.

- **Department or cost center:** If your identity provider groups don’t map cleanly to functional teams, pass department and cost center from your IdP and filter on those instead. See the **[Pass department and cost center via SCIM](#h_cde3c2c758)** section for setup instructions.

## Create a smart report

Once smart reports have been turned on for your organization, Primary Owners, Owners, Admins, and custom roles with analytics view access can create and view reports. Delegates with scoped access can also create and view reports, limited to the groups, departments, or cost centers assigned to them. See **[Let team members run smart reports for specific groups](https://support.claude.com/en/articles/16948886)**.

To create a smart report:

1. Navigate to **[Analytics > Smart reports](https://claude.ai/analytics/insights)**.

2. Click "New report."

3. Type a name for your report.

4. Select a specific team or department. Note that this option is only available if you have at least one RBAC group or your organization is in SCIM provisioning and the user payload contains department or cost center fields.

5. Select a date range.

6. Select the products to include in your report.

7. Preview how many sessions will be sampled in your report.

8. Click "Add files" to add documents to help Claude tailor the report.

9. Choose who you want to share the report with.

10. (Optional) Turn on the "Allow attributed view for people you share with" toggle. Note that this option is only available when the org-level "Allow attribution to individual users" toggle is on.

11. Choose a report template, the questions Claude will answer, and any custom insights. You can customize these to your specific requirements.

12. Click "Create report."

Reports usually take a few hours to generate, and they can take longer at busy times. You’ll get an email when the report is ready, and reports also appear in the "Smart reports" list in **[Analytics > Smart reports](https://claude.ai/analytics/insights)**.

## Create custom insights and templates

Custom insights are questions Claude answers for every analyzed session, and the report counts the answers. Custom templates save your questions and custom insights so you can reuse them in future reports.

To add a custom insight while creating a report:

1. Under **Your custom insights**, click "Add custom insight."

2. Enter a name.

3. Under **What should Claude look for in each session?**, describe what Claude should check.

4. Under **Answer**, select "Categories," "Yes or no," or "Scale."

5. Click "Save."

To save your questions and custom insights as a template, click "Save as template" under **Report template**.

## Pass department and cost center via SCIM

If your identity provider groups don’t map to functional teams, you can push the department and cost center as SCIM attributes and filter smart reports on them.

### Which value is used

The value you send in the attribute is what appears in the filter. Send a name (for example, "Finance") rather than a code unless you want the code shown.

### Attribute paths

Use the SCIM enterprise extension:

- Department: `urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department`

- Cost center: `urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:costCenter`

### Example PATCH request

User creation and updates use the same structure as today, with the new attributes added:

```
{
  "schemas": ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],
  "Operations": [
    { "op": "replace", "path": "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department", "value": "Finance" },
    { "op": "replace", "path": "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:costCenter", "value": "CC-1234" }
  ]
}
```

Most IdPs can map their department and cost center user attributes to these paths in the SCIM app configuration. Once values are flowing, they appear as filter options when you create a new report.

## Share smart reports

Smart reports can be shared to individual users in your organization. To share a report:

1. Click "Share."

2. Add people to share with.

3. (Optional) Turn on the "Allow attributed view for people you share with" toggle. Note that this option is only available when the org-level "Allow attribution to individual users" toggle is on.

The report only opens through the sharing link. Only the people it's shared with, and admins who can already view reports, can open that link. You can also pre-share a report while you’re creating it or while it’s still generating, so those people can open the report as soon as it’s ready without the admin having to set up sharing again.

## Delete smart reports

To delete a smart report:

1. Navigate to **[Analytics > Smart reports](https://claude.ai/analytics/insights)**.

2. Click on the three-dot menu for your smart report.

3. Select "Archive."

4. Toggle on "Show archived" at the top of the page.

5. Click on the three-dot menu for your smart report.

6. Select "Delete."

7. Click "Delete report."

## Use cases

- **Attach cost to the work.** See which kinds of work a team does with Claude and what each costs.

- **Find the integration you haven't enabled.** When the same friction shows up across many sessions, the report names it. The fix is often a connector or setting an admin can turn on in minutes.

- **Turn repeated work into a shared skill.** The report identifies the patterns a team keeps reinventing and gives you a starting prompt to package them.

- **Share examples.** Point the rest of the team to sessions that produced a complete pipeline digest or a batch of account briefs so they can follow the same pattern.

- **Bring evidence to renewals.** Walk into a budget conversation with a per-team view of adoption, cost, and output instead of a blended usage number.

## Privacy guardrails

Smart reports have two guardrails for restricted topics. Both are always on, and you can't turn them off:

- **You can’t ask custom questions on restricted topics.** This applies to template questions you customize and to questions you write yourself.

- **Sessions that Claude identifies as involving restricted topics are used only for aggregate analysis.** The report doesn't show a session summary for them.

Restricted topics are:

- **Protected characteristics:** race, ethnicity, national origin, religion, gender identity, age, disability, immigration status

- **Health and medical:** physical or mental health, pregnancy, medical leave, medication, therapy, substance use

- **Union activity:** organizing, collective bargaining, coworkers discussing pay or working conditions

- **Harassment, whistleblower, or legal:** harassment or discrimination complaints, whistleblower reports, privileged legal content about the workplace

- **Political or religious views**

- **Personal life:** family, relationships, personal finances, personal legal troubles, other non-work life

- **Sentiment about people:** feelings about a specific named person, or that person's morale
---

SOURCE: https://support.claude.com/en/articles/16923645-get-started-with-claude-docs

# Get started with Claude Docs

Claude Docs lets you write living documents with Claude and the people you work with. Ask for a doc in any conversation, and Claude drafts it in front of you, asks clarifying questions up front, and leaves comments explaining its choices. You can edit the doc yourself, ask Claude for the next pass, and share it by link, without moving your work into another tool.

This guide covers creating your first doc, editing it with Claude and your team, and sharing or exporting it when it's ready.

**[Create an artifact with Claude](https://claude.ai/artifacts)**

Claude Docs is available on Free, Pro, Max, Ultra, Team, and Enterprise plans, and it's on by default. On Enterprise plans, it turns on by default on October 15, 2026, and owners can turn it on before then in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

---

## How Claude Docs works

A doc is a rich-text document saved to your Claude account. It can include headings, tables, and other formatting, and it can have more than one tab, like sections of a notebook. Every doc you create is saved in the **Artifacts** tab, so you can find it again from any conversation.

Claude starts from the context it already has. When you ask for a doc, Claude can draw on your files, memory, projects, skills, and the apps you've connected, so you don't start from a blank page.

The person who creates a doc is its owner. Anyone the owner shares it with can view, comment on, or edit it. Claude works on a doc only when a signed-in person asks it to, and it can't do anything that person doesn't have permission to do. Every change is attributed to whoever made it, whether that's a person or Claude.

## Create a doc

### From a conversation

Ask Claude for a doc in any conversation. For example:

- "Turn the plan we just worked through into a product spec I can share with the team."

- "Draft this week's status report from my notes and last week's numbers."

- "Write an onboarding guide for new hires from the benefits deck in my Google Drive."

- "Pull my notes on this account into a one-page brief for tomorrow's call."

Claude asks a few questions before it starts, then drafts the doc on screen. You can also start your request with /docs, or by selecting “Output” then “Docs” from the message box.

### From the Artifacts tab

1. Go to the **[Artifacts](https://claude.ai/artifacts)** tab.

2. Select a Docs template from the gallery.

3. Describe the doc you want.

### Where you can create docs

You can ask for a doc wherever you talk to Claude:

- **Claude on web and desktop:** Ask in any conversation, or start from the Artifacts tab.

- **Claude Code:** Ask Claude to turn the session you're in into a spec, runbook, or readout. On desktop, the doc opens in the side panel. In the terminal, Claude gives you a link to open the doc on the web.

- **Claude app for iOS and Android:** Ask for a doc in any conversation and check back later for the result. Open it from the **Artifacts** tab to view it full screen. You can also edit a doc.

### Tips for better results

A good request says what the doc is for, who will read it, and what it should cover. "A two-page launch brief for our sales team covering pricing, timing, and the top three customer questions" gets you further than "a launch brief." If the content lives somewhere specific, name the file or connected app Claude should use.

## Edit your doc

Nothing is locked while Claude works. You can edit alongside Claude at any time, and the final say is always yours.

### Edit directly

Click into the doc and type. Your changes save automatically and appear right away for everyone who has the doc open.

### Ask Claude

Ask for changes in the conversation, like "Tighten the intro and add a risks section." Claude edits the doc and tells you what changed.

### Use comments

Select text and leave a comment for your collaborators. To ask Claude for an edit, mention @Claude in a comment. Claude replies in the thread, makes the change, and explains what it did and why. Claude also leaves its own comments while drafting, to explain its choices or ask you a question.

### Add charts and visuals

Instead of pasting in screenshots, ask Claude to add a chart, diagram, graph, or timeline to your doc. Claude pulls the data from your connected apps and builds the chart in the doc. Charts and diagrams don't update on their own, even when the data comes from a connected app like Salesforce or Google Sheets. To refresh one, ask Claude to pull the latest data.

### Work on a doc with your team

People with edit access can work on the same doc at the same time as you and Claude, and everyone's edits appear in real time. Claude always acts with the permissions of the person who asked, so it can't edit a doc for someone who only has view access.

---

## Use Claude Docs with a keyboard

To get into and out of the artifact panel, see **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**. That article also explains what focus means, what to do on a Mac laptop or in Safari, and how shortcuts are written. For the full list of shortcuts, including the keys for tables, images, links, and the list of doc tabs, see **[Claude Docs keyboard shortcuts](https://support.claude.com/en/articles/17458093)**.

This section calls a doc's tabs doc tabs, so they aren't confused with the Tab key.

### Open the list of keyboard shortcuts

Claude Docs lists its own shortcuts. With focus anywhere inside a doc, press Cmd+/ (Ctrl+/ on Windows). It works while you're typing and in a doc you can only view. When focus isn't in a text box, ? on its own opens the list too. Escape closes it and puts you back where you were. From the panel's header, Cmd+/ (Ctrl+/ on Windows) opens the shortcut list for Claude itself, which doesn't cover artifacts.

**Note:** On keyboards where / is typed with Shift+7, such as German, Italian, and Nordic layouts, Cmd+/ (Ctrl+/ on Windows) doesn't open the list: on those keyboards it's the numbered list shortcut. Press Escape to leave the text, and then press ?.

### Move into and out of the text

In a doc's text, Tab works the way it does in a word processor: it indents a list item, moves to the next table cell, or moves between the title and the body. It doesn't leave the text.

To move into the text:

1. Press Tab from the panel's header to reach the doc's toolbar. If you can only view or comment on the doc and the list of doc tabs is shown beside the text, the toolbar may have no buttons for you, and Tab then goes to that list.

2. Keep pressing Tab. You pass the list of doc tabs, if it's shown beside the text, and the comments, if the doc has any, and then reach the text. How many presses it takes depends on what the doc contains.

To leave the text:

1. Press Escape. If the formatting toolbar or another pop-up is showing, this closes it.

2. Press Escape again if you need to. Focus moves to the doc tabs button at the start of the doc's toolbar, which shows the name of the doc tab you're on. If the list of doc tabs is shown beside the text, the button just says "Tabs". In a doc you can only view or comment on, there's no button while the list is shown, and focus moves into the list instead: to the doc tab you're on, or to the row you were last on.

3. Press Tab to go back toward the text (you pass the list of doc tabs, if it's shown beside the text and you aren't already in it, then the comments, if the doc has any), or keep pressing Escape to reach the artifact panel.

### Format text

The usual shortcuts work in the text, such as Cmd+B (Ctrl+B on Windows) for bold, and a screen reader announces the result. To use the formatting toolbar instead:

1. Select some text.

2. Press Cmd+F6 (Ctrl+F6 on Windows). Focus moves to the formatting toolbar.

3. Press the Left arrow or Right arrow key to move between its buttons.

4. Press Return or Space to use a button. To open a button's drop-down, such as text style or list type, press the Down arrow key.

5. Press Escape or Tab to go back to the text. Your selection is kept.

Focus stays in the toolbar after you use a formatting button, so you can apply more than one format. Tab from the text never reaches this toolbar.

In a doc, move to the formatting toolbar with Cmd+F6 (Ctrl+F6 on Windows) before you use its buttons. If your screen reader's own cursor lands on the toolbar another way, some of its buttons, such as "Comment" and "Link," ask you to press the shortcut first.

### Comment in a doc

To add a comment:

1. Select the text you want to comment on.

2. Press Cmd+Option+M (Ctrl+Alt+M on Windows). The "Add a comment" box opens with focus in it.

3. Type your comment. Shift+Return makes a new line, and @ mentions someone.

4. Press Return to post. Focus moves to your new comment.

Press Escape in the box to discard the draft and go back to the text with your selection kept. Where Claude is available in the doc, a "Send to Claude" checkbox comes before the send button. It starts selected, and after that it stays the way you last left it in that doc.

To read the comments on a doc, press Escape to leave the text, and then press Tab until you reach them (if the list of doc tabs is shown beside the text, you pass it first).

What you reach depends on how wide the panel is:

- Beside a conversation, the panel is usually narrow, and comments show as icons in the margin. Each press of Tab moves to the next icon, and Return opens it. Comments also show as icons in a doc whose page width is set to Wide, and when the list of doc tabs beside the text leaves no room for them.

- Otherwise, in a wider panel, comments sit beside the text, and Tab moves onto them once. Press the Down arrow or Up arrow key to move between them, and Return or Space to open one.

In an open comment, Return moves into its reply field, and Escape closes it.

---

## Share a doc

Docs start private to you. Share a doc the way you share any artifact: open it and click "Share." Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

A few things are different for docs:

- **Access levels:** People you share a doc with can view, comment on, or edit it. Viewers can read the doc. Commenters can read and comment on it. Editors can read, edit, comment on, and export it.

- **Outside your organization:** Where your plan and your organization's settings allow it, you can invite people by email or turn on "Anyone with the link." People you invite sign in to Claude with the address you invited. People who use the link sign in to Claude and can only view the doc. Free plans can't send invitations, and email invitations are off by default on Enterprise plans.

- **People you invite from outside your organization:** They can ask their own Claude to work on the doc, within the access you gave them. Learn more about **[what people you invite can do](https://support.claude.com/en/articles/9547008-share-artifacts#h_13ad8c9c2c)**.

- **Renaming and deleting:** Only the owner can rename or delete a doc.

### Who you can share with

- **Team and Enterprise plans:** Invite specific people or a group, or share with everyone in your organization. You can also share outside your organization when an Owner allows it.

    **Free, Pro, Max, and Ultra plans:** Share with anyone who has the link. On Pro, Max, and Ultra plans, you can also invite people by email.

Opening a shared doc requires a Claude account.

### Access levels

- **Viewers** can read the doc.

- **Commenters** can read and comment on the doc.

- **Editors** can read, edit, comment on, and export the doc.

Only the owner can rename or delete a doc.

**Important:** Deleting a doc is permanent. There's no trash, and the doc becomes unavailable to everyone you shared it with after you delete it.

## Export a doc

To export a doc, click "Export" and choose a format:

- Word (.docx)

- PDF (.pdf)

- Markdown (.md)

- Google Docs

You can also ask Claude to turn a doc into a presentation with Claude Slides.

---

## Usage

Claude Docs counts toward your plan's usage limits, like the rest of your work with Claude. Larger requests, like drafting a long doc from several sources, use more of your limit than a typical message. Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**.

---

## Turn on Claude Docs for your organization

This section is for Owners and Primary Owners on Team and Enterprise plans.

Owners turn Claude Docs on or off in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. On Enterprise plans, owners can also limit it to specific groups with custom roles. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**, which also covers offboarding and the Compliance API.

---

## Current limitations

A few things to be aware of:

- **Version history:** When the artifact panel is too narrow to show version history beside the text, version history opens over the text, and Tab from the doc's toolbar doesn't reach it yet.

- **Charts and diagrams:** Charts and diagrams don't update automatically. Ask Claude to pull the latest data from your connected apps.

- **Compliance logging:** Activity inside a doc, like edits and comments, isn't recorded in the Compliance API yet.

- **Mobile:** You can't change sharing settings in the Claude app for iOS and Android.

- **VoiceOver and typing:** In Chrome versions 150 to 152, and in Claude Desktop, VoiceOver doesn't read text as you type or move through it in a doc. Use Chrome 153 or later. Safari works for docs too.
---

SOURCE: https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides

# Use Claude in Google Docs, Sheets, and Slides

Claude for Google Workspace adds a Claude sidebar to Google Docs, Google Sheets, and Google Slides. Claude reads the file you have open and edits it directly, so you can draft, analyze, restructure, and restyle without copying content back and forth.

Claude for Google Workspace is available in beta for Pro, Max, Ultra, Team, and Enterprise plans. You also need a Google account that is allowed to install Google Workspace Marketplace apps.

With Claude for Google Workspace, you can:

- Ask questions about the document, spreadsheet, or deck you have open and get answers that cite where they came from.

- Have Claude make the edits for you, in place, with every change visible in version history.

- Build spreadsheet models, write and fix formulas, and clean up data in Sheets.

- Draft, rewrite, and restructure long documents in Docs.

- Create new slides or tighten and restyle existing ones in Slides.

- Use the connectors your organization has already set up in Claude, from inside the sidebar.

This is different from the **[Google Workspace connectors](https://support.claude.com/en/articles/10166901)** in Claude, which let Claude search and reference your Drive, Gmail, and Calendar while you chat at claude.ai. The extension works the other way around: Claude comes to the file you’re already in.

## Quick start

If your organization already allows Marketplace apps, this takes about two minutes.

1. Install Claude from the **[Google Workspace Marketplace listing](https://workspace.google.com/marketplace/app/claude/12459801340)** and click "Install.” If an admin has already installed it for you, skip this step.

2. Open a Google Docs, Sheets, or Slides file and go to Extensions > Claude > “Open Claude":



3. The first time, Google asks you to allow two permissions. Review them and click "Allow":

  

4. Sign in with your Claude account in the sidebar, and optionally enable your connectors.

5. Then ask Claude something about the file. Try "Summarize this document in five bullets" or "What does column F calculate?"

If the install button is greyed out or you see "This application is not allowed by your administrator,” your Google Workspace admin needs to allow or install Claude first. See **[Install for your organization](https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides#h_2118c53c4b)** below.

## Install Claude for Google Workspace

There are two ways to install: for yourself, or for your whole organization. Which one you can use depends on your Google Workspace admin's Marketplace settings, not on your Claude plan.

### Install for yourself

1. Open the **[Claude listing](https://workspace.google.com/marketplace/app/claude/12459801340)** in the Google Workspace Marketplace.

2. Click "Install,” choose the Google account you use for Docs, Sheets, and Slides, and click "Continue.”

3. Review the permissions and click "Allow.”

4. Reload any Docs, Sheets, or Slides files you already have open. Claude now appears under the Extensions menu in all three.

One install covers Docs, Sheets, and Slides. You do not install three separate extensions.

### Install for your organization

Google Workspace super administrators can install Claude for everyone, or for specific groups or organizational units, so users don't have to install it themselves.

1. Open the **[Claude listing](https://workspace.google.com/marketplace/app/claude/12459801340)** while signed in as a super admin.

2. Click "Admin install,” then "Continue.”

3. Choose "Everyone at your organization,” or "Certain groups or organizational units," and pick who should get Claude.

4. Review the data access and terms, tick the agreement box, and click "Finish.”

5. Ask users to reload any open files. Claude appears under **Extensions** without any action on their part.

To remove Claude later, go to the Google Admin console, Apps, Google Workspace Marketplace apps, Apps list, select “Claude,” and click "Uninstall app.” Removal takes effect for all users the next time they reload a file.

### If your organization blocks Marketplace apps

Many organizations block Marketplace installs by default. An admin has two options in the Google Admin console under Apps, Google Workspace Marketplace apps, Settings:

- **Allowlist Claude** so users can install it themselves: set Marketplace access to "Allow users to install and run only allowlisted apps,” then add Claude to the allowlist under Apps list, Allowlist app.

- **Admin install it** using the steps above. Admin install works even while user installs are blocked.

Users who try to install a blocked app see “This application is not allowed by your administrator.” That message comes from Google, not Claude, and only a Workspace admin can clear it.

## What you can ask Claude to do

Claude works best when you tell it the outcome you want and let it figure out the steps. You can select text, cells, or a slide first to point Claude at a specific part of the file.

### In Google Docs

- "Rewrite the executive summary so it leads with the recommendation and fits in one paragraph."

- "This brief is 14 pages. Cut it to 6 without losing any of the numbered requirements."

- "Turn the notes under 'Next steps' into a table with owner, action, and due date."

- "Check this contract for defined terms that are used but never defined."

- "Make every heading sentence case and fix the numbering in section 4."

### In Google Sheets

- "Walk me through how the total in H42 is calculated and flag anything hardcoded."

- "Build a three-statement model on a new tab from the assumptions in 'Inputs'."

- "Column D has dates in three different formats. Normalize them to YYYY-MM-DD."

- "Find why the VLOOKUP in the Summary tab returns #N/A for some rows and fix it."

- "Add a sensitivity table for price and volume, plus a chart of revenue by quarter."

### In Google Slides

- "Draft a five-slide project update from the bullet points in the speaker notes on slide 1."

- "Slide 7 is a wall of text. Split it into two slides and keep the deck's styling."

- "Make the titles across the deck parallel and under eight words each."

- "Add a bar chart of the regional numbers on slide 4, matching the deck's colors."

- "Restyle this deck to use the fonts and colors from the title slide."

Claude can also answer questions without editing anything: "What changed between the Q2 and Q3 tabs?" or "Which slides mention pricing?"

## How Claude works in your file

### Claude reads the file you have open, and only that file

When you send a message, Claude reads the relevant parts of the open file, plus whatever you have selected. Apart from content from any connectors you turn on, it cannot see other files in your Drive, your email, or your calendar. If you need Claude to use content from somewhere else, paste it into the chat or attach a file.

### Edits happen in place, as you

Claude makes changes directly in the document, spreadsheet, or deck. Google records them under your name, so they appear in File, Version history like any edit you make yourself. To undo something Claude did, use Undo for the last change or restore an earlier version from version history.

## You choose how much Claude asks first

The mode selector at the bottom of the sidebar has two settings:

| **Mode**                   | **What happens**                                                                                                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ask before edits (default) | Claude shows you what it is about to do, in plain language, and waits for you to click “Allow.”                                                                                     |
| Accept all edits           | Claude makes ordinary content edits without stopping. It still pauses for approval on anything that touches links, external images, web addresses, or someone's access to the file. |

In Google Docs, you also prompt Claude to propose text changes as cards you accept or reject one at a time, similar to suggestions.

### Some actions always need your approval, and some are never allowed

Regardless of mode, Claude stops and asks before it inserts an image from a web address, adds a link, or removes anyone's access. These show a "Security review" label and there is no "always allow" option for them.

Claude cannot share the file, give anyone access, or change who owns it. It also cannot create menus or scheduled automations, or load arbitrary web pages into your file. These requests are refused even if you ask.

### What else is in the sidebar

- **Model picker.** Choose the Claude model for the conversation.

- **Connectors.** Connectors your organization has enabled in Claude appear in the + menu. Add new ones at claude.ai, not in the sidebar.

- **Files and images.** Attach reference files (up to 20 per message, 30 MB per document, 10 MB per image) for Claude to read alongside the open file.

- **Web search.** Toggle “Search the web” when you want Claude to look things up. Off by default.

- **Chat history.** Conversations are saved per file in your browser and come back when you reopen Claude in that file. They do not sync across devices or browsers, and a copy of the file starts fresh.

---

## Current limitations

Claude for Google Workspace is in beta. These are the limits people ask about most. Several are deliberate, because the permissions that would lift them would also widen what the extension can access.

### All three apps

- Works only in Google Docs, Sheets, and Slides files. Google doesn’t support extensions in Word, Excel, or PowerPoint files, even when you open them in Docs, Sheets, or Slides. To use Claude on one, convert it first (**File > Save as Google Docs**, **Save as Google Sheets**, or **Save as Google Slides**) and open Claude in the new file.

- Works only on the file it’s opened in. Claude can’t open, create, or copy other files in Drive, and can’t export the file as a PDF or download.

- Keep the sidebar open while Claude is working. Closing it stops the current task.

- Use Chrome, Edge, or Safari. Firefox is not supported in this beta; the sidebar loads but actions do not complete.

- Voice dictation is not available in the sidebar.

- A single long operation can run for up to six minutes before Google stops it. For very large jobs, ask Claude to work in stages.

- "Work across apps" (handing a task between Excel, Word, and PowerPoint) is a Microsoft 365 feature and is not available in Google Workspace.

### Google Docs

- Claude cannot read, reply to, or resolve comments. Paste a comment into the chat if you want Claude to act on it.

- Claude cannot accept or reject existing suggestions, and its own edits land as direct edits, not suggestions. Use "Ask before edits" if you want to review each change first.

- Claude cannot create, rename, or reorder document tabs. It can read and edit the content of every tab.

### Google Sheets

- Connected Sheets tabs (live BigQuery data) cannot be read or edited. Use Data, Data connectors, Extract to pull the rows into a regular tab first.

- Claude cannot create triggers, custom menus, or scheduled refreshes.

### Google Slides

- Charts Claude creates are inserted as images, not linked Sheets charts, so they do not update when numbers change. Ask Claude to regenerate the chart instead.

- Claude cannot refresh an existing linked chart. Click “Update” on the chart yourself after changing the source sheet.

- Claude cannot insert images from a web address without your approval each time.

---

## Security, privacy, and admin controls

Claude sees only the file you have open, plus any connectors you turn on, your content is handled under your existing Claude terms and is not used for training, and Google Workspace admins control who has the extension.

### Permissions Claude asks Google for

Claude requests two Google permissions, the minimum needed to show a sidebar and edit the file it is opened in. It does not request access to Drive, Gmail, Calendar, your contacts, or the ability to make network requests from your file.

| **Permission Google shows you**                                                                       | **Why Claude needs it**                                                                                                  |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Display and run third-party web content in prompts and sidebars inside Google applications            | Shows the Claude sidebar inside Docs, Sheets, and Slides                                                                 |
| View and manage documents, spreadsheets, or presentations that this application has been installed in | Lets Claude read and edit the one file you opened it in. Google enforces this: the extension cannot open any other file. |

### How your data is handled

- Content from the open file, your messages, and any files you attach are sent to Claude to generate a response. For Team and Enterprise plans, this is governed by your organization's Commercial Terms and Data Processing Addendum. For Pro, Max, and Ultra, it is governed by the Consumer Terms and Privacy Policy.

- Anthropic does not use this content to train its models. Use of data received from Google Workspace APIs adheres to the **[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)**, including the Limited Use requirements.

- Inputs and outputs are deleted from Anthropic's systems within 30 days, except as described in **[How long do you store my organization's data?](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data) The extension does not inherit custom data retention settings your organization may have set.**

- Chat history is stored locally in your browser, per file and is not synced across devices. Clear it from Settings in the sidebar.

- On Enterprise plans, sessions from the Google extension are available through the Compliance API, including prompts, responses, tool calls, and the edits Claude made.

### Enterprise security controls

How the standard Claude Enterprise controls apply to the Google Workspace extension today:

- **Compliance API:** Supported on Enterprise plans. Sessions are captured and returned through the same endpoints and Compliance Access Keys as Claude for Microsoft 365, with prompts, responses, tool calls, and edits.

- **Customer-managed encryption keys (CMEK):** Supported for Enterprise. Conversation data that Anthropic stores is encrypted under the customer’s key with no extra configuration.

- **OpenTelemetry audit export:** Supported. If a Claude admin has configured a custom OpenTelemetry collector for Office agents in Organization settings, sessions from Docs, Sheets, and Slides send the full audit trail to it, including prompts and tool inputs and outputs.

- **Third-party inference (Amazon Bedrock, Google Cloud Vertex AI, Azure AI Foundry, or an LLM gateway):** Not supported in this beta. The extension requires a Claude account sign-in. Claude for Microsoft 365 supports these platforms; the Google Workspace extension does not yet.

- **Zero Data Retention (ZDR):** Not available. Standard retention applies as described above. Because third-party inference is not supported, there is no zero-retention deployment path for the extension today.

- **HIPAA-ready organizations:** Not covered. Do not use the extension with protected health information.

### Admin controls

- **Google Workspace admins** decide who can install or use Claude through Marketplace allowlisting and admin install, scoped to the whole domain, groups, or organizational units. Uninstalling from the Admin console removes it for everyone.

- **Claude admins** control which connectors, skills, and models are available to members. The sidebar inherits those settings from your Claude organization.

- **Users sign in with their Claude account**, including SSO if your organization uses it. API keys and cloud-provider sign-in are not supported in the Google extension.

### Prompt injection

Files can contain instructions written by someone else, sometimes hidden in white text or tiny fonts. Claude treats document content as data rather than commands, labels hidden text it finds, and is designed not to follow a document's instruction to share the file, fetch a link, or contact anyone. You should still review Claude's proposed actions before approving them, especially in files you received from outside your organization.

---

## Troubleshooting

### Claude doesn't appear in the Extensions menu

Extensions only appear in files opened after the install, so if Claude isn’t appearing in the menu, reload the file. If it’s still missing, check that you are signed in to Google with the account Claude was installed for, then ask your Google Workspace admin to confirm Claude is installed or allowlisted for you.

**Tip:** press Alt+/ (Option+/ on Mac) and type "Claude" to find the menu item quickly. If the file is a Word, Excel, or PowerPoint file, Claude won’t appear. Convert it first with **File > Save as Google Docs**, **Sheets**, or **Slides**.”

### "This application is not allowed by your administrator"

Your Google Workspace organization blocks Marketplace apps that are not allowlisted. This is a Google setting. Ask your Workspace admin to allowlist Claude or admin-install it. See If your organization blocks Marketplace apps.

### "Claude for Google Workspace needs a Claude account"

You previously signed in to a Claude add-in with an API key, Amazon Bedrock, Google Vertex AI, or a gateway. The Google extension supports Claude account sign-in only.

### The sidebar opens but nothing happens when I send a message

This can be caused by using Firefox or a browser with strict tracking protection that blocks the sidebar from talking to the document. Switch to Chrome, Edge, or Safari. If you are already on one of those, reload the file and reopen Claude.

### Claude can’t read or change your file, or every action fails

This usually happens when your browser is signed in to more than one Google account. Open the file in a browser window that’s signed in to only one Google account, such as a separate Chrome profile. Then reopen Claude from the **Extensions** menu.

### "This document's Claude add-in script is out of date"

Google is still serving an older version of the extension to this file. Reload the file and reopen Claude. If it persists for more than a few minutes, try again later.

### "Exceeded maximum execution time" or a task stops partway

Google limits a single extension operation to six minutes. Ask Claude to continue, or break the request into smaller steps, for example one tab or ten slides at a time.

### Claude says it can't read a tab in Sheets

The tab is a Connected Sheet backed by BigQuery. Use Data, Data connectors, Extract to copy the rows into a regular tab, then ask again.

### My conversation disappeared

Chat history is saved in your browser per file. It will not be there in a different browser, in a private window, after clearing site data, or in a copy of the file made with File, Make a copy.

---

## Frequently asked questions

### Do I need to install Claude separately for Docs, Sheets, and Slides?

No. One install from the Marketplace adds Claude to all three.

### Can Claude see my other files in Google Drive

Not by default. Google restricts the extension to the single file it is opened in. However, if you have the Google Drive MCP connected, Claude can use that to see other files. This is off by default.

### Can other people in the file see my conversation with Claude?

No. The conversation lives in your browser. Collaborators see Claude's edits in the file and in version history, attributed to you, but not your chat.

### Does Claude keep working if I close the sidebar or the tab?

No. Keep the sidebar open until Claude finishes. You can switch to other browser tabs while it works.

### How do I undo something Claude did?

Use Undo for the most recent change, or File, Version history, See version history to restore an earlier version. Every Claude edit is a normal edit in the file's history.

### Which Claude models can I use?

The same models available to your plan in Claude. Pick one from the model selector at the bottom of the sidebar.

### Is this the same as Claude in Chrome or the Google Drive connector?

No. Claude in Chrome works across web pages in your browser; the Google Workspace connectors let Claude search your Drive, Gmail, and Calendar from claude.ai. This extension puts Claude inside a specific Docs, Sheets, or Slides file and lets it edit that file.

### I use Microsoft 365 as well. Is there an equivalent?

Yes. See **[Claude for Microsoft 365](https://claude.com/claude-for-microsoft-365)**.
---

SOURCE: https://support.claude.com/en/articles/16952186-use-salesforce-in-claude

# Use Salesforce in Claude

Salesforce in Claude is a plugin that brings your Salesforce accounts, opportunities, and pipeline into Claude. It bundles sales skills built by Salesforce along with the Salesforce and Slack connectors, so you can research an account, prep for a call, review your pipeline, and update Salesforce without leaving Claude.

Salesforce in Claude is available in beta on all paid plans for organizations Salesforce approves through its beta sign-up. It currently works in chat and Claude Cowork (web and desktop).

## Get started with Salesforce in Claude

After your admin connects Salesforce for the organization, you just need to link your own Salesforce account so Claude can act on your behalf. If your organization hasn't enabled Salesforce in Claude yet, ask your admin to enable it. Learn more about **[setting up Salesforce in Claude for your organization](https://support.claude.com/en/articles/16952184)**.

To link your Salesforce account in Claude:

1. Navigate to **[Customize > Plugins](https://preview.claude.ai/new#customize/plugins)**.

2. Find and open **Salesforce in Claude.**

3. Click "Add," then click the toggle to enable the plugin if your admin hasn’t already done so for you.

4. Click "Add to Claude." You’ll see a modal with a link to the AgentExchange public listing.

Once connected, you'll sign in with your own Salesforce account. The first time you open the plugin, a setup skill runs automatically. It learns your role and book of business and personalizes the plugin's skills to you. You don't need to configure anything yourself.

Ask Claude a question or give it a task. For example, "Prep me for my renewal call with [account]" or "Show me my accounts that haven't been touched in 30 days."

## What you can do

Salesforce in Claude includes 37 skills for the work account executives do daily, including account research, call prep, pipeline review, and CRM updates.

Some example workflows you can run are:

- **Renewal prep:** Get a brief on an upcoming renewal, pulled from Salesforce, your calendar, and email.

- **Quarterly business review (QBR) decks:** Turn account data into a draft QBR deck.

- **Pipeline coverage:** Review your pipeline against coverage targets and see which deals need attention.

- **Meeting follow-up:** Turn a call transcript or notes into a follow-up email and proposed Salesforce updates.

## Review and approve changes to Salesforce

Salesforce in Claude only sees what your existing Salesforce permissions already allow. By default, Claude asks you to approve each proposed change before it's written.

To review and approve changes to Salesforce:

1. When Claude proposes a change, it shows you the change before making it.

2. Review the proposed change.

3. Select "Allow once," "Always allow," or "Deny."
---

SOURCE: https://support.claude.com/en/articles/17203415-set-up-claude-for-intune

# Set up Claude for Intune

Claude for Intune is a managed version of Claude for iOS for organizations that use Microsoft Intune. This article explains how to add Claude for Intune in the Microsoft Intune admin center, turn on browser single sign-on (SSO), and tell employees which app to install.

## What is Claude for Intune?

Claude for Intune is built for organizations that manage mobile devices with Microsoft Intune, including organizations that let employees work from personal iPhones and iPads.

- Claude for Intune is a separate app from the standard Claude app. Both are listed on the App Store.

- IT teams can apply Intune app-protection policies to Claude for Intune on company-owned and employee-owned iPhones and iPads.

- It signs in with Microsoft, then your company's SSO page in a browser.

- It supports Intune app-protection policies and Microsoft Entra Conditional Access.

## Requirements

Before you set up Claude for Intune, check that you meet these requirements:

- You have an Enterprise plan. You also have SSO set up for Claude.

- Your organization uses Microsoft Intune, and you have access to the Microsoft Intune admin center. You may have different people as admins performing these tasks.

- A Claude Owner, Primary Owner, or someone who can change SSO settings is available to turn on browser SSO. This is often not the person who manages Intune.

- Employees sign in to Claude for Intune with Microsoft, then your company's SSO. Other sign-in methods such as Login with Email aren't available in Claude for Intune.

- You’re using iOS or iPadOS version 18.0 or later.

- Employees have Claude for Intune version 1.261116 or later.

- Anthropic has enabled Microsoft sign-in for your organization's email domains.

- An admin in your Microsoft Entra tenant has granted admin consent for Claude for Intune. This is required for every organization.

- You have an Intune app-protection policy that includes Claude for Intune and is assigned to everyone who will use it. Assign it before anyone signs in.

- Each employee who will use Claude for Intune has a Microsoft Intune license.

- Each employee has a Claude account, and the email your SSO sends to Claude exactly matches their Entra Mail or UPN, on a domain Anthropic enabled. Mail can't be empty.

- Each employee is a member of your Microsoft Entra tenant. Guest accounts aren't supported in Claude for Intune today.

## Get your organization ready

### 1. Ask Anthropic to enable Microsoft sign-in

Before employees can sign in to Claude for Intune, Anthropic needs to enable Microsoft sign-in for your organization's email domains. First, verify those domains in Claude and, if your SSO provider isn't Microsoft Entra ID, turn on "Require SSO for Claude." Require SSO applies to all Claude apps. If it's already on, there's nothing to change. Then contact your Anthropic account team or support, and tell them which email domains your employees use to sign in.

### 2. Register Claude for Intune in your Entra tenant

Before employees can sign in, an admin in your Microsoft Entra tenant needs to grant admin consent for Claude for Intune. This is required for every organization. It approves the permission Claude for Intune uses to work with Microsoft Intune app protection, and it registers the app in your tenant so you can select it in a Conditional Access policy.

**Grant admin consent.** A tenant admin opens the following URL, replacing {organization} with your tenant ID or domain: `https://login.microsoftonline.com/{organization}/adminconsent?client_id=bb747f0e-002b-4882-9960-916fe00a2b90`

After you select “Accept,” the browser may show a blank page. This is expected. Confirm consent on the Permissions page, as described below. To confirm it worked, in the Microsoft Entra admin center go to Enterprise applications, open "Claude for Intune (Public)", and select Permissions. "Microsoft Mobile Application Management" should be listed on the "Admin consent" tab. If it isn't, select "Grant admin consent" on that page.

**Note:** Employees signing in to Claude for Intune with "Continue with Microsoft" does not grant this consent; an Entra admin has to grant it.

If employees are signed out within a few seconds of signing in, see **[Employees are signed out right after signing in](#h_d28e61fd3f)** below.

Optional. No new Conditional Access rule is needed. To require app protection at sign-in, target the Conditional Access rule at "All resources" with Grant = Require app protection policy. Under **Conditions > Device platforms**, include only "iOS." Without that limit the rule can block sign-in to Entra apps on computers and Android devices. Start in report-only mode with a pilot group, and exclude your emergency access accounts.

This rule covers every Entra app for the users in scope, and they'll need Edge (see **[Turn on browser SSO](#h_f81ad77b42)**). A rule that names only Office 365 or Claude SSO does not cover Claude for Intune. Microsoft Authenticator must be installed on the device.

## Add Claude for Intune in the Microsoft Intune admin center

### 1. Install Claude for Intune on employees’ devices

Create the app-protection policy in step 2 before anyone signs in, otherwise employees are normally signed out right after signing in.

How employees get Claude for Intune depends on how their iPhone or iPad is managed:

- **Personal devices not enrolled in Intune (app protection only):** You don’t need to add or assign the app in Intune. Employees install Claude for Intune from the App Store (it appears there as "**[Claude Intune](https://apps.apple.com/us/app/claude-intune/id6812855318)**") and sign in with "Continue with Microsoft." Your app-protection policy (step 2) applies after they sign in.

  - Optional: to also list it in Company Portal, add it as an iOS store app and assign the user group as "Available with or without enrollment."

- **Devices enrolled with Apple User Enrollment:** Employees install Claude for Intune from the App Store themselves. Intune can’t install an app added as an "iOS store app" on these devices, and Company Portal shows "This device needs to be managed before you can install apps."

- **Company-owned devices enrolled in Intune:** Add Claude for Intune as an iOS store app and assign it to a user or device group using the steps below. Employees install it from Company Portal, or you can make the assignment Required to push it to their devices.

To add Claude for Intune for enrolled company-owned devices:

1. In the Microsoft Intune admin center, select "Apps" from the left side navigation panel:



2. Under Platforms, select "iOS/iPadOS":



3. Click "+ Create." For the App type, select the "iOS store app," and click the "Select" button on the bottom:



4. Search "Claude Intune" and click the "Select" button on the bottom.

5. In **App Information**, set **Minimum operating system** to iOS 18, then click the "Next" button:



6. For **Assignments**, add the groups that should get the app: under Required to install it automatically, or under Available for enrolled devices so employees can install it from Company Portal. You can use user groups or device groups.



7. Click "Next," review and create.

8. If you assigned the app as Required, it installs automatically; if Available, employees install it from Company Portal.

### 2. Apply an app-protection policy to Claude for Intune

An existing policy that targets "All apps" doesn't cover Claude for Intune. Follow these steps even if you already have one.

1. In the Microsoft Intune admin center, select "Apps" from the left side navigation panel:



2. Under **Manage apps**, select "Protection":



3. Click "+ Create" and then select "iOS/iPadOS":



4. Enter Name in the **Basics** tab, then click "Next" to **Apps**. Set **Target policy to** "Selected apps." Click "+ Select custom apps":



5. Type in the bundle ID `com.anthropic.claudeforintune`. Select it so it appears under **Selected Apps** before clicking "Select":



6. In Apps, confirm the bundle ID now appears under **Custom apps** before clicking "Next":



7. Configure the Data protection, Access requirements, and Conditional launch settings as needed.

8. In the **Assignments** tab, assign the policy to a user group that includes everyone who will use Claude for Intune—app-protection policies can only target user groups, not device groups. Make sure it also applies to unmanaged devices: don't limit it to Intune-managed devices with the device-type setting or an assignment filter, even if all your phones are company-owned. A copy of Claude for Intune installed from the App Store can count as unmanaged on an enrolled phone, so the policy skips it and the employee is normally signed out right after signing in. Also check that no excluded group leaves out anyone who will use the app*.*

9. Review and create. Before you continue, check that the policy includes `com.anthropic.claudeforintune`, is assigned to a user group that includes everyone who will use the app, has no excluded group or filter that leaves anyone out, and applies to all device types.

10. The app only becomes "managed" after the user signs in with org credentials post-install (may require a restart).

11. Wait about 30 minutes for the policy to reach your employees. Before you tell employees, test with one person, as described at the end of "Turn on browser SSO."

## Turn on browser SSO

Turning on browser SSO is required for every organization, including those that use Entra for SSO. Turn this on before employees sign in to Claude for Intune. It changes sign-in only for Claude for Intune. Claude on the web, desktop, and the standard mobile apps keep working as they do today, and turning it on doesn't sign anyone out.

Already using Claude for Intune? Ask your account team for migration steps before you turn this on.

| **Setting**                                                       | **What it affects**                                                                     |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Browser SSO                                                       | Only Claude for Intune                                                                  |
| Require SSO for Claude (only needed if your provider isn't Entra) | This setting applies to all Claude apps. If it's already on, there's nothing to change. |

You don't need to change JIT, SCIM, or your SSO mappings.

1. Browser SSO uses your existing Claude SSO sign-in page. If you block that sign-in on iPhones and iPads, Claude for Intune can't finish signing in. Contact your account team before changing the block, since it may also control the standard Claude app and claude.ai in mobile browsers.

2. If an app-protection policy covers Microsoft Edge, add `https://applinks.claude.ai/*` to that policy under **Data protection > Data Transfer > Select managed universal links** (not the exempt list).

3. If Conditional Access requires app protection at sign-in, employees need Microsoft Authenticator and Edge signed in with their work account. In the Claude for Intune policy, set **Restrict web content transfer with other apps** to "Microsoft Edge." If sign-in opens another browser and is refused, make Edge the default browser.

4. If you filter network traffic, allow claude.ai, *.claude.ai, *.anthropic.com, *.claude.com, *.workos.com, Microsoft's sign-in and Intune endpoints, and your SSO pages.

5. A Claude Owner, Primary Owner, or someone who can change SSO settings opens **Organization settings > Organization and access > Security**, turns on "Use browser SSO for Claude for Intune," and confirms the dialog. The setting won't save without confirmation. With centralized management, a parent organization owner or admin uses **admin.claude.com > Organizations > Security**. It can take about 10 minutes to apply.

Have one employee sign in before you tell everyone else. In the Microsoft Intune admin center, go to "Apps," then "Monitor," then "App protection status." Claude for Intune should be listed for that employee with your policy applied.

**Note:** Contact your account team before turning browser SSO off, removing SSO, or removing an enabled domain, because each can stop sign-in to Claude for Intune.

## Tell employees which app to install

Claude for Intune and the standard Claude app are separate apps. Your Intune app-protection policies apply to Claude for Intune.

Wherever your organization requires Intune protection, tell employees on managed or employee-owned iPhones and iPads to install **[Claude for Intune](https://apps.apple.com/us/app/claude-intune/id6812855318)**, not the standard Claude app. If your SSO provider is Entra, employees may see Microsoft sign-in twice. This is expected.

## Employees see "Microsoft sign-in isn't available for your organization's email domain"

Check that **Use browser SSO for Claude for Intune** is on. A Claude Owner can turn it on under **Organization settings > Organization and access > Security**, then confirm the dialog. It can take about 10 minutes to apply. If it's on, ask your Anthropic account team or support to confirm your domain is enabled.

## Employees are signed out right after signing in

Sign-in appears to work, then Claude for Intune returns to the sign-in screen with the message "Couldn’t sign in with Microsoft," usually followed by "Enrollment error code" and a number. Examples of error codes include:

- 225: No app-protection policy applies to the employee.

- 203: Usually, admin consent is missing.

- 200: The employee doesn't have an Intune license.

- 216: Intune didn't answer in time. Have the employee try again. If it repeats, see the company network or VPN check below.

If it happens once, have the employee try again on a stable connection. If it happens every time, the fix is in your Intune or Entra setup. Check both causes below, because fixing one can reveal the other.

Most often, no app-protection policy applies to that employee. Check that:

1. An iOS/iPadOS app-protection policy includes the custom app `com.anthropic.claudeforintune` under **Selected apps**. A policy that targets "All apps" doesn't cover it.

2. The policy is assigned to a user group that includes the employee.

3. No excluded group or assignment filter leaves the employee out.

4. The policy applies to all device types, not only Intune-managed devices.

5. The employee has a Microsoft Intune license.

6. About 30 minutes have passed since your last change.

Less often, admin consent is missing. Follow the steps in **[Register Claude for Intune in your Entra tenant](#h_4889891bcc)** to confirm it. After granting admin consent, ask employees to delete Claude for Intune, reinstall it, and sign in again.

To tell the two apart, open the Microsoft Entra admin center and go to "Sign-in logs," then "User sign-ins (non-interactive)." Filter by the application "Claude for Intune (Public)." A failed entry for the resource "Microsoft Mobile Application Management" points to admin consent or a Conditional Access policy. If every entry succeeded, check the app-protection policy.

If it happens only on your company network or VPN, check that the network allows Microsoft Intune’s endpoints and doesn’t inspect their TLS traffic.

If employees are still signed out, contact Anthropic support with the employee’s email address, the time they tried to sign in (with time zone), and the app version. We can look up the cause.
---

SOURCE: https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude

# Move from standalone Claude Design to Claude

Claude Design now lives in Claude. The standalone Claude Design site (claude.ai/design) will close on December 14, 2026, and you can still access it until that date. This article explains what's changing and when, how to move your design systems today, and what happens to your projects.

Claude Design is available on Free, Pro, Max, Ultra, Team, and Enterprise plans.

## What's changing and when

You can keep using the standalone version until it closes on December 14, 2026. Move or download your projects before then.

When you start a new design, design system, or slide deck in Claude, it's created as an artifact.

## What happens to your work

When you move a design system, the original stays in the standalone version. Your chats and comments can't move to Claude, so they stay in the standalone version until it closes.

**Important:** Design systems that have already moved become read-only for everyone in the standalone version as soon as Move to Claude is available to your organization. If you've kept editing one there, those changes didn't move, so make them again in Claude.

## What you need to do

- Move your design systems now.

- On Team and Enterprise plans, ask your organization's owner to set a default design system to get the most out of artifacts.

- Move the projects you want to keep. See **[What happens to your projects](#h_1d425b60a1)**.

- If you're a Team or Enterprise owner, check that artifacts and design systems are turned on. On Enterprise plans, design systems are off by default.

---

## Move your design systems

**Note:** Once **Move to Claude** is available to your organization, design systems no longer have their own move. They move the same way as projects. Each design system's owner can move it, or an owner of your organization can move everything at once. See **[What happens to your projects](#h_1d425b60a1)**.

### Before you start

- One move brings over every design system in your organization, including other people's, so it only needs to be started once.

- Anyone who can use Claude Design can start it, not just your organization's owners.

- Each design system keeps its owner and the people it's shared with. If the owner has left your organization, the Primary Owner becomes its owner.

- Empty design systems aren't moved, and neither are ones made from a built-in starter theme, even if you've edited them.

**Important:** Published design systems that aren't private will be shared with everyone in your organization and appear in their design system menu. On individual plans, nothing is shared.

### Start the move

1. Open the **Artifacts** page in Claude.

2. Click "Move team design systems" in the "Claude Design lives here now" banner. If you've closed the banner, choose it from the Claude Design menu. To open the menu, click the "…" button on the Design tile under "Make something new." If there's no Design tile, click the "…" button at the top right of the page.

3. Click "Move" to confirm. On individual plans, there's no confirmation step, and the move starts right away.

4. Wait for the move to finish. If you close the window, it keeps running.

5. Check the results. Under Moved, the window lists each design system with its owner's name and an "Open" link. You'll see only the design systems you have access to, unless you're an owner of your organization.

## After the move

Your moved design systems appear in the design system menu when you make designs and slide decks in Claude. To see them all, choose "View design systems" from the Claude Design menu on the Artifacts page. The list opens in Settings.

Owners can set your organization's default design system here. Open a design system's menu and choose "Set as default." Click a design system's name to open it.

A moved design system keeps its files as they were, and you can't edit it yourself on its page yet. Its editors see a note at the top saying that it was moved and that they can ask Claude to make changes.

Learn more about **[getting started with Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)**.

### If a design system can't move

The window lists it under **Didn't move**, with its name, owner, and a short reason, such as "it's too large."

To reopen the results later, click the count in the banner on the Artifacts page, such as "6 of your 11 design systems couldn't move."

Anyone who can edit the design system can fix problems with its own files or size. If you can't edit it, you won't be able to run the check, so ask its owner, who's named in the row.

**To fix a design system:**

1. Click "Fix in Claude Design Standalone" in its row.

2. Click "Check" on the **Check whether this design system can move to Claude** card.

3. Fix the files the check lists, using the table below.

4. Click "Check again" until it says "Nothing found in the way."

5. Move again from the **Artifacts** page in Claude.

| **What the check says**              | **What to do**                    |
| ------------------------------------ | --------------------------------- |
| Too large for an artifact            | Shrink or remove them             |
| With a name an artifact can't use    | Rename them                       |
| A kind an artifact can't hold        | Convert or remove them            |
| Can't go in a design system artifact | Remove them                       |
| Can't be opened                      | Save them again, or remove them   |
| With characters that can't be read   | Fix or remove them                |
| Contents missing                     | Upload them again, or remove them |

If the whole design system is too large, the card says "It's too large. Make it smaller." instead of listing files. Remove files you don't need, then check again.

**Note:** The `uploads` folder often contains duplicate files, so it's an easy place to start trimming down a design system.

Some reasons need your organization's owner to fix them: "design systems are turned off for your team," "your team can't publish artifacts," or "its owner's role doesn't include design systems." The first two stop the move, and any design systems it hadn't started are listed under **Not started**. Once they're fixed, move again.

Sometimes the card says "Can't move this design system" without saying why. If this happens, click "Download design system" to keep a copy of its files. You can click "Check again" later, and if it still can't move, let us know. See **[Get help](#h_5acf964297)**.

### Move again

**Note:** Once **Move to Claude** is available to your organization, this section no longer applies. A later move doesn't update a design system that has already moved. To replace it with a fresh copy, its owner deletes it in Claude, then moves it again from the standalone version.

To move new, changed, or fixed design systems, choose "Move again" from the Claude Design menu on the Artifacts page. To reopen your last results, choose "View last move," just below it.

**When you move again:**

| **If the design system is**                                   | **What happens**                                                                                                  |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| New, or changed in the standalone version since the last move | It's moved                                                                                                        |
| Unchanged in both places                                      | It's left alone and marked "already moved"                                                                        |
| Changed in Claude since it was moved                          | It's listed under Skipped as "changed on claude.ai, left as they are," so your edits in Claude aren't overwritten |

To replace a moved design system with a fresh copy, delete it in Claude, then move again. To keep any changes you've made to it, duplicate it first.

## What happens to your projects

Until they're moved, your projects stay in the standalone version and keep working until it closes. The **Artifacts** page in Claude also lists up to 60 of them, and they open in the standalone version.

When you move a project to Claude, it becomes an artifact.

- On Team and Enterprise plans, artifacts also need to be on for your organization. On Enterprise plans with custom roles, your role needs them too.

- Organizations with customer-managed encryption keys (CMEK) can move individual projects, lists of projects, design systems, or everything at once. Standalone Claude Design doesn't support CMEK, so its data won't be encrypted under your key until you move. Once a project moves to Claude, it's encrypted under your key.

- Organizations with the HIPAA-ready configuration can move projects once an owner turns on **Artifacts** and **Design**. Moved projects and design systems aren't covered under your Business Associate Agreement (BAA), so keep protected health information (PHI) out of them. See **[For Team and Enterprise owners](#h_821522af39)**.

- Organizations with zero data retention (ZDR) for Claude Code can move projects once an owner turns on artifacts. ZDR doesn’t cover artifacts. If artifacts stay off there, download your projects before the standalone version closes.

To move a project:

1. Open the project in the standalone version at claude.ai/design. Only the project's owner can move it.

2. Start the review from the pop-up or from the banner at the top of the project.

3. Read the review. It lists what moves, anything that will work differently, and what stays behind. You can also download a copy as a .zip file. Then confirm the move.

4. Keep the tab open until the move finishes.

5. Open the project in Claude. It's now an artifact on the Artifacts page.

After the move, the copy in the standalone version is read-only for everyone, and this can't be undone. Your chats and comments stay in that copy, where you can read them until the standalone version closes. Sharing carries over where Claude supports it.

You can also move all of your own projects at once, or only the ones you choose. On Team and Enterprise plans, your organization's owners can move everyone's projects at once with "Move everything."

"Move everything" moves templates and design systems too. Only an Owner or the Primary Owner can start it, not an Admin. To start it:

1. Open the **Artifacts** page in Claude. If you belong to more than one claude.ai organization, make sure the right one is selected first.

2. Click "Move" in the "Claude Design lives here now" banner. If you've closed the banner, click the "…" button on the Design tile and choose "Move from standalone."

3. In the window that opens, choose "Move everything." If a move of everything has already run and some items were left behind, the option reads "Move what's left."

If you don't see "Move everything," check that you're an Owner or the Primary Owner, and that **Claude Design** and **Artifacts** are both turned on in **Organization settings**.

Most projects keep their owner, and private projects stay private. If a project's owner has left your organization, it goes to an owner of your organization, usually the Primary Owner, and Claude shows that person a list called "Projects moved to you." Anything that can't move stays in the standalone version, and the results say why. Before December 14, 2026, download anything that can't move. As with any move, the standalone copies of moved projects become read-only for everyone.

**Important:** If your organization has a retention period that covers artifacts, a project or design system that moves, or has already moved, to Claude can be permanently deleted if nobody opens it for that period. The period starts on the day of the move and restarts when someone opens or edits the artifact. Learn more in **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198)**.

## What isn't carried over

These stay in the standalone version and are deleted some time after it closes, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**:

- Your chats with Claude

- Comments on your projects and design systems

Pages you published with "Publish as artifact" are artifacts in Claude, so closing the standalone version doesn't affect their links. Temporary public links expire on their own in about an hour.

**Important:** Save anything you need from your chats and comments before the standalone version closes.

---

## For Team and Enterprise owners

Claude Design in Claude depends on artifacts. If artifacts are off for your organization, people can't create designs in Claude or move anything, and they won't see the "Claude Design lives here now" banner.

To check your settings, navigate to **[Organization settings](https://claude.ai/admin-settings/artifacts)**[> **Artifacts**](https://claude.ai/admin-settings/artifacts):

| **Setting**                                    | **What it's for**                              | **Default**                                 |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------------------------- |
| **Artifacts**                                  | Everything below depends on it                 | On                                          |
| **Design systems**, under **Templates**        | Moving design systems and creating new ones    | On for Team plans, off for Enterprise plans |
| **Design** and **Slides**, under **Templates** | Creating new designs and slide decks in Claude | On                                          |

On Enterprise plans with custom roles, each role also needs these permissions, which the role editor lists under **Artifacts**. This lets you turn on artifacts for just the people who use Claude Design. A design system can't move if its owner's role doesn't include design systems.

While **Design systems** is off, owners who click "Move team design systems" see "Design systems are off for your organization" and an "Open Organization settings" button. Everyone else sees the button grayed out, with the reason "Design systems are turned off in your organization's Artifacts settings."

If your organization's default design system moves, it becomes the default in Claude too, unless you've already set one there.

Organizations with zero data retention (ZDR) for Claude Code can move projects once an owner turns on artifacts, which are off until then. ZDR doesn’t cover artifacts, so moved projects are kept until deleted unless your organization has a retention period that covers artifacts. If you leave artifacts off, people can download their projects before the standalone version closes. See **[Can I download all my projects?](#h_a676b76d76)**

Organizations with the HIPAA-ready configuration can move projects once an owner turns on **Artifacts** and **Design**. Projects arrive private to their owner, and design systems move only when an owner also turns on **Design systems** and moves everything. For these organizations, this replaces what the rest of this article says about sharing and about who can move design systems. An owner can turn on Claude Docs, Slides, Design, Dashboards, and Motion in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)** after accepting the terms. These artifact types, moved projects and design systems, and standalone Claude Design aren't covered under your BAA, so keep PHI out of them.

---

## Frequently asked questions

### What happens to my originals after the standalone version closes?

Your originals stay in the standalone version until it closes on December 14, 2026, and moved ones are read-only. Anything left there is deleted some time after it closes, per our **[data retention practices](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**, so move or download what you want to keep before December 14.

### What if the owner of a design system or project has left my organization?

When it moves to Claude, your organization's Primary Owner becomes its owner.

### Can I download all my projects?

A download of all the projects you own is rolling out together with **Move to Claude**. Once you have it, you'll find it on the home page of the standalone version. It includes your files, not your chats or comments. It isn't available to organizations with the HIPAA-ready configuration. If you don't have it, you can download your projects one at a time:

1. Open the project in the standalone version.

2. Click "Share," then choose "Project HTML." For a slide deck, it's under "More formats and apps."

3. Keep "Project archive" selected and click "Export."

You get a .zip file with every file in the project. It's free and doesn't count toward your usage limits.

## Get help

If something didn't come over right, your original is still in the standalone version. Please let us know if your design system can't move and there's no way for you to fix it. Learn more about **[how to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.
---

SOURCE: https://support.claude.com/en/articles/17444146-claude-haiku-4-5-was-removed-from-the-model-selector

# Claude Haiku 4.5 was removed from the model selector

On October 29, 2026, we removed Claude Haiku 4.5 from the model selector in chat, Claude Cowork, and Claude Design on the Free, Pro, and Max plans, including in Claude Desktop and Claude Mobile. Claude Haiku 5.5 replaced it. This article explains what changed, where Haiku 4.5 is still available, and what happened to your existing chats.

## What changed and when

We announced this change on October 15, 2026. As of October 29, 2026, you can no longer select Haiku 4.5 under “More models” in the model selector. If it was your selected model, Claude switched you to Haiku 5.5.

## Where Haiku 4.5 is still available

This change didn't affect Haiku 4.5 in:

- Claude Code

- Team and Enterprise plans

- Claude Platform (API)

## What happened to your existing chats

Your Haiku 4.5 chats are still in your account, and nothing was deleted. When you continue one after October 29, Claude responds using Haiku 5.5. You can switch to a different model at any time.

To keep a copy of your chats, you can export your data at any time. Learn more about **[exporting your Claude data](https://support.claude.com/en/articles/9450526)**.

## Switch models in a chat

You can change the model at any point in a chat. The change applies starting with Claude’s next response.

1. Click the model name next to the send button.

2. Choose a model, or click “More models” to see additional options.

Learn more about **[changing the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.
---

SOURCE: https://support.claude.com/en/articles/17454997-get-started-with-claude-motion

# Get started with Claude Motion

Claude Motion turns your content into short animations, like an explainer for an all-hands, an animated chart for a board deck, or a product walkthrough for customer onboarding. This guide covers creating an animation, editing it, and exporting or sharing it.

Claude Motion is available in beta on Team and Enterprise plans. It's on by default on Team plans. On Enterprise plans, it's off by default until an owner turns it on in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

## How Claude Motion works

An animation is an artifact made from the Motion template. Claude builds it from your prompt as code that animates the text, charts, shapes, and images in it, and it plays like a short video.

Claude Motion doesn't use a video generation model, so it doesn't create realistic footage or people. Because each animation is code, you can change one detail, like a word, a number, or the timing, and the rest stays as it was.

Every animation you create is saved in the **Artifacts** tab. Learn more about **[artifacts and how to use them](https://support.claude.com/en/articles/17153992)**.

## Create an animation

### From a chat

Ask Claude for an animation in any chat. For example:

- "Turn this quarterly report into a 30-second explainer for our all-hands."

- "Animate how our pricing plans compare, for the sales kickoff."

- "Make a short walkthrough of the setup steps for new customers."

You can also select "Output" in the message box and choose "Motion."

### From the Artifacts tab

1. Go to the **Artifacts** tab.

2. Select a Motion template.

3. Describe the animation you want.

### Tips for better results

Say who will watch it, where it will play, and roughly how long it should be. Attach the report, data, or images you want Claude to use, so the animation is built from your own content.

## Edit your animation

- **Ask Claude:** Ask for changes in the chat, like "Slow down the second scene" or "Change the Q3 number to 18%."

- **Edit directly:** Adjust the animation yourself in the editor.

## Export and share

To download an animation, click "Export" and choose MP4. Animations start private to you. To share one, open it and click "Share." Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

## Usage

Claude Motion counts toward your plan's usage limits, like the rest of your work with Claude. Longer or more complex animations use more of your limit than a typical message. Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753)**.

## Turn on Claude Motion for your organization

This section is for Owners and Primary Owners on Team and Enterprise plans.

Owners turn Claude Motion on or off in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**. It's on by default on Team plans and off by default on Enterprise plans. On Enterprise plans, owners can also limit it to specific groups with custom roles. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.
---

SOURCE: https://support.claude.com/en/articles/17458093-claude-docs-keyboard-shortcuts

# Claude Docs keyboard shortcuts

This article lists every keyboard shortcut in Claude Docs, along with the keys that work in tables, images, links, and the list of doc tabs. For step-by-step instructions, see "Use Claude Docs with a keyboard" in **[Get started with Claude Docs](https://support.claude.com/en/articles/16923645-get-started-with-claude-docs#h_3762015b90)**. To get into and out of the artifact panel, see **[Use artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950)**, which also explains what focus means, what to do on a Mac laptop or in Safari, and how the tables show keys.

Claude Docs is available on Free, Pro, Max, Ultra, Team, and Enterprise plans. It's on by default for all except Enterprise plans. On Enterprise plans, it turns on by default on October 15, 2026, and owners can turn it on before then in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

This article calls a doc's tabs doc tabs, so they aren't confused with the Tab key. Shortcuts are written for Mac first, with the Windows keys in parentheses. Return is the key labeled Enter on Windows keyboards.

---

## Shortcuts anywhere in a doc

These tables are taken from the shortcut list in Claude Docs itself. To open that list, press Cmd+/ (Ctrl+/ on Windows) with focus anywhere inside a doc.

| **Action**                                                                      | **Mac**                   | **Windows**             |
| ------------------------------------------------------------------------------- | ------------------------- | ----------------------- |
| Open the keyboard shortcuts list                                                | Cmd+/, or ?               | Ctrl+/, or ?            |
| Leave the text                                                                  | Escape                    | Escape                  |
| Undo                                                                            | Cmd+Z                     | Ctrl+Z                  |
| Redo                                                                            | Cmd+Shift+Z or Cmd+Y      | Ctrl+Shift+Z or Ctrl+Y  |
| Select all                                                                      | Cmd+A                     | Ctrl+A                  |
| Move between the title and the body                                             | Tab or Shift+Tab          | Tab or Shift+Tab        |
| Move to the formatting toolbar, or to the actions of the block the cursor is in | F6, Cmd+F6, or Option+F10 | F6, Ctrl+F6, or Alt+F10 |

---

## Text

| **Action**                                                  | **Mac**                    | **Windows**                  |
| ----------------------------------------------------------- | -------------------------- | ---------------------------- |
| Bold                                                        | Cmd+B                      | Ctrl+B                       |
| Italic                                                      | Cmd+I                      | Ctrl+I                       |
| Underline                                                   | Cmd+U                      | Ctrl+U                       |
| Strikethrough                                               | Cmd+Shift+S or Cmd+Shift+X | Ctrl+Shift+S or Ctrl+Shift+X |
| Code                                                        | Cmd+E                      | Ctrl+E                       |
| Link                                                        | Cmd+K                      | Ctrl+K                       |
| Open the link                                               | Option+Return              | Alt+Enter                    |
| Open a mentioned doc tab or doc (with the mention selected) | Option+Return              | Alt+Enter                    |

---

## Blocks

| **Action**                                                                                          | **Mac**                      | **Windows**              |
| --------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------ |
| Normal text                                                                                         | Cmd+Option+0                 | Ctrl+Alt+0               |
| Heading 1 to heading 6                                                                              | Cmd+Option+1 to Cmd+Option+6 | Ctrl+Alt+1 to Ctrl+Alt+6 |
| Collapse or expand the heading's section (with the cursor in a heading that has something under it) | Cmd+Option+Return            | Ctrl+Alt+Enter           |
| Numbered list                                                                                       | Cmd+Shift+7                  | Ctrl+Shift+7             |
| Bulleted list                                                                                       | Cmd+Shift+8                  | Ctrl+Shift+8             |
| Checklist                                                                                           | Cmd+Shift+9                  | Ctrl+Shift+9             |
| Check or uncheck the item (on a checklist line)                                                     | Cmd+Return                   | Ctrl+Enter               |
| Quote                                                                                               | Cmd+Shift+B                  | Ctrl+Shift+B             |
| Code block                                                                                          | Cmd+Option+C                 | Ctrl+Alt+C               |
| New line in the same block                                                                          | Shift+Return                 | Shift+Enter              |
| Indent (on a list line)                                                                             | Tab or Cmd+]                 | Tab or Ctrl+]            |
| Outdent (on a list line)                                                                            | Shift+Tab or Cmd+[           | Shift+Tab or Ctrl+[      |
| Next cell, previous cell (in a table)                                                               | Tab, Shift+Tab               | Tab, Shift+Tab           |
| Repeat the last table action (in a table)                                                           | Cmd+Y                        | Ctrl+Y                   |
| Move into the selected object's controls (in a doc you can edit)                                    | Return                       | Enter                    |
| Delete the placeholder (with a placeholder selected)                                                | Backspace                    | Backspace                |
| New line below the placeholder (with a placeholder selected)                                        | Return                       | Enter                    |

A placeholder is a section Claude hasn't written yet in a doc it's still filling in. It appears as a line of text in square brackets, or as an ellipsis (…) if it has no text yet.

---

## Insert

| **Action**                                                      | **Key** |
| --------------------------------------------------------------- | ------- |
| Insert a block, such as a table, code block, checklist, or date | /       |
| Mention a person, a date, a doc tab, or another doc             | @       |
| Insert an emoji by name                                         | :       |

---

## Comments

The comments beside the text come right before the text: press Escape to leave the text, and then press Tab until you reach them.

| **Action**                                                                                    | **Mac**               | **Windows**          |
| --------------------------------------------------------------------------------------------- | --------------------- | -------------------- |
| Comment on the selection, or open the comment at the cursor                                   | Cmd+Option+M          | Ctrl+Alt+M           |
| Open the comment (with focus on a comment beside the text)                                    | Return or Space       | Enter or Space       |
| Close the comment                                                                             | Escape                | Escape               |
| Next comment, previous comment (with focus on a comment beside the text)                      | Down arrow, Up arrow  | Down arrow, Up arrow |
| Hide or show comments (with focus on one of the doc's own controls, for example after Escape) | Option+Shift+C        | Alt+Shift+C          |
| Post the comment (in a comment box)                                                           | Return, or Cmd+Return | Enter, or Ctrl+Enter |
| New line (in a comment box)                                                                   | Shift+Return          | Shift+Enter          |
| Mention someone (in a comment box)                                                            | @                     | @                    |
| Discard the draft or leave the box                                                            | Escape                | Escape               |

---

## The list of doc tabs

To open the list of doc tabs, press Escape to leave the text, and then press Return on the doc tabs button. If focus isn't already on a doc tab, press Tab until you reach the list. If the list of doc tabs is shown beside the text, the doc tabs button doesn't open it; see the paragraph after this table.

| **Action**                                                                                              | **Key**                   |
| ------------------------------------------------------------------------------------------------------- | ------------------------- |
| Next or previous doc tab, or heading                                                                    | Down arrow or Up arrow    |
| First or last item in the list                                                                          | Home or End               |
| Show or hide the rows under a doc tab: its subtabs, and any headings listed under the doc tab you're on | Right arrow or Left arrow |
| Open the doc tab and move into it, or move to a heading in the text                                     | Return or Space           |
| Close the list                                                                                          | Escape                    |

If the list of doc tabs is shown beside the text, the doc tabs button doesn't open it. Press Tab from the doc's toolbar to reach it. In a doc you can only view or comment on, Escape from the text goes straight to the list, and if the toolbar has no buttons for you, Tab from the panel's header reaches it too. With a screen reader, it's the "Tabs" landmark. In it, the Down arrow and Up arrow keys move between rows, and Home and End go to the first and last. Return or Space opens a doc tab, and focus stays in the list. The Right arrow key shows what's under a row (its subtabs, and on the doc tab you're on, its headings, if it has two or more), and the Left arrow key hides it again. Return or Space on a heading moves you to it in the text. In a doc you can edit, F2 renames a doc tab. Shift+F10 (Fn+Shift+F10 on a Mac laptop) opens a doc tab's menu.

---

## Keys inside the toolbars and menus

In the formatting toolbar, which you reach with Cmd+F6 (Ctrl+F6 on Windows) after selecting text: the Left arrow and Right arrow keys move between buttons, Home and End move to the first and last, Return or Space uses a button, the Down arrow key opens a button's drop-down, and Escape or Tab goes back to the text.

In the doc's toolbar above the text, where Escape from the text usually lands (on the doc tabs button, at the start of the toolbar): the Left arrow and Right arrow keys move between buttons, Home and End move to the first and last, and Return uses a button.

In the insert menu (/), the mention list (@), and the emoji list (:): keep typing to filter, press the Down arrow and Up arrow keys to move, Return or Tab to choose, and Escape to dismiss.

---

## Tables, images, videos, and links

In a table, pressing Tab in the last cell adds a row, and Cmd+Z (Ctrl+Z on Windows) removes it again. With nothing selected, Cmd+F6 (Ctrl+F6 on Windows) from a cell moves to the table's "More actions" button, where Return opens a menu for commenting on, reacting to, or deleting the table.

To add or delete a row or column, press Shift+F10 in a table cell (Fn+Shift+F10 on a Mac laptop). On a Windows keyboard that has a Menu key, that key does the same. A menu opens with focus on its first item. With a screen reader, you hear "Cell actions."

Press the Down arrow and Up arrow keys to move, Return or Space to choose, and Escape or Tab to go back to the cell. After you insert a row or column from this menu, Cmd+Y (Ctrl+Y on Windows) inserts another one.

With more than one cell selected, the menu also has "Merge cells." When a table has at least two rows below its header row and no cells merged across rows, the menu also has "Sort column ascending" and "Sort column descending." They sort by the column the cursor is in.

Move the cursor onto an image, video, or chart with the arrow keys to select it as one object. Cmd+F6 (Ctrl+F6 on Windows) then moves to its buttons, and Escape goes back to the text.

On an image, one of those buttons is "More actions." Move to it with the Left arrow or Right arrow key, and then press Return. A menu opens with focus on its first item. Move to "Edit alt text" with the Down arrow or Up arrow key, and then press Return. Type a description of the image for people who can't see it, and then press Return to save or Escape to cancel.

**Important:** Typing while an object is selected replaces it. Press Cmd+Z (Ctrl+Z on Windows) to bring it back.

With the cursor inside a link, Cmd+K (Ctrl+K on Windows) opens the link's actions: open, copy, edit, and remove.

To open a mention of a doc tab or of another doc, move the cursor onto the mention with the arrow keys to select it, and then press Option+Return (Alt+Enter on Windows). Return on its own doesn't open it.

To open a comment from the text, move the cursor into the commented text and press Cmd+Option+M (Ctrl+Alt+M on Windows) with nothing selected. Focus moves to the comment, and Escape puts the cursor back where it was. If the same words have more than one comment, press the shortcut again from the text to open the next one.

On some Windows keyboard layouts, such as German, Russian, and Greek, Ctrl+Alt+M still adds a comment to selected text, but it doesn't open the comment at the cursor. Reach the comment from the comments beside the text instead.

In a doc you can only view, Tab moves between the links in the text, mentions of a doc tab or another doc, any wide table (so that you can scroll it with the arrow keys), video play buttons, and the buttons beside headings that collapse or expand a section, if the doc has them (each one appears when focus reaches it). Return on a mention opens it, and Return or Space on a heading's button collapses or expands its section. Return on a link to a website shows its address with buttons to open or copy it. Press Return on "Open link" to open the website in a new tab. If focus is on "Full URL" instead, press the Right arrow key once to reach "Open link."
---

SOURCE: https://support.claude.com/en/articles/17506494-claude-fable-5-2-launch-offers

# Claude Fable 5.2 launch offers

To mark the launch of Claude Fable 5.2, we’re giving subscribers on eligible paid plans extra Fable usage for a limited time. Plans and seats that include Fable models get one to three Fable resets based on how long they’ve subscribed. Plans and seats that use Fable models with usage credits get Fable models included for one week, plus one Fable reset. This article explains what each plan gets, how a Fable reset works, and how to use one.

These offers are available on Pro plans, Max plans, Ultra plans, standard and premium seats on Team plans, and premium seats on legacy seat-based Enterprise plans. They aren’t available on the Free plan, standard seats on legacy seat-based Enterprise plans, self-serve Enterprise plans, or usage-based Enterprise plans.

## What each plan gets

| **Plan**                                                                                                     | **What you get**                                                                                                       |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Pro plans and standard seats on Team plans                                                                   | All Fable models included in your plan for one week, up to 50% of your weekly usage limits, plus one Fable limit reset |
| Max plans, Ultra plans, premium seats on Team plans, and premium seats on legacy seat-based Enterprise plans | One to three Fable limit resets, depending on how long you’ve subscribed                                               |

Both offers start when Fable 5.2 launches on November 9, 2026. They cover every Fable model, including Fable 5.2, Fable 5.1, and Fable 5.

Resets go only to accounts with paid billing in place before November 9, 2026 at 10:00 am PT. For Team and Enterprise seats, the organization's billing must have been in place by then. Seat holders must also have joined the organization before then. If your subscription started before then but is still in a free trial, you get your resets once it converts to paid. Self-serve Team trials count as paid.

Resets have no cash value, can't be transferred, and may be removed for fraud, abuse, or violation of our terms.

## How a Fable limit reset works

A Fable limit reset does two things:

- **Weekly limit:** gives you back the usage you’ve spent on Fable models. Usage you’ve spent on other Claude models stays where it is.

- **Five-hour limit, if your account has one:** refills the whole five-hour window, including usage spent on other models.

For example, say you’ve used 80% of your weekly limit: 50% on Fable models and 30% on other models. After a Fable reset, you’re back to 30% of your weekly limit. If your account has a five-hour limit, it’s fully refilled.

A reset doesn’t raise your limits. It restores usage so you can keep working within your existing limits.

Once you use a reset, you can't undo it. If you cancel or downgrade before using a reset, it's no longer available. For more information, see **[What is a limit reset?](https://support.claude.com/en/articles/17007452)**

**Note:** You can use a reset at any time before it expires. You don’t have to wait until you hit a limit.

Verified Ultra accounts don’t have a five-hour limit, so a reset only affects your weekly limit. Learn more in **[What is a verified Ultra account?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan#h_ff4fcea367)**

## Fable limit resets based on subscription length

If you’re on a Max or Ultra plan, a premium seat on a Team plan, or a premium seat on a legacy seat-based Enterprise plan, the number of Fable resets you get depends on how long you’ve been a paid subscriber:

| **Subscription length** | **Fable resets** |
| ----------------------- | ---------------- |
| Less than six months    | One              |
| Six to 12 months        | Two              |
| More than 12 months     | Three            |

Subscription length is measured from the date of your first paid bill. If you subscribed through an app store, it’s measured from your first app store bill. If you canceled and came back, the time since your first paid bill still counts. On Team and Enterprise plans, subscription length is measured from your organization's first paid bill, so every premium seat in an organization gets the same number of resets.

These resets expire on March 8, 2027 at 11:59 pm PT. Any resets you haven’t used by then lapse. You can see the expiry date next to your resets in **[Settings > Usage](https://claude.ai/settings/usage)**.

## A week of Fable models included in your plan

If you’re on a Pro plan or a standard seat on a Team plan, all Fable models are included in your plan’s weekly usage limits from launch on November 9, 2026 through November 16, 2026 at 11:59 pm PT. During that week, you can use up to 50% of your weekly usage limits on Fable models at no extra cost, the same way plans that include Fable models can. After you use that 50%, or once the week ends, Fable usage is billed to usage credits if you have them turned on.

You also get one Fable limit reset if you meet the billing cutoff above. The reset expires on November 16, 2026 at 11:59 pm PT.

**Note:** Your default model doesn’t change. To use a Fable model, select it from the model picker.

**Important:** Fable models use your usage limits faster than other Claude models. Keep an eye on your usage in **[Settings > Usage](https://claude.ai/settings/usage)**, and use your Fable reset if you run out of Fable usage before the week is over.

When the week ends, Fable models go back to running on usage credits on Pro plans and standard seats on Team plans. Learn more about **[Claude Fable models on your plan](https://support.claude.com/en/articles/15424964)**.

## How to use a Fable reset

1. Go to **[Settings > Usage](https://claude.ai/settings/usage)**.

2. Under **Limit resets**, select “Reset for free.”

Your Fable usage is restored right away. You can use a reset at any time before it expires, not only when you’ve reached a limit.

---

## Frequently asked questions

### Does a Fable limit reset raise my usage limits?

No, your usage limits stay the same, including the cap of 50% of your weekly usage limits on Fable models. A reset gives you back usage you’ve already spent, so you can use Claude more than you otherwise could before your limits reset next. It restores the Fable usage on your weekly limit and, if your account has a five-hour limit, refills that too.

### Which models does a reset cover?

Every Fable model: Fable 5.2, Fable 5.1, and Fable 5. The same goes for the one week of Fable access on Pro plans and standard seats on Team plans.

### What happens after the week of included Fable models?

Fable models go back to running on usage credits, and they no longer draw from your plan’s weekly usage limits. Any unused portion of the 50% allowance doesn’t carry over, and an unused reset expires at the end of the window.

### Why did I get fewer Fable limit resets than someone else?

The number of resets is based on how long you've been a paying Claude subscriber, measured at launch from your first paid bill (or your organization's on Team and Enterprise plans), even if you paused or switched plans since. Under six months gets one reset, six to 12 months two, and more than 12 months three.

### I canceled and resubscribed. How is my subscription length counted?

From your first paid bill, not from when you came back. A gap in your subscription doesn’t reset the clock.

### Does this apply to Team and Enterprise plans?

Standard seats on Team plans get a week of included Fable models plus one reset. Premium seats on Team plans and premium seats on legacy seat-based Enterprise plans get one to three Fable resets based on subscription length. Standard seats on legacy seat-based Enterprise plans, self-serve Enterprise plans, and usage-based Enterprise plans aren’t included.

### Can I use a Fable limit reset on other models?

On your weekly limit, a Fable limit reset only restores usage spent on Fable models. If your account has a five-hour limit, the reset refills all of it, including usage spent on other models.

### Can I use a Fable limit reset on my HIPAA-ready Enterprise plan?

No, Fable limit resets are not available for HIPAA-ready Enterprise plans.
---

SOURCE: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet

# Get started with Claude Duet

**[Claude Duet](https://claude.com/product/claude-duet)** is a research preview of Claude that you message the way you'd message a person. Tell it what you need, typed or spoken, and it works in the apps you've connected, lets you know when something needs you, and is designed to ask before it sends a message, makes a payment, signs a document, or deletes anything. This article explains what Claude Duet does, who can get access, how to join the waitlist, and what it can't do yet.

Claude Duet is available through a waitlist as a research preview for users on Pro, Max, and Ultra plans in the US, India, Indonesia, Brazil, and Japan. It uses your Claude account settings and your plan usage limits. It isn't available on Enterprise plans yet, and we plan to bring it to those plans later. Access opens in waves, and features can change during the research preview.

## Who can get access

To use Claude Duet, you need:

- A Pro, Max, or Ultra plan

- A Claude account in the US, India, Indonesia, Brazil, or Japan

- An invitation from the waitlist or from a Claude Duet user

## Why you might not have access yet

- Invitations go out in waves, so joining the waitlist doesn't guarantee a specific date.

- During the research preview, Claude Duet is only available in the US, India, Indonesia, Brazil, and Japan.

- Claude Duet isn't available on Enterprise plans yet.

- The email address you used on the waitlist doesn't match your Claude account, or the Google or Apple account on your phone. Access is tied to the email address you gave us.

## How Claude Duet works

Claude Duet runs on your Claude account, so the memory, skills, and connectors you've set up in Claude are there from your first message. It works on its own computer in the cloud, so it can keep working after you close the app.

- **Message it like a person.** Type a message or record a voice message. Your main thread stays in one place, so Claude Duet picks up where you left off. You can also start separate channels for different topics, and they share the same memory.

- **Start the day with a brief.** Each morning, it looks across your email and calendar, picks what most needs your attention, and can start the first steps, like drafting replies for you to review. Through the day, it sends updates on the work it's doing and follows up on threads that have gone quiet.

- **Hand it larger jobs.** Describe what you need, and it works out which apps to use and how much effort the job takes. Bigger results come back as files you can review and edit, such as a research brief, a financial model, a slide deck, or a dashboard. Finished work appears in the **Make** tab.

- **Add plugins.** Claude Duet supports plugins, such as the small business plugin, and can suggest ones that fit your work.

- **Use websites without a connector.** For sites that don't have a connector, Claude Duet uses its own browser in the cloud.

### Example requests

- "Clear out anything in my inbox that I don't need to read."

- "Check Stripe for unpaid invoices and draft reminder emails for me to approve."

- "Pull together a brief on this company before my 2 pm meeting."

### Keep track of tasks

The **Tasks** tab shows what Claude Duet is working on and highlights tasks that need your input. Your main thread stays quieter: Claude Duet posts there when a task is done or needs a decision from you. It may suggest that a task looks finished, but only you can mark a task as completed.

## Join the waitlist and get the app

1. Go to the **[Claude Duet product page](https://claude.com/product/claude-duet)** and select "Join the waitlist."

2. Enter your name and email address. If you already use Claude, enter the email address on your Claude account.

3. Choose your Claude plan and your phone type (iPhone or Android). You can also tell us what you do and what you'd hand off to Claude Duet first.

4. Select "Submit". We're adding people gradually, and you'll get an email when it's your turn.

5. When it's your turn, open the invitation email on your phone and follow the setup steps for iPhone or Android. Use the Apple or Google account linked to the email address you gave us, since access is tied to that address.

6. Open Claude Duet and sign in with your Claude account. It can take a few minutes for the app to become available after you accept the invitation.

## Connect your apps

Claude Duet can use the apps you've already connected in Claude. You can manage access in your Claude settings. It works with the connectors you've connected in Claude, such as Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign, and Calendly. You start every connection yourself, and you can disconnect any app at any time. Disconnecting an app stops Claude Duet from accessing it from that point on, but memory of past information from earlier conversations is kept.

Learn more about **[using connectors](https://support.claude.com/en/articles/11176164)**.

### Partner integrations

Claude Duet also works with a few partner services:

- **Stripe:** Check your Stripe account for unpaid invoices and draft reminder emails for you to approve. This uses the Stripe connector, which is separate from Link.

- **Link:** Pay for purchases you approve with Link, Stripe’s digital wallet. Learn more about **[how to use Link by Stripe with Claude Duet](https://support.claude.com/en/articles/17666484)**.

- **Shop Pay:** Pay for purchases you approve with Shop Pay, Shopify’s wallet. Learn more about **[how to use Shop Pay with Claude Duet](https://support.claude.com/en/articles/17666489)**.

Claude Duet is designed to ask before each purchase, and each purchase uses a one-time card that only works for that purchase. Link and Shop Pay are available only in Claude Duet for now, and you connect them in Claude Duet, not in the connectors directory.

### Search your past chats

Claude Duet can search your past chats to pick up context from earlier work, so you don't have to repeat yourself. It searches your Claude Duet chats and your chats in Claude outside of projects. When you delete a chat, it's removed from search.

This uses the same **[Search and reference chats](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context#h_a11816bb20)** setting as Claude. To stop Claude Duet from searching your past chats, turn off **Search and reference chats** in **Settings > Your Claude** (or **Settings > Memory** in the older Settings layout).

## Limitations

During the research preview, keep these limits in mind:

- You can't choose a model. Claude Duet runs on Claude Opus 5.5 and decides how much effort a job needs.

- You can't watch Claude Duet work in its browser or take over the browser.

- It checks your accounts at set intervals, so something urgent can arrive between checks.

- It can't see all of your projects or the files on your computer, and it can read your work in Claude but can't change it.

- It doesn't make phone calls or send text messages to other people. With your approval, it can send emails from the accounts you've connected.

- Some actions are off-limits even with your approval, such as trading securities, moving money between accounts, or accessing someone else’s account.

- Some connectors, such as Slack, work with limits in Claude Duet.

- Personal Finance isn’t available in Claude Duet.

Claude Duet can also make mistakes, such as misreading a thread or misjudging what's urgent. Review drafts and approval requests before you confirm them.

## Pricing and usage limits

**Pricing.** During the research preview, Claude Duet is included with Pro, Max, and Ultra plans at no extra cost.

**Usage limits.** Claude Duet uses your plan's usage limits, including any five-hour session limit and your weekly limits, at the same rate as chats in Claude. Work it does in the background, like the morning brief and check-ins, also counts, so you may reach your limits sooner than with chat alone. Learn more about **[usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work#h_673be3815f)**.

**Limit resets.** During the research preview, we add full limit resets to your account so you have room to try Claude Duet. Each one refills both your five-hour session and weekly limits when you choose to use it in **[Settings > Usage](https://claude.ai/settings/usage)** on the web or in Claude Desktop. The number you get depends on your plan:

- Pro: three limit resets

- Max and Ultra: one limit reset

Unused limit resets expire on December 15, 2026. Learn more about **[limit resets](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset)**.

## Privacy, safety, and control

Claude Duet is designed to show you what it's about to do and await your approval before sending a message, making a payment, signing a document, or deleting anything. If you can’t approve right away, Claude Duet finishes the rest of the task and brings the approval back to you later. When it gives you a number or a summary, it tells you which email, file, or spreadsheet it came from.

Claude Duet reads content written by other people, such as email and web pages, and that content can contain instructions meant to mislead it. This is called *prompt injection*. Claude Duet is built to treat what it reads as information and to act on what you ask, but no defense is perfect, which is one reason consequential actions need your approval.

In its browser, Claude Duet aims to follow the rules sites set for agents. When a site asks for a password, you type it into a separate form on your device. The form sends it straight to the browser, which is designed to keep it out of your chat with Claude Duet.

## Purchases with Link and Shop Pay

Where to get help with a purchase depends on the problem:

- **Order status, delivery, returns, or a product refund:** Contact the store you bought from.

- **A Link charge or Link account problem:** Select “Get help” in the Link app, or visit **[Link support](https://support.link.com/topics/link-agent-wallet)**.

- **A Shop Pay charge or Shop Pay account problem:** Contact **[Shop support](https://help.shop.app/en/shop/report-issue/contact-the-shop-support-team)**.

- **Claude Duet chose a different product, store, or option than you intended:** Contact us. Learn more about **[how to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

## Send feedback

You can send feedback or report any issues directly from the chat by telling Claude Duet in plain words what happened, and it will pass your report to our team.
---

SOURCE: https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet

# How to use Link by Stripe with Claude Duet

Connect Link, Stripe's digital wallet, to Claude Duet so it can pay for purchases you approve.

Link is available in Claude Duet, a research preview for Pro, Max, and Ultra plans in the US with a US payment method. It isn't available in Claude, Cowork, or Claude Code for now.

Link is separate from the Stripe connector, which lets Claude work in your Stripe account. You can use either one without the other.

## What you can do

- **Approve every purchase.** Claude Duet is designed to ask you before each purchase and not submit the Link payment until you approve the maximum amount. When you approve, Link may place a temporary authorization on your selected payment method. The final charge is completed only if the merchant completes the purchase.

- **Pay with a one-time card.** Each purchase uses a one-time card that only works for that purchase.

## How to connect

Link isn't listed in the connectors directory. You connect it in Claude Duet.

1. Select your avatar in Claude Duet.

2. Select the option to connect payments, then choose Link.

3. Sign in to your Link account and approve access.

Claude Duet also suggests connecting Link when you ask for something that needs a payment.

Claude Duet can see the last four digits and expiration date of your saved payment methods, as well as your billing address. It doesn’t have access to your full card or bank account numbers.

## How to pay with Link

1. Ask Claude Duet for what you need, like "Reorder ink for the office printer."

2. Claude Duet finds the item and asks you to approve the purchase.

3. Create or sign in to your Link account using the Link mobile app or app.link.com, then approve your Spend Request.

4. Claude Duet pays with a one-time card scoped to the merchant and amount.

## Current limitations

- Link is available only in Claude Duet, on Pro, Max, and Ultra plans in the US.

- A US payment method is required.

- Claude Duet can't pay with Link until you approve the amount in the Link app.

- A business may decline or block checkout after you approve the Spend Request.

- A failed purchase may temporarily appear as pending on the selected funding method.

- Claude Duet can’t make recurring payments with Link.

- Some sites can block Claude Duet from paying. If that happens, you may need to finish the purchase yourself.

---

## Frequently asked questions

### Can Claude Duet buy something without asking me?

Claude Duet is designed to ask before each purchase, and it can't pay with Link until you approve the amount in the Link app.

### Why can't I find Link in the connectors directory?

Link is built into Claude Duet, so you connect it there.

### Is Link the same as the Stripe connector?

No. The Stripe connector lets Claude work in your Stripe account, for example to check for unpaid invoices. Link pays for purchases. You connect them separately.

### Who do I contact about a charge, a refund, or a problem with a purchase?

- Contact the store for order status, delivery, cancellations, returns, damaged or incorrect products, and product refunds.

- Contact **[Link Support](https://support.link.com/topics/link-agent-wallet)** for Link account problems, approval problems, payment-method issues, duplicate or incorrect payment amounts, an unrecognized Link payment, or a payment authorization that remains pending after a failed purchase.

- Contact **[our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** if Claude Duet selected a different product, store, quantity, or option than you requested, or if Claude Duet itself did not work correctly. You can tell Claude Duet what happened directly in the chat and it will pass your report to our team.

- If you do not recognize a purchase, deny any pending approval requests, disconnect Link from Claude Duet, and contact Link Support promptly.

### How do I disconnect Link?

1. In Claude Duet, select your Claude Duet avatar.

2. Select payments, then choose Link.

3. Select "Disconnect."
---

SOURCE: https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet

# How to use Shop Pay with Claude Duet

Connect Shop Pay, Shopify's wallet, to Claude Duet so it can pay for purchases you approve.

Shop Pay is available in Claude Duet, a research preview for Pro, Max, and Ultra plans in the US. It isn't available in Claude, Cowork, or Claude Code for now.

Shop Pay is separate from the Shopify connector, which lets Claude work in your Shopify store. You can use either one without the other.

## What you can do

- **Approve every purchase.** Claude Duet is designed to ask before each purchase.

- **Pay with a one-time card.** Each purchase uses a one-time card that only works for that purchase.

## How to connect

Shop Pay isn't listed in the connectors directory. You connect it in Claude Duet.

1. Select your avatar in Claude Duet.

2. Select the option to connect payments, then choose Shop Pay, or select from the recommended connectors list on mobile.

3. Sign in to your Shop Pay account and approve access.

Claude Duet also suggests connecting Shop Pay when you ask for something that needs a payment.

Claude Duet can see the last four digits and expiration date of your saved payment methods, as well as your billing address. It doesn’t have access to your full card or bank account numbers.

## How to pay with Shop Pay

1. Ask Claude Duet for what you need, like "Order more shipping labels, same as last time."

2. Claude Duet finds the item and asks you to approve the purchase.

3. Click “Review in Shop Pay,” then approve the purchase.

4. Claude Duet pays with Shop Pay using a one-time card that is scoped to the approved amount.

## Current limitations

- Shop Pay is available only in Claude Duet, on Pro, Max, and Ultra plans in the US.

- Some sites can block Claude Duet from paying. If that happens, you may need to finish the purchase yourself.

## Frequently asked questions

### Can Claude Duet buy something without asking me?

No, Claude Duet is designed to ask before each purchase.

### Why can't I find Shop Pay in the connectors directory?

Shop Pay is built into Claude Duet, so you connect it there.

### Is Shop Pay the same as the Shopify connector?

No. The Shopify connector lets Claude work in your Shopify store, for example to manage products and orders. Shop Pay pays for purchases. You connect them separately.

### Who do I contact about a charge, a refund, or a problem with a purchase?

The store you bought from handles refunds, returns, and problems with an order. Contact the store directly. For questions about your Shop Pay account or a charge, contact **[Shop support](https://help.shop.app/en/shop/report-issue/contact-the-shop-support-team)**. For problems with Claude Duet itself, tell Claude Duet what happened in the chat and it passes your report to our team.

### How do I disconnect Shop Pay?

1. In Claude Duet, select your Claude Duet avatar.

2. Select payments, then choose Shop Pay.

3. Select "Disconnect".
---

SOURCE: https://support.claude.com/en/articles/18185620-use-personal-finance-in-claude

# Use Personal Finance in Claude

Personal Finance lets you link your bank, credit card, loan, and investment accounts to Claude, so you can see your balances and spending on one page and ask Claude questions about your own money. This article shows you how to set up Personal Finance, link and unlink banks, and see what Claude can access.

This feature is in beta on Pro, Max, and Ultra plans in the US only. It’s available on Claude, Claude Desktop, Claude for iOS, and Claude for Android, and it isn’t available on Free, Team, or Enterprise plans. We’re rolling it out gradually, so you might not see it yet.

Personal Finance can only read your accounts. It can’t move, manage, or invest your money. Claude uses Plaid, a network that connects apps to banks. With Plaid, you can authenticate your financial account, so Claude doesn't ask for or see your bank password. Learn more in **[How your data is used](#h_6b21c7ac44)**.

**Note:** Claude is AI and can make mistakes. Learn more in **[How Claude answers questions about your money](#h_b6a51ba950)**.

## What you can do in Personal Finance

- **See your money on one page.** Widgets show your spending, cash flow, accounts, subscriptions, upcoming bills, and short insights from Claude. You can add, edit, remove, and reorder them.

- **Ask Claude.** Type a question on the Personal Finance page, select a suggested question, or ask in a regular chat. For example, “Where did my money go last month?” or “Which subscriptions am I paying for?”

## Set up Personal Finance and link your bank

Follow these steps to set up Personal Finance and share your accounts with Claude:

1. Open Claude on the web, Claude Desktop, or the mobile app.

2. Open “Personal Finance” in the side menu. If you don’t see it, hover over **More**.

3. Select “Get started.”

4. Choose your goals, or skip them.

5. Select “Continue.”

6. Select “Link accounts with Plaid.”

7. On “Connect Plaid to Claude,” review what Claude will be able to access.

8. Select “Continue.”

9. In Plaid, choose your bank, sign in to it, and choose the accounts that you want to share.

10. Back in Claude, wait for your accounts to show, then select “Link another account” or “Done.”

**Note:** Plaid opens in a new window (web), in your default browser (Claude Desktop), inside the app (iOS), or in a browser tab (Android). Finish within 10 minutes, then return to Claude right away. Transactions can take a few minutes to sync.

## Link another bank

You can link up to 16 banks. When you reach the limit, you’ll need to unlink a bank before you can link another one.

- **Web and Claude Desktop:** Click “Link another account” at the top of the page.

- **iOS and Android:** Tap the gear icon in the top right of the page, then tap “Link another account.”

To add an account at a linked bank, link the bank again and share every account you want Claude to read.

## If Claude says the bank is already linked

Choose one of these options:

- **Switch to the new link:** The new sign-in replaces the old one, and Claude reads only the accounts you shared this time. Choose this to add an account or fix a bank.

- **Keep it as it is:** Claude keeps your existing link and doesn’t link anything new.

- **Keep both:** Choose this for a second login at the same bank, such as a joint or business account. If an account is in both logins, Claude counts it once when your bank shows it the same way under each login. If your bank shows it differently, it may be counted twice in your totals.

## What Claude can access

For the accounts you choose to share, Claude can read:

- Bank names

- Account names, types, and last four digits

- Balances and credit limits

- Up to 24 months of transactions, including the amount, date, merchant, category, and your bank’s description

**Account numbers:** Plaid gives Claude only the last few digits of each account number (usually four). If your bank writes a full number into an account’s name or a transaction’s description, Claude may see it there.

**Investments, loans, and cards:** Claude can read details of your credit cards and loans (including mortgages and student loans), such as interest rates, statement balances, last and next payments, due dates, whether a payment is overdue, and a loan’s start date, original amount, and scheduled payoff date. For a student loan, Claude can also read its status (such as in school or delinquent) and its type of repayment plan (such as income-based). For investment and retirement accounts, Claude can also read transactions, such as trades, dividends, contributions, withdrawals, fees, and taxes withheld. Additionally, Claude can read what these accounts hold, including each holding’s name, quantity, price, value, and cost. Plaid’s own screens may also ask for your consent to share investment, credit, and loan data.

## How your data is used

- **Your permission:** By connecting Plaid, you’re giving your permission to share certain data with Claude. The list is in the **[What Claude can access](#h_fa85d6ccb2)** section above.

- **Your bank login:** Claude uses Plaid to connect to your bank. You sign in through Plaid, so Claude doesn't ask for or see your bank password.

- **How Claude uses your financial data:** We use this data to respond to your requests. When you chat with Claude in the Personal Finance hub, those conversations aren't used to train our models. For anything you share with Claude outside the hub, your privacy settings apply. The data appears in your conversation and stays in your chat history until you delete the chat, subject to our data retention practices. The service providers that host Claude for us also handle bank data. Plaid handles it under its own terms and privacy policy.

- **How to stop:** Unlink a bank, and Claude stops reading it (see **[Unlink a bank](#h_8c27edcfa3)**). You can also disconnect Claude at **[my.plaid.com](https://my.plaid.com)**.

For more information, see the **[Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)** and the **[Plaid Privacy Policy](https://plaid.com/legal/#end-user-privacy-policy)**. Learn more about our **[data handling and retention](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

## How Claude answers questions about your money

- **What Claude reads:** Claude uses Plaid to read data from your linked accounts, such as balances and transactions (see **What Claude can access** above). It uses that data to answer your questions about your money.

- **Personal Finance can only read your accounts.** It can’t move, manage, or invest your money.

- **Claude is AI and can make mistakes.** Check important figures against your bank’s own app or statements. Learn more about **[incorrect or misleading responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)**.

- **A figure can differ from your bank’s.** Balances can be a day or two old. An account you link through two logins may be counted twice. While Claude can’t read a bank, the page’s spending figures leave that bank out, so a budget can show more money left than you have.

Personal Finance helps you understand your money, and it isn't designed to give investment advice.

## Use your accounts in chats

- Claude reads your linked accounts without asking each time, unless you change that (see **Turn Plaid off or on for chats** below). It asks before it links or unlinks a bank in a chat.

- Once Claude has used your accounts in a chat, it's designed not to save anything from that chat to memory or search that chat later. It also leaves it out of your monthly recap, including the title. In that chat, Claude can still show text and tables and make plain text files, such as .csv files. It may not be able to run code or work with Word, Excel, PowerPoint, or PDF files.

- Claude asks before it publishes an artifact from a chat that used your linked accounts. The artifact may include data from your bank accounts. It stays until you delete it, even if you delete the chat.

- A shared chat link shows your messages and Claude’s replies, including any figures from your accounts. It can also show a chart or artifact that Claude made.

- Artifacts can read the linked accounts of the person who opens them, if that person has Personal Finance and allows Plaid. Any figures in an artifact, including saved ones, are shown to everyone who opens it.

## Turn Plaid off or on for chats

- **Web and Claude Desktop:** Click “+” in the message box, click “Connectors,” then switch Plaid off or on.

- **iOS and Android:** Tap “+” next to the message box, then “Connectors,” then “Plaid.” Under “All tools” (on Android, “Set all tools”), choose “Blocked” to turn Plaid off or “Always allow” to turn it back on. With “Needs approval,” Claude asks before each read, unless the chat is set to "Automatically approve." Your choice also applies to new chats.

## Sign in again to a bank

Banks sometimes end Claude’s access. The bank then shows “Sign-in expired” or “Claude’s access to this bank has ended.” To restore access:

1. Navigate to **[Personal Finance](https://claude.ai/personal-finance)**.

2. Open your linked accounts. On the web and Claude Desktop, click the three-dot menu (“...”) at the top of the page, then click “Manage linked accounts.” On iOS and Android, tap the gear icon.

3. Select “Sign in again” on the bank.

4. Sign in with the same bank login you used to link it.

When it works, you see “Claude can read [bank] again” and your dashboard stays as it was.

## Unlink a bank

Follow these steps to unlink a bank:

1. Navigate to **[Personal Finance](https://claude.ai/personal-finance)**.

2. Open your linked accounts. On the web and Claude Desktop, click the three-dot menu (“...”) at the top of the page, then click “Manage linked accounts.” On iOS and Android, tap the gear icon.

3. Select “Unlink” on the bank. On iOS and Android, tap the bank first to open it.

4. Select "Unlink" again to confirm.

When you unlink a bank:

- Claude stops reading your accounts at this bank.

- Every account you linked with that bank login is unlinked. You can’t unlink a single account.

- What Claude already said stays in your chats, and in any artifacts or shared links until you remove them. You can link the bank again later.

**Important:** If it’s your last linked bank, your dashboard resets too. Your widgets, their settings (such as budgets), and your setup answers are deleted, and this can’t be undone.

## Stop using Personal Finance

To stop using Personal Finance, unlink every bank:

1. Navigate to **[Personal Finance](https://claude.ai/personal-finance)**.

2. On the web and Claude Desktop, click the three-dot menu (“...”) at the top of the page, then click “Manage linked accounts.” On iOS and Android, tap the gear icon.

3. Select “Unlink all banks.”

You can also disconnect Claude at **[my.plaid.com](https://my.plaid.com)**, Plaid’s own site for your connections. Learn more in **[Plaid’s steps](https://support-my.plaid.com/hc/en-us/articles/4420193428503-How-do-I-disconnect-my-financial-accounts-from-an-app)**.

If you lose a device, log it out. Learn more about **[managing your active sessions](https://support.claude.com/en/articles/13124001-managing-your-active-sessions)**.

## If your plan ends or you delete your account

When your paid plan ends, you can’t open Personal Finance, and Claude can’t read your accounts in chats. Your banks stay linked until you unlink them.

- **Before your plan ends:** Unlink your banks if you don’t plan to come back.

- **If you subscribe again:** Your banks and dashboard are as you left them. A bank may ask you to sign in again.

- **If you move to a Team or Enterprise organization:** Claude unlinks your banks when you start the move.

## Unlink your banks after your plan has ended

1. On the web, click "Customize" in the sidebar. If you see "Plugins" instead, go to claude.ai/customize/connectors/yours and skip step 2.

2. Click "Connectors," then click "Yours."

3. If “Plaid” is listed, open it, click the button that starts with “Unlink,” and confirm.

4. If “Plaid” isn’t listed, disconnect Claude at **[my.plaid.com](https://my.plaid.com)** or contact Support. Learn more in **[Plaid’s steps](https://support-my.plaid.com/hc/en-us/articles/4420193428503-How-do-I-disconnect-my-financial-accounts-from-an-app)**.

## If you plan to delete your Claude account

When you delete your account, Claude unlinks your banks automatically. This happens after the deletion is processed.

## Current limitations

- You can link US banks only.

- Claude can’t use your linked accounts in scheduled tasks, Cowork tasks, or Claude Code, and may not be able to use them in a project.

- Personal Finance isn’t available in Claude Duet.

- Data exports don’t yet include your saved Personal Finance dashboard.

## Troubleshooting

| **What you see**                                         | **What to do**                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No “Personal Finance” in the sidebar or side menu        | Check your plan, use your personal account (not a Team or Enterprise account), and update the app. Outside the US, or on a VPN that connects from another country, Personal Finance doesn’t appear until you’re back (your banks stay linked). It may also not be on for your account yet.                                                                                                                |
| “Nothing new was linked.” or “[Bank] is already linked.” | Claude found no new account. To add one, link the bank again, and in Plaid share that account and every other account you want Claude to read.                                                                                                                                                                                                                                                            |
| A link from Claude Desktop or Android fails              | Finish in the browser that Claude opened, and don’t reload Plaid’s page. From Claude Desktop, that browser must be signed in to Claude with the same account.                                                                                                                                                                                                                                             |
| You linked a bank, but it isn’t in your linked accounts  | Wait a minute or two, then open Personal Finance again. If the bank still isn’t there, Claude didn’t save it. Link the bank again, finish within 10 minutes, don’t close Plaid yourself, and return to Claude right away.                                                                                                                                                                                 |
| Transactions are missing                                 | A new bank can take a few minutes to sync. If the bank asks for a new sign-in, select “Sign in again.” If nothing has loaded a day after you linked the bank, link it again (if Claude asks, choose “Switch to the new link”) or wait for the bank.                                                                                                                                                       |
| “Claude can’t read this bank.”                           | Don’t unlink it first. Link the bank again with “Link another account.” If Claude asks, choose “Switch to the new link” (or “Keep both” if that isn’t offered). If the old entry is still listed afterward, unlink it then. The one exception: if you already have 16 banks, unlink this bank first, then link it again.                                                                                  |
| Claude doesn’t use your accounts in a chat               | On iOS or Android, update the app. Then ask Claude to use your linked accounts, and **[check that Plaid is on](#h_78c4f737c1)**. You can also start a new chat outside of a project: a chat that already ran code or made files, or that started from an artifact, can’t use your accounts. If it still doesn’t work in the app, go to claude.ai in a browser and start a new chat with the same account. |

## Get help

On the web, click your initials or name in the lower left corner, then click “Get help.” Learn **[how to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)**.

**Important:** Don’t share your bank login or full account numbers with anyone, including Support.
---

SOURCE: https://support.claude.com/en/articles/18232924-get-started-with-centralized-management

# Get started with centralized management

Centralized management gives your parent organization its own admin console at **[admin.claude.com](https://admin.claude.com)**, where you manage company-wide settings such as single sign-on (SSO), directory sync, verified domains, and groups in one place. This article explains what changes when you enroll, how to enroll your parent organization, and how to use each part of the console.

Centralized management is available in beta on Enterprise plans.

## How parent and child organizations work

Centralized management uses two terms throughout:

- **Parent organization:** Represents your company and your commercial relationship with Anthropic. Company-wide settings live here, including identity providers, domain verification, and, where applicable, your Business Associate Agreement (BAA).

- **Child organization:** An individual Claude organization under the parent, such as a Claude Enterprise organization, a Team plan, or a Claude Platform organization bought directly from Anthropic. Each one has its own users, admins, and settings.

Enrolling doesn't merge your child organizations. Each one stays a separate organization with a hard data boundary, and keeps its own users, roles, and projects.

## Parent organization roles

Your parent organization gets two new roles to run the console. These roles are separate from child organization permissions.

| **Role**                        | **What they can do**                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Parent organization owner (new) | Everything at the parent level, including choosing who holds the owner and admin roles. Every parent organization needs at least one owner. |
| Parent organization admin (new) | Everything at the parent level except choosing owners and admins.                                                                           |
| Child organization admin        | Everything inside their own organization. They can't see or change parent-level settings, such as SSO enforcement.                          |

A parent role doesn't add someone to a child organization or let them sign in to it. A parent owner or admin who needs to work in a child organization needs to be added like any other user. Parent owners and admins can audit configuration and view compliance data across child organizations through the API. Learn more in the API keys section below.

## Controls that move to the parent organization

These controls already applied at the parent level, but you managed them from child organization admin settings. After you enroll, parent owners and admins manage them once for every organization, in the parent organization console.

| **Control**                        | **Now managed in**               | **What it does**                                                                                                                                  |
| ---------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| SSO and Require SSO                | Identity providers and Domains   | Sign-in for your verified domains, for Claude and Console. Require SSO is set per domain.                                                         |
| Directory sync (SCIM)              | Identity providers               | Provisions users and groups from your identity provider.                                                                                          |
| Domain verification                | Domains                          | Verifies the email domains your users sign in with.                                                                                               |
| Connector domain restriction       | Domains                          | Limits connectors on your domains to accounts in your enterprise.                                                                                 |
| Restrict organization creation     | Organizations (Security section) | Blocks new organizations, including personal accounts, on your verified domains.                                                                  |
| Compliance API keys                | API keys                         | See, disable, and delete parent-level keys created from any child organization.                                                                   |
| Groups                             | Groups                           | Directory groups synced from your identity provider, plus groups created by hand.                                                                 |
| Invite organizations to the parent | Organizations                    | Self-serve for Claude Platform organizations and Team plans on a verified domain. For Claude Enterprise organizations, contact your account team. |

Child organization admins keep everything inside their own organization: users, roles, organization settings, and organization-level security controls such as IP allowlisting and session duration.

## New parent-level controls

Centralized management also adds controls that didn't exist before:

| **Control**                      | **Where**                      | **What it does**                                                                                                                 |
| -------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Organizations overview           | Organizations                  | Shows every child organization in one place, with its type and ID                                                                |
| Parent organization roles        | Admin roles                    | Assigns the parent owners and admins who manage company-wide settings                                                            |
| Multiple identity providers      | Identity providers             | Connects more than one SSO and SCIM configuration under one parent, with each domain routed to one or more of them               |
| Split domains                    | Domains and Identity providers | Routes one domain to more than one identity provider for sign-in, and lets you choose who sees each identity provider at sign-in |
| Parent-level Compliance API keys | API keys                       | Creates parent-level keys from admin.claude.com. Child organizations can still create keys for their own organization            |

Learn more about **[setting up multiple identity providers and split domains](https://support.claude.com/en/articles/18246779)**.

Group availability, which will let you choose which child organizations can see and use each group, isn’t available yet. Until it is, every Enterprise child organization admin can see every group under the parent.

## Current limitations

These limits apply during the beta:

- **Child organization creation:** New child organizations go through your account team. There’s no self-serve option.

- **Billing:** Invoicing doesn't change when you enroll.

- **Cloud marketplace organizations:** Claude Platform organizations bought through the AWS or Azure marketplace can't join a parent organization.

Two kinds of parent organization can't enroll:

- Parent organizations with a HIPAA-enabled child organization

- Parent organizations whose only child organizations are Team plans

## Enroll your parent organization

An eligible admin of any child organization can start enrollment at **admin.claude.com**. Eligible admins are the Primary Owner of a Claude Enterprise or Team organization, and the Admins of a Console organization. Enrollment is a short approval flow in which every child organization signs off on who the parent organization admins will be. Everyone proposed who’s still eligible when enrollment completes becomes a parent organization owner. Owners can add admins afterward on the **Admin roles** page.

**Warning:** Enrollment can't be undone, and it can complete as soon as someone starts setup.

### Before you start

If your network uses tenant restrictions, add the parent organization ID to your list of allowed organization IDs (the anthropic-allowed-org-ids header) before anyone starts setup, and keep the IDs already there. Without the parent ID, parent owners and admins on that network can't manage the parent console.

Copy the parent organization ID from **Organization settings > Organization** in Claude, or from **Settings > Organization** in Console. The child organizations you administer also need to be on the list, or setup may fail.

### Complete setup

1. Go to **[admin.claude.com](https://admin.claude.com)** and start setup. You see the child organizations you administer.

2. Propose parent organization admins from those organizations. Search by name, email, or organization to find people. Starting setup counts as approval for the organizations you administer.

3. If other child organizations remain, wait for their eligible admins to review the proposal. They can nominate admins from their own organizations, and approve. You can remind anyone who hasn't approved yet.

4. When setup finishes, select "Done". The console opens on the **Organizations** page.

If you administer every organization under the parent, your parent organization is enrolled immediately. Otherwise, the last approval enrolls it. SSO, SCIM, verified domains, and security settings move to the parent, and each child organization keeps its own users, roles, and projects.

Changing the proposed admins asks every child organization to approve again. If an organization still hasn't approved after seven days, an eligible admin of another organization may be able to approve on its behalf.

## Manage your parent organization

The console has a page for each area of your parent organization. Parent owners and admins can use all of them.

### General

Change the parent organization's name here. The name appears wherever the parent is named, including the organization switcher. You can also find the parent organization ID on this page.

### Organizations

This page lists every child organization under the parent, with its type (for example Claude Enterprise, Claude Team, or Claude Platform) and ID.

To bring an existing organization under your parent, select "Invite" under **Merge organizations**. Invites are self-serve for Claude Platform organizations and Team plans on one of your verified domains. To bring a Claude Enterprise organization under the parent, contact your account team.

### Domains

This page holds the verified email domains for the parent, which every child organization shares. Each domain signs in through the identity provider you choose for it, or through several with split domains. A domain with no identity provider has no SSO sign-in.

To add and route a domain:

1. Select "Add domain" and verify the domain. A verified domain can belong to only one parent organization.

2. Select the pencil icon in the **SSO sign-in at** column.

3. Select each identity provider the domain should sign in through, and clear any it should stop using.

4. Select "Save.” The change applies to sign-in as soon as you save.

Turn on **Restrict verified-domain connectors to your enterprise** to stop Claude accounts outside your enterprise from connecting supported connectors, such as Google Drive, Gmail, Microsoft 365, and Slack, with an email on your domains.

### Identity providers

This page lists each SSO and SCIM configuration connected to the parent, with its sign-in status, directory sync status, and domains. Open one to manage it:

- **Single sign-on:** Select "Manage SSO" to open the setup portal and review or change the SAML or OIDC connection. Below that, choose who can sign in with this identity provider and whether it's shown on the sign-in page.

- **Directory sync:** Select "Set up directory sync" to open the setup portal and connect SCIM. Once it's connected, select "Resync now" to pull the latest changes. The page lists the groups syncing from your directory.

- **Domains:** Shows the verified domains that sign in here. Turn on **Require SSO for Claude** and **Require SSO for Console** to force SSO for those users. These settings apply per domain, and you can also change them on the **Domains** page.

To add, route, or remove an identity provider, learn more about **[setting up multiple identity providers and split domains](https://support.claude.com/en/articles/18246779)**.

### API keys

This page shows parent-level keys, with each key's scopes, organization, creator, and creation date. Keys belong to the parent organization and stay active after the person who created them is removed from it. Keys scoped to a single child organization don't appear here. They stay in that organization's admin settings.

The **Compliance API** switch above the keys turns the Compliance API on or off for every organization under the parent. While it's off, existing API keys can't use compliance scopes.

**Create a key**

Creating keys requires at least one Claude Enterprise organization under the parent. Each key you create here works across every organization under the parent.

1. Select "Create key.”

2. Name the key and select its scopes. Compliance scopes, such as read:compliance_activities, give the key access to the Compliance API. If you don't see them, turn on the **Compliance API** switch first, which also turns on compliance event logging for every organization under the parent. Group scopes (read:rbac_groups and write:rbac_groups) let the key read or manage groups and their members.

3. Select "Create.” A key with delete:compliance_user_data can permanently delete data in any organization under the parent, so you confirm it first.

4. Select "Copy key" and store the key somewhere safe. You won't be able to view it again.

**Manage keys**

Select a key's actions menu to disable, re-enable, or delete it. A key you create here shows the parent organization's name in the **Organization** column. A key created from a child organization that works across every organization shows that organization's name with a warning icon. Those keys keep working, and you manage them here too.

**Keys in child organizations**

- Child organization admins can still create keys scoped to their own organization.

- They can't create a key that works across every organization, or turn one back on once it's disabled.

- In Claude Enterprise organizations, primary owners can also create keys with read:org_audit or group scopes for their own organization. These keys still reach all of the parent's groups.

- Keys scoped to one organization can't read sign-ins or other parent-level events, such as changes to Require SSO. To read those, use a key that works across every organization.

### Security

On the **Organizations** page, under **Security**, turn on **Restrict organization creation** to stop anyone on your verified domains from creating a new organization, including a personal account. The **Security** page in the side menu lists each organization's HIPAA status.

Parent owners and admins also start a domain claim here, instead of from a child organization's settings. You choose one child organization for accounts to migrate to, and the claim covers every Free, Pro, Max, and Ultra account on the domains verified at that point. Each person chooses **Bring what you can** or **Start fresh**. Their personal account closes either way, and not everything can move (see **[What moves when you migrate](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_4e63ef6e87)**). They need a seat in that organization to bring their data. Learn more about **[responding to an enterprise domain claim](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**.

Session duration stays with each child organization during the beta, and each child organization keeps its own IP allowlist.

Tenant restrictions already apply to the parent console. If your network uses them, keep the parent organization ID from the **General** page on your list of allowed organization IDs, along with your child organization IDs, because the parent's ID doesn't cover them.

### Groups

Groups are collections of users who share the same roles. They live at the parent, so one group can be given roles in any child organization. Child organization admins assign those roles inside their own organization.

- The **Groups** tab shows every group under the parent, with its member count. You can filter by source and search by name.

- Groups synced from your directory carry a SCIM badge. Open one to see its members. Its name and membership come from your identity provider.

- Select "Add group" to create a group by hand. Open it to rename it, or to add and remove members by name or email.

- Delete a group from its actions menu.

**Note:** Until group availability is available, every Enterprise child organization admin can see every group under the parent.

### Admin roles

This page lists the people who administer the parent organization. Select "Add admin" to give someone a parent role.
---

SOURCE: https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf

# How do Anthropic-hosted browsers identify themselves when they browse the web on a user's behalf?

Some Claude products, including **[Claude Duet](https://claude.com/product/claude-duet)**, can use a browser hosted by Anthropic to complete tasks at a user's direction. This is known as agentic browser use. This article explains how website owners can identify traffic from this type of agentic browser use and choose whether to allow it.

Agentic browser use is different from Anthropic's robots (crawlers and fetchers, including `ClaudeBot`, `Claude-User`, and `Claude-SearchBot`). To learn about those, see **[Does Anthropic crawl data from the web, and how can site owners block the crawler?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)**

## How to identify agentic browser traffic

**User-Agent:** Requests come from a real browser running on Anthropic's infrastructure. They carry the `User-Agent` header of the browser itself, with the addition of the token `Claude-Agent` to indicate that the browser is being driven by a hosted Claude agent.

For example:

```
Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko;
compatible; Claude-Agent/1.0) Chrome/154.0.0.0 Safari/537.36
```

Other parts of this string can change, so match on the `Claude-Agent` token rather than the full string.

**IP addresses:** This traffic comes from the IP addresses published at **<https://claude.com/.well-known/sail>**, listed under `Claude-Agent`. These addresses may change over time, so we recommend updating your rules from this file automatically rather than hardcoding them.

Anyone can send the same `User-Agent` header, so be sure to check that the traffic originated from one of the listed IPs before concluding that it is genuine. For technical details on the publication format and considerations around using it, see **[draft-kelley-webbotauth-sail-00](https://www.ietf.org/archive/id/draft-kelley-webbotauth-sail-00.html)**. This is not yet a standard, so it may evolve over time.

Allowing or disallowing this traffic will control whether your users can ask their Claude services that leverage this type of agentic browser use to complete tasks on your website. Your preferences for Anthropic's robots (crawlers and fetchers) are independent and **[you can manage them separately](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)**.
---

SOURCE: https://support.claude.com/en/articles/18246779-set-up-multiple-identity-providers-and-split-domains

# Set up multiple identity providers and split domains

If your parent organization is enrolled in centralized management, you can connect more than one identity provider and route one domain through several of them. This article explains when to use each option, how to set them up, and what happens when you remove an identity provider.

Multiple identity providers and split domains are available in beta for parent organizations enrolled in centralized management, on Enterprise plans and Claude Platform. Learn more about **[getting started with centralized management](https://support.claude.com/en/articles/18232924)**.

---

## Connect multiple identity providers

You can connect more than one identity provider to the parent organization, each with its own SSO and directory sync. An identity provider is one SSO application in your identity service, with its SCIM provisioning if you use directory sync. For example, this can be an enterprise application in Microsoft Entra ID or an app integration in Okta. Two SSO applications are two identity providers, even in the same tenant.

Each identity provider has at most one directory, which is the users and groups it syncs through SCIM. Users sign in through their email domain’s identity provider, and users who can use more than one choose when they sign in.

Parent owners and admins manage identity providers and domains. Child organization admins keep the group-to-role mappings for their own organization, choose which identity provider each mapping applies to, and see which identity provider each synced group came from.

### When to use multiple identity providers

For example, Northwind Traders, a fictional parent organization, might connect a second identity provider:

- **To test changes:** Okta Preview for northwind-sandbox.com, so admins can try changes without touching sign-in for northwind.com.

- **For an acquired company that keeps its identity provider:** Contoso Partners signs in through Microsoft Entra on contoso-partners.com, while northwind.com signs in through Okta.

- **To move to a new identity provider in stages:** Connect the new one alongside the old one, move each domain when it’s ready, then delete the old one.

### Set up an identity provider

1. On the **Identity providers** tab, select “Add identity provider” and give it a distinct name that your users will recognize, for example “Microsoft Entra” or “SubsidiaryCo Okta”. When users at a domain can choose between two or more identity providers, the sign-in page can show this name to anyone who knows the domain, even without an account.

2. Open the new identity provider and select “Configure SSO”. In the setup portal, connect your SAML or OIDC application.

3. If you use directory sync, select “Set up directory sync” and connect SCIM in the setup portal.

4. On the **Domains** page, verify the domain if needed, then select the pencil icon in the **SSO sign-in at** column.

5. Clear the identity provider the domain uses now, if any, select the new one, and select “Save”. Sign-in changes for everyone on that domain as soon as you save.

6. For each domain, turn on **Require SSO for Claude** and **Require SSO for Console** as needed. A domain that requires SSO but has no identity provider blocks its users from signing in.

7. In each child organization’s admin settings, under **User provisioning**, choose SCIM directory sync or just-in-time (JIT) provisioning, and turn on **Enable group mappings**.

8. Select + on a role, then assign a group and choose its identity provider. Seat-tier mappings, available for Claude Enterprise organizations only, work the same way.

### How identity providers affect users and groups

- Until group availability is available, every Enterprise child organization admin can see every synced group from every identity provider under the parent, including groups from a test identity provider.

- A person is identified by their email address, so the same email address in two directories is one person. That person gets the highest matching role in the mappings table, whichever directory grants it. Removing them from one directory doesn’t remove a role that the other directory still grants.

- With JIT provisioning, a person’s role comes from the mappings of the identity provider they last signed in through.

- To rename an identity provider, open its page and select the pencil icon next to its name.

### Remove or turn off an identity provider

When you delete an identity provider:

- Its domain routing and group-to-role mappings are removed, and its directory is disconnected.

- Its domains keep their Require SSO settings, unless it was the last identity provider with SSO connected. Users on a domain that requires SSO and has no other identity provider with SSO set up can’t sign in until you route that domain to another one.

- Users who were members only through its directory are removed at the next sync of a remaining directory.

When you turn off SSO for an identity provider in the setup portal, Require SSO turns off on the domains that route to it and to no other identity provider with SSO set up. Users on those domains can then sign in without SSO.

When you remove the last connected SSO or the last connected directory, either by deleting its identity provider (when another remains) or by turning it off:

- If it was the last SSO, Require SSO turns off on every domain of the parent organization.

- Child organizations that used directory sync for provisioning switch to invite-only provisioning, where admins add users by invitation. If it was the last SSO, organizations that used JIT provisioning switch too.

- Connecting a directory later doesn’t switch provisioning modes back automatically. A child organization admin must choose SCIM directory sync or JIT again in their organization’s admin settings.

**Note:** You can’t delete the parent organization’s only identity provider. You can turn off its SSO or directory sync instead.

---

## Use split domains

A verified domain can sign in through more than one identity provider, and you can choose who sees each identity provider on the sign-in page. Split domains change sign-in only. They don’t separate data or decide which child organization someone lands in.

### When to use split domains

For example, Northwind Traders might use split domains for:

- **One domain, two regions:** Everyone uses northwind.com. Staff in the US sign in through Okta and staff in Europe through Microsoft Entra. With each identity provider set to “Only people in its SCIM directory”, users see only their own.

- **Testing a new identity provider before rollout:** Add it to northwind.com set to “Hidden at sign-in”, test sign-in from its tile in your identity provider’s app dashboard, then show it and remove the old one.

### Set up split domains

Before you start, make sure every organization under the parent uses SCIM directory sync or invite-only provisioning, not JIT provisioning. A domain can’t get a second identity provider while any organization uses JIT, or while Microsoft Login is turned on for that domain. To turn off Microsoft Login, or to talk about split domains with JIT provisioning, contact your account team.

1. Add each identity provider, and connect its SSO and directory sync, using steps 1 to 3 of **Set up an identity provider**. Give each one a name your users will recognize, such as “Okta (US)”.

2. On the new identity provider’s page, under **Single sign-on**, choose who can sign in with it and whether it’s shown on the sign-in page. Do this before you add it to a domain, so it’s set up the way you want as soon as users at that domain can use it.

3. On the **Domains** page, select the pencil icon in the **SSO sign-in at** column.

4. Select each identity provider the domain should sign in through, clear any it should stop using, and select “Save”.

5. Map its groups to roles in each child organization, using steps 7 and 8 of **Set up an identity provider**.

### What users see at sign-in

When two or more of a domain’s identity providers are offered to someone, they see “Choose your identity provider” after entering their email address on claude.ai, platform.claude.com, or admin.claude.com, with one button for each, labeled with its name. Claude Desktop and Claude Mobile show the same choice. Someone who is offered only one identity provider goes straight to it.

### Choose who sees an identity provider

Two settings on each identity provider’s page, under **Single sign-on**, control this.

**Who can sign in with this identity provider?**

- **Everyone at its domains:** The default.

- **Only people in its SCIM directory:** Only the people its directory lists as active can sign in with it, plus your parent organization owners and the primary owner of each organization under the parent, so owners can’t lock themselves out. Parent organization admins aren’t exempt. This option needs directory sync set up for that identity provider.

A person’s email address in Claude must be the one their directory lists. Letter case doesn’t matter, but another alias for the same mailbox, such as j.doe@ for jane.doe@, doesn’t match.

People the directory doesn’t list don’t see the identity provider when they enter their email address. They can still reach it from its tile in your identity provider’s app dashboard, or from Claude Desktop’s one-click sign-in, which is set with the loginSsoOrgDomain device management (MDM) setting and doesn’t check the directory. Either way, they’re refused after signing in, on a page that says “Access managed by your organization”. To ask for a setting that names one identity provider, contact your account team.

**Show this identity provider on the sign-in page?**

**Hidden at sign-in** removes the identity provider from every sign-in page, as soon as you select it. Users can still sign in from its tile in your identity provider’s app dashboard, if your identity provider shows one. Claude then asks them to confirm their email address.

### Things to keep in mind with split domains

- **Identity provider names are public:** When users at a domain can choose between two or more identity providers at sign-in, anyone who knows the domain can see their names, even without an account. With “Only people in its SCIM directory” on, anyone can also tell whether an email address belongs to that directory by typing it on the sign-in page.

- **Require SSO:** On a domain that requires SSO, someone who is offered no identity provider on the sign-in page can’t sign in with email or Google either. If they should have access, add them to the identity provider’s SCIM directory, or set it back to “Everyone at its domains”. Don’t hide every identity provider on such a domain unless everyone signs in from your identity provider’s app dashboard.

- **JIT provisioning:** While a domain has more than one identity provider, an organization can’t switch to JIT, or join the parent with JIT on.
---

SOURCE: https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets

# Get started with Claude Sheets

Claude Sheets is a spreadsheet built into Claude. Ask for a tracker, budget, or model, and Claude builds a working sheet that you, your team, and Claude can edit together. This guide covers creating a sheet, working in it with Claude, importing and exporting data, and sharing it.

Claude Sheets is available in beta on Pro, Max, Ultra, Team, and Enterprise plans. It’s on by default on Team plans. On Enterprise plans, it’s off by default until it’s turned on in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

## How Claude Sheets works

A sheet is an artifact that you and Claude edit in the same cells. Claude can add tabs, write formulas that work across tabs, apply formatting and conditional formatting, and add dropdowns, checkboxes, and charts. Formulas stay in the cells, so you can see and check how each number was calculated.

When Claude changes a sheet, each edit is outlined as it lands, so you can see what changed. When other people are in the sheet, you all work in the same cells at the same time.

Every sheet you create is saved in the **Artifacts** tab. Learn more about **[artifacts and how to use them](https://support.claude.com/en/articles/17153992)**.

## How Claude Sheets differs from Claude for Excel

Claude Sheets puts a spreadsheet inside Claude. Claude for Excel and Claude for Google Workspace bring Claude to the files you already keep in those apps.

Use Claude Sheets for trackers, budgets, plans, and models that you and your team build and update with Claude. If your file has to stay in Excel or Google Sheets, use Claude for Excel or Claude for Google Workspace there. You can also import the file into Claude Sheets, and export it as .xlsx.

## Create a sheet

### From a chat

Ask Claude for a sheet in any chat. For example:

- “Build a campaign tracker with owners, dates, and status.”

- “Make a hiring budget by team and quarter.”

- “Forecast next quarter from these deals and flag what’s at risk.”

### From the Artifacts tab

1. Go to the **Artifacts** tab.

2. Select the “Sheets” tile.

3. Describe the sheet you want, or start with a blank sheet.

### Tips for better results

Say what the sheet is for and what you want to track. If you already have the numbers, give them to Claude so the sheet is built from your own data.

## Work in your sheet

- **Ask Claude:** Ask for changes, like “Add a column for budget remaining” or “Highlight anything that’s overdue.”

- **Ask about a range:** Select cells and ask Claude about them, like “Why is this total higher than last month?”

- **Edit directly:** Type in cells, write formulas, and format your data yourself. Claude Sheets includes over 250 functions.

- **Comment:** Add comments on cells for your team.

## Edit your sheet yourself

You can do everyday spreadsheet work without asking Claude:

- **Sort:** Right-click a cell and open the sort menu. To sort by several columns, select “Custom sort.” You can sort for yourself or for all users of the sheet.

- **Filter:** Right-click a cell in a table and select “Filter.” You can filter for yourself or for all users of the sheet.

- **Find and replace:** Press Ctrl+H (Cmd+Shift+H on Mac) to find and replace text in the current tab or in the selected cells. Formula results, dropdowns, and checkboxes can’t be changed this way.

- **Charts:** Select cells with numbers, then select “Insert chart” in the toolbar, or right-click and select “Make chart.” Pick a chart type to add it to your sheet.

- **Conditional formatting:** Select cells, then select “Conditional formatting” in the toolbar or the right-click menu to color cells by a rule.

- **People:** On Team and Enterprise plans, type @ in a cell, then select a person from your organization. A cell can hold several people: click the cell to add more.

- **Dropdowns, checkboxes, and dates:** Right-click a cell, select “Insert,” then select “Dropdown,” “Checkbox,” or “Date.” Double-click a date to change it in a date picker, unless a formula calculates it.

- **Rows and columns:** Right-click a row number or column letter to freeze, group, move, or resize it. To merge cells, select them, right-click, and select “Merge cells.”

- **Number formats:** Select “Number format” in the toolbar to show numbers as currency, percentages, dates, and more.

- **Tables:** When Claude Sheets recognizes a block of cells with a header row as a table, it gives the block a table look and keeps the header in view as you scroll.

- **Cell history:** Right-click a cell and select “View history” to see recent edits to that cell or its row, who made them, and when.

- **Keyboard shortcuts:** With a cell selected, press Ctrl+/ (Cmd+/ on Mac) to see the full list.

## Ask Claude from inside the sheet

If you can edit a sheet, you don’t need the chat for every change:

- **Write a formula in plain words:** Type = in a cell and describe what you want, then select “Write this formula.” Select “Keep” or “Discard” when you see the result. For something simple, like “=sum B2 to B5,” the formula may appear right away, and you can select it.

- **Fix an error:** Select a cell that shows an error, then select “Fix with Claude.” Select “Keep” or “Discard” when you see the fix. If you see “Ask Claude to fix” instead, it opens the chat.

- **Describe a chart:** Select your data, select “Insert chart,” describe the chart you want, and select “Make this chart.”

- **Describe a rule:** Select “Conditional formatting,” type a rule like “red if over budget,” and select “Write rules.”

- **Describe a filter:** Right-click a cell in a table, select “Filter,” and type which rows to show, like “overdue” or “top 10 by revenue.”

- **Ask about cells:** Select cells, right-click, and select “Ask Claude.”

- **Send a comment to Claude:** When you write a comment, make sure “Send to Claude” is checked.

**Note:** When Claude does the work, it counts toward usage limits. On Team and Enterprise plans, an admin can turn off Sheets in **[Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities)**. Some options, including comments, aren’t available to people from outside your organization.

## Undo Claude’s changes

When Claude finishes, a card says what Claude updated. If it shows “Undo,” select it to take back only that change. The card goes away a few seconds after you’re back in the sheet, or as soon as you work in the cells. After that, use **Version history** to restore an earlier version, which also removes edits made after it.

## Import and export

To bring data into a sheet, you can:

- Import a CSV file

- Import from Google Sheets

- Import from Excel

- Start from a blank sheet

Pasting from Excel or Google Sheets is also available. To download a sheet, export it as an .xlsx or CSV file. To continue working in another tool, use "Send to."

## Share a sheet

Sheets start private to you. To share one, open it and click "Share." People you share it with who have “Can edit” access can work on it alongside you and Claude. People from outside your organization can’t add comments. With “Anyone with the link,” the sheet opens only for people signed in to Claude, who can only view it. Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

## Usage

Claude Sheets counts toward your plan’s usage limits, like the rest of your work with Claude. Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753)**.

## Turn on Claude Sheets for your organization

This section is for Owners and Primary Owners on Team and Enterprise plans.

Turn Claude Sheets on or off in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**, under **Templates**. It’s on by default on Team plans and off by default on Enterprise plans. Artifacts must also be on for your organization. On Enterprise plans, once Claude Sheets is on, custom roles can limit it to specific groups. Learn more in the **[Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751)**.

## Current limitations

Claude Sheets is in beta and covers common spreadsheet work. We’re adding more over time.

- **Size:** A sheet can hold over 500,000 filled cells.

- **Charts:** Bar, line, and pie charts are available, as well as a wide range of other chart types Claude can generate.

- **Features not available yet:** Multi-select dropdowns, and PDF export.

- **Excel features not supported:** Macros, VBA, Power Query, DAX, and print layout.

- **Live data:** Sheets can’t pull live data from connected apps, and docs, decks, and dashboards can’t use a sheet as a data source.

- **Platforms:** Web, desktop, Claude for iOS, and Claude for Android.

- **Data controls:** Claude Sheets is a beta product. It isn’t yet available to organizations with HIPAA-ready configurations or with zero data retention for Claude Code. Sheets aren’t covered by zero data retention.
---

SOURCE: https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards

# Get started with Claude Whiteboards

Claude Whiteboards is a shared board for thinking through ideas with Claude. Talk, type, or sketch, and Claude organizes your ideas into diagrams, flows, and groups on the board. This guide covers starting a whiteboard, working on it with Claude and your team, using it in a call, and turning it into a doc or deck.

Claude Whiteboards is available in beta on Pro, Max, Ultra, Team, and Enterprise plans on web, Claude Desktop, and Claude Mobile. It’s on by default on Team plans. On Enterprise plans, it’s off by default until it’s turned on in **[Organization settings > Artifacts](https://claude.ai/admin-settings/artifacts)**.

Claude Whiteboards isn't available in Claude for Teachers yet.

## How Claude Whiteboards works

A whiteboard is an artifact that you, your team, and Claude work on together. Claude draws what you describe using shapes, arrows, and sections, and anyone on the board can rearrange what’s there.

A board is useful before you know what the final version should be: planning a launch, laying out the options for a decision, or running a retro. When the structure is settled, Claude can turn the board into a doc or deck.

Every whiteboard you create is saved in the **Artifacts** tab. Learn more about **[artifacts and how to use them](https://support.claude.com/en/articles/17153992)**.

## Start a whiteboard

### From a chat

Ask Claude for a whiteboard in any chat. For example:

- “Start a whiteboard to plan our product launch.”

- “Put the options for this decision on a whiteboard, with the trade-offs of each.”

- “Map this process on a whiteboard from start to finish.”

### From the Artifacts tab

1. Go to the **Artifacts** tab.

2. Select the Whiteboards tile. The tile is labeled “Whiteboard.”

3. Describe what you want to work through, or dictate it into the chat box and send it.

## Say it out loud

Dictate a brain dump, like a plan, a list of options, or a messy process. Claude groups related ideas, puts steps in order, and connects the ones that depend on each other. You can also type or sketch. To dictate, select the microphone next to the send button in the chat box. To stop, select the microphone again or press Escape, and your words stay in the box. Select the send button or press Return to send them to Claude.

Dictation follows your browser’s language and works in Amharic, Chinese (Simplified), Czech, Danish, Dutch, English, French, German, Greek, Hebrew, Hindi, Indonesian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese, Russian, Spanish, Swahili, Swedish, Thai, Turkish, and Ukrainian.

## Work on the board with Claude

- **Reorganize the board:** Ask Claude to regroup the board by theme or turn it into a timeline.

- **Find the gaps:** Ask what’s missing between two steps. Claude adds its suggestions to the board for you to check.

- **Focus on one area:** Drag across a region of the board to ask Claude about just that part.

## Work on it together

Everyone on a board works on it live and can rearrange what’s there. To see what a teammate is looking at, follow them around the board.

To bring people onto a board, open it and click "Share." People outside your organization can join if you invite them by email. On Team and Enterprise plans, **Email invitations outside your organization** needs to be on in **Organization settings > Artifacts**. Learn more about **[sharing artifacts](https://support.claude.com/en/articles/9547008)**.

## Turn your board into something else

When the thinking is done, ask Claude to turn the board into a doc or deck. For example: "Turn this board into a project plan." To continue working in another tool, use "Send to." You can send a board to Lucid, Miro, and Zoho Vani, and we’re adding more over time. To save a board as a file, click "Share," go to "Export," and choose PNG. You can add pictures and videos to a board, but you can’t import a board from a file.

## Usage

Claude Whiteboards counts toward your plan’s usage limits, like the rest of your work with Claude.

Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753)**.

## Current limitations

Claude Whiteboards is in beta. At launch:

- **Connected apps:** Claude works from what’s on the board and doesn’t use context from your connected apps.

- **Data controls:** Claude Whiteboards isn’t available to organizations with HIPAA-ready configurations. In organizations with zero data retention for Claude Code, it’s available in chat and Cowork, isn’t covered by zero data retention, and isn’t available in Claude Code.
---

SOURCE: https://support.claude.com/en/articles/18325154-use-claude-meetings

# Use Claude Meetings

Claude Meetings, now in beta, lets you add Claude to a Google Meet call as a visible participant. It takes the notes, answers questions, and builds artifacts, such as docs, whiteboards, and slides, live during the call. This article shows you how to add Claude to a call, work with it during the call, and find everything afterward.

Claude Meetings is rolling out in beta on Team and Enterprise plans in Claude and Claude Desktop. While it's in beta, it isn't available to some organizations, including those with zero data retention (ZDR), HIPAA-ready configuration, or customer-managed encryption keys (CMEK).

On Team plans, Claude Meetings is on by default, and an owner can turn it off. On Enterprise plans, an owner turns it on for all or part of the organization. To turn it on for part of the organization, an owner uses custom roles. Learn more about **[managing custom roles](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**.

## Add Claude to a call

**Important:** Before you add Claude or turn on auto-join, make sure everyone on your call is okay with being transcribed.

1. Go to **[Meetings](https://claude.ai/meetings)** in Claude.

2. Connect your Google Calendar. An owner must enable Google Calendar for your organization first.

3. Select a meeting on your calendar.

4. Click "Add Claude."

Claude joins a meeting when someone adds it or has auto-join on. To change your auto-join setting, go to **[Settings > Capabilities](https://claude.ai/meetings#settings/capabilities) > Meetings > Auto-join**. You can add Claude to all your meetings or all your meetings except one-on-ones. Owners can't set auto-join for you.

Claude usually joins without having to ask. If it does ask, the host can let it in. If the host declines, Claude doesn't try that call again unless someone adds it, and you'll see that it was declined.

## During the call

- To ask Claude something, say "Claude" and then ask your question, or type it in the Meet chat. By default, Claude answers in writing in the Meet chat.

- To build something together, say "Claude, make a doc" or "Claude, make a whiteboard." Anyone on your team can ask, and Claude attaches each one to the meeting page. You can add as many as you like, and all artifact types are supported.

- Claude can use your connected tools during the call, like sending a Slack message. It uses each person's connected tools with that person's permission. It asks the first time, and a yes applies going forward. For now, when someone asks out loud, Claude asks each time to confirm who's speaking. When Claude needs your approval, the request appears in the Meet chat when possible. If it needs to confirm your Claude account, the request appears on the meeting page.

- To see what Claude is doing, look at its tile in the call. It's live and shows Claude's current state.

- To pause Claude, ask it to stop listening or use the meeting page. To resume, use the meeting page.

- To have Claude leave, ask it to leave, or select "Remove Claude" on the meeting page. If you add Claude again, it returns to the same meeting page. Claude can stay for up to eight hours and warns you before it leaves.

- To open the meeting page, select the link Claude posts in the Meet chat when it joins. The page has the live transcript, the chat, and everything Claude has made.

**Note:** Anything Claude posts in the Meet chat is visible to everyone on the call. The chat on the Claude meeting page is internal to the organization so outside guests can't see it.

## After the call

After the meeting, the meeting page has the notes, including a summary and any action items, along with the transcript and everything you made. People from your organization on the invite get a recap email with a link to it.

People from your organization on the invite can see the notes and edit what Claude made, and the meeting page can be shared with others in your organization.

The calendar in **Meetings** shows your past and upcoming meetings, so you can go back to any meeting Claude joined or add Claude to the next one.

After the meeting, in a regular chat, you can ask Claude about past meetings you have access to.

## Calls with outside guests

On Team plans, Claude can join calls with outside guests by default, and an owner can turn this off. On Enterprise plans, an owner must allow it first.

### When outside guests aren't allowed

Claude is set to stay out of calls when someone from outside your organization is invited, and to leave if someone from outside, including another company's notetaker bot, joins partway through.

### When outside guests are allowed

An owner can allow Claude on calls with outside guests. On calls with outside guests, Claude listens and takes notes, and posts its notice in the call's chat but doesn't reply there. What guests say is included in the notes and transcript. Live docs, whiteboards, and chat are on the meeting page, and guests don't get that page or the recap email. Each person also has their own **Meetings with external guests** setting in **[Settings > Capabilities](https://claude.ai/meetings#settings/capabilities) > Meetings**.

## Manage Claude Meetings as an owner

Owners and Primary Owners manage Claude Meetings in **[Organization settings > Products > Claude Meetings (beta)](https://claude.ai/admin-settings/meetings)**. On Enterprise plans, a custom role with Owner access can also open this page.

- **Claude Meetings:** off (the default on Enterprise plans), on for roles that include Meetings, or on for everyone (the default on Team plans)

- **Meetings with external guests:** internal meetings only (the default on Enterprise plans) or allowed (the default on Team plans)

- **Members' connectors in meetings:** controls whether Claude can use members' connected tools during meetings

On Enterprise plans, you can also control access by custom role with the **Claude Meetings** and **Meetings with external guests** capabilities.

## Privacy and your data

When Claude joins, it appears as a participant and posts a notice in the call's chat. It saves a transcript, summary, and screen descriptions, not audio.

## Pricing

Notes, transcripts, and answers that don't use your connected tools are included on Team and Enterprise plans. Docs and whiteboards made in a meeting are free through February 10, 2027. Using your connected tools counts toward your own usage and can lead to charges for your organization.
---

SOURCE: https://support.claude.com/en/articles/18442783-use-the-cloud-browser-in-claude

# Use the cloud browser in Claude

The cloud browser is a browser that runs on Anthropic’s servers. This article explains how to take control of it, what Claude can see, and what to do before you hand it back.

The cloud browser is in beta and is rolling out gradually on Pro, Max, and Ultra plans, on web, desktop, and mobile. It isn't available on Free, Team, or Enterprise plans.

## What Claude can see

Claude can see what you enter, and any pages that are still open when you hand the browser back.

We try to hide passwords, card numbers, card security codes, and one-time codes. This depends on how the website is built, so don’t rely on it. For example, a one-time code can be hidden only if the website marks the field as a one-time code field.

## If you sign in to a site

If you sign in, Claude stays signed in to that site in that chat or task, and can act as you.

If you don’t want that, sign out before you hand the browser back. Closing the browser’s panel also hands control back to Claude, and so does the time limit, so sign out first. Sign out of the site, and of any account you used to sign in to it (such as Google or Apple). If it has already gone back to Claude, take control again and sign out.

## Take control of the cloud browser

You can take control of the cloud browser, for example to sign in to a site, and then hand it back to Claude. Follow these steps:

1. Open the cloud browser from its card in your chat or task:

  1. On web and desktop, select the side panel icon (its tooltip reads "Open browser in side panel").

  2. On iPhone and Android, tap the card, or "Open."

2. Select "Take control."

3. Complete your step, such as signing in. Claude can’t use the browser while you’re in control, but it can see what you enter.

4. Select "Hand back to Claude" (or "Hand back" on iPhone and Android).

**Note:** Control also goes back to Claude by itself after a time limit, or when you close the browser's panel. "Take control" shows only while a page is open in the cloud browser. If the browser has stopped, ask Claude to open the page again.
---

SOURCE: https://support.claude.com/en/articles/18466110-compare-cloud-providers

# Compare cloud providers

Claude Desktop on 3P works with Amazon Bedrock, Google Cloud, and Microsoft Foundry. The biggest difference is who processes conversation data. AWS and Google Cloud do this on their own platforms. On Microsoft Foundry, Anthropic does.

This guide is for admins of organizations on Claude Enterprise plans.

This article is part of **[Move from Claude Enterprise to Claude Desktop on a cloud provider](https://support.claude.com/en/articles/18426225)**, which defines the terms wave, overlap period, and cutoff date.

| **Topic**                                                                                                    | **Amazon Bedrock**                                                                                                                                                                                                                                                                                                            | **Google Cloud's Agent Platform (formerly Vertex AI)**                                                                                                                                                                                                                                                                                                                                                                                                              | **Microsoft Foundry**                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Setup guide                                                                                                  | **[Deploy with Amazon Bedrock](https://claude.com/docs/third-party/claude-desktop/bedrock)**                                                                                                                                                                                                                                  | **[Deploy with Google Cloud's Agent Platform](https://claude.com/docs/third-party/claude-desktop/vertex)**                                                                                                                                                                                                                                                                                                                                                          | **[Deploy with Microsoft Foundry](https://claude.com/docs/third-party/claude-desktop/foundry)**                                                                                                                     |
| Who processes conversation data                                                                              | AWS. **[Data handling is governed by Amazon Bedrock](https://claude.com/docs/third-party/claude-desktop/overview)**.                                                                                                                                                                                                          | Google Cloud. **[Data handling is governed by Google Cloud](https://claude.com/docs/third-party/claude-desktop/overview)**.                                                                                                                                                                                                                                                                                                                                         | **[Anthropic operates the models](https://claude.com/docs/third-party/claude-desktop/foundry)** and handles conversation data as an independent processor for Microsoft, under both hosting options.                |
| What reaches Anthropic from inference                                                                        | The app **[doesn't send user data, prompts, or completions](https://claude.com/docs/third-party/claude-desktop/overview)** to Anthropic. AWS says model providers **[don't have access to prompts and completions](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html)**.                              | The app **[doesn't send user data, prompts, or completions](https://claude.com/docs/third-party/claude-desktop/overview)** to Anthropic. For the models named in the data retention section of Google's **[abuse monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/abuse-monitoring)** page, you must enable sharing prompts and responses with Anthropic. The same applies to models you enroll in the Cyber Verification Program. | Depends on the hosting option you choose. See **[data handling for Microsoft Foundry](https://claude.com/docs/third-party/claude-desktop/overview#data-handling-by-provider)**.                                     |
| Per-user sign-in                                                                                             | In-app AWS sign-in through IAM Identity Center                                                                                                                                                                                                                                                                                | In-app Google sign-in, or Workforce Identity for Entra ID, Okta, Ping, and other IdPs                                                                                                                                                                                                                                                                                                                                                                               | In-app Microsoft Entra ID sign-in by device code, browser, or OS identity broker                                                                                                                                    |
| Native web search                                                                                            | **[No](https://claude.com/docs/third-party/claude-desktop/web-tools)**. Add built-in search or a remote MCP search server.                                                                                                                                                                                                    | **[Yes](https://claude.com/docs/third-party/claude-desktop/web-tools)**. Google **[turns it off by default](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search)** through an organization policy.                                                                                                                                                                                                               | **[Yes](https://claude.com/docs/third-party/claude-desktop/web-tools)**, on both hosting options, with nothing to configure in Claude Desktop.                                                                      |
| Where inference runs                                                                                         | Requests go to the regional endpoint you configure. The **[inference profile](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)** you list decides whether AWS processes them within one geography or in any commercial region.                                                               | A single region, the `eu` or `us` multi-region, or `global`                                                                                                                                                                                                                                                                                                                                                                                                         | Global Standard, or US Data Zone Standard for deployments hosted on Azure                                                                                                                                           |
| Public sector                                                                                                | In GovCloud regions, the app **[uses FIPS endpoints automatically](https://claude.com/docs/third-party/claude-desktop/telemetry)**. Confirm with AWS which models are in scope. For background, see our 2025 **[FedRAMP High and IL4/5 announcement](https://www.anthropic.com/news/claude-in-amazon-bedrock-fedramp-high)**. | Google says Claude through Agent Platform **[meets the FedRAMP High requirements](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude)**. Confirm with Google which models are in scope. For background, see our 2025 **[FedRAMP High and IL2 announcement](https://claude.com/blog/claude-on-google-cloud-fedramp-high)**.                                                                                                 | The **[public sector section](https://claude.com/docs/third-party/claude-desktop/overview)** of the overview applies to Amazon Bedrock and Google Cloud only. Confirm Azure Government availability with Microsoft. |
| Running two identity providers (IdPs) at once                                                                | No. IAM Identity Center takes **[one identity source per AWS organization](https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html)**                                                                                                                                                      | Yes. A workforce pool can **[federate one or more IdPs](https://docs.cloud.google.com/iam/docs/workforce-identity-federation)**                                                                                                                                                                                                                                                                                                                                     | Per-user sign-in is Entra ID only.                                                                                                                                                                                  |
| **[Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program)** | Limited. See the program article for who's eligible.                                                                                                                                                                                                                                                                          | Available in preview. Accept the Advanced AI Safety Addendum, then enable advanced AI capabilities and data sharing for each model and location you use.                                                                                                                                                                                                                                                                                                            | Available. Deploy a model, then link the subscription. After approval, turn on your tier in the Verification Portal.                                                                                                |

**Note:** **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)** have their own retention rules. Their prompts and outputs are **[retained for at least 30 days by default on every platform where they're offered](https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models)**, and how you enable that retention differs by provider. Decide whether you need these models before you promise users a zero-retention setup.

For setup steps and provider-specific limits, use the setup guides in the first row of the table. Claude Desktop on 3P also supports an **[LLM gateway](https://claude.com/docs/third-party/claude-desktop/gateway)**, **[Amazon Bedrock Mantle](https://claude.com/docs/third-party/claude-desktop/mantle)**, and the **[Claude API](https://claude.com/docs/third-party/claude-desktop/claude-api)**. Most organizations won't need them for this move.
---

SOURCE: https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them

# Send files to connected apps and save files from them

Claude can send a file to an app you've connected, and it can save a file that the app offers. For example, Claude can upload a presentation it just made to your cloud storage, or pull in a contract so you can review it together. This article explains where file transfers work, how to use them, and how your files are handled.

File transfers with connectors are in beta. They're rolling out gradually on Pro, Max, and Ultra plans, and off on Team and Enterprise plans until an owner turns them on. The Free plan will follow. They work in Claude on the web, Claude Desktop, Claude for iOS, Claude for Android, and Claude Code.

---

## Where file transfers work

File transfers work in:

- Chats in the new Claude experience on the web, Claude Desktop, and Claude for iOS and Android

- Claude Code in your terminal, in VS Code, and on the web

File transfers don't work in:

- Incognito chats

- Scheduled tasks

- Claude Code sessions started with Remote Control

### Which apps you can use

The app needs to be in the **[connectors directory](https://claude.ai/directory)**, and its developer needs to have added file support. Custom connectors and MCP servers you add yourself don't work with file transfers.

---

## Send a file to an app

To send a file:

1. Connect the app from the **[connectors directory](https://claude.ai/directory)**.

2. Drag in or attach a file, or tell Claude which file to send. It can be a file Claude made.

3. Tell Claude where the file goes. For example, "Put this in my Receipts folder."

4. If Claude asks for approval, check the file and the app before you allow it.

### When Claude asks before sending

Claude asks before it sends the first file to each app, even in Auto mode or if the connector's tool is set to "Always allow." After that, Claude may send files without asking, depending on your permission settings.

---

## Save a file from an app

To save a file, ask Claude for it. For example, "Get the Q3 report from my Finance folder." Saving follows the permission you set for that connector tool.

### Files you save in a chat

The file is saved to that chat, where Claude can open it. You can open or download it from the chat.

### Files you save in Claude Code on your computer

The file is saved in a connector-downloads folder under ~/.claude/projects, and Claude Code shows the path. To use the file in your project, ask Claude to copy it there.

By default, Claude Code deletes saved files after 30 days, so copy anything you want to keep. Nothing is saved in plan mode.

---

## File limits

### Files you send

- **Claude Code on your computer:** You can send files up to 500 MB each and up to eight files at a time.

- **Chats and Claude Code on the web:** You can send up to 10 files at a time, up to 500 MB in total. Files you attach can be up to 400 MB each.

If several files are too large together, ask Claude to send them one at a time. Claude can send files but not folders. A photo you attach may be sent as a smaller copy.

### Files you save

You can save files up to 500 MB each and up to 10 files at a time. Most files have five minutes to download.

Claude Code adds .bin or .txt to some file types, such as .html. To open the file, rename it.

### Limits set by the app

An app can set a lower size limit or accept only some file types.

### Files Claude Code checks before sending

- **Files named like credentials:** Claude Code refuses most of these files, such as .env or .pem, unless you attached them yourself.

- **Files outside your working folders:** Claude Code asks before it sends one, even in Auto mode or if the tool is set to Always allow, unless you bypass permissions. To send a file from outside your home or temporary folder, add its folder with `/add-dir` first.

---

## How your files are handled

Files you attach or save in a chat or cloud session stay with that chat or session. They’re retained and deleted according to our data retention practices for **[consumer plans](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)** or **[Team and Enterprise plans](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)**. Files that Claude Code saves to your computer are stored on your computer.

Remember, photos and videos may include other metadata, such as the location where they were taken. The connected app handles the file under its own terms and privacy policy, or under your organization’s agreement with the app. Deleting your chat or session from Claude doesn’t delete the file from the connected app.

Files pass through Anthropic’s servers, and we keep a temporary encrypted copy of files you send. We may also keep a temporary copy of some images and videos for safety scanning. Deleting your chat or session doesn’t delete the scanning copy, which is typically deleted within two weeks unless we need to keep it longer for safety or legal reasons.

**Important:** A file from an app can contain text written to mislead Claude. Connect only apps you trust.

---

## Troubleshooting file transfers

### Claude can't send or save files

- Update Claude Code or the Claude app to the latest version, then start a new session or chat. Some chats, including many older ones, can't send or save files.

- In Claude Code, sign in with your Claude account. File transfers don't work with an API key or through a cloud provider.

- In Claude Code, check that `DISABLE_TELEMETRY`, `DO_NOT_TRACK`, and `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` aren't set. Each one turns off file transfers in Claude Code.

### Claude says the connector is custom or can't be confirmed

Remove the connector and add it again from the **[connectors directory](https://claude.ai/directory)**, or ask an Owner or Primary Owner in your organization to.

### A send fails or you stop it

Check the app before you try again. The file may have arrived.

### A file doesn't finish uploading from your phone

Until the file has finished uploading, keep Claude open on your screen and don't let the screen turn off.

---

## Manage file transfers on Team and Enterprise plans

### Turn on file transfers

Sending and saving files are both off by default. Owners and Primary Owners can turn on one or both:

1. Navigate to **Organization settings > Connectors**.

2. Under **File transfers**, turn on **File uploads to connectors**, **File downloads from connectors**, or both.

3. Ask users to start a new chat or Claude Code session.

Each setting applies to the whole organization. Connector tools you've blocked stay blocked. In chats, members also need Chat and Cowork unified, in **Organization settings > Capabilities**.

## Compliance records

On Enterprise plans with the Compliance API enabled, sent files are usually recorded in its activity feed. Saved files may not be recorded. Learn more about **[accessing the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**.

### Organizations that can't use file transfers

Some organizations can't use file transfers, including:

- Organizations that use HIPAA settings, zero data retention, customer-managed encryption keys, Access Transparency, or an IP allowlist

- Organizations whose default workspace keeps data outside the US

- Organizations set up for FERPA, and Claude for Teachers accounts

Sending files isn't available to organizations that allow inference hooks.

### What happens if a connector can't receive files

Remove the connector and add it again from the **[connectors directory](https://claude.ai/directory)**. Check who has access to it afterward, because removing it can reset that.
---

SOURCE: https://support.claude.com/en/articles/18537562-claude-sonnet-4-6-is-leaving-the-model-selector

# Claude Sonnet 4.6 is leaving the model selector

On December 8, 2026, we’re removing Claude Sonnet 4.6 from the model selector in Claude on the Free, Pro, Max, and Ultra plans. We recommend Claude Sonnet 5.5 as a replacement. This article explains what’s changing, where Sonnet 4.6 stays available, and what happens to your existing chats.

This change applies to chat and Claude Cowork on the Free, Pro, Max, and Ultra plans, including in Claude Desktop and Claude Mobile.

## What’s changing and when

Until December 8, 2026, you can still select Sonnet 4.6 in the model selector in Claude.

Starting December 8, Sonnet 4.6 no longer appears in the model selector.

## Where Sonnet 4.6 stays available

This change doesn’t affect Sonnet 4.6 in:

- Claude Code

- Team and Enterprise plans

- Claude Platform (API)

## What happens to your existing chats in Claude

Your Sonnet 4.6 chats stay in your account, and nothing is deleted. Starting December 8, chats begin moving to Sonnet 5.5 or your default model as you continue them. Not every chat, task, or scheduled task will switch automatically, so we recommend choosing Sonnet 5.5 in each one before December 8. You can switch to a different model at any time.

To keep a copy of your chats, you can export your data at any time. Learn more about **[exporting your Claude data](https://support.claude.com/en/articles/9450526)**.

## Switch models

You can change the model at any point in a chat. The change applies starting with Claude’s next response.

1. Click the model name next to the send button.

2. Choose a model, or click “More models” to see additional options.

Learn more about **[changing the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.
---

SOURCE: https://support.claude.com/en/articles/7996845-what-are-some-things-i-can-use-claude-for

# What are some things I can use Claude for?

You can use Claude to:

- **Write across different formats and styles.** Claude can help you draft everything from a text message or an email to a screenplay or a novel.

- **Learn something new.** You can ask Claude to teach you how to make Pasta Carbonara, use a new library in Python, learn about 20th century Uruguayan history, or ride a pogo stick.

- **Summarize text.** Claude is great at generating concise summaries of long articles, news stories, documents, conversations, or even books!

- **Code.** Claude can be an extremely helpful 'pair programmer'. While Claude is best at Python, it knows how to code in all major programming languages.

- **Act as a debate or brainstorming partner.** Claude is great to bounce ideas off of, help generate different viewpoints, provide recommendations, and generally converse with.

- **Translate languages.** While Claude is best at English due to its training data, Claude knows more than a dozen languages and can translate between them to varying degrees of success. Some languages Claude is especially good at other than English are Portuguese, French, and German.

- **Analyze images.** Claude can interpret the content of images, and provide assistance on things like analyzing chart data or describing what’s depicted.
---

SOURCE: https://support.claude.com/en/articles/7996853-introduction-to-prompt-design

# Introduction to prompt design

Claude is trained to be a helpful, honest, and harmless assistant. It is used to “speaking” conversationally and you can instruct it in English. Think of Claude as a newly-hired contractor. It doesn’t have any context about you, your task, or your organization. Give it very specific instructions about exactly what you’d like it to do.

For more information on effective prompt design, refer to our **[Claude API Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**.
---

SOURCE: https://support.claude.com/en/articles/7996857-my-prompt-isn-t-giving-me-a-helpful-answer

# My prompt isn’t giving me a helpful answer.

Claude works best when you give it clear and specific instructions. When crafting your prompt, keep the following principles in mind:

- Explain your ask simply and clearly.

- Make sure that your prompt contains as much context as possible. Pretend you are giving these instructions to someone with no background knowledge about what you are asking.

- Break down complex requests into substeps.

- Give Claude feedback: you provide Claude with follow-up instructions, clarifications, or ask it to rewrite an answer.
---

SOURCE: https://support.claude.com/en/articles/7996906-report-block-and-remove-content-from-claude

# Report, block, and remove content from Claude

Anthropic supports a variety of ways to allow people to control their content and personal information. As a site owner, you can control what shows up in Claude outputs that use web search. As a user or member of the public, you can report problematic content that another user shares publicly or that you receive in a Claude output. For each type of concern, follow the reporting instructions below.

Please note, we reserve the right to suspend users who frequently provide manifestly illegal content and suspend the processing of notices for users who frequently submit notices which are manifestly unfounded. We will provide a warning before suspension.

## How to report safety issues

We welcome reports concerning safety issues so that we can enhance the safety and harmlessness of our models. We would also like to hear from you if you identify our safety mechanisms causing any user experience issues. Please report such issues to <usersafety@anthropic.com> with enough detail for us to replicate the issue.

## How to block or remove content

### Block or remove websites from Claude web search

| Remove content from your site                                 | Applicable: all content types<br>Removing content from your site is the best way to ensure that it won't appear in Claude outputs when Claude searches the web.                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Password-protect your files                                   | Applicable: all content types<br>If you have confidential or private content on your site, you need to password protect it to ensure only authorized users can access it. This will also prevent that content from appearing in Claude outputs that rely on web search, or if it already appears, it will eventually remove that content from our search results.                                                         |
| `noindex` tag                                                 | Applicable: all content types<br>The `noindex` robots meta tag is a rule that tells our partners not to index your content so that they don’t send it to us in response to your web search query. Your content can still be linked to and visited through other web pages, or directly visited by users with a link, but the content will not appear in Claude outputs that use web search.                               |
| Disallow crawling with robots.txt                             | Applicable: images and video<br>Our search partners only index images and videos that their bots are allowed to crawl. To prevent them from accessing your media files, use robots.txt rules to block the files.                                                                                                                                                                                                          |
| Disallow Anthropic’s Bots                                     | Applicable: all content types<br>Follow the instructions [here](https://privacy.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).                                                                                                                                                                                                                      |
| Block access to a URL already appearing in Claude outputs<br> | Applicable: all content types<br>Submit a request to <webresultsoptout@anthropic.com>, including information necessary to prove you own the URL, which can be: an [ICANN registration](https://www.icann.org/resources/pages/register-domain-name-2017-06-20-en), [WHOIS lookup result](https://whois.domaintools.com/), domain registration payment receipt, SSL certificate, or use of a domain-specific email address. |

### Block or remove content from shared Claude content

| Report content in-product<br>                        | Applicable: all content within a shared Claude conversation<br>Use the “report” button on the shared content.                                             |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Report content through our standalone reporting form | Applicable: all content within a shared Claude conversation<br>Please report it through [this form](https://claude.com/form/anthropic-content-reporting). |

### Block or remove content from Claude outputs or shared Claude content

| Report content<br> | Applicable: all content types<br>If you believe content violates Anthropic’s usage policies or local laws and should be removed or restricted, you can report it through [this form](https://claude.com/form/anthropic-content-reporting).<br>For copyright and trademark disputes, please follow the instructions [here](https://support.anthropic.com/en/articles/10023646-i-think-a-user-is-infringing-my-copyright-or-other-intellectual-property-how-do-i-report-it). |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
---

SOURCE: https://support.claude.com/en/articles/7996918-what-is-amazon-bedrock

# What is Amazon Bedrock?

Amazon Bedrock is a fully managed service that offers a choice of high-performing

foundation models (FMs) from leading AI companies like Anthropic through a single API,

along with a broad set of capabilities you need to build generative AI applications with

security, privacy, and responsible AI. Using Amazon Bedrock, you can easily experiment

with and evaluate Anthropic’s Claude models for your use case, privately customize

them with your data using techniques such as fine-tuning and Retrieval Augmented

Generation (RAG), and build agents that execute tasks using your enterprise systems

and data sources. Since Amazon Bedrock is serverless, you don't have to manage any infrastructure, and you can securely integrate and deploy generative AI capabilities into your applications using the AWS services you are already familiar with.

You can learn more about Anthropic’s Claude models in Amazon Bedrock [here](https://aws.amazon.com/bedrock/claude/).
---

SOURCE: https://support.claude.com/en/articles/7996920-how-do-i-get-access-to-claude-in-amazon-bedrock

# How do I get access to Claude in Amazon Bedrock?

Get started with Claude in Amazon Bedrock by visiting the [Amazon Bedrock console](https://console.aws.amazon.com/bedrock/). For a step-by-step walkthrough on how to request Claude model access in the Amazon Bedrock console, [view this blog](https://aws.amazon.com/blogs/aws/anthropics-claude-3-5-sonnet-model-now-available-in-amazon-bedrock-the-most-intelligent-claude-model-yet/).
---

SOURCE: https://support.claude.com/en/articles/7996921-i-use-claude-in-amazon-bedrock-who-do-i-contact-for-customer-support-inquiries

# I use Claude in Amazon Bedrock. Who do I contact for customer support inquiries?

[Contact AWS Support](https://aws.amazon.com/contact-us/) for Claude in Amazon Bedrock support inquiries or reach out to your AWS account manager. For community-based support, visit [AWS re:Post](https://repost.aws/).

## How can I get a refund for my usage through Amazon Bedrock?

If you're using Claude through AWS Bedrock, your usage is non-refundable. If you are a customer with a private offer and direct contract with Anthropic for your Bedrock usage, you can reach out to your Anthropic relationship manager for additional assistance.

---

**Note:** For Japanese Customers using Bedrock,  Anthropic will register for Japanese Consumption Tax once it becomes a Japanese Consumption Taxpayer by exceeding the legal thresholds (at the earliest as of FY2026).
---

SOURCE: https://support.claude.com/en/articles/8114487-what-interfaces-can-i-use-to-access-claude

# What interfaces can I use to access Claude?

You access Claude via:

- Chat (**[claude.ai](https://claude.ai)**);

- **[Claude for iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)**;

- **[Claude for Android](https://play.google.com/store/apps/details?id=com.anthropic.claude)**;

- **[Claude Desktop](https://claude.ai/download)**; and

- **[Claude Console](https://platform.claude.com/)** / **[API](https://docs.claude.com/en/api/overview)**
---

SOURCE: https://support.claude.com/en/articles/8114490-where-can-i-find-your-api-documentation

# Where can I find your API documentation?

You can access our API documentation by visiting our Claude Docs: <https://docs.claude.com/en/api/overview>.
---

SOURCE: https://support.claude.com/en/articles/8114491-get-started-with-claude

# Get started with Claude

## What is Claude?

Claude is a large language model (LLM) built by Anthropic. It's trained to be a helpful, honest, and harmless assistant with a conversational tone.

## How to access Claude

You can access Claude through several platforms:

- **Web**: Visit **[claude.ai](https://claude.ai/)** to chat with Claude in a web browser.

- **Desktop**: **[Download Claude Desktop](https://claude.ai/download)** for Mac or Windows.

- **Mobile**: Download Claude for iOS or Android to chat on your mobile device.

## Supported locations

You must be in one of our **[supported locations](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)** to access Claude.

## Is there an age requirement to use Claude?

You must be at least 18 years old to use our services.

## How to talk to Claude

### What is a prompt?

You use **prompts** to communicate with Claude. The best approach is to speak to Claude like you would a coworker or friend - naturally and conversationally. Your prompts can range from simple questions to complex requests:

- **Simple questions**: "How do I hang a picture frame in my room?"

- **Complex requests**: Multi-step projects, analysis, creative writing, coding, or technical tasks.

### Use the Claude chat interface

Type your prompt into the chat interface and click the submit button to start a conversation with Claude. You can click the "+" button in the lower left or type "/" to view additional options and commands:



---

## Understanding Claude's capabilities

### Which model am I talking to?

The model you're currently chatting with is displayed either below your text input (on web and desktop) or at the top of your screen (on mobile). You can click on the model you're using to open the model selector and switch to another available model.

You can also choose how much effort Claude puts into each response and whether it uses extended thinking. Learn more about **[changing the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678)**.

### Can I chat with Claude in different languages?

Claude has extensive training in English and performs well in many other common languages. It also has some ability to communicate in less common languages and has extensive knowledge of programming languages.

For instructions to select a language in your settings, see **[How to use Claude in your preferred language](https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language).**

### Are there any usage limits or limits on chat length?

While using the free Claude plan, there is a session-based usage limit that will reset every five hours. Also, the number of messages you can send will vary based on demand, and we may impose other types of usage limits to ensure fair access to all users. Claude will notify you when you’ve reached your limit, or if your prompt exceeds the available context window.

For more information about usage and length limits, refer to **[How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**

### How do I increase my usage limits?

We also have several paid subscriptions that offer additional usage. For more information, refer to our **[Plans & Pricing page](https://claude.com/pricing)**.

### Can I import my conversation history from another AI provider?

No, it's not possible to import conversation history from another AI provider into Claude at this time. However, Free, Pro, Max, and Ultra users can use the memory import feature to transfer memory from other AI providers into Claude. For more information, see **[Import and export your memory from Claude](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude)**.

---

## Tips for getting started

1. **Start simple**: Begin with straightforward questions to get familiar with how Claude responds.

2. **Be specific**: The more specific your request, the better Claude can assist you.

3. **Iterate**: Don't hesitate to refine your prompts or ask follow-up questions.

4. **Explore**: Try different types of tasks - from having Claude answer basic questions to using it as a collaboration partner for more involved projects.

---

## Next steps

Once you've started using Claude, you can:

- **[Customize your appearance settings](https://support.claude.com/en/articles/8887527-customizing-your-appearance-settings)**

- **[Explore Claude’s personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)**

- Learn more about designing effective prompts in our **[prompt engineering documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)**.

- For additional features and more usage, consider **[upgrading to a paid plan](https://claude.com/pricing)**.
---

SOURCE: https://support.claude.com/en/articles/8114518-claude-s-response-to-my-prompt-is-too-brief

# Claude’s response to my prompt is too brief.

Claude’s context window applies to the prompts you provide but not the output it generates. If its responses are too brief or only partially complete, consider retooling your prompts. We recommend giving Claude the previous prompt and response when writing your next prompt to pick up where it left off.
---

SOURCE: https://support.claude.com/en/articles/8114521-how-can-i-access-the-claude-api

# How can I access the Claude API?

Organizations interested in building with the Claude API can create a [Claude Console account](https://platform.claude.com). The Claude Console is where you can create API keys, add users to your team, set up billing, and experiment with Claude on the playground. Please note that access to the API is subject to our [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms).

Read more about [building with the Claude API here](https://claude.com/platform/api).

If you are an alignment researcher and are interested in accessing the API for AI alignment research purposes, read more about accessing the Claude API here: [What is the External Researcher Access Program?](https://support.claude.com/en/articles/9125743-what-is-the-external-researcher-access-program)
---

SOURCE: https://support.claude.com/en/articles/8114523-how-can-i-learn-more-about-claude-api-pricing

# How can I learn more about Claude API pricing?

For our most up-to-date prices, please consult our [pricing page](https://claude.com/pricing#api).
---

SOURCE: https://support.claude.com/en/articles/8114533-i-ve-been-using-other-large-language-models-llms-to-power-my-product-how-should-i-alter-my-prompts-when-switching-to-claude

# I’ve been using other large language models \(LLMs\) to power my product. How should I alter my prompts when switching to Claude?

You can use the prompt improver in the Claude Console to automatically adapt prompts that were originally written for other AI models.
---

SOURCE: https://support.claude.com/en/articles/8114535-where-can-i-go-for-claude-api-support-and-assistance

# Where can I go for Claude API support and assistance?

For our API users, we currently maintain three main resources:

- Our [Client Software Development Kits (SDKs)](https://docs.claude.com/en/api/client-sdks);

- Our [Claude Docs](https://docs.claude.com/en/home); and

- Our community [Discord](https://anthropic.com/discord) where developers can share ideas and exchange tips.

If you need to [contact our Support team](https://support.claude.com/en/articles/9015913-how-to-get-support), you can do so by clicking on the message icon in the bottom right of our Help Center, or by clicking your initials in the lower left corner of your Claude Console account, then "Get help."
---

SOURCE: https://support.claude.com/en/articles/8116515-where-is-the-claude-api-supported

# Where is the Claude API supported?

We support using the Claude API in a [number of locations](https://www.anthropic.com/supported-countries). Please check our website in the future for updates.
---

SOURCE: https://support.claude.com/en/articles/8461763-where-can-i-access-claude

# Where can I access Claude?

You can access Claude in the following locations:

- Albania

- Algeria

- Andorra

- Angola

- Antigua and Barbuda

- Argentina

- Armenia

- Australia

- Austria

- Azerbaijan

- Bahamas

- Bahrain

- Bangladesh

- Barbados

- Belgium

- Belize

- Benin

- Bhutan

- Bolivia

- Bosnia and Herzegovina

- Botswana

- Brazil

- Brunei

- Bulgaria

- Burkina Faso

- Burundi

- Cambodia

- Cameroon

- Canada

- Cabo Verde

- Chad

- Chile

- Colombia

- Comoros

- Congo (Brazzaville)

- Costa Rica

- Croatia

- Czechia (Czech Republic)

- Denmark

- Djibouti

- Dominica

- Dominican Republic

- East Timor

- Ecuador

- Egypt

- El Salvador

- Equatorial Guinea

- Estonia

- Eswatini

- Fiji

- Finland

- France

- Gabon

- Gambia

- Georgia

- Germany

- Ghana

- Greece

- Grenada

- Guatemala

- Guinea

- Guinea-Bissau

- Guyana

- Haiti

- Herzegovina

- Honduras

- Hungary

- Iceland

- India

- Indonesia

- Iraq

- Ireland

- Israel

- Italy

- Côte d'Ivoire

- Jamaica

- Japan

- Jordan

- Kazakhstan

- Kenya

- Kiribati

- Kuwait

- Kyrgyzstan

- Laos

- Latvia

- Lebanon

- Lesotho

- Liberia

- Liechtenstein

- Lithuania

- Luxembourg

- Madagascar

- Malawi

- Malaysia

- Maldives

- Malta

- Mariana Islands

- Marshall Islands

- Mauritania

- Mauritius

- Mexico

- Micronesia

- Moldova

- Monaco

- Mongolia

- Montenegro

- Morocco

- Mozambique

- Namibia

- Nauru

- Nepal

- Netherlands

- New Zealand

- Niger

- Nigeria

- North Macedonia

- Norway

- Oman

- Pakistan

- Palau

- Palestine

- Panama

- Papua New Guinea

- Paraguay

- Peru

- Philippines

- Poland

- Portugal

- Qatar

- Republic of Cyprus

- Romania

- Rwanda

- Saint Kitts and Nevis

- Saint Lucia

- Saint Vincent and the Grenadines

- Samoa

- San Marino

- São Tomé and Príncipe

- Saudi Arabia

- Senegal

- Serbia

- Seychelles

- Sierra Leone

- Singapore

- Slovakia

- Slovenia

- Solomon Islands

- South Africa

- South Korea

- Spain

- Sri Lanka

- Suriname

- Sweden

- Switzerland

- Taiwan

- Tajikistan

- Tanzania

- Thailand

- Togo

- Tonga

- Trinidad and Tobago

- Tunisia

- Türkiye (Turkey)

- Turkmenistan

- Tuvalu

- Uganda

- Ukraine

- United Arab Emirates

- United Kingdom

- United States

- Uruguay

- Uzbekistan

- Vanuatu

- Vatican City

- Vietnam

- Zambia

- Zimbabwe
---

SOURCE: https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on

# Claude is providing incorrect or misleading responses. What’s going on?

In an attempt to be a helpful assistant, Claude can occasionally produce responses that are incorrect or misleading.

This is known as "hallucinating" information, and it’s a byproduct of some of the current limitations of frontier Generative AI models, like Claude. For example, in some subject areas, Claude might not have been trained on the most-up-to-date information and may get confused when prompted about current events. Another example is that Claude can display quotes that may look authoritative or sound convincing, but are not grounded in fact. In other words, Claude can write things that might look correct but are very mistaken.

Users should not rely on Claude as a singular source of truth and should carefully scrutinize any high-stakes advice given by Claude.

When working with web search results, users should review Claude's cited sources. Original websites may contain important context or details not included in Claude's synthesis. Additionally, the quality of Claude's responses depends on the underlying sources it references, so checking original content helps you identify any information that might be misinterpreted without the full context.

You can use the thumbs down button to let us know if a particular response was unhelpful, or write to us at <feedback@anthropic.com> with your thoughts or suggestions.

To learn more about how Anthropic’s technology works and our research on developing safer, steerable, and more reliable models, we recommend visiting: <https://www.anthropic.com/research>
---

SOURCE: https://support.claude.com/en/articles/8606378-how-do-i-use-the-playground

# How do I use the playground?

Playground enables developers to try out Claude models and API features directly in the Claude Console, but doesn't support saving prompt history or evaluating prompts. The playground replaces Workbench, which was previously used to create and test prompts in the Claude Console.

## What is the playground?

The playground is built directly on the public **[Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)**, so the request you build in the playground is the same request you will send in your code.

Use it to:

- Try a model or a new API feature before you write any code

- Iterate on a prompt and inspect the full response

- Learn how API requests and responses are structured

- Export your work as a code snippet you can run in your own application

Playground doesn't store your prompts or conversations on Anthropic's servers. Your current draft stays in your browser, and you can go to the “code" tab to keep a copy of any request.

## Open the playground

1. Log in to the **[Claude Console](https://platform.claude.com/)**.

2. Go to the playground (platform.claude.com/playground).

3. If your organization uses workspaces, choose the workspace you want to work in.

## Write and run a request

1. Enter a user message in the prompt area. You can also add a system prompt to set instructions or context.

2. Click "Run" to send the request.

3. Review Claude's response, along with the token counts and usage shown for the request.

4. Edit your prompt and run it again to keep iterating.

Playground also includes example templates you can load and modify.

## Choose a model and adjust settings

Use the model selector to switch between Claude models, and open the model settings to adjust parameters like temperature and maximum output tokens.

Running the same prompt with different models or settings is a quick way to see how the response changes. As you think about building your application with the Messages API, use the playground to understand the power of the models.

## Use tools and structured outputs

Add tool definitions to your request to test tool use, and use structured outputs to have Claude return data in a shape you define. Playground shows tool calls and tool results in the response, so you can see exactly how they're represented in the API.

## View the raw request and response

Playground can show the raw API request and response, including the full message structure, stop reason, and usage. This is the same shape your application sends and receives and is a practical way to try out the features of the Messages API.

## Turn your work into code

Click the "code" toggle to export your current request as a code snippet. The snippet reflects exactly what you've tested in the playground, so you can paste it into your project and run it with your own API key.

Code examples in our documentation include an "Open in Playground" option, which loads the example into the playground so you can run and modify it.

---

## Frequently asked questions

### What happened to Workbench?

**Workbench is now retired.** The playground replaces it for trying Claude models and API features in the Console.  It does not support saving prompt history or evaluating prompts.

### What's the difference between Workbench and the playground?

The playground is a simpler, stateless way to try Claude models and API features in the Console. The main differences is that it now:

- It doesn't store your work on Anthropic's servers. Your current draft stays in your browser, and you can export any request as code. With Workbench (legacy) you were able to save prompts, prompt history, and run evals.

- It is built directly on the public Messages API and shows the full request and response, so what you see matches what your code sends and receives.

- Saved prompts, prompt versions, evals, and prompt sharing aren't part of the playground. Use the export function in the legacy version to download your data.
---

SOURCE: https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings

# Change the model, effort, and thinking settings

The model menu next to the send button controls three settings: which Claude model you're chatting with, how much effort it puts into each response, and whether it uses thinking. This article explains how to change each one and when to use them.

## Change the model

1. Start chatting with Claude or open an existing chat.

2. The selected model and effort level appear next to the send button.

3. To change the model, click on the model name and choose which Claude model you'd like to chat with instead.

4. Click "More models" to view additional options.

If you're on an Enterprise plan and a model or effort level you expect is missing, your administrator may have turned it off for your role. If every new chat starts on the same model and effort level, your administrator may have configured it this way. You can still change both within a chat.

**Note:** You can change the model, effort level, or thinking setting at any point in a conversation. Changes apply starting with Claude's next response.

---

## Choose an effort level

The effort level controls how much thinking Claude applies to a response. Higher effort means more thorough responses, but they take longer and use more tokens, so you'll reach your usage limits faster.

The effort selector is available for Claude Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.7, Opus 4.6, and Sonnet 4.6.

To change the effort level:

1. Click the model name next to the send button.

2. Click "Effort."

3. Choose a level.

Each model has a recommended effort level, marked as "Default" in the menu:

- **Low** and **Medium** work well for routine tasks and stretch your usage further.

- **High** offers the best overall balance of quality and speed.

- **Extra high** (xhigh) is designed for long-running coding and agentic tasks, offering deeper reasoning than high without the full token cost of max. Available on Opus 4.7 and newer models.

- **Max** is the most thorough option, best for tasks requiring the deepest possible reasoning and most thorough analysis.

Learn more about **[how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**.

---

## Use thinking

Thinking lets Claude spend more time breaking down problems, planning solutions, and exploring different approaches before responding.

Thinking and effort are separate settings, and you can use any combination of the two. The effort level controls how thorough Claude is with every response. The thinking toggle controls whether Claude works through its reasoning in an expandable section before responding.

Thinking cannot be turned off in Claude when using Claude Fable 5.2, Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5, Claude Fable 5.1, or Claude Opus 5.

On Fable 5.2, Opus 5.5 and Fable 5.1, thinking is always on at every effort level, including on the Claude API. On the Claude API, these models return an error for requests that set thinking to disabled or set a manual thinking budget (`budget_tokens`). Use adaptive thinking and set the effort level instead.

For Haiku 5.5 and Opus 5 on the Claude API, thinking can be turned off at effort levels high and below, but attempting to disable thinking at xhigh or max effort returns an error. If you run Sonnet 5.5 on the Claude API with thinking turned off, use the new `between_tools` setting to turn upfront thinking off. With `between_tools`, thinking only happens between tool calls, and total response time is the same or faster. Sonnet 5.5 returns an error for requests that set thinking to disabled, so make this change before you switch models.

### Turn thinking on or off

For models with effort levels:

1. Click the model name next to the send button.

2. Mouse over "Effort."

3. Switch the "Thinking" (or “Extended”) toggle on or off.

The thinking toggle doesn’t appear for models where thinking is always on. To make Claude think less on these models, choose a lower effort level.

For other models:

1. Click the model name next to the send button.

2. Switch the "Extended" toggle on or off.

### View Claude's thought process

When thinking is enabled, you'll see:

- A "Thinking" indicator with a timer showing how long Claude has been processing.

- An expandable "Thinking" section above Claude's response.

Click the "Thinking" section to view Claude's thought process summary and problem-solving approach. Reviewing it can be valuable for verifying how Claude arrived at its conclusion.

### Incomplete thought processes

Occasionally, you may notice that Claude's thinking stops before it's complete, with a message stating that the rest of Claude's thought process is not available.

This happens when Claude's thinking involves information our safety systems have identified as potentially posing an elevated risk of harm or misuse per our **[Usage Policy](https://www.anthropic.com/legal/aup)**.

If the incomplete thought process affects Claude's ability to help with your request, you can try reframing your prompt to help Claude approach the problem from a different angle.

### Choose the right settings for your task

For everyday tasks, the defaults work well. Simple questions, basic information requests, and general writing don't need extra effort or thinking, and lower effort stretches your usage further.

For complex tasks, raise the effort level, turn on thinking, or both. These settings help most with:

- Mathematical calculations and proofs

- Competition-level coding challenges

- Comprehensive project planning

- Detailed document analysis

- Multi-step technical problems

For complex coding and agentic tasks on Opus 4.7 or newer, try Extra high (xhigh) first. For the most difficult, correctness-critical work, choose Max effort and expect longer response times.

Whichever settings you choose, be specific about your problem or question. Clear prompts help Claude use its effort and thinking time effectively.
---

SOURCE: https://support.claude.com/en/articles/8887527-customizing-your-appearance-settings

# Customizing your appearance settings

## How to switch between light and dark mode

1. Log in to your account and click your initials or name in the lower left corner.

2. Navigate to **Settings > Appearance** (or **Settings > General** in the older Settings layout).

3. Select from Light, Match System, and Dark under **Color mode**.



## How to change your font

1. In **Settings > Appearance** (or **Settings > General** in the older Settings layout), find **Chat font**.

2. Select from Default, Match System, and Dyslexic Friendly.



## Can I disable the sidebar?

It's not currently possible to completely disable the sidebar. You can click the button on the top right of the sidebar to open or close it.


---

SOURCE: https://support.claude.com/en/articles/8987200-can-i-use-the-claude-api-for-individual-use

# Can I use the Claude API for individual use?

Yes, individuals and hobbyists are welcome to use the Claude API. However, please note that use of the API is subject to our [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms), regardless of whether you are an individual or representing a company.
---

SOURCE: https://support.claude.com/en/articles/9002504-can-claude-produce-images

# Can Claude produce images?

Claude doesn’t generate photos or illustrations the way image-generation tools do.

Claude can, however, build diagrams, charts, and interactive visuals directly in your conversation to assist with your understanding. These are generated using HTML and SVG—so you can interact with them, ask follow-up questions, and have Claude adjust them as you go. This feature is in beta on Claude web and desktop. For additional details, see **[Custom visuals in chat](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat)**.

Claude can also view and analyze images you upload. For more, see **[Uploading files to Claude](https://support.claude.com/en/articles/8241126-uploading-files-to-claude)**.
---

SOURCE: https://support.claude.com/en/articles/9015913-how-to-get-support

# How to get support

This guide explains how to get support for your Claude or Console account. Different support options are available depending on your plan. Support is provided in writing through the support messenger and email. We don't offer phone support.

## Pro, Max, and Ultra plans, Team and Enterprise plan owners, and Console Admins

You have full access to:

- All help documentation

- Fin, our AI support bot

- Further assistance from our Product Support team

While we don't offer phone or live chat support, our Product Support team will gladly assist you through our support messenger.

**Note for Enterprise admins:** Primary Owners and Owners can configure which members of their organization reach human support by designating support contacts. By default, Admins and Owners keep human support access. For configuration details, see **[Designate support contacts for human support](https://support.claude.com/en/articles/15263885)**.

### Seeking support for Claude

1. Log in to your Claude account.

2. Click your initials or name in the lower left corner and select “Get help” from the menu.

3. In the support messenger:

  - Search help resources

  - Chat with Fin, our AI support bot

4. Click “Send us a message” to start chatting with Fin.

5. Click "Accept," then select your issue from the available options.

6. Depending on the selected issue, provide additional details when prompted.

7. If your issue requires additional investigation or input from our Product Support team, Fin will pass your inquiry along. The team's reply appears in this same conversation. You'll see it in the messenger and receive a copy by email at the address on your Claude account, so you don't need to keep this window open.

### Seeking support for the Claude API or Console

1. Log in to your **[Console account](https://platform.claude.com)**.

2. Click your initials or name in the lower left corner of the Console and select “Get help” from the menu.

3. This will open a support messenger in the lower right corner of the Console.

4. In the support messenger:

  - Search help resources

  - Chat with Fin, our AI support bot

5. Click “Send us a message” to start chatting with Fin.

6. Click "Accept," then select your issue from the available options.

7. Depending on the selected issue, provide additional details when prompted.

8. If your issue requires additional investigation or input from our Product Support team, Fin will pass your inquiry along. The team's reply appears in this same conversation. You'll see it in the messenger and receive a copy by email at the address on your Claude account, so you don't need to keep this window open.

### Seeking support for any account type from the Help Center

Users who are logged in to their Claude or Console accounts will be able to click the icon in the lower right corner of any Help Center page to open the support messenger and start chatting with Fin.

## What happens after you message us

Support is asynchronous. After your request reaches our team, a specialist investigates and replies in the same conversation. Response times vary by plan and by the severity of the issue.

### Chat and email are the same conversation

- Every reply we send appears in the support messenger and is emailed to the address on your Claude account (the account you were signed in with when you started the conversation).

- Replying to that email continues the same conversation. You don't need to return to the chat, and you can close the chat window at any time without missing our reply.

- Keep one conversation per issue. Opening a second request for the same problem creates a duplicate that has to be re-triaged, which usually slows the answer down. If you haven't heard back, reply in your existing conversation instead.

### Keep colleagues in the loop

- A conversation started in the messenger includes only you. To bring in a colleague, such as the affected user or your IT admin, reply to the conversation from the email thread and cc them. Their replies join the same conversation.

- If you're reporting an issue on behalf of someone else, include their work email address, any error messages or screenshots, and when the issue started in your first message. This avoids an extra round of questions.

- Enterprise organizations can also **[designate support contacts](https://support.claude.com/en/articles/15263885)**.

## Team and Enterprise plan non-owners, and Console non-Admins

You’ll chat with Fin, an AI support agent, to help answer your questions.

On Team and Enterprise plans, for help with access, seats, or features your organization manages, such as turning on a feature or adding a seat, contact your organization first. Settings > Account usually shows whom to ask: your organization's internal help contact if your Owners have named one, otherwise your Primary Owner.

### Team plans and Console organizations

Human specialist support is not directly available for your account seat type. If Fin can't find a resolution and you need to escalate to our human team of specialists, your account's Primary Owner, Owner, or Console Admin can reach out on your behalf.

### Enterprise plans

Primary Owners and Owners can designate support contacts: members who can reach human support without holding an Owner role. If you're a designated support contact, you'll have the option to wait for a human when chatting with Fin. Otherwise, Fin will handle your conversation, and if escalation is needed, your account's Primary Owner, Owner, or a designated support contact can reach out on your behalf.

For configuration details, see **[Designate support contacts for human support](https://support.claude.com/en/articles/15263885)**.

## Free Claude users

Free Claude users have access to:

- All help documentation

- Fin, our AI support bot

- **[Account deletion](https://support.claude.com/en/articles/9028421)** support in cases where self-serve is unavailable

To get support:

1. Log in to your Claude.ai account.

2. Click your initials or name in the lower left corner.

3. Select "Get help."

4. Use the support messenger to:

  - Search help resources.

  - Chat with Fin, our AI support bot.

## Unable to log in?

If you can't access your account, we can still help with:

1. Account deletion

2. Data exports

3. Subscription support

To request assistance:

1. Click the message icon in the lower right corner of the Help Center.

2. Start a conversation.

3. Select "I can't login."

## About subscription support

If you're a paid subscriber having trouble accessing your account, our team can:

- Help locate login information

- Process subscription cancellations

- Check refund eligibility

**Note:** In order to assist with these tasks, we will need to validate details about your account and the payment method used.

## Designated point of contact for users in the EU

Users in the EU can find instructions on how to find the single point of contact for users in the EU under the DSA here: **[Designated point of contact for users in the EU](https://support.claude.com/en/articles/11595103-)**.

## Report compliance concerns - UK and Australian users

- Users in the UK can find instructions to report non-compliance with UK OSA duties here: **[Report a concern](https://docs.google.com/forms/d/e/1FAIpQLSfdo76veqg3pHZTh_nI14j1DyRO8coz6ocTa9mEuF5DcYgxuA/viewform)**. This includes reporting related to illegal content safety duties, content reporting obligations, freedom of expression and privacy, or the use of proactive technology by Anthropic in breach of Anthropic’s Terms of Service.

- Users in Australia can find instructions to report non-compliance with the DIS Standard and information about the role and functions of the eSafety Commissioner here: **[Report a Concern: Australian DIS Standard compliance](https://support.claude.com/en/articles/12335811-report-a-concern-australian-dis-standard-compliance)**.

---

## Frequently asked questions

### Do you offer phone or video support?

No. Support is provided in writing through the messenger and email. Enterprise customers who need a live working session can arrange one through their Anthropic account team.

### Can I close the chat window while I wait?

Yes. Replies are delivered to the messenger and to your account email, so you won't miss one.

### Which email address will you use to reply?

The email address on the Claude account you were signed in with when you started the conversation.
​

### I haven't heard back. Should I open another request?

No. Reply in your existing conversation, in the messenger or by email, and it moves back into the queue with its history intact.
​

### I have a business-critical outage. Is there a faster path?

Organization owners and admins on qualifying Enterprise plans have prioritized options in the messenger. Platform status is always available on **[our status page](https://status.claude.com)**.

## Does chatting with Fin impact Claude usage or spend limits?

No. Chatting with Fin will not impact Claude usage or spend limits.
---

SOURCE: https://support.claude.com/en/articles/9020328-csam-detection-and-reporting

# CSAM Detection and Reporting

Anthropic strictly prohibits Child Sexual Abuse Material (CSAM) on our services. We are committed to combatting CSAM distribution across our products and will report flagged media and related information to the National Center for Missing and Exploited Children (NCMEC).

As just one example of how we are combatting CSAM distribution: on our first-party services, we use a hash-matching tool to detect and report known CSAM that is included in a user or organization’s inputs. This tool provides access to NCMEC’s database of known CSAM hash values. When an image is sent in an input to our services, we will calculate a perceptual hash of the image. This hash will be automatically compared against the database. In the case of a match, we will notify and provide NCMEC information about the input and the related Account.

As part of Anthropic’s safety process, we will also send a notice to the user or organization any time we report CSAM to NCMEC. If you receive a notification from us about CSAM detection and believe we’ve made an error, please email <usersafety@anthropic.com>.
---

SOURCE: https://support.claude.com/en/articles/9035075-law-enforcement-requests

# Law Enforcement Requests

Anthropic PBC discloses account records solely in accordance with our Terms of Service and applicable law. For more information about Anthropic’s policies for handling governmental requests for user information, see [here](https://support.anthropic.com/en/articles/9519291-what-is-anthropic-s-policy-for-handling-governmental-requests-for-user-information). If you are a law enforcement agent who is authorized to gather evidence in connection with an official investigation, you may request records from Anthropic by emailing <law-enforcement-requests@anthropic.com>.

Please include the following information with your request:

- Law Enforcement Agency Country

- City

- State/Province

- Zip/Postal Code

- Law Enforcement Address

- Name of Court/Policy Department/Authority/Agency

- Name of Contact Person Handling this Matter (Detective, Investigator, etc.)

- Official Law Enforcement Agency Request Email Address

- Contact Person’s Phone Number

- Description of legal Inquiry

- Matter Type of legal Inquiry

- Attach Any Relevant Documentation (e.g., Subpoena, Warrant)

- NCMEC Report Identifier (If Applicable)
---

SOURCE: https://support.claude.com/en/articles/9190861-terms-of-service-updates

# Terms of Service Updates

At Anthropic, we review our policies and terms to ensure we’re providing the highest level of protection and clarity for our users. This support article covers the changes to our [Consumer Terms of Service](https://url8792.mail.anthropic.com/ls/click?upn=Lkx8Cped8oFc76RI0OmCv1x2RnLlvUgqfB7RzVLsApSvXyt2orRCkRvrp5vRvHrkM02x8yqyYKxTIS8oXAHw9g-3D-3DfJPg_p0ShPCpPTvtmEuEJGvYe3eZztZgqCzhfInQjZFOB8cYRmzkXlX-2F26zBeoLc5XmuQcIC7AByEcAH6aKBGtzcqbozCwRm-2BFPGZ8TunE3aWyP81EjtJMYEdpRjsVGDi8bK9mMPPBDadFxbbkgmw739a6fHxTbnAi8Y4aCFW42Nzyn3HMexOLV6MJQ2RonSn6heCcZqEyvBkh7G4p1ikXL1I6yft9HcHGhdu1-2BG-2FQyYgk9rdJLRDz2gl-2FdqJEOwYFJNAo74gNvaRKihUP3-2FUP-2BImT68RTvLpJZW84cDDNBnEyceCsra2ryL1x8ixmbViPSic-2FDY82VodR-2FVC-2FFE4sPfHzaekeNRxJ1QfWsFVbfdCLAxUejSPkAGef5ImpnY3vViNI8t7n-2FAbj9PolZu13aEYzJL-2F7LQzKU0WLq8J6xqgXE4vY5aJtasTuusml2A6XwFW-2F95oNGiNMk3EQ94rYU3ZzzDdq0TBqHhCV-2F0dcg3hJp2Z8CdIPbRPl7yGN4tOqRT8-2BR3PgxEC4njObPO7Qne-2Bv0dTtvznflhiMHNxWgYqJ5hNB-2B7T03wQo4RQDlV9ct1yYtoLXpXIdjbCIcN2knP2ekj-2FK63d58EDAOWn313Morx49RRMPpfuOqzFopOJ85GYnwYNfQeiSqTNH4Trw1bM7sgjHSrBFOz8WXL4xvxYZZagHoT2vejvIOh3WeyNBx7l05SzFFTM-2F1sKyVjecSmLTyvuc8hFD3YE8IiIAIpeVVdIMjEBtQYynO0Zn96llK6apib8fLvf2zHKIw9-2BOoAxTBKDnYOb4aalzMKjayA41b7ailwCpHlXSAQYlXuvZyGfyXULmF2hL3lkzKyTVOUafBDqUDUHjfg3vbRljY4ydRU9OU-2FI3pI58FjsOoj-2FcGm8uHJ0nRiTYzFbacJXiyZvA3BiRQihR8D2m563hLFZaTPWvgXyOaWo6p3ta9sqEI-2BeRT3c4V8RCDMqVyx27-2BsnWyFKD8hy6hxLpY1RSbOLxLHtZ-2FkvnvQY1wVQWLt5dmEZwR-2FeTVF7t23IA6rbHMeoTg-3D-3D) that take effect **April 15, 2024**.

We encourage you to read our updated [Terms of Service](https://anthropic.com/terms) in full, but here is a summary of key changes:

- **Enhanced clarity.** With some help from Claude, we reorganized and simplified our Terms of Service to make them easier to understand.

- **“Provider” definition.** We updated the definition of “Providers” to include our affiliates, licensors, distributors, and service providers. We also clarified that our Providers are intended third-party beneficiaries of specified disclaimers and limitations of liability.

- **Software updates.** We clarified our terms about software updates, including that we may offer automatic updates to our software to ensure our users have access to the latest version.

- **Open Source.** We have also clarified that our software may include open source software and describe how open source license terms interact with our Consumer Terms of Service.
---

SOURCE: https://support.claude.com/en/articles/9264813-consumer-terms-of-service-updates

# Consumer Terms of Service Updates

This support article covers the changes to our [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms) that take effect **May 1, 2024.** At Anthropic, we review our policies and terms to ensure we’re providing the highest level of protection and clarity for our users.

We encourage you to read our updated [Consumer Terms of Service](https://www.anthropic.com/legal/consumer-terms) in full, but at a high level, our latest updates provide clarity about how you can pay for and manage your subscription to our consumer services (like Claude Pro), if you purchased your subscription via an app.

In case you haven't heard, Claude is now available as an iOS app via the [Apple App Store](<>), putting the power of AI right in your pocket! And for businesses looking to supercharge their productivity, the new [Team plan](https://www.anthropic.com/claude) helps you collaborate with Claude like never before.
---

SOURCE: https://support.claude.com/en/articles/9267276-roles-and-permissions

# Roles and permissions

What an individual can see and do in their Team or Enterprise plan account is dictated by their role. Roles are provisioned with the following permissions.

**Important notes about the Primary Owner role:**

- Team and Enterprise organizations can only have one Primary Owner.

- The Primary Owner seat uses one of your plan's licenses.

- Your organization's Primary Owner can be a service account that isn't tied to an individual user.

- If you're unsure of your organization's Primary Owner, you can check by going to **[Settings > Account](https://claude.ai/settings/account)**.

**About custom roles (Enterprise plans only):** Enterprise plans support custom roles, which let you control feature access at the group level. Members with roles set to “Custom” have no default permissions—their access is determined entirely by the custom roles assigned to their groups. Because these members have no built-in permissions, they don't appear in the tables below.

To learn more, refer to the following articles:

- **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**

- **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**

## Billing

|                            | User | Admin | Owner | Primary Owner |
| -------------------------- | ---- | ----- | ----- | ------------- |
| View/pay for invoices      |      |       | ✅     | ✅             |
| Add/modify billing methods |      |       | ✅     | ✅             |
| Provision new seats        |      |       | ✅     | ✅             |

## Chat controls

|                         | User | Admin | Owner | Primary Owner |
| ----------------------- | ---- | ----- | ----- | ------------- |
| Create and modify chats | ✅    | ✅     | ✅     | ✅             |
| Use projects            | ✅    | ✅     | ✅     | ✅             |

## Features and integrations

|                            | User | Admin | Owner | Primary Owner |
| -------------------------- | ---- | ----- | ----- | ------------- |
| Enable native integrations |      |       | ✅     | ✅             |
| Enable custom integrations |      |       | ✅     | ✅             |
| Enable capabilities        |      |       | ✅     | ✅             |
| Enable public projects     |      |       | ✅     | ✅             |
| Enable project sharing     |      |       | ✅     | ✅             |

## Membership management

|                                   | User | Admin | Owner | Primary Owner |
| --------------------------------- | ---- | ----- | ----- | ------------- |
| Invite new members                |      | ✅     | ✅     | ✅             |
| Remove members/cancel invitations |      | ✅     | ✅     | ✅             |
| Invite/remove new Admins/Owners   |      |       | ✅     | ✅             |
| Modify roles                      |      |       | ✅     | ✅             |

## Prioritized support routing (Enterprise plan only)

|                             | User | Admin | Owner | Primary Owner |
| --------------------------- | ---- | ----- | ----- | ------------- |
| Prioritized Support routing |      |       | ✅     | ✅             |

## Security and data controls (Team and Enterprise plans)

|                                     | User | Admin | Owner | Primary Owner |
| ----------------------------------- | ---- | ----- | ----- | ------------- |
| Request data exports                |      |       |       | ✅             |
| Request Primary Ownership transfers |      |       |       | ✅             |

## Security and data controls (Enterprise plan only)

|                                | User | Admin | Owner | Primary Owner |
| ------------------------------ | ---- | ----- | ----- | ------------- |
| Manage SSO / auth              |      |       | ✅     | ✅             |
| Request audit logs             |      |       | ✅     | ✅             |
| Manage data retention controls |      |       | ✅     | ✅             |
| Manage<br>feedback settings    |      |       | ✅     | ✅             |

## Usage analytics (Enterprise plans)

|                      | User | Admin | Owner | Primary Owner |
| -------------------- | ---- | ----- | ----- | ------------- |
| View usage analytics |      | ✅     | ✅     | ✅             |

## Usage analytics (Team plans)

|                      | User | Admin | Owner | Primary Owner |
| -------------------- | ---- | ----- | ----- | ------------- |
| View usage analytics |      |       | ✅     | ✅             |
---

SOURCE: https://support.claude.com/en/articles/9402418-why-was-my-card-declined

# Why was my card declined?

There are several reasons your card may have been declined when trying to process this transaction. While we don't receive detailed information from issuing banks regarding the specific reasons for a decline, there are several common factors that may contribute to this issue. A few ideas to try are:

## Ensure supported billing location

Please review our list of **[supported billing locations](https://www.anthropic.com/supported-countries)** to confirm that your payment method's billing address and origin country are eligible for processing. Ensure that your payment method’s billing address matches the origin country.

## Verify billing address

Ensure that the billing address associated with your payment method matches the address on file with your bank. Even minor discrepancies, such as a missing accent mark or a misspelled street name, can trigger a decline.

## Complete 3DS verification (if applicable)

If your transaction requires 3D Secure (3DS) verification, ensure that you have successfully completed the authentication process. This may involve entering a one-time password sent to your registered mobile device or confirming the transaction through your bank's app or website.

## Use an accepted payment method

We accept credit cards and debit cards for all purchases. For **[self-serve Enterprise plans](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan#h_634d59a83f)** and API accounts on monthly invoicing, we also accept to ACH bank transfers.

Please note that we do not accept third-party payment processors such as PayPal or Venmo. If you attempt to use an unsupported payment method, your transaction will likely be declined.

## Confirm sufficient funds

Verify that your payment method has sufficient funds to cover the total amount of your purchase. If you're unsure about your account balance, we recommend contacting your bank directly for assistance.

## Retry the payment

If you have access to another payment method, consider using it to complete your purchase. It may be worthwhile to attempt the transaction again at a later time as temporary technical issues or network disruptions can sometimes cause declines, which may resolve on their own.

## Contact your bank

Reach out to your issuing bank directly to inquire about the reason for the decline. They may be able to provide additional information or insights that can help you resolve the issue.

If you've tried the troubleshooting steps above and are still encountering difficulties, contact **[our support team](https://support.claude.com/en/articles/9015913-how-to-get-support)** for further assistance.
---

SOURCE: https://support.claude.com/en/articles/9970975-access-audit-logs

# Access audit logs

Audit logs are available for Enterprise organizations only.

Organization Owners and Primary Owners can export data within **[Organization settings > Data and Privacy](https://claude.ai/admin-settings/data-privacy-controls)** and clicking the "Export logs" button. Upon triggering this export, all audit logs for the organization within the past 180 days will be aggregated. The Owner who requested the export will receive an email containing a download link, which is active for 24 hours. Note that there may be a delay between triggering the export and receiving the email as logs are aggregated.

If your organization runs Claude Desktop on a third-party provider (3P) and manages it from the Enterprise Admin Console, it doesn't have the Data and Privacy page. Instead, open Organization settings, go to the Telemetry & updates page under Desktop 3P, and click the "Export logs" button under Compliance. In that case, the file leaves out some administrator changes, such as new API keys and saves of the Claude Desktop configuration and permission policies. The Compliance API's Activity Feed records these changes, starting when the Primary Owner turns on the Compliance API switch.

Please note that title and content of chats and projects are not available to be exported in audit logs (only their unique identifiers will be exported). However, chat inputs/outputs will be exportable by Primary Owners via **[data exports](https://support.claude.com/en/articles/9450526-how-can-i-export-my-claude-data)**.

**Note:**

- You can’t export data using the "Export logs" button if your organization uses customer-managed encryption keys on an Enterprise plan. Audit log events are available in the Compliance API. For more information, refer to **[Access the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**.

- Audit log exports don't include the new version of projects (beta) or changes to its setting. The Compliance API activity feed records projects on the new version under the same events as classic projects.

## Log Structure

Audit logs consist of the following columns:

| **Column Name**  | **Type**           | **Description**                                                                                                                   |
| ---------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| created\_at      | datetime           | When the log was written                                                                                                          |
| actor\_info      | dict[str, Any]     | Information on the actor, if available                                                                                            |
| event            | AuditEventType     | Type of event.                                                                                                                    |
| event\_info<br>  | dict[str, Any]<br> | Other relevant information for a given event type.                                                                                |
| entity\_info     | dict[str, Any]     | Entity affected by the operation, if relevant. In general, the entity represents what is affected by the event.                   |
| ip\_address      | str \| None        | IP Address corresponding to the event, if available.                                                                              |
| device\_id       | str \| None        | Device ID corresponding to the event, if available.                                                                               |
| user\_agent      | str \| None        | User Agent header corresponding to the event, if available. Contains information detailing the program used to execute the event. |
| client\_platform | str \| None        | Client Platform corresponding to the event, if available. Corresponds to mobile platforms, either iOS or Android.                 |

## Entities

The entities that can be affected by events. Entity info follows this structure:

| **Field Name** | **Field Type**         | **Notes**                                      |
| -------------- | ---------------------- | ---------------------------------------------- |
| type           | AuditEntityType        | Type of the entity.                            |
| uuid           | str                    | UUID for the entity.                           |
| name           | str \| None            | Name for the entity, when available            |
| metadata       | dict[str, Any] \| None | Metadata related to the entity, when available |

| **AuditEntityType**     | **Metadata**                                                                                                        | **Description**                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| account                 | email\_address: email address on the account                                                                        | User accounts.                                                    |
| invite                  | role: Role the invite is for                                                                                        | Invite to join a team/organization                                |
| chat\_project           | is\_private: The visibility of the project                                                                          | Project consisting of chats                                       |
| chat\_project\_document | project\_uuid: UUID of the project this document is related to                                                      | Document in the knowledge base of a chat project                  |
| chat\_conversation      | project\_uuid: UUID of the project this conversation is a part of, if relevant                                      | Chat conversation with Claude. Can be in a project or standalone. |
| file                    | n/a                                                                                                                 | File uploaded to Claude                                           |
| sso\_connection         | connection\_type: Type of SSO connection<br>state: Connection state<br>domains: Domain(s) related to SSO connection | SSO connection                                                    |

## Recorded Events

| **Event**                                  | **Description**                                                                                                    | **Event Info**                                                                                                                                                                                                                                                 | **Entity Type**         | **Date added** |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | -------------- |
| user\_verified\_phone\_code                | User verified using the sent phone code.                                                                           | phone\_number: The phone number used<br>channel: SMS or Call                                                                                                                                                                                                   | n/a                     | 2024-09-04     |
| user\_signed\_out                          | User signed out from their account.                                                                                |                                                                                                                                                                                                                                                                | n/a                     | 2024-09-04     |
| user\_signed\_in\_sso                      | User signed in via SSO.                                                                                            | domain: The relevant SSO domain                                                                                                                                                                                                                                | n/a                     | 2024-09-04     |
| user\_signed\_in\_google                   | User signed in via Google.                                                                                         | email\_address: The email address used.                                                                                                                                                                                                                        | n/a                     | 2024-09-04     |
| user\_signed\_in\_apple                    | User signed in via Apple.                                                                                          | email\_address: The email address used.                                                                                                                                                                                                                        | n/a                     | 2024-09-04     |
| user\_sent\_phone\_code                    | User sent a phone code.                                                                                            | phone\_number: The phone number used<br>channel: SMS or Call                                                                                                                                                                                                   | n/a                     | 2024-09-04     |
| user\_requested\_magic\_link               | User requested a magic link.                                                                                       | email\_address: The email address the link is sent to.<br>is\_successful: Whether the request is successful or not.                                                                                                                                            | n/a                     | 2024-09-04     |
| user\_name\_changed                        | User changed the name on their account.                                                                            | old\_name: The previous name.<br>new\_name: The new name.                                                                                                                                                                                                      | n/a                     | 2024-09-04     |
| user\_attempted\_magic\_link\_verification | User attempted to verify using a magic link                                                                        | email\_address: The email address the link is sent to.<br>is\_successful: Whether the verification is successful or not.                                                                                                                                       | n/a                     | 2024-09-04     |
| project\_visibility\_changed               | The visibility of a project has been changed by a user.                                                            | updated\_privacy: The new privacy/visibility of the project.                                                                                                                                                                                                   | chat\_project           | 2024-09-04     |
| project\_renamed                           | A project has been renamed by a user.                                                                              |                                                                                                                                                                                                                                                                | chat\_project           | 2024-09-04     |
| project\_document\_deleted                 | A document has been deleted from a project’s knowledge base.                                                       |                                                                                                                                                                                                                                                                | chat\_project\_document | 2024-09-04     |
| project\_document\_created                 | A document has been added to a project’s knowledge base.                                                           |                                                                                                                                                                                                                                                                | chat\_project\_document | 2024-09-04     |
| project\_deleted                           | A project has been deleted by a user.                                                                              |                                                                                                                                                                                                                                                                | chat\_project           | 2024-09-04     |
| project\_created                           | A project has been created by a user.                                                                              |                                                                                                                                                                                                                                                                | chat\_project           | 2024-09-04     |
| org\_user\_invite\_sent                    | An invite was sent to the user to join the organization.                                                           |                                                                                                                                                                                                                                                                | chat\_project           | 2024-09-04     |
| org\_user\_invite\_rejected                | A previously sent invite to a user was rejected.                                                                   | invited\_role: Role that the invitation was for.                                                                                                                                                                                                               | invite                  | 2024-09-04     |
| org\_user\_invite\_re\_sent                | An invite was re-sent to the user to join the organization.                                                        | invited\_email\_address: Email address invite is sent to.<br>invited\_role: Role the invite is for.<br>invite\_uuid: UUID for the created invite.                                                                                                              | account                 | 2024-09-04     |
| org\_user\_invite\_deleted                 | A previously sent invite to a user was deleted.                                                                    | invited\_email\_address: Email address invite is sent to.<br>invited\_role: Role the invite is for.                                                                                                                                                            | invite                  | 2024-09-04     |
| org\_user\_invite\_accepted                | A previously sent invite to a user was accepted.                                                                   | invited\_role: Role the invite is for.                                                                                                                                                                                                                         | invite                  | 2024-09-04     |
| org\_user\_deleted                         | A user was deleted from the organization.                                                                          |                                                                                                                                                                                                                                                                | account                 | 2024-09-04     |
| org\_sso\_toggled                          | SSO connections for the organization have been toggled.                                                            | sso\_enforced: Whether SSO is enforced or not.                                                                                                                                                                                                                 |                         | 2024-09-04     |
| org\_sso\_connection\_deleted              | A previously existing SSO connection has been deleted.                                                             |                                                                                                                                                                                                                                                                | sso\_connection         | 2024-09-10     |
| org\_sso\_connection\_deactivated          | A previously existing SSO connection has been deactivated.                                                         |                                                                                                                                                                                                                                                                | sso\_connection         | 2024-09-10     |
| org\_sso\_connection\_activated            | A new SSO connection has been activated.                                                                           |                                                                                                                                                                                                                                                                | sso\_connection         | 2024-09-10     |
| org\_sso\_add\_initiated                   | An attempt to add SSO for this organization has been initiated.                                                    |                                                                                                                                                                                                                                                                | n/a                     | 2024-09-04     |
| org\_sensitivity\_label\_unblocked         | A sensitivity label was removed from the organization's blocked labels, including when its tenant was disconnected | entra\_tenant\_id: ID of the Microsoft Entra tenant.
​
label\_id: ID of the sensitivity label.                                                                                                                                                            | n/a                     | 2026-11-23     |
| org\_sensitivity\_label\_blocked           | A sensitivity label was added to the organization's blocked labels                                                 | entra\_tenant\_id: ID of the Microsoft Entra tenant.
​
label\_id: ID of the sensitivity label.
​
signer\_oid\_hash: hash that identifies the Microsoft account that signed in.
​
role\_template\_id: ID of that account's Microsoft Entra role. | n/a                     | 2026-11-23     |
| org\_jit\_toggled                          | JIT for the organization has been toggled.                                                                         | jit\_provisioning\_enabled: Whether this feature is enabled.                                                                                                                                                                                                   | n/a                     | 2024-09-04     |
| org\_entra\_tenant\_unlinked               | A Microsoft Entra tenant was disconnected from the organization                                                    | entra\_tenant\_id: ID of the Microsoft Entra tenant.                                                                                                                                                                                                           | n/a                     | 2026-11-23     |
| org\_entra\_tenant\_linked                 | A Microsoft Entra tenant was connected to the organization                                                         | entra\_tenant\_id: ID of the Microsoft Entra tenant.
​
signer\_oid\_hash: hash that identifies the Microsoft account that signed in.
​
role\_template\_id: ID of that account's Microsoft Entra role.                                                | n/a                     | 2026-11-23     |
| org\_domain\_verified                      | Domain capture was verified for this organization.                                                                 | domain: Domain that has been verified.                                                                                                                                                                                                                         | n/a                     | 2024-09-04     |
| org\_domain\_add\_initiated                | Domain capture was initiated for this organization.                                                                |                                                                                                                                                                                                                                                                | n/a                     | 2024-09-04     |
| org\_data\_export\_started                 | Organization data export started.                                                                                  | export\_type: All organization data.<br>initiated\_by\_anthropic: Did Anthropic start the export (yes/no)?                                                                                                                                                     | n/a                     | 07/15/2025     |
| org\_data\_export\_completed               | Organization data export completed.                                                                                | export\_type: All organization data.<br>initiated\_by\_anthropic: Did Anthropic start the export (yes/no)?                                                                                                                                                     | n/a                     | 07/15/2025     |
| file\_uploaded                             | A file has been uploaded.                                                                                          |                                                                                                                                                                                                                                                                | file                    | 2024-09-04     |
| conversation\_renamed                      | A conversation has been renamed.                                                                                   | new\_name: New name for the conversation.                                                                                                                                                                                                                      | chat\_conversation      | 2024-09-04     |
| conversation\_deleted                      | A conversation has been deleted.                                                                                   |                                                                                                                                                                                                                                                                | chat\_conversation      | 2024-09-04     |
| conversation\_created                      | A conversation has been created.                                                                                   |                                                                                                                                                                                                                                                                | chat\_conversation      | 2024-09-04     |