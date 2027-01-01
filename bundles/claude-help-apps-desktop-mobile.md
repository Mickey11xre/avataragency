
---

SOURCE: https://support.claude.com/en/articles/10065433-install-claude-desktop

# Install Claude Desktop

The Claude desktop apps bring Claude's capabilities directly to your computer, allowing for seamless integration with your workflow.

## Availability

Claude Desktop is available on macOS, Windows, and Linux (beta). What you can do depends on your plan:

| **Feature**   | **Free** | **Pro** | **Max** | **Ultra** | **Team** | **Enterprise** |
| ------------- | -------- | ------- | ------- | --------- | -------- | -------------- |
| Chat          | ✅        | ✅       | ✅       | ✅         | ✅        | ✅              |
| Claude Code   |          | ✅       | ✅       | ✅         | ✅        | ✅              |
| Claude Cowork |          | ✅       | ✅       | ✅         | ✅        | ✅              |

## System Requirements

- macOS: macOS 13 (Ventura) or higher

- Windows: Windows 10 or higher

- Linux: Ubuntu 22.04 LTS+ or Debian 12 (bookworm)+, on x64 or arm64

## Installation steps for mac OS and Windows

1. Visit the **[Claude downloads page](https://claude.ai/download)**.

2. Select the appropriate version for your operating system:

  - For Mac users, find **macOS** and click "Download."

  - For Windows users, find **Windows** and click "Download."

Once the download is completed:

1. Open the file to complete installation.

2. Launch Claude from your Applications folder (Mac) or Start menu (Windows).

3. Sign in with your account to get started.

## Installation steps for Linux

### Install using apt

On Linux, you can install Claude Desktop from Anthropic’s apt repository rather than as a downloaded .deb file so that updates arrive through your system's normal package updates rather than in-app.

1. On Ubuntu or Debian, open a terminal and run:
​

```
sudo curl -fsSLo /usr/share/keyrings/claude-desktop-archive-keyring.asc https://downloads.claude.ai/claude-desktop/key.asc
echo "deb [signed-by=/usr/share/keyrings/claude-desktop-archive-keyring.asc] https://downloads.claude.ai/claude-desktop/apt/stable stable main" | sudo tee /etc/apt/sources.list.d/claude-desktop.list
sudo apt update && sudo apt install claude-desktop
```

2. Launch Claude from your applications menu, or run `claude-desktop` from a terminal, and sign in.

**Keeping Claude Desktop up to date on Linux**

The app doesn't update itself. Updates arrive with your system's regular package updates (`sudo apt update && sudo apt upgrade`).

### Install using file download

**Note:** Downloading the .deb will not opt you into regular package updates. We highly recommend that you install using apt, or set up the apt repo using the steps above.

If you can’t install Claude Desktop using apt, you can install it by downloading a .deb file instead:

1. Visit the **[Claude downloads page](https://claude.ai/download)**.

2. Find the .deb for your architecture (x64 or arm64) and click "Download."

3. From the folder you downloaded the .deb file, run: `sudo apt install ~/Downloads/claude-desktop_amd64.deb`

4. Launch Claude from your applications menu (or run `claude-desktop`), then sign in.

### Verify the download on Linux (optional)

Verify the signing key fingerprint before trusting it:

1. Run: `gpg --show-keys /usr/share/keyrings/claude-desktop-archive-keyring.asc`

2. Confirm the output matches: `31DD DE24 DDFA B679 F42D 7BD2 BAA9 29FF 1A7E CACE`

### Current limitations when you use Claude Desktop on Linux

- Computer use isn't available.

- Dictation in chats works, but the **Dictate a new chat message** shortcut isn't available. On Free, Pro, Max, and Ultra plans, you can use quick write (beta) to dictate in almost any app on X11. Learn more about **[using quick write in Claude Desktop](https://support.claude.com/en/articles/18981055)**.

- Quick Entry, the global hotkey, works on X11. On native Wayland, it relies on your desktop's GlobalShortcuts portal.

---

## Choose a release channel

Release channels are available on all plans, in Claude for Mac and Claude for Windows. It isn’t available on Linux, Microsoft Store installs, or on computers where your IT team has set a Claude policy.

A release channel sets which version of Claude Desktop you get when the app updates:

- **Stable:** The default. Gets new versions less often, after more testing, so it's more reliable. Fixes and new features can reach you a few days later than on Latest.

- **Latest:** Gets a new version about once a day, so fixes and new features reach you sooner. It can be less reliable than Stable.

### Change your release channel to Latest

To get new versions sooner, change your release channel to Latest:

1. Navigate to **Settings > Desktop app**.

2. Under **Release channel**, select "Latest."

The change applies to the computer you're using, the next time Claude Desktop checks for updates. To check right away, close Settings, then select **Claude > Check for Updates** on Mac or **Help > Check for Updates** on Windows. While you're on Latest, **About Claude** shows "latest" after the version number.

### Change your release channel to Stable

To change your release channel to Stable:

1. Navigate to **Settings > Desktop app**.

2. Next to **Release channel**, select "Stable."

**Important:** Going back to Stable doesn't replace the version you have. Claude Desktop only moves to newer versions, so you keep your Latest version until a newer Stable version comes out. Until then, you don't receive Stable updates, including urgent fixes, which can contain security fixes. If a Latest update has already downloaded, it still installs when you restart. Don't reinstall Claude Desktop to get back sooner, because reinstalling can put data stored on your computer at risk, especially on Windows.

## If you can't choose a release channel

- **Your computer is managed:** If your IT team has set any Claude policy on your computer, **Release channel** doesn't appear. Claude Desktop follows Stable, even if you chose Latest before.

- **You installed Claude for Windows with an older installer:** **Release channel** is grayed out. To change your release channel, reinstall Claude Desktop from the **[Claude downloads page](https://claude.ai/download)**. Reinstalling can put data stored on your computer at risk, so save anything you need first.

- **Your version is out of date:** Update to Claude Desktop 4.29.0 or later.

- **You use Claude Desktop on a cloud provider:** **Release channel** doesn't appear. Your IT team sets the channel. Learn more about **[the release channel setting](https://claude.com/docs/third-party/claude-desktop/configuration#releasechannel)**.

---

## Desktop extensions

Desktop extensions transform how you connect Claude to your desktop applications and data. Similar to browser extensions, these secure, installable packages let you:

- **Connect Claude to your desktop apps with one click**: Install extensions that integrate with your local files, calendars, emails, and messaging apps.

- **Access a curated directory of extensions**: Browse verified extensions directly within Claude Desktop, including options like filesystem access and iMessage.

- **Enjoy enterprise-ready security**: Extensions use code signing, encrypted storage for sensitive data like API keys, and enterprise policy controls.

To explore desktop extensions, navigate to **Settings > Desktop app** and select "Manage" next to **Extensions** (or **Settings > Extensions** in the older Settings layout) within the Claude Desktop app after installation.

**Note:** If you’re a developer who wants to list a desktop extension (a local MCP server for Claude Desktop) in the directory, submit it through the **[desktop extension submission form](https://clau.de/desktop-extention-submission)**. To submit a plugin or a remote connector instead, use the **[developer portal](https://claude.ai/directory/manage)**. See **[Submitting your plugin](https://claude.com/docs/plugins/submit)** for what each route accepts.

Read more about desktop extensions in our **[Getting Started with Local MCP Servers on Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)** article.

---

## Claude Cowork

Claude Cowork is available for all paid plans (Pro, Max, Ultra, Team, Enterprise) using the Claude Desktop app on macOS, Windows, and Linux (beta).

Users on paid Claude plans can access Cowork in Claude Desktop. Cowork brings Claude Code's agentic capabilities to a visual interface, allowing you to hand off complex, multi-step tasks without using a terminal.

**Note:** If your message box doesn’t show "Chat" and "Cowork" options, you have the new Claude experience. What Cowork does is available from any conversation, and tasks run in the cloud. Tasks that use files or apps on your computer need Claude Desktop open. Learn more in **[Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude)**.

With Cowork, Claude can:

- Access your local files directly without manual uploads.

- Work on long-running tasks like research synthesis, file organization, and document generation.

- Coordinate parallel workstreams for complex projects.

- Deliver professional outputs like spreadsheets with working formulas and formatted presentations.

When Cowork runs code on your computer, it uses an isolated virtual machine. File reads and writes are limited to folders you connect, and network access follows your egress settings.

To learn more, see **[Get started with Cowork](https://support.claude.com/en/articles/13345190-get-started-with-cowork)**.

**Setup requirements for Claude Cowork and Unified Claude on Linux**

Cowork and Unified Claude on Linux has its own setup requirements. Before it can start, your machine needs:

- **About 25 GB of free disk space for the workspace image, and at least 8 GB of RAM.** The workspace uses 4 GB while it's running.

- **Virtualization (optional)**. With unified Claude, tasks run in the cloud, so virtualization isn't mandatory. It's only needed for Claude to run commands on your computer. To understand what runs on the local virtual machine, see this Trust Center article: **[Claude Cowork desktop security architecture overview](https://trust.anthropic.com/resources?s=2a7bbzo1lyymvdt551q7kl&name=claude-cowork-desktop-security-architecture-overview)**.

  - **Hardware virtualization (KVM).** Most computers support this, but it's sometimes turned off in firmware. If Cowork says virtualization isn't available, enable it in your BIOS or UEFI settings and restart.

  - **Permission to use virtualization.** Add yourself to the KVM group, then log out and back in: `sudo usermod -aG kvm $USER`

  - **QEMU and supporting packages.** Installing Claude with apt install pulls these in automatically.

    - If you installed the .deb file directly on x64, run `sudo apt install qemu-system-x86 ovmf virtiofsd`

    - On arm64, run `qemu-system-arm qemu-efi-aarch64 virtiofsd` instead
---

SOURCE: https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile

# Use dictation on Claude Mobile

Dictation allows you to speak your prompts instead of typing them when using Claude for iOS or Android.

Dictation is available to all Claude users (Free, Pro, Max, Ultra, Team, and Enterprise plans). Support for languages other than English is in beta.

Dictation is different from voice mode. Dictation turns your speech into text so you can send a written prompt, and Claude replies in text. Voice mode is a full spoken conversation—you talk to Claude and Claude talks back, and it can use your connected tools. Learn more about **[voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode)**.

## Get started with dictation

1. Open Claude for iOS or Android.

2. Start a new chat with Claude.

3. Tap the microphone icon on the right side of the chat input field.

  - If this is your first time using dictation, you'll need to select your preferred language. You can change this later in Settings.

4. Dictate your prompt.

5. Tap the arrow icon to send your prompt.

  - To cancel without sending, tap the "X" icon.

Your prompt will automatically appear as text in the chat window. Claude will respond to your prompt in text format.

## Supported languages

Dictation is currently available in these languages:

Amharic, Arabic, Armenian, Assamese, Belarusian, Bengali, Bosnian, Bulgarian, Cantonese, Catalan, Chinese (Mandarin), Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, Galician, German, Greek, Gujarati, Hebrew, Hindi, Hungarian, Indonesian, Italian, Japanese, Kannada, Kazakh, Korean, Latvian, Lithuanian, Macedonian, Malay, Malayalam, Marathi, Norwegian, Persian, Polish, Portuguese, Punjabi, Romanian, Russian, Serbian, Slovak, Slovenian, Spanish, Swahili, Swedish, Tagalog, Tamil, Telugu, Thai, Turkish, Ukrainian, Urdu, Uzbek, Vietnamese

After you dictate in some languages, we may ask you how it went.

## Change your language settings

To change your dictation language on Claude for iOS or Android:

1. Open the side menu and tap the gear (or your initials or photo) to open Settings.

2. Tap "Voice and dictation," then "Language" under **Dictation**.

3. Choose your preferred language.

## Data privacy

By default, after converting your speech input to text, we delete your audio recording. Your prompt is saved as text in your chat history.

On Free, Pro, Max, and Ultra plans, you can choose to share your dictation recordings to help us improve dictation and voice mode. Learn more in **[Share your voice recordings with Anthropic](https://support.claude.com/en/articles/17644704)**.

Learn more about our privacy practices by visiting our **[Privacy Policy](https://www.anthropic.com/legal/privacy)** and **[Privacy Center](https://privacy.anthropic.com/en/)**.
---

SOURCE: https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios

# Use Claude app intents, shortcuts, and widgets on iOS

The features described in this guide are available on iOS 18 and above.

Claude for iOS supports multiple powerful features: the Claude widget, the "Analyze Photo with Claude" control, the "Ask Claude" App Intent, and the ability to use this intent within iOS Shortcuts. This guide will explain these features and show you how to make the most of them.

## Ask Claude intent

The "Ask Claude" intent is a standalone feature that lets you interact with Claude directly from:

- Spotlight search

- Siri

- The Share menu

- Any app that supports iOS intents

You can use this intent on its own to quickly ask Claude questions or give it tasks without opening the Claude app. For example, you can:

- Select text and use the Share menu to send it directly to Claude

- Ask Siri to "Ask Claude” and it will prompt you for a message

- Type "Ask Claude" in Spotlight search to quickly send a query

## Use Ask Claude with shortcuts

While the "Ask Claude" intent is powerful on its own, you can also use it as a building block within the Shortcuts app to create more complex workflows. Shortcuts allow you to:

- Chain multiple "Ask Claude" actions together

- Combine Claude's capabilities with other apps and actions

- Create automated workflows

- Process Claude's responses in various ways

## Create your first Claude shortcut

There are many customizable workflows you can set up within the Shortcuts app. Let's look at an example of a brief but useful shortcut that helps you summarize text:

1. Open the Shortcuts app on your iOS device

2. Tap the "+" button to create a new shortcut

3. Add the "Share" action and select your preferred input type

4. Add the "Ask Claude" action

5. In the "Ask Claude" action, create a prompt like: "Please summarize the following text: [Shortcut Input]"

6. Name your shortcut (e.g., "Summarize with Claude")

7. Optional: Add the shortcut to your Share Sheet for easy access

Now you can select text anywhere in iOS, tap the Share button, and choose your "Summarize with Claude" shortcut to get an instant summary.

When using "Ask Claude" intent and in shortcuts, the default model you see when opening the Claude app will be used.

More information on setting up shortcuts on your iOS device can be found [here](https://support.apple.com/guide/shortcuts/welcome/ios).

**Note:** When using the "Ask Claude" intent, messages to Claude will count towards your overall usage limit.

## Add the Claude Widget

The Claude widget provides quick access to chat and voice features directly from your Home Screen or Today View. The widget includes buttons for:

- Starting a new chat

- Instantly opening the app in dictation mode

- Taking a photo to share with Claude

You can also ask Claude to make your own widgets, such as a water tracker or a trip countdown. This is in beta on the Pro, Max, and Ultra plans, and needs iOS 26.4 or later. Learn more about **[making your own Home Screen widgets with Claude](https://support.claude.com/en/articles/18999074)**.

### Add the Claude widget to your Home Screen

1. From the Home Screen, touch and hold a widget or an empty area until the apps jiggle

2. Tap Edit in the upper-left corner

3. Tap Add Widget

4. Search for and select Claude

5. Tap Add Widget

6. Tap Done

### Add the Claude widget to your Today View

Swipe right from the Home Screen or Lock Screen, then follow the same steps as adding to the Home Screen.

### Use the widget

- Tap the chat button to start a new conversation with Claude.

- Tap the microphone button to instantly open the app in dictation mode, allowing you to start speaking to Claude right away.

- Tap the camera button to take a photo and share it with Claude for analysis.

**Note:** Like the "Ask Claude" intent, interactions started through the widget will count toward your usage limit.

## The Analyze Photo with Claude control

The "Analyze Photo with Claude" control lets you quickly send images to Claude for analysis directly from Control Center or your Lock Screen.

### Add to Control Center

1. Open Control Center (swipe down from the top-right corner on iPhones with Face ID, or swipe up from the bottom on iPhones with a Home button)

2. Tap the Add button (plus sign) at the top left of Control Center to begin editing

3. Tap "Add a Control" at the bottom of the screen to open the controls gallery

4. Find and tap "Analyze Photo with Claude" to add it to Control Center

5. You can rearrange its position by dragging it to your preferred location

6. When finished, close Control Center by swiping up from the bottom center of the screen

Once added, you can quickly access it from Control Center by swiping down from the top-right corner of the screen.

More information on using and setting up controls via Control Center can be found [here](https://support.apple.com/guide/iphone/use-and-customize-control-center-iph59095ec58/ios).

### Add to your lock screen

1. On your Lock Screen, touch and hold until the customization screen appears

2. Tap "Customize"

3. Select the lock screen you want to modify

4. Remove one of the controls at the bottom of the screen using the Remove button (minus sign), then tap the Add button (plus sign) to open the controls gallery

5. From the available controls menu, scroll or search for "Analyze Photo with Claude"

6. Tap to select it

7. Tap "Done" to save your changes

You can now quickly access the "Analyze Photo with Claude" control without needing to unlock your device or open the Claude app first.
---

SOURCE: https://support.claude.com/en/articles/10302511-access-claude-for-ios-on-your-lock-screen-control-center-and-action-button

# Access Claude for iOS on your Lock Screen, Control Center, and Action button

The features described in this guide are available on iOS 18 and above.

Quickly access Claude for iOS functionality from your Lock Screen, Control Center, or Action button on iOS. This article will explain how to add the Claude app into these areas.

## Add Claude for iOS to your Lock Screen

1. Tap and hold your Lock Screen to open Customize Wallpaper

2. Tap "Customize."

3. Choose "Lock Screen."

4. Click on an empty area on either of the two bottom circular slots.

5. Scroll to add “Open Claude..”

6. Click “Done” on the top right corner.

You’ll now be able to tap and hold to open Claude for iOS from your **[Lock Screen](https://support.apple.com/guide/iphone/create-a-custom-lock-screen-iph4d0e6c351/ios)**.

## Add Claude for iOS to the Control Center

1. Swipe down from the upper right side of your screen to open the Control Center.

2. Tap & Hold to add a control

3. Tap “Add a Control.”

4. Scroll to add “Open Claude.”

You’ll now be able to access Claude for iOS from your **[Control Center](https://support.apple.com/guide/iphone/use-and-customize-control-center-iph59095ec58/ios)**.

## Use the Action button to open Claude for iOS

1. Open the Settings app.

2. Go into the “Action Button” settings.

3. Swipe until you see "Controls."

4. Click "Choose a Control..."

5. Scroll to “Open Claude.”

6. Click back into Settings.

You’ll now be able to Hold to Open the **[Action button](https://support.apple.com/guide/iphone/use-and-customize-the-action-button-iphe89d61d66/18.0/ios/18.0)** to access Claude for iOS.
---

SOURCE: https://support.claude.com/en/articles/10534883-use-the-claude-widget-on-android

# Use the Claude widget on Android

The Claude Android widget is available on Android 8.0 Oreo and above.

The Claude Android widget provides quick and convenient access to core features directly from your home screen, allowing you to start new chats, capture images, and use voice dictation with a single tap.

## Add the Claude widget

The Claude widget puts Claude's key features right on your home screen. To add it:

1. Touch and hold an empty area on your home screen

2. Tap "Widgets"

3. Find and tap "Claude"

4. Drag the widget to your desired location

5. Release to place it

6. Optional: Drag the edges of the widget to resize it

## Widget features

The widget offers three quick-access buttons:

- A primary chat button (with Claude's spark icon) to start a new conversation

- A camera button for capturing and sharing images with Claude

- A microphone button for voice dictation

You can also ask Claude to make your own widgets, such as a water tracker or a trip countdown. This is in beta on the Pro, Max, and Ultra plans, and needs Android 12 or later. Learn more about **[making your own home screen widgets with Claude for Android](https://support.claude.com/en/articles/18999073)**.

## Use the widget

### Start a chat

Tap the main chat button (with the spark icon) to instantly start a new conversation with Claude.

### Take photos

Tap the camera button to start a new chat and immediately open your camera. You can capture an image and share it with Claude for analysis.

### Voice dictation

Tap the microphone button to start a new chat and begin voice dictation. The first time you use this feature, you'll see a brief explanation about how automatic recording works. You may also need to grant voice permissions if you haven't already done so.

**Note:** All interactions started through the widget will count toward your usage limit.
---

SOURCE: https://support.claude.com/en/articles/11825384-how-to-update-claude-for-ios

# How to update Claude for iOS

If you aren’t seeing the latest features on Claude for iOS, you may need to update your mobile app manually by following these **[instructions from Apple](https://support.apple.com/en-us/102629)**:

1. Open the App Store.

2. Tap the "My Account" button or your photo at the top of the screen.

3. Scroll down to see pending updates.

4. Tap "Update" next to Claude for iOS to update it to the newest version.

**Note:** If you use Claude for Intune, the managed version of Claude for iOS for Enterprise plans, your IT team controls when it updates if your organization installed it through Intune. See **[Set up Claude for Intune](https://support.claude.com/en/articles/17203415)** for details.
---

SOURCE: https://support.claude.com/en/articles/11825394-how-to-update-claude-for-android

# How to update Claude for Android

If you aren’t seeing the latest features on Claude for Android, you may need to [update your mobile app manually by following these instructions from Google](https://support.google.com/googleplay/answer/113412?hl=en):

1. Open the Google Play Store app .

2. At the top right, tap the profile icon.

3. Tap “Manage apps & device.”

4. Under **Updates available**, tap “See details.”

5. Tap “Update” next to Claude for Android.
---

SOURCE: https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps

# Use Claude with iOS apps

Claude can now connect with your iOS device's system apps to help you take action directly from your conversations. When you chat with Claude, it can draft messages, emails, or calendar events, find locations, manage reminders, and analyze your health and fitness data — all seamlessly integrated with your mobile apps.

This feature is supported on all Claude plans and works with iOS system apps (Messages, Mail, Calendar, Maps, Reminders, and Location Services), as well as compatible third-party apps. Health features are currently in beta, require a Pro, Max, or Ultra plan, and are available in the US only.

## What can Claude do with iOS apps?

Claude can help you:

- **Draft and send messages** through the Messages app or any messaging platform like WhatsApp, Slack, or Messenger.

- **Compose emails** that open directly in the Mail app or any other email platform like Gmail or Outlook with the subject and content pre-filled.

- **Access your location** to provide contextual suggestions for nearby places and services.

- **Display locations on maps** and help you navigate to restaurants, stores, and other destinations.

- **Read and manage your calendar** to check availability, create events, and schedule meetings.

- **Create and manage reminders** to help you stay organized with tasks and lists.

- **Read and analyze your health data** to help you understand fitness patterns, track progress toward goals, and visualize trends with native charts (Pro, Max, and Ultra plans only).

**Note:** On Apple Watch, Claude can read your location, calendar, and reminders but can't create or change them. Learn more about **[Claude for Apple Watch](https://support.claude.com/en/articles/18637277)**.

### Limitations

- **Location:** Members of Team or Enterprise plans can’t access the location tool at this time.

- **Calendar:** Ability to edit events depends on your ownership of the event.

- **Reminders:** Claude cannot create or edit reminder lists themselves, only items within existing lists.

- **Contacts:** Claude does not have direct access to your contacts.

- **Health:** Available in beta on Pro, Max, and Ultra plans only. Currently limited to users in the US. Claude can read health data but cannot write or modify entries in Apple Health.

---

## How Claude helps you take action

When Claude determines that using one of these features would be helpful, it will automatically suggest it. You'll see a card or prompt within your conversation that lets you review and take action with Claude’s help.

### Send texts and emails with Messages and Mail

1. Ask Claude to help draft a message or email (for example: "Help me write a text to my team about tomorrow's meeting").

2. Claude will prepare the message and show you a preview.

3. Tap the message card to open your Messages app or Mail app.

  1. Third-party apps (WhatsApp, Messenger, Signal) are also supported.

4. Review the pre-filled content and make any changes if needed.

5. Send the message as you normally would.

**Example:** "Draft an email to my manager explaining that I'll be late to the morning meeting due to a doctor's appointment."

### Use location for contextual suggestions

1. Ask Claude for location-based recommendations (for example: "What's nearby for dinner?").

2. Claude will request access to your location if not already granted.

3. Based on your location, Claude provides relevant suggestions.

4. You can view locations on a map and get navigation directions.

**Example:** "Find good restaurants near me that are open now."

### Display locations with Maps

1. When Claude suggests locations, they can be displayed on an interactive map.

2. Tap on any location to see more details.

3. Select a location to open it in Apple Maps for navigation.

4. Get turn-by-turn directions directly from the map.

**Example:** "Show me coffee shops within walking distance on a map."

### Manage your calendar

1. Ask Claude to check your schedule or create events.

2. Claude will request calendar access if not already granted.

3. For checking availability: Claude reads your calendar and identifies free slots.

4. For creating events: Claude prepares event details and adds them to your calendar.

5. You can edit or delete events as needed.

**Examples:**

- "When am I free this week for a 30-minute meeting?"

- "Schedule a dentist appointment for next Friday at 10 AM."

- "Add a weekly team standup every Monday at 9 AM."

### Create and manage reminders

1. Ask Claude to create reminders or add items to lists.

2. Claude will request Reminders access if not already granted.

3. Claude can add items to existing lists or create new reminders.

4. Set due dates, priorities, and notes for reminders.

5. Manage recurring reminders for regular tasks.

**Examples:**

- "Add milk and eggs to my grocery list."

- "Remind me to call the dentist tomorrow at 2 PM."

- "Create a packing list for my trip next week."

Note that when Claude uses tools to take these actions, their use is preserved in the conversation history in the same way as any tool.

---

## Access and analyze your health data

**Note:** Health features are available in beta on Pro, Max, and Ultra plans only, and currently limited to users in the US.

Claude can read your health and fitness data from Apple Health to help you understand patterns, track progress, and make informed decisions about your wellbeing. When you ask Claude about your health data, it can display insights using native charts that feel integrated with iOS.

**Important:** We are not a medical device and cannot provide medical guidance. Always consult a licensed professional.

### What health data can Claude access?

With your permission, Claude can read the following types of data from Apple Health:

- **Activity metrics:** Steps, distance, flights climbed, active calories, exercise minutes, move and stand hours.

- **Workouts:** Type (running, cycling, strength, yoga, etc.), duration, distance, heart rate data, and calories burned.

- **Vitals:** Heart rate, resting heart rate, heart rate variability (HRV), blood pressure, respiratory rate, and blood oxygen.

- **Body measurements:** Weight, height, body mass index, and body fat percentage.

- **Sleep:** Total sleep time, sleep stages, time in bed, and sleep efficiency.

- **Nutrition:** Calories consumed, macronutrients, water intake, and micronutrients (if tracked).

**Note:** By default, Claude doesn't save health information to memory. If you turn on **Include sensitive topics in memory**, Claude may remember health-related context from your conversations. Learn more about **[sensitive topics in memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context#h_6fe1d0e66f)**.

### How to use health features

1. Ask Claude a question about your health or fitness data (for example: "How have my runs been trending this month?" or "Show me my sleep patterns over the past two weeks").

2. Claude will request access to your health data if not already granted.

3. Review the permission prompt and select your preferred option.

4. Claude analyzes your data and provides insights, often with visual charts to help you understand trends.

### Example prompts

- "Help me create a training plan for my upcoming half-marathon based on my recent running data."

- "Why have I been feeling tired lately? Can you look at my sleep and activity data?"

- "Show me how my resting heart rate has changed over the past three months."

- "Compare my workout consistency this month versus last month."

- "What patterns do you see in my step count throughout the week?"

### Understanding health visualizations

Claude displays health insights using native iOS charts that appear directly in your conversation. These charts can show:

- **Bar charts** for comparing activity across days or weeks.

- **Line charts** for tracking trends over time (pace, heart rate, weight)

- **Progress indicators** for goals and milestones

Tap on chart elements to see more details about specific data points.

## Usage guidelines for optimal results

To get the best results, be specific about what you want, include relevant details like dates, times, and locations in your requests, and review content before sending or saving. Claude understands natural language, so you can make requests conversationally.

---

## What data can Claude access?

Claude only accesses the data necessary for each specific request:

- **Location:** Current location only when relevant to your request.

- **Calendar:** Event details to check availability and create/modify events.

- **Messages/Email:** Claude does not read existing messages or emails, only creates new content.

- **Reminders:** Existing lists and items to add/manage tasks.

- **Health:** Activity, workout, vital signs, body measurements, sleep, and nutrition data — only when you ask a question that requires this information and have granted permission.

Claude's connection to your iOS apps works through your device's built-in sharing and permission systems—the same secure methods you use with any iPhone app.

## Do I need to grant permission to Claude for iOS?

Permission requirements vary by feature:

- **Messages and Email:** No permissions required (uses your device’s built-in sharing system).

- **Calendar Events:** Permission required for reading calendar; writing can use system UI without permission.

- **Location and Maps:** Permission required when Claude needs to access your location.

- **Reminders:** Prompted when Claude needs to access reminder lists.

- **Health:** Permission required. Claude will request access to specific health data categories when needed.

For features requiring permissions (like location or calendar access), Claude will request permission contextually with clear explanations of why the access is needed. You’ll be prompted to approve the action with three options: Allow once, Always allow, or Don't allow.

These permissions can be managed at any time in your device settings by going to Settings > Claude. You'll see all available permissions like Location, Calendar, and Reminders and can tap on each permission to adjust access levels. You can toggle between "While Using App” and “Ask next time” to change Claude’s access, or remove permissions by choosing “Never.”

Health permissions work differently from other app permissions. When Claude requests health access, you'll see the standard iOS Health permissions screen where you can choose exactly which data types to share. You can modify these permissions at any time by going to Settings > Health > Data Access & Devices > Claude.

Claude will only request permissions if needed for specific features, and you can always choose to decline while still using other capabilities.

---

## Troubleshooting

### Claude isn't offering to use my apps

- Make sure you're using the latest version of the Claude iOS app. For instructions, see **[How to update Claude for iOS](https://support.claude.com/en/articles/11825384-).**

- Try being more specific in your request (refer to the examples listed above).

- Restart Claude for iOS and try again.

### Permission prompts don't appear

- Check that the app for which Claude needs permissions is installed and set up on your phone.

- Verify iOS system permissions by navigating to Settings > Privacy & Security.

- Ensure Claude for iOS has the necessary permissions enabled.

### Features aren't working as expected

- Your iOS mobile apps may format content slightly differently than Claude.

- You can always edit the content in the destination app before sending or saving.

- Some features may vary based on your iOS version.

### Calendar events aren't opening correctly

- Verify you have a calendar app installed.

- Check that your preferred calendar app is set as the default for calendar events.

- Make sure the calendar app you’re trying to use is up to date.

### Health data isn't appearing or seems incomplete

- Verify that you have a Pro, Max, or Ultra plan and are located in the US.

- Check that you've granted Claude access to the relevant health data types in Settings > Health > Data Access & Devices > Claude.

- Ensure your health data is being recorded. Some data types require an Apple Watch or compatible device.

- If you recently started tracking a metric, there may not be enough historical data for trend analysis.

- Try asking about a specific data type to confirm which categories Claude can access.

**Need more help?** If you're experiencing issues with these features, try restarting Claude for iOS or **[updating to the latest version from the App Store](https://support.claude.com/en/articles/11825384-)**.
---

SOURCE: https://support.claude.com/en/articles/11869629-use-claude-with-android-apps

# Use Claude with Android apps

Claude can now connect with your Android device's system apps to help you take action directly from your conversations. When you chat with Claude, it can draft messages, emails, calendar events, set alarms and timers, find locations, and more—all through your everyday apps without copy-paste.

This feature is supported on all Claude plans and works with your device's native and third-party apps, including messaging, email, calendar, alarms, timers, location services, maps, and Health Connect (in beta on Pro, Max, and Ultra plans only).

## What can Claude do with Android apps?

Claude can help you:

- **Draft and send messages** through your default messaging app or third-party apps (e.g. WhatsApp, Slack, Messenger).

- **Compose emails** that open directly in your Android device's email app with content pre-filled.

- **Access your location** to provide contextual suggestions for nearby places and services.

- **Display locations on maps** and help you navigate to restaurants, stores, and other destinations.

- **Read and manage your calendar** to check availability, create events, and schedule meetings.

- **Set alarms** directly through your Clock app.

- **Set timers** directly for cooking, workouts, or any activity.

- **Read and analyze your health data** through Health Connect to help you understand fitness patterns, track progress toward goals, and visualize trends with native charts.

### Limitations

- **Location:** Members of Team or Enterprise plans can’t access the location tool at this time.

- **Calendar:** Ability to edit events depends on your ownership of the event.

- **Reminders:** These are exclusively available on Claude for iOS, so Claude can’t create and manage reminders on Android.

- **Contacts:** Claude does not have direct access to your contacts.

- **Health:** Available on Pro, Max, and Ultra plans only. Requires Android 14 or later and Health Connect. Currently limited to users in the US. Claude can read health data but cannot write or modify entries in Health Connect.

---

## How Claude helps you take action

When Claude determines that using one of these features would be helpful, it will automatically offer to help. You'll see a card or prompt within your conversation that lets you review and take action with Claude’s help.

### Send texts and emails with Messages and Mail

1. Ask Claude to help draft a message or email (for example: "Draft an email to my supervisor about the project update").

2. Claude will prepare the content and show you a preview.

3. Tap the message card to open your messaging or email app.

4. Review the pre-filled content and make any changes if needed.

5. Send the message as you normally would.

**Example:** "Draft a message to my study group about canceling tonight's session."

### Use location for contextual suggestions

1. Ask Claude for location-based recommendations (for example: "What restaurants are near me?").

2. Claude will request access to your location if not already granted.

3. Based on your location, Claude provides relevant suggestions.

4. You can view locations on a map and get navigation directions.

**Example:** "Find nearby parks for jogging."

### Display locations with Maps

1. When Claude suggests locations, they can be displayed on an interactive map.

2. Tap on any location to see more details.

3. Select a location to open it in Google Maps for navigation.

4. Get turn-by-turn directions directly from the map.

**Example:** "Show me hardware stores within five miles on a map."

### Manage your calendar

1. Ask Claude to check your schedule or create events.

2. Claude will request calendar access if not already granted.

3. For checking availability: Claude reads your calendar and identifies free slots.

4. For creating events: Claude prepares event details and adds them to your calendar.

5. You can edit or delete events as needed.

**Examples:**

- "What meetings do I have tomorrow?"

- "Schedule a team lunch for next Thursday at noon."

- "Create a recurring workout session every Tuesday and Thursday at 6 AM."

### Set alarms and timers using Clock apps

1. Ask Claude to set an alarm or timer.

2. Claude will automatically create the alarm or start the timer.

3. Your device's Clock app will handle the alarm or timer.

4. You'll receive notifications as normal when the alarm goes off or timer ends.

**Examples:**

- "Set an alarm for 7 AM tomorrow."

- "Start a 20-minute timer for my workout."

---

## Access and analyze your health data

**Note:** Health features are available in beta on Pro, Max, and Ultra plans only, require Android 14 or later, and are limited to users in the US.

Claude can read your health and fitness data from Health Connect to help you understand patterns, track progress, and make informed decisions about your wellbeing. When you ask Claude about your health data, it can display insights using native charts that feel integrated with Android.

**Important:** We are not a medical device and cannot provide medical guidance. Always consult a licensed professional.

### What is Health Connect?

Health Connect is Android's centralized platform for health and fitness data. It aggregates information from various fitness apps and wearables (like Fitbit, Samsung Health, and Google Fit) into a single, secure location. Claude accesses your health data through Health Connect, which means it can see data from any app you've connected to Health Connect.

If you haven't set up Health Connect yet, you can find it in your device settings or download it from the Google Play Store.

### What health data can Claude access?

With your permission, Claude can read the following types of data from Health Connect:

- **Activity metrics:** Steps, distance, floors climbed, active calories, and exercise duration

- **Workouts:** Type (running, cycling, strength training, etc.), duration, distance, heart rate data, and calories burned

- **Vitals:** Heart rate, resting heart rate, heart rate variability (HRV), blood pressure, respiratory rate, and blood oxygen

- **Body measurements:** Weight, height, body mass index, and body fat percentage

- **Sleep:** Total sleep time, sleep stages, and time in bed

- **Nutrition:** Calories consumed, macronutrients, hydration, and micronutrients (if tracked)

**Note:** By default, Claude doesn't save health information to memory. If you turn on **Include sensitive topics in memory**, Claude may remember health-related context from your conversations. Learn more about **[sensitive topics in memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context#h_6fe1d0e66f)**.

### How to use health features

1. Ask Claude a question about your health or fitness data (for example: "How active have I been this week?" or "Show me my sleep trends").

2. Claude will request access to your health data through Health Connect if not already granted.

3. Review the permission prompt and select the data types you want to share.

4. Claude analyzes your data and provides insights, often with visual charts to help you understand trends.

### Example prompts

- "Help me understand my workout patterns over the past month."

- "I've been sleeping poorly—can you analyze my sleep data and look for patterns?"

- "Show me how my daily step count compares week over week."

- "What's my average resting heart rate, and how has it changed recently?"

- "Create a summary of my fitness activity for the past 30 days."

### Understanding health visualizations

Claude displays health insights using native Android charts that appear directly in your conversation. These charts can show:

- **Bar charts** for comparing activity across days or weeks

- **Line charts** for tracking trends over time (pace, heart rate, weight)

- **Progress indicators** for goals and milestones

Tap on chart elements to see more details about specific data points.

## Usage guidelines for optimal results

Be specific about what type of action you want Claude to take and include all relevant details like recipients, dates, times, and durations in your request. For alarms, specify AM/PM and any recurring days you need. For timers, mention what the timer is for to help with labeling. Always review content in the destination app before sending or saving.

---

## What data can Claude access?

Claude only accesses the data necessary for each specific request:

- **Location:** Current location only when relevant to your request.

- **Calendar:** Event details to check availability and create/modify events.

- **Messages/Email:** Claude does not read existing messages or emails, only creates new content.

- **Alarms and timers:** Created directly without accessing personal data.

- **Health:** Activity, workout, vital signs, body measurements, sleep, and nutrition data from Health Connect — only when you ask a question that requires this information and have granted permission.

Claude's connection to your Android apps works through your device's standard sharing system and intent system—the same secure methods used by all Android apps.

## Do I need to grant permissions to Claude for Android?

Permission requirements vary by feature:

- **Messages and Email:** No permissions required (uses Android's sharing system).

- **Calendar Events:** Claude needs your permission to read your calendar and view events, but can write to your calendar or draft calendar events using just the system UI (no permissions required).

- **Location and Maps:** Permission required when Claude needs to access your location.

- **Alarms and Timers:** Uses your device's standard alarm and timer functions.

- **Health Connect:** Permission required. Claude will request access to specific health data categories when needed.

For features requiring permissions (like location or calendar access), Claude will request permission contextually with clear explanations of why the access is needed. You’ll be prompted to approve the action with three options: Allow once, Always allow, or Don't allow.



These permissions can be managed at any time in your device settings by going to Settings > Apps > Claude > Permissions. Click into each permission listed under **Allowed** and **Not allowed** to make changes. You can toggle between “Allow only while using the app” or “Ask every time” to change Claude’s access, or remove permissions by choosing “Don’t allow.” Claude will only request permissions if needed for specific features, and you can always choose to decline while still using other capabilities.

Health Connect permissions are managed separately from other app permissions. When Claude requests health access, you'll see the Health Connect permissions screen where you can choose exactly which data types to share. You can modify these permissions at any time by going to Settings > Apps > Health Connect > App permissions > Claude.

---

## Troubleshooting

### Claude isn't offering to use my apps

- Make sure you're using the latest version of Claude for Android. For instructions, see **[How to update Claude for Android](https://support.claude.com/en/articles/11825394-how-to-update-claude-for-android)**.

- Try being more specific about wanting to send a message, create an event, or set a timer (see examples above).

- Restart Claude for Android and try again.

### Permission prompts don't appear

- Check that the app for which Claude needs permissions is installed and set up on your phone.

- Navigate to Settings > Apps > Claude to verify that Claude for Android has the required permissions.

- Ensure your Android OS is up to date.

### Sharing options don't appear for messages or emails

- Check that you have messaging and email apps installed and set up.

- Try clearing the Claude for Android cache in your device settings:

  - Navigate to your app settings and select "Claude" from the list.

  - Select "Storage & cache."

  - Tap "Clear cache."

### Calendar events aren't opening correctly

- Verify you have a calendar app installed.

- Check that your preferred calendar app is set as the default for calendar events.

- Make sure the calendar app you’re trying to use is up to date.

### Alarms or timers aren't being created

- Ensure your device's Clock app is enabled and up to date.

- Check that "Do Not Disturb" settings aren't preventing alarms.

### Content appears different than expected

- Your Android mobile apps may format content slightly differently than Claude.

- You can always edit the content in the destination app before sending or saving.

- Some features may vary depending on your specific Android version and device manufacturer.

### Health data isn't appearing or seems incomplete

- Verify that you have a Pro, Max, or Ultra plan and are located in the US.

- Ensure you're running Android 14 or later.

- Check that Health Connect is installed and that your fitness apps are connected to it.

- Verify that you've granted Claude access to the relevant health data types in Settings > Apps > Health Connect > App permissions > Claude.

- If you recently started using Health Connect, there may not be enough historical data for trend analysis.

- Some data types require a compatible wearable device (like a Fitbit or Samsung Galaxy Watch).

- Health Connect isn’t supported when using work profiles on Android devices.

**Need more help?** If you're experiencing issues with these features, try restarting Claude for Android or **[updating the app to the latest version from the Google Play Store](https://support.claude.com/en/articles/11825394-how-to-update-claude-for-android)**.
---

SOURCE: https://support.claude.com/en/articles/12592343-enabling-and-using-the-desktop-extension-allowlist

# Enabling and using the desktop extension allowlist

The desktop extension allowlist is available for Owners and Primary Owners of Team and Enterprise plans.

This article introduces a desktop extension allowlist that Team and Enterprise plan Owners can use to manage their organization’s access to extensions.

## How to enable the allowlist

**Important:** If you’ve previously configured Enterprise policy controls at the user-machine level, these will override the in-app allowlist. Ensure both `isDesktopExtensionDirectoryEnabled` and `isDesktopExtensionEnabled` are not set to "false" so the allowlist can populate the available registry. Refer to our **[desktop enterprise configuration documentation](https://support.claude.com/en/articles/12622667-enterprise-configuration)** for more information.

The desktop extension allowlist is disabled by default, so an organization Owner will need to switch it on manually. Note that **users will be able to access all desktop extensions in the registry until you enable the allowlist.** To prevent this, ensure you activate the allowlist to block all desktop extensions by default, then add only the extensions your team needs access to.

**To turn on the allowlist:**

1. Open Claude Desktop.

2. Click your initials or name in the lower left corner.

3. Navigate to **Organization settings > Connectors**.

4. Switch to the "Desktop" tab.

5. Toggle **Allowlist** on.

On the Enterprise plan, you can also choose "Block all desktop extensions" under the allowlist switch, which turns off installed extensions, even those on your list, and stops new installs. Learn more in **[Enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**.

## What happens after enabling the allowlist?

Once the allowlist is enabled:

- The Claude desktop app turns off any installed desktop extensions that aren't on the allowlist. The extensions stay installed, and users see a message that lists the ones that were turned off.

- Users will no longer be able to install new desktop extensions that are not included within the allowlist.

- Users can only download extensions from the sanctioned in-app registry; they can no longer drag or click to install MCPBs.

Note that the allowlist does not guard against individuals tampering with local MCP file contents after installation.

Consider completing the allowlist setup during off-hours to minimize disruption to existing users. If a user's installed extension is turned off while the allowlist is being configured, it turns back on after you add it to the allowlist. This happens the next time the Claude desktop app checks the allowlist, and the user doesn't need to reinstall it.

Only extensions installed from the in-app registry turn back on this way. An extension that a user installed from a file stays turned off, even if you upload the same file as a custom extension. In that case, the user needs to install the allowlisted copy from the registry.

## Managing allowed extensions

After enabling the allowlist, you can choose which extensions to allow:

1. Navigate to Organization settings > Connectors and select the “Desktop” tab.

2. Click “Browse extensions” to view the list of available extensions.

3. Select the extension you want to add.

4. Click the “Add to your team” button.

5. The extension will appear in your allowlist.

If you want to remove an extension from the allowlist, click the “...” button and “Remove from allowlist.”

## Uploading custom extensions

You can also upload custom extensions to deploy across your organization via Organization settings > Connectors > Desktop.

**Note:** Ensure the name field in the manifest.json does not overlap with any existing MCPBs. All names for unique MCPBs / desktop extensions must be unique.

1. Click “Add custom extension”

2. This will open a filepicker; select the .mcpb file.

3. The extension will appear under **Custom team extensions**.

4. Click "...” then “Add to team” to add it to your allowlist and enable it for your team.

When you allowlist a custom extension, it's scoped to your specific organization and can't be used across other organizations. For more in-depth information about creating custom extensions with MCP Bundles (.mcpb), please refer to our **[desktop extension developer documentation](https://github.com/anthropics/mcpb)**.

## Updating custom extensions

We’ve also introduced the ability to update previously-installed custom extensions to new versions without having to remove and reinstall them.

You can update a new MCPB version by making changes to manifest.json, ensuring the version field for the update candidate is incremented from the current uploaded version, and that you leave the name value unchanged. Changing the name will create a new custom desktop extension rather than uploading a new version. Then navigate to the custom upload pane, select "Upload new version" via the kebab menu, and upload the new file.
---

SOURCE: https://support.claude.com/en/articles/12611117-deploy-claude-desktop-for-macos

# Deploy Claude Desktop for macOS

Administrators on Team or Enterprise plans can deploy Claude Desktop automatically to manage installations and updates centrally. Claude Desktop installs to `/Applications` and updates automatically when new versions are released, unless disabled via enterprise policies.

## Available installation formats

- **`.pkg`** - Standard macOS installer package (recommended for enterprise)

- **`.dmg`** - Drag-and-drop installation

## Cowork requirements

Cowork will be installed automatically when you download and install Claude Desktop for macOS.

## Download

**[Universal (x64 or arm64) Claude PKG](https://claude.ai/api/desktop/darwin/universal/pkg/latest/redirect)**

The Universal build is compatible with both Intel and Apple Silicon machines and supports all Mac hardware.

## Deploy via MDM

Upload the PKG to your MDM solution (Jamf, Kandji, Microsoft Intune) and deploy to target machines.

## Configuration

To configure Claude Desktop settings such as auto-updates, extensions, and MCP servers, see the **[Enterprise Configuration](https://support.claude.com/en/articles/12622667-enterprise-configuration)** article.

## Troubleshooting

### Users cannot update Claude Desktop

Claude Desktop can be installed to either the user's Applications folder or the system Applications folder, which affects update permissions.

- `~/Applications` (user folder): Users can update without administrator privileges

- `/Applications` (system folder): Users need administrator access and write permissions to `/Applications`, `Claude.app`, and all contained files

For shared machines, disable auto-updates via enterprise policies and manage updates centrally through your MDM solution.
---

SOURCE: https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop

# Enterprise configuration for Claude Desktop

Administrators on Team or Enterprise plans can control Claude Desktop through system policies.

On the Enterprise plan, owners can set several of these controls in Organization settings (beta), with no MDM tool. See **[Manage Claude Desktop from Organization settings](#h_21135034c8)**.

**Note:** Enterprise policy controls at the user-machine level will override the in-app **[allowlist](https://support.claude.com/en/articles/12592343-enabling-and-using-the-desktop-extension-allowlist)**. If you want to use the allowlist, ensure `isDesktopExtensionEnabled` and `isDesktopExtensionDirectoryEnabled` are not set to "false" so the allowlist can populate the available registry.

---

## macOS enterprise configuration

Deploy configuration settings through your MDM solution using configuration profiles. Claude Desktop reads preferences from the domain `com.anthropic.claudefordesktop`. Use your MDM tool (Jamf Pro, Kandji, Microsoft Intune) to deploy configuration profiles to target machines or user groups. Configuration profiles allow you to manage Claude Desktop settings centrally without user intervention.

In Claude Duet for Mac, only computer use and folders follow this profile's computer use, folder, and organization limits. To limit who can sign in to the Mac app, deploy a separate profile. Learn more about **[managing Claude Duet for Mac](https://support.claude.com/en/articles/18942477#h_94c4e5f2cd)**.

**Configuration profile tools:**

- Built-in MDM profile editors (Jamf Pro, Kandji, Intune)

- **[ProfileCreator](https://github.com/profileCreator/ProfileCreator/)** - Profile management

- **[iMazing Profile Editor](https://imazing.com/profile-editor)** - Configuration profiles

---

## Windows enterprise configuration

Deploy configuration settings through your enterprise management solution using **[Group Policy](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/policy/group-policy-objects)** or Intune policies. Settings can be configured at machine-wide (HKLM) or per-user (HKCU) level. If any setting is configured at the machine level, Claude Desktop ignores all user-level settings, including ones that aren't set at the machine level.

```
# Set machine-wide settings (recommended)
if (-not (Test-Path "HKLM:\SOFTWARE\Policies\Claude")) { New-Item -Path "HKLM:\SOFTWARE\Policies\Claude" -Force }
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "disableAutoUpdates" -Value 0 -Type DWord
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "autoUpdaterEnforcementHours" -Value 72 -Type DWord
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "isDesktopExtensionEnabled" -Value 1 -Type DWord
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "isDesktopExtensionDirectoryEnabled" -Value 1 -Type DWord
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "isLocalDevMcpEnabled" -Value 1 -Type DWord
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Claude" -Name "isClaudeCodeForDesktopEnabled" -Value 1 -Type DWord
```

---

## Enterprise policy options

| **Key**                              | **Type**        | **Default**  | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------ | --------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `allowedWorkspaceFolders`            | string[] (JSON) | Unrestricted | Filepath or filepaths the user can mount to Cowork<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `autoUpdaterEnforcementHours`        | Integer (1-72)  | 72           | Hours before forcefully restarting Claude to apply a prepared update<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `disableAutoUpdates`                 | Boolean         | false        | Disable automatic updates. Set this when your MDM manages Claude Desktop versions; leave unset to let the app self-update after a one-time provisioned install. See **[Deploy Claude Desktop for Windows](https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows)**.<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                   |
| `disableConnectorSignInInApp`        | Boolean         | false        | When true, a connector sign-in started in Claude Desktop finishes in the browser. When false, Claude Desktop can finish it in the app. This setting does not cover a sign-in that a local Code session or Cowork task runs for its own MCP server. A misspelled value counts as true. Quit and reopen Claude Desktop after a change. Requires Claude Desktop 2.26454.0 or later.                                                                                                                                                                                                                                                                                                               |
| `effortLevel`                        | string          | null         | Sets the default effort level (`low`, `medium`, `high`, `xhigh`, or `max`) for Claude Code sessions in Claude Desktop. The managed value applies fresh at the start of every session, even if someone changed the effort level from the picker in an earlier session. Requires Claude Desktop version 1.25927.0 or later. Doesn't apply to Cowork sessions in Claude Desktop.                                                                                                                                                                                                                                                                                                                  |
| `forceLoginOrgUUID`                  | string / array  | null         | Require login to belong to a specific organization. Accepts a single UUID string, which also pre-selects that organization during login, or an array of UUIDs where any listed organization is accepted without pre-selection. Login fails if the authenticated account does not belong to a listed organization. To list more than one organization, see **[Set forceLoginOrgUUID for multiple organizations](#h_403de560dd)** below.                                                                                                                                                                                                                                                         |
| `isClaudeCodeForDesktopEnabled`      | Boolean         | true         | Enable Claude Code access in desktop                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `isDesktopExtensionEnabled`          | Boolean         | true         | Enable/disable extensions<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `isDesktopExtensionDirectoryEnabled` | Boolean         | true         | Enable extension directory access<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `isLocalDevMcpEnabled`               | Boolean         | true         | Enable local MCP servers<br>Enterprise plan: also available in Organization settings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `secureVmFeaturesEnabled`            | Boolean         | true         | Enable **[Cowork](https://support.claude.com/en/articles/13345190-getting-started-with-cowork)** tasks that run on the user's computer. Tasks that run in the cloud aren't affected. To turn those off, owners use Organization settings, such as the Cowork in the cloud setting and the Chat and Cowork unified setting.                                                                                                                                                                                                                                                                                                                                                                     |
| `coworkEDRIntegration`               | string          | Not set      | Full path of your EDR vendor's signed sensor package on the user's computer (beta). If it isn't set, no package is installed. On Windows, set this under `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `coworkEDRIntegrationVendor`         | string          | Not set      | Your EDR vendor's ID, in lowercase. On Windows, set this under `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude`. Learn more about **[running your EDR sensor in Claude Cowork](https://support.claude.com/en/articles/17828685-run-your-endpoint-detection-and-response-edr-sensor-in-claude-cowork)**.                                                                                                                                                                                                                                                                                                                                                                                           |
| `computerUseEnabled`                 | Boolean         | Not set      | Set to false to turn off computer use on this computer, for every account. This doesn't turn off folders in Claude Duet for Mac. True doesn't turn it on. Requires Claude Desktop version 5.1231.0 or later. On Windows, set it as a `DWORD` value of `0` under `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude`. While `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Claude` holds any value, Claude Desktop doesn't read `HKEY_CURRENT_USER\SOFTWARE\Policies\Claude`. Before you deploy it, see **Keep computer use off on a computer** in **[Set up computer use for Team and Enterprise plans](https://support.claude.com/en/articles/18483812-set-up-computer-use-for-team-and-enterprise-plans)**. |
| `quickWriteEnabled`                  | Boolean         | Not set      | Set to true to allow quick write on this computer, or false to turn it off. True doesn't turn it on for anyone. If the computer has any Claude Desktop device policy and this key isn't set, quick write is off. See **[Control quick write](#h_4097e36d61)** below. Requires Claude Desktop 19.28495.0 or later.                                                                                                                                                                                                                                                                                                                                                                              |

Setting any Claude Desktop policy key hides the **Release channel** setting, and that device follows Stable. A device already on Latest keeps its version until a newer Stable version comes out. Learn more about **[choosing a release channel](https://support.claude.com/en/articles/10065433-install-claude-desktop#h_ac219b3bde)**.

**Note:** If your policy template doesn't list `disableConnectorSignInInApp`, add the key by hand. If your MDM profile holds only app-behavior keys like this one, a user's or bootstrap server's value for another one (such as `disableAutoUpdates`) is ignored. Put all the keys you use in the profile.

---

## Control quick write (beta)

Quick write lets people on Free, Pro, Max, and Ultra plans hold a key to dictate in almost any app, or ask Claude to write for them. This policy covers people who use a personal Free, Pro, Max, or Ultra account on a managed computer.

On a computer with a Claude Desktop device policy, quick write is off unless that policy sets quickWriteEnabled to true. On other computers, it's available to people on the Free, Pro, Max, and Ultra plans. A value of false from any source turns it off. Setting true doesn't turn it on for anyone, and doesn't make it available on the Team or Enterprise plans.

- **macOS:** Add `quickWriteEnabled` as a Boolean in a configuration profile for `com.anthropic.claudefordesktop`.

- **Windows:** Set `quickWriteEnabled` as a `REG_DWORD` (`1` for true, `0` for false) under `HKLM\SOFTWARE\Policies\Claude`.

- **Linux:** Set `quickWriteEnabled` in `/etc/claude-desktop/managed-settings.json`.

The change takes effect the next time Claude Desktop starts. A policy that Claude Desktop can't read also leaves quick write off.

When quick write is off, its section in Settings is hidden, the keys stop working, and no requests are sent. Other voice features in Claude Desktop are unaffected. Nothing saved is deleted. If the policy later allows quick write, the person's **Dictate anywhere** setting and "Always" answers apply again without a new prompt.

---

## Manage Claude Desktop from Organization settings (beta)

On the Enterprise plan, owners can set these Claude Desktop controls in Organization settings (beta), with no MDM tool needed, unless you need what an MDM key adds.

- **Turn off “Auto-updates” in [Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities):** Claude Desktop stops checking for and downloading updates. Users can still update from the app menu, and a downloaded update still installs.

- **Allow workspace folders in [Organization settings > Capabilities](https://claude.ai/admin-settings/capabilities):** Choose “Allow only the folders on the list,” or turn it off to allow none. Mark a folder “Read only” and Claude’s file tools can’t change files there.

  - **Limitations:** “Read only” covers Claude’s file tools only. In the Code tab, commands, MCP servers, and hooks can still change those folders and reach others, and it’s ignored on folders holding Claude Desktop’s own data, such as a home folder. It doesn’t apply over SSH to Windows. Each computer uses its own OS list, and SSH sessions use the list of the computer they start from. WSL and localhost SSH are blocked when folders are limited. Missing folders aren’t created.

- **Turn off “Allow local MCP servers” ([Organization settings > Plugins > Connectors](https://claude.ai/admin-settings/connectors)):** Local MCP servers that users add don’t start. Desktop extensions can still run local servers, so also choose “Block all desktop extensions” to stop those.

- **Choose “Block all desktop extensions” ([Organization settings > Plugins > Connectors](https://claude.ai/admin-settings/connectors)):** Installed extensions stop working and none can be installed.

If a policy on the computer sets the matching key, the policy wins on that computer, even if it’s less strict. For Auto-updates, `autoUpdaterEnforcementHours` counts too. Folder, local MCP server, and extension settings apply only while a member is working in your organization. The auto-update setting applies across every organization they belong to. None of these settings apply to a personal account. These settings need Claude Desktop 4.29.0 or later.

To limit Claude Desktop to accounts in your organization, set `forceLoginOrgUUID` through MDM or use tenant restrictions. Learn more about **[tenant restrictions](https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions)**.

---

## Set `forceLoginOrgUUID` for multiple organizations

To accept more than one organization, set `forceLoginOrgUUID` to a JSON array of organization UUIDs, saved as a single string value.

**Windows**

Use a string value (REG_SZ) whose data is the JSON text. Don’t use a multi-string value (REG_MULTI_SZ).

```
if (-not (Test-Path "HKLM:\SOFTWARE\Policies\Claude")) { New-Item -Path "HKLM:\SOFTWARE\Policies\Claude" -Force }
New-ItemProperty -Path 'HKLM:\SOFTWARE\Policies\Claude' -Name forceLoginOrgUUID -PropertyType String -Value '["<uuid-1>","<uuid-2>"]' -Force
```

**macOS**

In your configuration profile for the `com.anthropic.claudefordesktop` domain, set the key as a string that contains the JSON text:

```
<key>forceLoginOrgUUID</key>
<string>["<uuid-1>","<uuid-2>"]</string>
```

Claude Desktop reads this setting when it launches. After you change it, quit and reopen Claude Desktop. To check the value the app read, go to **Help > Troubleshooting > Generate Diagnostic Report**.
---

SOURCE: https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows

# Deploy Claude Desktop for Windows

Administrators on Team or Enterprise plans can deploy Claude Desktop automatically across their organization to manage installations and updates centrally. We offer MSIX packages for Windows deployments via Microsoft Intune, SCCM, Group Policy, or PowerShell.

## Installation requirements

- For individual installations with full feature support including Claude Cowork, administrator privileges are required. Users will see a Windows UAC prompt during installation. Users without admin access can still install Claude, but Cowork on desktop will not be available. Access the user-friendly installer from **[our download page](https://claude.com/download)**.

- For silent deployment without user interaction, use the MSIX package directly with your enterprise management tool.

## Cowork desktop requirements

Claude Desktop for Windows requires the **[Virtual Machine Platform](https://support.microsoft.com/en-us/windows/enable-virtualization-on-windows-c5578302-6e43-4b4b-a449-8ced115f58e1)** to use Cowork. You can automate installation of this feature via most endpoint management solutions, but you may also run the following command to install it manually:

```
Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform -All -NoRestart
```

The feature takes effect after the machine restarts. The `-NoRestart` flag suppresses the automatic restart for silent deployment, so schedule one through your management tool.

**Note:** You can run your endpoint detection and response (EDR) sensor in Cowork in beta. Learn more about **[running your EDR sensor in Claude Cowork](https://support.claude.com/en/articles/17828685-run-your-endpoint-detection-and-response-edr-sensor-in-claude-cowork)**.

## Download

- **[Claude MSIX (x64)](https://claude.ai/api/desktop/win32/x64/msix/latest/redirect)**

- **[Claude MSIX (arm64)](https://claude.ai/api/desktop/win32/arm64/msix/latest/redirect)**

## Installation commands

The Claude MSIX is packaged as a per-user application. `Add-AppxPackage` registers it for the current user only, while `Add-AppxProvisionedPackage` stages it machine-wide so it's available to every user on the device, including standard users without admin rights.

### Install for single user

```
Add-AppxPackage -Path "Claude.msix"
```

For more details, see Microsoft's **[Add-AppxPackage](https://learn.microsoft.com/en-us/powershell/module/appx/add-appxpackage?view=windowsserver2022-ps)** documentation.

### Install for all users (provisions machine-wide)

```
Add-AppxProvisionedPackage -Online -PackagePath "Claude.msix" -SkipLicense -Regions "all"
```

For more details, see Microsoft's **[Add-AppxProvisionedPackage](https://learn.microsoft.com/en-us/powershell/module/dism/add-appxprovisionedpackage?view=windowsserver2022-ps)** documentation.

## Deploy via MDM

**Important:** Because the MSIX is packaged per-user, uploading it to Intune as a line-of-business (LOB) app installs it in user context rather than machine-wide. The install fails for standard users without admin rights. For machine-wide deployment, run `Add-AppxProvisionedPackage` against the package instead—either pre-stage it on target devices before users sign in, or deliver the command through a Win32 app or PowerShell script wrapper. Intune LOB can't run this command on your behalf.

Claude Desktop can be deployed through various enterprise software distribution services. Choose the method that aligns with your organization's existing infrastructure:

- **[Microsoft Intune](https://docs.microsoft.com/en-us/windows/msix/desktop/managing-your-msix-deployment-intune)**

- **[Microsoft Endpoint Configuration Manager (SCCM)](https://learn.microsoft.com/en-us/windows/msix/desktop/managing-your-msix-deployment-mem-adminconsole)**

- **[Group Policy Software Installation](https://learn.microsoft.com/en-us/troubleshoot/windows-server/group-policy/use-group-policy-to-install-software)**

- **[Deployment Image Servicing and Management (DISM.exe)](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/preinstall-apps-using-dism?view=windows-10)**

- **[PowerShell Scripts](https://learn.microsoft.com/en-us/windows/msix/desktop/powershell-msix-cmdlets)**

### Manage auto-updates alongside your MDM

By default, Claude Desktop checks for updates approximately every four hours and applies them automatically—independent of the version your MDM has assigned. To keep the in-app updater and your MDM from conflicting, choose one of these approaches before you deploy:

**Option 1: Your MDM manages versions.** Set the `disableAutoUpdates` policy to `1` and push new MSIX builds through your MDM on your own schedule. See **[Enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)** for the policy location.

**Option 2: Claude Desktop manages versions.** Leave `disableAutoUpdates` unset. Deploy the MSIX once via a Win32-wrapped `Add-AppxProvisionedPackage` install, then use a custom detection script that checks `Get-AppxPackage -Name Claude` for a version greater than or equal to the one you provisioned. This keeps your MDM reporting **Installed** after the app self-updates. If no Claude policy is set on the computer, users can also switch to the Latest release channel. Learn more about **[choosing a release channel](https://support.claude.com/en/articles/10065433-install-claude-desktop#h_ac219b3bde)**.

## Configuration

To configure Claude Desktop settings such as auto-updates, extensions, and MCP servers, see **[Enterprise configuration](https://support.claude.com/en/articles/12622667-enterprise-configuration)**.

---

## Troubleshooting

### MSIX package not working with AppLocker?

By default, packaged apps may be restricted by AppLocker policies. Ensure your AppLocker rules allow MSIX packages, or add Claude Desktop to your allowed applications list. Consult your organization's security policies before making changes.

### "The parameter is incorrect" after MDM deployment

This usually means the in-app updater and your MDM have both registered the package, leaving duplicate entries under the `Claude` package family. Pick a single update owner using the guidance in **[Manage auto-updates alongside your MDM](#h_1297fb34f3)** above.

### Install fails: "Administrator access is required to install Claude with full features," or error 0x80073D28

Claude Desktop for Windows includes a background service that runs Cowork's virtual machine, and Windows registers that service only when Claude is installed with administrator privileges.

- **Claude Setup (ClaudeSetup.exe):** if the administrator prompt is declined or the elevated install fails, Claude Setup shows "Administrator access is required to install Claude with full features" and exits. Users who can't get administrator approval are offered the choice to install Claude without Cowork instead.

- **MSIX deployed per user (for example, an Intune line-of-business app assigned to users, or Add-AppxPackage run without administrator rights):** Windows refuses the install with error 0x80073D28.

The MSIX package never installs without its Cowork service: either it registers completely, or the install fails.

To fix it, run Claude Setup with administrator approval on that device, or provision Claude machine-wide in system context with `Add-AppxProvisionedPackage`, as described in **[Deploy via MDM](#h_124a24d394)**.

### “Installation failed: AddPackage failed with HRESULT 0x80073CF6”

This error means a previous Claude install or update on the device didn’t finish cleanly and left the package partially registered, so Windows can’t register the new one.

**Warning:** On a device in this state, the installer’s automatic repair removes the previous package’s local app data, including app settings, the saved sign-in, and any files saved only inside Cowork. Chat history and files in the user’s own folders aren’t affected.

To resolve it:

1. Restart the device. A pending removal often completes on restart.

2. Run the current installer elevated.

3. If the install fails again with the same error, **[contact Support](https://support.claude.com/en/articles/9015913-how-to-get-support)** and include the `ClaudeSetup.log` file from the user’s Temp folder. IT needs to recover the device in system context, and Support will provide the steps.

### Cowork reports missing HCS services or virtualization errors

If Cowork fails to start with an error like "Missing HCS services: HNS, vmcompute, vfpext," the Virtual Machine Platform service stack isn't registered on the machine, even if Claude installed successfully.

**To diagnose and fix:**

Check whether the feature is enabled and its services exist:

```
Get-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform Get-Service vmcompute, hns
```

If the feature shows as disabled or the services are missing, re-enable it:

```
Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform -All
```

Restart the machine using **Restart**, not shut down and power on. With Windows Fast Startup enabled, a shutdown cycle can leave the virtualization services uninitialized.

If VMware or VirtualBox is also installed on the machine, confirm the Windows hypervisor is set to launch at boot. Run `bcdedit` from an elevated prompt and check that `hypervisorlaunchtype` reads `Auto`. If it doesn't, run `bcdedit /set hypervisorlaunchtype auto` and restart.

**Note:** Virtual machines and VDI environments without nested virtualization aren't supported, so Cowork can't run on these hosts. To see exactly which check is failing, go to **Help > Troubleshooting > Show Logs** in Claude Desktop and review `supported-features-info.json`.
---

SOURCE: https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac

# Use quick entry with Claude Desktop on Mac

Quick entry is a redesigned experience for Claude Desktop on Mac that lets you access Claude instantly from anywhere on your computer. With quick entry, you can start chats, capture screenshots, share application windows, and use voice dictation to interact with Claude without navigating away from your current task.

Quick entry is available to all Claude users (Free, Pro, Max, Ultra, Team, and Enterprise plans) using Claude Desktop on macOS.

## Key features

Quick entry includes three main capabilities:

- **Instant access**: Double-tap the Option key to open Claude from any app.

- **Visual context**: Capture screenshots or click application windows to share what you're working on.

- **Voice input**: Press Caps Lock to dictate your message to Claude with real-time transcription.

## System requirements

To use quick entry, you need:

- macOS 12 or later for quick entry features

- macOS 14 or later for voice dictation

- Claude Desktop installed and running (can be in the background)

## Setting up quick entry

When you first open the updated version of Claude Desktop, you'll see a prompt to enable quick entry shortcuts.

### Enable the chat shortcut

1. Check the box for **Turn on shortcut** in the quick entry prompt.

2. Click "Continue."

3. Double-tap the Option key to test the shortcut.

4. Moving forward, manage this in **Settings > Desktop app** (or **Settings > System**, under **This computer**, in the older Settings layout).

Once enabled, double-tapping Option will open a text box where you can type your message and start a new chat. You can also click "New chat" to see your five most recent conversations.



### Enable the Dictate a new chat message shortcut (optional)

The voice dictation shortcut is disabled by default because it takes over your Caps Lock key.

To enable voice dictation:

1. Check the box for **Turn on shortcut** in the voice dictation prompt.

2. Click "Continue."

3. Press Caps Lock once to start dictating.

4. Press Caps Lock again when you're finished speaking.

5. Click the arrow to send your transcribed message to Claude.

6. Moving forward, manage this in Settings > Desktop app (or Settings > System, under This computer, in the older Settings layout).

## Using quick entry

### Start a quick conversation

1. Double-tap the Option key from any application.

2. Type your message in the text box that appears.

3. Click the arrow icon or press Enter to send your message to Claude.

### Capture a screenshot

1. Open quick entry by double-tapping the Option key.

2. A "Drag to take a screenshot" prompt will appear by your cursor.

3. Click and drag to select the area of your screen you want to screenshot.

4. The screenshot will be attached to your message to Claude.

### Share an application window

1. Open quick entry by double-tapping the Option key.

2. Click an application window to attach its contents to your message.

3. Add any additional context or questions.

4. Send your message to Claude.

### Use voice dictation

1. Press Caps Lock to start dictating (if enabled).

2. Speak your message—you'll see your words transcribed in real-time.

3. Press Caps Lock again to stop dictating.

4. Review your transcribed message.

5. Click the arrow to send it to Claude.

## Customizing shortcuts

You can customize quick entry shortcuts in your Claude Desktop settings.

1. Open Claude Desktop.

2. Go to **Settings > Desktop app** (or **Settings > System**, under **This computer**, in the older Settings layout).

3. Choose from the following next to **Quick access shortcut**:

  - Double-tap Option (default)

  - Option + Space

  - Custom keyboard shortcut

4. Click the dropdown next to **Dictate a new chat message** to:

  - Enable Caps Lock for voice input

  - Set a custom keyboard shortcut

  - Disable the shortcut entirely

## Permissions

Quick entry requires certain macOS permissions to function:

- **Screen recording**: Required to capture screenshots and share application windows.

- **Accessibility**: Required for quick entry functionality.

- **Speech recognition**: Required for voice dictation (macOS 14+ only).

You can review or change these permissions in System Settings > Privacy & Security.

## Common use cases

Quick entry is designed for moments when you need Claude's help without breaking your flow:

- **Code review**: Share error messages or application windows directly with Claude for debugging assistance.

- **Quick answers**: Get instant assistance from Claude without switching away from your current task.

- **Research and writing**: Capture screenshots while browsing and ask contextual questions.

- **Brainstorming**: Use voice dictation for hands-free ideation while thinking or moving around.

## FAQ

### Do I need to keep Claude Desktop open to use quick entry?

Yes. Claude Desktop needs to be running on your Mac, but it can run in the background. You don't need to have the Claude window visible.

### Can I use quick entry on Windows?

No. Quick entry is currently only available for macOS users. Windows users can still access Claude Desktop, but without the quick entry features. On Free, Pro, Max, and Ultra plans, you can use quick write (beta) to dictate or ask Claude to write in almost any app. Learn more about **[using quick write in Claude Desktop](https://support.claude.com/en/articles/18981055)**.

### Is my voice recorded when I use dictation?

Voice dictation transcribes your speech to text in real-time. The transcribed text is sent to Claude as part of your message, just like any other text input.

### Can I disable quick entry after enabling it?

Yes. You can disable quick entry shortcuts at any time in **Settings > Desktop app** (or **Settings > System**, under **This computer**, in the older Settings layout). You can turn off the quick access shortcut, the **Dictate a new chat message** shortcut, or both.

### What if the shortcuts conflict with other apps?

You can customize the quick access shortcut to use Option + Space or create a custom keyboard shortcut that doesn't conflict with your other applications. The **Dictate a new chat message** shortcut can use Caps Lock or a custom keyboard shortcut, or be disabled.
---

SOURCE: https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link

# Open Claude Desktop with a link

Claude for macOS, Windows, and Linux respond to the `claude://` URL scheme, much like a browser responds to the `https://` scheme. You can use these links from a website, a script, or another app to open Claude Desktop and jump straight to a chat, a Cowork session, or a Code session.

This article lists the link formats Claude Desktop supports and the parameters each one accepts.

## How deep links work

When your operating system opens a `claude://` URL, it hands the URL to Claude. If the app isn't running, macOS, Windows, and Linux will launch it first. Claude then reads the path and query parameters and navigates to the right place inside the app.

All parameter values must be URL-encoded. Prompt text passed in `q` is truncated to roughly 14,000 characters.

---

## Start a new chat

```
claude://claude.ai/new
claude://claude.ai/new?q=Summarize%20this%20week%27s%20release%20notes
```

Opens a new chat in Claude Desktop. If you include `q`, the prompt field is prefilled with that text so you can review and send it.

| **Parameter** | **Required** | **Description**                      |
| ------------- | ------------ | ------------------------------------ |
| `q`           | No           | Text to prefill in the prompt field. |

---

## Open an existing chat or project

```
claude://claude.ai/chat/{conversation-id}
claude://claude.ai/project/{project-id}
```

Opens a specific chat or project by its ID. The ID is the UUID you see at the end of the chat or project URL in Claude. If the ID is missing or invalid, Claude opens your recent chats or your projects list instead.

---

## Start a Claude Code session

```
claude://code/new
claude://code/new?q=Fix%20the%20failing%20test&folder=%2FUsers%2Fme%2Frepo
```

Opens Claude Code in Claude Desktop with the composer prefilled. Use this for "Open in Claude Code" buttons in your own tools.

| **Parameter** | **Required** | **Description**                                                                                                                                              |
| ------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `q`           | No           | Text to prefill in the composer. prompt is accepted as an alias.                                                                                             |
| `folder`      | No           | Absolute path to use as the working directory. Claude Desktop asks you to confirm the folder before it's used. Only the first folder value is applied today. |
| `file`        | No           | Absolute path to a file to attach. Accepted but not currently supported.                                                                                     |

**Note:** Any folder supplied through a link is treated as untrusted. Claude Desktop always shows a confirmation dialog before adopting it as the working directory, even if you've trusted that folder before.

---

## Start a Claude Cowork session

```
claude://cowork/new
claude://cowork/new?q=Draft%20the%20Q2%20update&folder=%2FUsers%2Fme%2Fdocs&file=%2FUsers%2Fme
%2Fdocs%2Fnotes.md
```

Opens a new Cowork session with the composer prefilled. Use this for "Open in Claude Cowork" buttons in your own tools.

| **Parameter** | **Required** | **Description**                                                                                                                                     |
| ------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q`           | No           | Text to prefill in the composer.                                                                                                                    |
| `folder`      | No           | Absolute path to a folder to attach. Repeat the parameter to attach more than one. Claude Desktop asks you to confirm each folder before it's used. |
| `file`        | No           | Absolute path to a file to attach. Repeat the parameter to attach more than one.                                                                    |

**Note:** Any folder supplied through a link is treated as untrusted. Claude Desktop always shows a confirmation dialog before adopting it as the working directory, even if you've trusted that folder before.

---

## Test a deep link

### On macOS

Open Terminal and run:

```
open "claude://claude.ai/new?q=Hello"
```

### On Windows

Open Command Prompt and run:

```
start "" "claude://claude.ai/new?q=Hello"
```

### On Linux

Open a terminal and run:

```
xdg-open "claude://claude.ai/new?q=Hello"
```
---

SOURCE: https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link

# Open the Claude mobile app with a link

The Claude mobile apps for iOS and Android respond to the `claude://` URL scheme. Third-party apps, shortcuts, and web pages can use these links to open the Code tab, jump to an existing session, or prefill the new-session composer. All parameter values must be URL-encoded.

These links require Claude Code access on your account. If you don't have access to Claude Code, the links won't work.

## Open the Code tab

`claude://code`

Opens the Code tab on the session list.

## Open an existing Code session

`claude://code/{session-id}`

Opens an existing Claude Code session by ID. If the ID is unknown, you'll land on the session list.

## Open a new Code session

`claude://code/new`

With optional parameters: `claude://code/new?q=Fix%20the%20failing%20test&repo=anthropics%2Fclaude-code&branch=main`

Opens the new-session composer, optionally prefilled. All parameters are optional.

| **Parameter** | **Required** | **Description**                                                                                                                        |
| ------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `q`           | No           | Text to prefill in the composer. `prompt` is accepted as an alias.                                                                     |
| `mode`        | No           | Pre-selects the session mode. Accepts `plan` or `code`. Ignored if the mode isn't available on your plan.                              |
| `repo`        | No           | Pre-selects a GitHub repository in `owner/name` format (case-insensitive). Ignored if the repo isn't in your connected GitHub account. |
| `branch`      | No           | Pre-selects a branch. Requires `repo`.                                                                                                 |

The **[desktop-only folder and file parameters](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link)** are ignored on mobile.

## Universal links

The same Code routes are also reachable via **<https://claude.ai/code/>...** universal links. If the app is installed, the operating system opens it; otherwise the link opens in the browser.

| **URL**                                                                                                 | **Opens**                                                                                       |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **<https://claude.ai/code>**                                                                            | New-session composer                                                                            |
| **[https://claude.ai/code/{session-id}](https://claude.ai/code/%7Bsession-id%7D)**                      | Existing session                                                                                |
| **<https://claude.ai/code/new?q=Fix%20the%20failing%20test&repo=anthropics%2Fclaude-code&branch=main>** | New-session composer, prefilled with the GitHub repository, branch, and "Fix the failing test." |
---

SOURCE: https://support.claude.com/en/articles/18426225-move-from-claude-enterprise-to-claude-desktop-on-a-cloud-provider

# Move from Claude Enterprise to Claude Desktop on a cloud provider

This guide explains how to move, or migrate, from Claude Enterprise to Claude Desktop on your own cloud provider. It covers what moves, what changes for users and admins, and the steps to take for Chat, Claude Cowork, and Claude Code.

This guide is for admins of organizations on Claude Enterprise plans.

This guide doesn't cover contracts, pricing, procurement, API workloads, or how to interpret compliance statements.

With Claude Enterprise, Anthropic hosts the models and stores your conversation history. The alternative is Claude Desktop on a third-party provider, which our docs call **Claude Desktop on 3P**. The desktop app **[routes all model inference through a provider you configure](https://claude.com/docs/third-party/claude-desktop/overview)**, so prompts and responses go through that provider. It can be Amazon Bedrock, Google Cloud's Agent Platform (formerly Vertex AI), Microsoft Foundry, or your own LLM gateway.

The move has two parts. You deploy Claude Desktop on 3P, and each user copies their own history into it.

## Before you begin

You'll need:

- An Owner or Primary Owner of your Claude Enterprise organization. Only the Primary Owner can run an **[organization export](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)**.

- An admin for the cloud account, project, or subscription that will run inference.

- A way to deliver settings to devices: the **[Enterprise Admin Console](https://claude.com/docs/third-party/claude-desktop/admin-console)**, an **[MDM profile](https://claude.com/docs/third-party/claude-desktop/mdm)**, or a **[bootstrap server](https://claude.com/docs/third-party/claude-desktop/bootstrap)**.

- The latest Claude Desktop release on each device. A device that moves from an earlier third-party configuration to the console should be on 5.11492.0 or later before its user signs in, because earlier releases migrate fewer items. Session export needs 4.23118.0 or later on both devices.

## What to expect

- **Each user moves their own history.** Each user runs a one-time import on their own computer. Chats and projects come over, but uploaded files don't. See **[Import history from claude.ai](https://claude.com/docs/third-party/claude-desktop/import)**.

- **Work is stored on the device.** Conversation history, projects, and memory are stored on the user's computer. Prompts, responses, files, and tool outputs **[still go to your inference provider](https://claude.com/docs/third-party/claude-desktop/overview)**. There's no mobile app and no claude.ai web app. Claude runs only in the desktop app, on **[macOS and Windows](https://claude.com/docs/third-party/claude-desktop/installation) (Linux is in beta)**. Users can't share chats or projects with each other. See **[the feature comparison](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**.

- **Your cloud provider bills you.** You pay for the tokens you use, and there are no seat licenses. See **[the feature comparison](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**.

- **Your provider determines who processes your data.** On Amazon Bedrock and Google Cloud's Agent Platform, the cloud provider processes conversation data in the region or routing option you choose, and the app doesn't send prompts or completions to Anthropic. On Microsoft Foundry, **[Anthropic operates the Claude models](https://claude.com/docs/third-party/claude-desktop/foundry)** as an independent processor for Microsoft. On **[Claude Platform on AWS](https://claude.com/docs/third-party/claude-desktop/claude-platform-on-aws)** and **[Claude Models on Google Cloud (Anthropic managed)](https://claude.com/docs/third-party/claude-desktop/google-cloud-anthropic-managed)**, your users' conversations are sent to Anthropic and governed by Anthropic's **[Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms)**. Anthropic's BAA doesn't cover Claude Desktop on these two providers, even with HIPAA readiness enabled, so keep PHI out of those sessions. This guide's provider-specific details, including who to contact about the inference service, don't cover these two providers. Some models add their own data retention and data sharing requirements. See **[Compare cloud providers](https://support.claude.com/en/articles/18466110)**.



You can run Claude Enterprise and Claude Desktop on 3P side by side during the move. Claude Desktop on 3P keeps its application data in a separate directory, **[so the two can coexist on one computer](https://claude.com/docs/third-party/claude-desktop/data-storage)**. They share a few folders, such as `~/Claude/` and `~/.claude/`. If you need to go back later, see **[Migrate Claude Desktop from a cloud provider to Claude Enterprise](https://claude.com/docs/third-party/claude-desktop/move-to-claude-enterprise)**.

Most of this guide applies to every provider. For details specific to Amazon Bedrock, Google Cloud, or Microsoft Foundry, see **[Compare cloud providers](https://support.claude.com/en/articles/18466110)**.

**Note:** Settings and version requirements change between releases. Check the linked page before you change a setting.

## What moves and what doesn't

The import brings over each user's own chats and projects, plus any Cowork and Code sessions already on their computer. Plan to move everything else by hand before your **cutoff date**, which is the last day users can access work in claude.ai. You set this date.

The import is a one-time copy. It doesn't stay in sync with claude.ai, but you can run it again to pick up newer chats **[without creating duplicates](https://claude.com/docs/third-party/claude-desktop/import)**.

| **Item**                                                | **Does the import bring it over?**                                                                                                                                                                                                        | **What to do**                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Each user's own chats                                   | Yes                                                                                                                                                                                                                                       | Run the import. Run it again on your cutoff date to pick up newer chats.                                                                                                                                                                                                                                                                                                                                                                                                    |
| Each user's own projects and project instructions       | Yes. The user **[reviews and accepts](https://claude.com/docs/third-party/claude-desktop/import)** the instructions before they take effect.                                                                                              | Check each project after the import. If a project with the same name already exists, choose "Merge into existing" or "Keep separate."                                                                                                                                                                                                                                                                                                                                       |
| Project knowledge files and chat attachments            | No. A user's export **[never includes file contents](https://claude.com/docs/third-party/claude-desktop/import)**. Chats keep the messages that mention a file, but not the file itself.                                                  | Gather the original files and add them back to the project in Claude Desktop. The Primary Owner's **[organization export](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)** is the only export that includes any text from uploaded files. It has only the text that Claude extracted from some of them, not the original files. It also doesn't include Word, Excel, PowerPoint, or PDF files that Claude created. Keep it as an archive. |
| Cowork and Claude Code sessions already on the computer | Yes, in the **Cowork & Code** step. Sessions are copied, not moved.                                                                                                                                                                       | Choose how far back to go. This step isn't available if you limit import to specific organizations.                                                                                                                                                                                                                                                                                                                                                                         |
| Cowork and Code sessions in the cloud                   | No. The wizard imports only sessions on the computer.                                                                                                                                                                                     | Finish or download the work before your cutoff date.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Other users' content                                    | No. The import brings over **[the user's own data only](https://claude.com/docs/third-party/claude-desktop/import)**. Other users' content isn't included.                                                                                | If users rely on a project that someone else created, ask its creator to import it. See **Replace shared projects**.                                                                                                                                                                                                                                                                                                                                                        |
| Memory                                                  | An export contains the user's memory, but the import brings over chats and projects.                                                                                                                                                      | Copy it by hand. See **Move memory by hand**.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Personal instructions                                   | Plan to move these by hand.                                                                                                                                                                                                               | Copy the text from **Instructions for Claude** (called Instructions in the newer Settings layout) in claude.ai **[settings](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)**.                                                                                                                                                                                                                                             |
| Artifacts                                               | Partly. The final version of artifacts Claude created in a conversation comes over as an output file. Earlier versions don't, and a size limit applies.                                                                                   | **[Export or download](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)** the ones you need.                                                                                                                                                                                                                                                                                                                                       |
| Files Claude created                                    | Partly. The final version of files written with Claude's file-creation tool comes over as an output file. Word, Excel, PowerPoint, and PDF files aren't in exports.                                                                       | **[Download them](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)** from the conversation.                                                                                                                                                                                                                                                                                                                                               |
| Skills users built                                      | Plan to move these by hand.                                                                                                                                                                                                               | Download them from **[your skills list](https://claude.ai/customize/skills/yours)**. Admins can share skills with everyone through a **[plugin marketplace](https://claude.com/docs/third-party/claude-desktop/extensions)**.                                                                                                                                                                                                                                               |
| Connectors                                              | No. They're part of the new configuration.                                                                                                                                                                                                | Admins set them up as **[managed MCP servers](https://claude.com/docs/third-party/claude-desktop/extensions)**.                                                                                                                                                                                                                                                                                                                                                             |
| Audit logs                                              | No                                                                                                                                                                                                                                        | An Owner or Primary Owner can **[export the past 180 days](https://support.claude.com/en/articles/9970975-access-audit-logs)** before you close the organization. If you use customer-managed encryption keys and export isn't available yet for your key setup, use the Compliance API instead.                                                                                                                                                                            |
| Claude Code CLI settings, memory, and local sessions    | No need. Each developer's own settings, memory, and local sessions **[already live on the computer](https://code.claude.com/docs/en/claude-directory)**. Organization-managed settings and skills synced from claude.ai work differently. | Leave them in place. See **[Move Claude Code CLI users](https://support.claude.com/en/articles/18466061)**.                                                                                                                                                                                                                                                                                                                                                                 |
| Custom roles and model access settings                  | No. They're **[set in your Claude Enterprise organization](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**.                                                                                  | Set them up again at your provider and in the new configuration. See **[Plan for restricted models and access programs](https://support.claude.com/en/articles/18466097)**.                                                                                                                                                                                                                                                                                                 |

**Note:** Primary Owners **[don't see the personal "Export data" button](https://support.claude.com/en/articles/9450526-export-your-claude-data)**. Use your pilot to test how the Primary Owner's own history will move.

**Important:** Content that a user has deleted, or that your retention settings have removed, **[isn't included in any export](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)**. Check your retention period before you set your timeline.

### Replace shared projects

In Claude Desktop on 3P, **[projects live on each user's computer and aren't shared with other users](https://claude.com/docs/cowork/guide/projects)**. To give a team the same starting point, we recommend the following:

- **Shared instructions and reference material:** Package them as a skill or plugin and distribute it to everyone. See **Distribute skills and plugins**.

- **Shared files:** Keep them in the file sharing or repository tools you already use. Claude writes artifacts and scheduled-task results to **[`~/Claude/`](https://claude.com/docs/third-party/claude-desktop/data-storage)** in the user's home directory. In Cowork sessions, files that Claude creates in a project are saved in the project's folders.

### Move memory by hand

In claude.ai, each user can **[ask Claude to write out their memories](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude)** and copy the text. They then paste what they want to keep into one of these places in Claude Desktop:

- **Global instructions:** Go to **[Settings > Cowork](https://claude.com/docs/third-party/claude-desktop/data-storage)**and click "Edit" next to Global instructions. They're included in every session.

- **Project instructions:** Add the text to a project's **[instructions](https://claude.com/docs/cowork/guide/projects)**. They apply to every session in that project.

## Set up the import tools

Claude Desktop includes tools for this move, and most are off until an admin turns them on. We recommend the latest Claude Desktop release.

### Turn on import

Both of these settings must be on before users can import history from your Claude Enterprise organization. Both are off by default.

1. **In claude.ai:** Have an Owner or Primary Owner go to **Organization settings > Data and privacy** and turn on **[Allow members to export their own data](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)**.

2. **In Claude Desktop:** Turn on the import wizard. In the Enterprise Admin Console, go to **Capabilities** **> Claude.ai data import** and turn on **[Enable import](https://claude.com/docs/third-party/claude-desktop/admin-console)**. With MDM or a bootstrap server, set `enabled` to `true` under **[`claudeAiImport`](https://claude.com/docs/third-party/claude-desktop/configuration#claudeaiimport)**.

Users then go to **Settings > Import & export** and click "Import…" to open the **[import wizard](https://claude.com/docs/third-party/claude-desktop/import)**.

## Optional settings and tools

| **Tool**                                                                                                          | **What it does**                                                                                                                                                                                                                                                                                                                                                                                      | **How to use it**                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Import prompt                                                                                                     | Prompts users to import **[when they start a new chat or task](https://claude.com/docs/third-party/claude-desktop/configuration#claudeaiimport)**, so they don't have to find the setting.                                                                                                                                                                                                            | Set **[`bannerBehavior`](https://claude.com/docs/third-party/claude-desktop/configuration-changelog)** under `claudeAiImport` to `off` (the default), `detect`, or `show`.                                                                                          |
| Organization allowlist                                                                                            | Limits import to the claude.ai organizations you list, by sign-in only. Personal accounts are refused. Import from a file or from earlier local sessions is turned off. Automatic import of earlier third-party sessions isn't affected.                                                                                                                                                              | Set **[`allowedOrganizationUuids`](https://claude.com/docs/third-party/claude-desktop/configuration-changelog)** under `claudeAiImport`. Requires 2.26454.0 or later.                                                                                               |
| Rollout by group                                                                                                  | Turns on Claude.ai data import for one group at a time. If a user is in several groups, only the highest-ranked policy that sets it applies.                                                                                                                                                                                                                                                          | Use **[permission policies](https://claude.com/docs/third-party/claude-desktop/admin-console)** in the console.                                                                                                                                                     |
| **[Automatic import of earlier third-party sessions](https://claude.com/docs/third-party/claude-desktop/import)** | For computers that already ran Claude Desktop on 3P under an earlier configuration, such as a pilot on MDM that moves to the console. It runs once per computer, in the background, and **[brings over](https://claude.com/docs/third-party/claude-desktop/admin-console)** local data such as sessions, projects, and memory. It doesn't bring over claude.ai history, which still needs the wizard. | On by default in Enterprise Admin Console organizations, under **Capabilities** **> Claude.ai data import > Automatically import earlier third-party sessions**. Elsewhere, it runs only if an organization ID is configured and an admin sets `automatic3pImport`. |
| Session export                                                                                                    | Saves a user's Claude Desktop data, such as sessions, projects, memory, scheduled tasks, skills, and uploaded plugins, to an unencrypted zip file. The wizard on another device with the same operating system and organization can import it, unless you limit import to specific organizations. Both devices need 4.23118.0 or later. It doesn't include Claude Code CLI sessions.                  | Set **[`exportEnabled`](https://claude.com/docs/third-party/claude-desktop/import)** under `claudeAiImport`. It has no effect unless `enabled` is also `true`.                                                                                                      |
| Import event in your telemetry                                                                                    | Logs **[`desktop_claude_ai_import`](https://claude.com/docs/cowork/changelog)** for each claude.ai history import. For sign-in imports, it names the source organization. Use it to count who has imported.                                                                                                                                                                                           | Requires **[OpenTelemetry export](https://claude.com/docs/third-party/claude-desktop/telemetry)** to your collector with `otlpDesktopLogLevel` set to `info`, on 2.26454.0 or later.                                                                                |

**Note:** While a user signs in and fetches an export, the wizard **[needs access to](https://claude.com/docs/third-party/claude-desktop/telemetry)** `claude.ai`, `hcaptcha.com`, `*.hcaptcha.com`, `api.anthropic.com`, and `storage.googleapis.com`. Importing a downloaded export file needs none of them. Keep these hosts open until your cutoff date. If you use the console, all but `storage.googleapis.com` stay required for it.

With MDM or a bootstrap server, auto-updates and other features can also use `claude.ai` and `api.anthropic.com`, so check **[Telemetry and egress](https://claude.com/docs/third-party/claude-desktop/telemetry#required-egress-paths)** before you close them.

**Important:** In a HIPAA-ready organization, **[member data export can't be turned on](https://claude.com/docs/third-party/claude-desktop/import#enable-member-data-export-admins)**, so users can't import claude.ai chats or projects. If you don't limit import to specific organizations, they can still import Cowork and Claude Code sessions already on their computer.

## Checklist for users

Share this checklist with each wave of users before they move. For the full walkthrough, see **[Import history from claude.ai](https://claude.com/docs/third-party/claude-desktop/import)**.

**Before you move, in claude.ai**

- Download any Word, Excel, PowerPoint, and PDF files Claude created for you, and export any artifacts you need in another format.

- Gather the original files you uploaded to projects and chats. They don't come over.

- Copy your memory and your **Instructions for Claude** (called Instructions in the newer Settings layout) into a local file.

- Download the skills you built from **[your skills list](https://claude.ai/customize/skills/yours)**.

- Make a note of the connectors you use, so you can ask for any that are missing.

**On the day you move, in Claude Desktop**

1. Open Claude Desktop and sign in the way your IT team described.

2. Go to **Settings > Import & export** and click "Import…" to open the wizard.

3. Click "Sign in to claude.ai…" and, in the browser, choose your work organization and click "Authorize."

4. Return to Claude Desktop and click "Fetch export," then "Continue."

5. Choose how far back to include local sessions in the **Cowork & Code** step, or skip the step.

6. Click "Import" in the **Review** step.

7. If a **Duplicates** step appears, choose "Merge into existing" or "Keep separate" for each project.

**After the import**

- Open each imported project. Review and accept its instructions, then add your files back. To use a project's folder in Chat, add the folder to the project again.

- Open an imported chat and send a message. Click "Trust and resume" when asked.

- Paste your saved memory and instructions into Claude Desktop.

- Reconnect the connectors you use.

- Run the import once more on your organization's cutoff date to pick up newer chats. It won't create duplicates.

## What changes for users

Most day-to-day work stays the same. Chat, Cowork, projects, artifacts, memory, scheduled tasks, file upload, skills, plugins, connectors, and Code are all **[features of Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**. The main differences are where work is stored and what admins control. Voice mode, Claude Security, and Claude Tag aren't available, and Claude in Chrome works only with the Enterprise Admin Console.

| **Area**                       | **What changes**                                                                                                                                                                                                                                                                                                                                                                                   | **What to tell users**                                                                                                |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Where users work               | **[There's no mobile or claude.ai web access](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**. Claude runs in the desktop app only. Cowork needs **[macOS 14 or later, or Windows 10 build 19041 or later](https://claude.com/docs/third-party/claude-desktop/installation)**.                                                                                                | Use Claude Desktop on your work computer. After your cutoff date, you won't have the Claude mobile apps or claude.ai. |
| Sign-in                        | With per-user sign-in, users sign in inside the app through AWS **[IAM Identity Center](https://claude.com/docs/third-party/claude-desktop/bedrock)**, Google or Workforce Identity, or Microsoft Entra ID. With the Enterprise Admin Console, users **[sign in with their work email, restart, then sign in to the provider](https://claude.com/docs/third-party/claude-desktop/admin-console)**. | Expect a new sign-in screen, and expect to sign in again occasionally.                                                |
| History                        | It's stored on the device. Except for SSH remote sessions and any export or copy that was made, it **[exists only on that device, so deleted history can't be recovered](https://claude.com/docs/third-party/claude-desktop/data-storage)**.                                                                                                                                                       | Your history doesn't follow you to another computer. Talk to IT before you change devices.                            |
| Sharing                        | **[Sharing between users isn't available](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**.                                                                                                                                                                                                                                                                                    | Share the output file instead of a link to the chat or project.                                                       |
| Long tasks and scheduled tasks | Sessions are local. **[The device must be awake](https://claude.com/docs/third-party/claude-desktop/feature-matrix)** to run long processes and scheduled tasks.                                                                                                                                                                                                                                   | Keep your computer on and awake while a task runs.                                                                    |
| Memory and search              | Memory is stored on the device. **[Chat-history search and nightly summaries aren't available](https://claude.com/docs/third-party/claude-desktop/feature-matrix)** in Chat.                                                                                                                                                                                                                       | In Chat, Claude won't search your past chats.                                                                         |
| Imported chats                 | When a user sends the first message in an imported chat, the app asks them to confirm. **[The reply then comes from your configured provider](https://claude.com/docs/third-party/claude-desktop/import)**, not from claude.ai.                                                                                                                                                                    | Click "Trust and resume" to continue.                                                                                 |
| Web search and fetch           | Google Cloud and Microsoft Foundry offer native search. Amazon Bedrock doesn't, so you **[add a search provider](https://claude.com/docs/third-party/claude-desktop/web-tools)**. In Chat and Cowork, fetch reaches only the hosts you allow.                                                                                                                                                      | Search may look different, and Claude may only be able to open approved sites.                                        |

**Note:** **[Unified Claude](https://claude.com/docs/third-party/claude-desktop/unified-claude)** combines Chat and Cowork into one experience. It's on by default in current versions of Claude Desktop, even if you turned Cowork off earlier. Turning it off turns off both Chat and Cowork. Code isn't affected. To keep only Code on, set `desktopHome` to off. If your Enterprise Admin Console settings left only Code on, the console does this for you. Base your screenshots and training on the Unified Claude layout.

## What changes for admins

You take on more after the move. You're now responsible for the cloud account, the device configuration, cost controls, and monitoring.

| **Task**                        | **How it works in Claude Desktop on 3P**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Where you manage settings       | Choose the web-based **[Enterprise Admin Console](https://claude.com/docs/third-party/claude-desktop/admin-console)**, an **[MDM profile](https://claude.com/docs/third-party/claude-desktop/mdm)**, or a **[bootstrap server](https://claude.com/docs/third-party/claude-desktop/bootstrap)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Identity and groups             | In the console, you add users and groups, connect SSO and SCIM, and set permission policies for each group. With MDM or a bootstrap server, you manage access through those tools and your cloud provider's identity tools. See **[Plan identity and sign-in](https://support.claude.com/en/articles/18466091)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Model access                    | Model settings and custom roles in your Claude Enterprise organization stay there, so you set model access again in the new configuration. The model picker comes from **[`inferenceModels`](https://claude.com/docs/third-party/claude-desktop/models)**, and **[a console policy can narrow it](https://claude.com/docs/third-party/claude-desktop/admin-console)** for each group. See **[Plan for restricted models and access programs](https://support.claude.com/en/articles/18466097)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Cost control                    | There are no seats and no claude.ai spend limits. In the app, **[`inferenceMaxTokensPerWindow`](https://claude.com/docs/third-party/claude-desktop/configuration#inferencemaxtokensperwindow)** limits each user's tokens per window on each device. It has no effect unless inferenceTokenWindowHours is also set. Cached tokens don't count, so it doesn't cap your provider's bill. Budgets, alerts, and quotas come from your cloud provider.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Usage reporting by user or team | Per-user sign-in gives each user an identity at the provider. Shared keys don't. Cost attribution tools differ by provider. The console has optional **[usage analytics](https://claude.com/docs/third-party/claude-desktop/admin-console)**, which is off by default.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Monitoring and audit            | **[OpenTelemetry export](https://claude.com/docs/third-party/claude-desktop/telemetry)** to your own collector **[covers many capabilities of the Compliance API and Analytics API](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**. It sends metadata only by default. Metadata includes the user's identity and the paths of connected folders. If you turn on skill scanning, a scan summary can quote the skill. You can opt in to prompt and tool content, which goes only to your collector. With the console, you can also turn on the Compliance API to record administrator activity. It starts recording in every organization under the same parent organization, so check what it captures first.<br>Decide what to capture before rollout. An LLM gateway sees model requests and responses, but not session events recorded on the device, such as permission decisions. To include the shell commands Claude runs in the export, **[add `toolDetails`](https://claude.com/docs/cowork/monitoring#security-and-privacy)** to `otlpContentCapture`. Long commands are shortened. Your receiver must **[accept OTLP over HTTP](https://claude.com/docs/third-party/claude-desktop/telemetry#collector-endpoint-and-headers)** in both protobuf and JSON. If your monitoring platform accepts only its own format, run an OpenTelemetry Collector that forwards to it. |
| Claude Code CLI policy          | **[Server-managed settings don't apply](https://code.claude.com/docs/en/server-managed-settings)** on a cloud provider. Deliver policy by file, macOS profile, or Windows registry. See **[Move Claude Code CLI users](https://support.claude.com/en/articles/18466061)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

For network hosts, updates, retention on devices, and what the app sends to Anthropic, see **[Installation and setup](https://claude.com/docs/third-party/claude-desktop/installation)**, **[Telemetry and egress](https://claude.com/docs/third-party/claude-desktop/telemetry)**, and **[User identity and local data](https://claude.com/docs/third-party/claude-desktop/data-storage)**.

### Distribute skills and plugins

In Claude Desktop on 3P, you distribute skills and plugins through your configuration. For full details, see **[MCP, plugins, skills, and hooks](https://claude.com/docs/third-party/claude-desktop/extensions)**.

**Use a plugin marketplace (recommended):** Host a marketplace in git or over HTTPS and point to it with `allowedPluginMarketplaces`. You roll out updates by changing one configuration value instead of pushing files to every device. You can also **[set this in the console](https://claude.com/docs/third-party/claude-desktop/admin-console)**.

### Review web search and web fetch

Google Cloud and Microsoft Foundry support native search. On Google Cloud, an organization policy turns it off by default, so allow it there first. Amazon Bedrock doesn't, so you add a search provider. In Cowork and Chat, web fetch reaches only the hosts you list in **[`coworkEgressAllowedHosts`](https://claude.com/docs/third-party/claude-desktop/configuration#coworkegressallowedhosts)**. In Code, that list doesn't block fetches to other hosts. For who sees search queries, and how to limit, log, or turn off search, see **[Web search and web fetch](https://claude.com/docs/third-party/claude-desktop/web-tools)**.

Test web search before rollout on each operating system and each network your users work from, such as the office and home. If you add a search provider, its host **[must be reachable through your firewall and proxy](https://claude.com/docs/third-party/claude-desktop/web-tools#web-search)**. The app **[can't prompt for a proxy username and password](https://claude.com/docs/third-party/claude-desktop/network-proxy#default-behavior)**. If your proxy requires sign-in, such as with NTLM, plan extra testing. You may need a local forwarding proxy on each device that signs in to yours. Another option is a **[remote MCP search server](https://claude.com/docs/third-party/claude-desktop/web-tools#remote-search-mcp)** that you host.

To learn how we approach prompt injection, see **[Mitigating the risk of prompt injections in browser use](https://www.anthropic.com/research/prompt-injection-defenses)**, **[How we contain Claude across products](https://www.anthropic.com/engineering/how-we-contain-claude)**, and the **[Security](https://code.claude.com/docs/en/security)** page in the Claude Code docs. For security documents in the Trust Center, see the Security posture section of the **[overview](https://claude.com/docs/third-party/claude-desktop/overview)**.

Read these if they apply to you:

- **[Move Claude Code CLI users](https://support.claude.com/en/articles/18466061):** For organizations whose developers use the Claude Code CLI. It covers how policy reaches each device, what carries over, and a checklist for developers.

- **[Plan identity and sign-in](https://support.claude.com/en/articles/18466091):** Every sign-in your users will see, and what to do if you're also changing identity providers (IdPs).

- **[Plan for restricted models and access programs](https://support.claude.com/en/articles/18466097):** For organizations in the Cyber Verification Program or another access program, or that use custom roles to limit models.

- **[Compare cloud providers](https://support.claude.com/en/articles/18466110):** How Amazon Bedrock, Google Cloud, and Microsoft Foundry differ on data handling, sign-in, web search, and public sector needs.

## Decisions to make before your pilot

These choices set your configuration and what users experience. Start with these four, because they affect the pilot most.

| **Decision**                              | **Options**                                                                                                                                                                                                                                                    | **What to consider**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Which provider to use                  | Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, or your own LLM gateway                                                                                                                                                                      | Your existing cloud agreements and identity setup, who processes conversation data, native web search, data residency options, and public sector needs. Compare them in **[Compare cloud providers](https://support.claude.com/en/articles/18466110)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2. How configuration reaches devices      | **[Enterprise Admin Console](https://claude.com/docs/third-party/claude-desktop/admin-console)**, **[MDM](https://claude.com/docs/third-party/claude-desktop/mdm)**, or a **[bootstrap server](https://claude.com/docs/third-party/claude-desktop/bootstrap)** | Choose this early, and evaluate the console first. You don't run a server or push a profile for each change.<br>**Console:** It gives you SSO, SCIM, policies for each group, and **[Claude in Chrome](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**. It needs `api.anthropic.com` at every launch, and users hold an Anthropic account for sign-in. Sign-in also needs `claude.ai`, `hcaptcha.com`, and `*.hcaptcha.com`. If a device **[can't reach `api.anthropic.com` at launch](https://claude.com/docs/third-party/claude-desktop/admin-console#limitations)**, the app can't connect to your provider until it can. The inference connection applies to the whole organization.<br>**MDM:** It doesn't need `api.anthropic.com` to get its configuration, or an Anthropic account to sign in, though **[other features can use that host](https://claude.com/docs/third-party/claude-desktop/telemetry#required-egress-paths)**. Settings for different groups mean separate profiles. Each change means pushing an updated profile. If another team runs your MDM, agree on how quickly it can deploy one.<br>**Bootstrap server:** You host and run it. If it's **[unreachable when the app launches](https://claude.com/docs/third-party/claude-desktop/bootstrap#availability)**, the app has no inference provider until it recovers, so run it across multiple replicas or regions.<br>**Your own tool:** If you build a tool to deliver settings, you also maintain and version it. If it writes to the **[local configuration file](https://claude.com/docs/third-party/claude-desktop/configuration-format#which-configuration-source-applies-on-a-device)**, users can edit those settings.<br>**In all cases:** Deliver your main configuration one way per device. On Claude Desktop 2.37337.0 or later, a user who signs in to any organization that uses the console can **[move a device off a managed profile](https://claude.com/docs/third-party/claude-desktop/admin-console#keep-a-device-on-its-managed-profile)**. To prevent that, set `deploymentMode` to `3p` in the profile (devices before 4.16336.0 also need `disableDeploymentModeChooser`). To allow only your organization, set `forceLoginOrgUUID`, which can be used alongside the console. |
| 3. How users authenticate to the provider | Per-user sign-in inside the app, a credential helper, your own authenticating proxy or gateway, or a shared key                                                                                                                                                | Per-user sign-in gives each user an identity at the provider. Shared keys (bearer token, service account key, API key) are for a proof of concept with a single team. See the setup guide for **[Bedrock](https://claude.com/docs/third-party/claude-desktop/bedrock)**, **[Google Cloud](https://claude.com/docs/third-party/claude-desktop/vertex)**, or **[Foundry](https://claude.com/docs/third-party/claude-desktop/foundry)**. The console **[doesn't offer static keys or bearer tokens](https://claude.com/docs/third-party/claude-desktop/admin-console)**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 4. What users can import                  | Open import, or **[`allowedOrganizationUuids`](https://claude.com/docs/third-party/claude-desktop/configuration-changelog)** set to your organization's ID                                                                                                     | With the list set, users import by sign-in only, and only from the organizations you list. Personal accounts are refused. Import from a file and from earlier sessions on the computer is turned off. The list needs Claude Desktop 2.26454.0 or later, and earlier releases ignore it. Decide whether users who used personal accounts for work should bring that history in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

Then settle the rest:

- Which parts of the app each group gets: **[Unified Claude](https://claude.com/docs/third-party/claude-desktop/unified-claude)**, which combines Chat and Cowork, and Code.

- Which permission modes users get. Agree on this with your security team before rollout. If users must approve every action, they may start to approve without reading, so decide which actions need a prompt. Decide on **[Auto mode](https://claude.com/docs/third-party/claude-desktop/configuration#automodeenabled)**, which new Code sessions normally start in unless you turn it off, **[bypass permissions mode](https://claude.com/docs/third-party/claude-desktop/configuration#disablebypasspermissionsmode)**, and **[which tools always ask](https://claude.com/docs/third-party/claude-desktop/configuration#builtintoolpolicy)**.

- How web search works. See **Review web search and web fetch**.

- How to control cost: the in-app **[token cap](https://claude.com/docs/third-party/claude-desktop/configuration#inferencemaxtokensperwindow)**, plus your provider's budgets, alerts, and quotas.

- What **[telemetry](https://claude.com/docs/third-party/claude-desktop/telemetry)** to send to Anthropic and to your own collector.

- How to handle data on devices: **[retention and legal hold](https://claude.com/docs/third-party/claude-desktop/data-storage)**, and session export for device changes. For a legal hold, set the chat, Cowork, and Code retention periods to 3650 days for the users on hold. The `sessionRetentionHold` setting no longer works. If you relied on it, set these periods now, because Claude Desktop can permanently delete those users' idle sessions.

- How to **configure Claude Code CLI users**.

- When to **make any IdP change**: before the first wave moves, between waves, or after the last import.

- What to do about **restricted models and access programs**: turn them on for the cloud account, keep some Claude Enterprise seats for that work, or stop using them.

## Plan your move

We recommend moving in **waves**, one set of users at a time, with an **overlap period** when both Claude Enterprise and Claude Desktop on 3P are running. Set a clear cutoff date, and give each user a short checklist to finish before they move. Keep claude.ai available until the last wave has imported.

### Phase 1: Plan for migration

**Who's involved:** AI program lead, IT, and your Anthropic account team

- Make the choices listed in **Decisions to make before your pilot**.

- Name one owner each for the cloud account, device management, identity, network, and communications and training.

- List what's in your Claude Enterprise organization: users, shared projects, skills your organization provides, and connectors in use.

- List the users who rely on the Claude mobile apps or on claude.ai in a browser, such as executives who work from a phone or tablet. Claude Desktop on 3P **[has neither](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**, so decide whether those users keep Claude Enterprise seats.

- Agree on how you'll measure success, the order of your waves, and your cutoff date for claude.ai.

- Count who uses the Claude Code CLI. Note the server-managed settings, cloud sessions, and claude.ai connectors they depend on.

- List every sign-in your users will see, and note any IdP change planned for the same period. See **[Plan identity and sign-in](https://support.claude.com/en/articles/18466091)**.

- List the access programs, restricted models, and custom roles you use today. See **[Plan for restricted models and access programs](https://support.claude.com/en/articles/18466097)**.

### Phase 2: Set up the new environment

**Who's involved:** cloud, device management, network, and identity admins

- Enable or deploy the models with your provider, grant the inference role, and request enough quota for your users. Follow your provider's setup guide, linked in **[Compare cloud providers](https://support.claude.com/en/articles/18466110)**.

- Connect your IdP to the cloud provider and test sign-in with a small group.

- Run the **[Cowork readiness check](https://claude.com/docs/third-party/claude-desktop/installation)** on each hardware model. Cowork needs hardware virtualization and, on Windows, the Virtual Machine Platform feature.

- Package the app and test automated deployment with the team that manages your devices. Allow time for this work. On Windows, use the `.msix` package, which Cowork requires. **[Installing it needs administrator rights](https://claude.com/docs/third-party/claude-desktop/installation#install-the-app)**.

- Build the configuration in the console, or build it in the app and export it for MDM. Plan for the latest Claude Desktop release on every device.

- Decide which settings users shouldn't change, and set each one before the first user signs in. For example, Code offers Auto mode unless you set **[`autoModeEnabled`](https://claude.com/docs/third-party/claude-desktop/configuration#automodeenabled)** to `false`. Deliver these settings from the console, an MDM profile, or a bootstrap server, because **[users can edit the local configuration file](https://claude.com/docs/third-party/claude-desktop/configuration-format#which-configuration-source-applies-on-a-device)**. The console alone doesn't keep a device on your settings. To enforce them, also **[deploy `forceLoginOrgUUID`](https://claude.com/docs/third-party/claude-desktop/admin-console#limit-claude-desktop-to-your-organization)** in a machine-level managed profile. The key limits which organizations users can sign in to in Claude Desktop, so list your Enterprise Admin Console organization and every other organization they still need during the overlap period. Then check on a test device which settings users can still change. With MDM, confirm that the in-app configuration window **[opens read-only](https://claude.com/docs/third-party/claude-desktop/installation#verifying-the-deployment)**. On Windows, a misspelled value also locks the window, so compare each value in the diagnostic report's `managed-config.txt` with the value you set.

- Open the **[required network hosts](https://claude.com/docs/third-party/claude-desktop/telemetry)**, and allow the app in your endpoint security tools by its **[signing identity](https://claude.com/docs/third-party/claude-desktop/installation)**.

- Configure connectors, the plugin marketplace, web search, the banner, the token cap, and OpenTelemetry export.

- Set up model access rules at the provider and in the app's model list.

- Set budget alerts with your provider, and turn on cost attribution before the first user signs in.

- For CLI users, deploy Claude Code managed settings with the provider variables, pinned models, model limits, and `allowedProviders`. See **[Move Claude Code CLI users](https://support.claude.com/en/articles/18466061)**.

- If you hold an access program grant, link the cloud account in the Verification Portal and turn on access. Allow for the lead time.

### Phase 3: Prepare your existing users

**Who's involved:** Owner, Primary Owner, and communications lead

- Turn on member data export and the import wizard. See **Turn on import**.

- Choose any optional import settings, such as the import prompt, the organization allowlist, and rollout by group.

- Confirm that devices can reach the **[hosts that sign-in import needs](https://claude.com/docs/third-party/claude-desktop/telemetry)**.

- Have the Primary Owner run an **[organization export](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)** for your records. The download link expires after 24 hours and may work only once, so download the file right away.

- Send each wave the **Checklist for users**, along with your cutoff date.

- Send developers the **Checklist for developers**, so they pull down cloud sessions before the cutoff date.

- Postpone any changes to the claude.ai SSO connection and SCIM directory until the last import, or schedule the switch between waves.

### Phase 4: Run a pilot, then move in waves

**Who's involved:** device management, your champions, and your Anthropic account team

- **[With MDM or a bootstrap server,](https://claude.com/docs/third-party/claude-desktop/mdm)** **[deploy the configuration first, then the app](https://claude.com/docs/third-party/claude-desktop/mdm)**, so users open the app directly into Claude Desktop on 3P. With the console, **[save the configuration first, then have users install the app and sign in](https://claude.com/docs/third-party/claude-desktop/installation)**.

- Check a device with **Help > Troubleshooting > Generate Diagnostic Report**. In the exported file, **[`deployment-mode.txt`](https://claude.com/docs/third-party/claude-desktop/installation)** shows whether the app is in third-party mode.

- Pilot with a mix of roles. Where they apply, include a CLI developer, a user of each restricted model, and a user from each identity group.

- Test the import, each connector, web search on each network users work from, the Primary Owner's history, and what users see when a request is flagged. Also test resuming a CLI session, cost reporting by user, and how spend appears in your provider's billing console.

- Fix what the pilot finds and update your user guide. Then move each wave, with launch training and office hours.

- For each wave, track how many users have installed the app, signed in, imported, and are still active in week two. The **[`desktop_claude_ai_import`](https://claude.com/docs/cowork/changelog)** event in your telemetry is logged for each claude.ai history import. Users can import more than once, so count distinct users. It's an info-level event, so set `otlpDesktopLogLevel` to `info` to receive it.

### Phase 5: Wind down Claude Enterprise

**Who's involved:** Primary Owner, identity admins, and network admins

- On the cutoff date, have users finish their work in claude.ai and run the import one last time. Do this before you block claude.ai on your network, because sign-in import needs it. If you use the console, **[don't block `claude.ai`, `api.anthropic.com`, or the `hcaptcha.com` hosts](https://claude.com/docs/third-party/claude-desktop/admin-console#where-your-data-goes)**. Limit `claude.ai` and `api.anthropic.com` to your organizations with Tenant Restrictions instead. With MDM or a bootstrap server, the app also **[reads its update feed](https://claude.com/docs/third-party/claude-desktop/telemetry#required-egress-paths)** from `claude.ai` and `api.anthropic.com` by default. Before you block them, set `updateViaUpdatesHost` to `true` and allow `releases.claude.com`, or turn off auto-update and distribute new versions yourself. In Code sessions, Web Fetch checks each domain with `api.anthropic.com` and refuses the fetch if it can't, so also set `skipWebFetchPreflight` to true before you block that host. Keep admin access after the cutoff date, so you can run final exports and remove users.

- Keep users in the new deployment. With MDM or a bootstrap server, set **[`deploymentMode`](https://claude.com/docs/third-party/claude-desktop/mdm#restrict-a-device-to-one-deployment-mode)** to `3p` in the managed profile that sets your provider or bootstrap keys (Claude Desktop 4.16336.0 or later). Until every device has updated, also set `disableDeploymentModeChooser` to `true` in the profile and, with a bootstrap server, in its response. Don't set either key on devices that use the console. With the console, turn on **[Require this organization in Claude Desktop](https://claude.com/docs/third-party/claude-desktop/admin-console#users-in-more-than-one-claude-organization)** so members of both organizations must switch. That setting doesn't enforce sign-in. To enforce it, remove your Claude Enterprise organization's ID from `forceLoginOrgUUID` after the last wave has moved, except for users who keep Claude Enterprise.

- For CLI users, narrow `allowedProviders` to the new provider, except on computers where users stay signed in to claude.ai in Claude Desktop, and retire your server-managed settings.

- Control personal accounts on your domain and network with **[Restrict organization creation](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)** and **[Tenant Restrictions](https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions)**. If you use the console, include the new organization's ID in the allowed list.

- Run a final organization export and **[audit log export](https://support.claude.com/en/articles/9970975-access-audit-logs)**. A removed user's data **[is still included in the Primary Owner's exports](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization)**.

- Some work may have to stay on Claude Enterprise, for example under an access program your cloud provider doesn't support yet, or for users who need the mobile apps. If so, keep those seats and reduce the size of the organization instead of closing it.

- Remove users. With SCIM, users you remove from your IdP app **[are removed automatically](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**. With JIT, they stay in your member list until an admin removes them. A user you remove only in Claude is added again the next time they log in with SSO. If your Enterprise Admin Console organization shares the SCIM directory, check how removing users from the IdP app affects it first. Removed users **[lose access immediately](https://support.claude.com/en/articles/13133750-manage-members-on-team-and-enterprise-plans)**, but removal **[doesn't delete their account or data](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization)**.

- To clear stored data sooner, you can shorten your **[custom data retention period](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans)**. Anything outside the new period is scheduled for permanent deletion as soon as you save, so finish your exports first. The minimum period is 30 days, and it doesn't cover the memory of users you've already removed. Chats in projects follow the project retention period instead, and artifacts published with a public link aren't deleted.

- Before you close anything, confirm with your Anthropic account team which domain and SSO settings the new deployment still relies on. Then talk to them about ending the plan. To delete the organization, the Primary Owner **[sends a request to Support](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization)**.

## Get help

After the move, contact your cloud provider about the inference service, and contact us about the desktop app and your rollout.

| **Topic**                                                    | **Who to contact**                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inference service, model access, quotas, and cloud billing   | Your cloud provider: **[AWS Support or your AWS account manager](https://support.claude.com/en/articles/7996921-i-use-claude-in-amazon-bedrock-who-do-i-contact-for-customer-support-inquiries)**, **[Google Cloud support](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/support/getting-support)**, or **[Microsoft Support](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models-hosting-comparison)** |
| Installing or configuring Claude Desktop                     | Your Anthropic account team. **[Generate a diagnostic report](https://claude.com/docs/third-party/claude-desktop/installation)** first and send the file. Conversations aren't included, but log lines can quote text from a file, a message, or a tool's output, so review the files before you send them.                                                                                                                                                                  |
| Setting up an Enterprise Admin Console organization          | **[Your Anthropic account team](https://claude.com/docs/third-party/claude-desktop/admin-console)**                                                                                                                                                                                                                                                                                                                                                                          |
| Deleting a removed user's data, or deleting the organization | **[Anthropic Support](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization)**. The Primary Owner must request organization deletion.                                                                                                                                                                                                                                                   |
| Claude Code CLI problems on a cloud provider                 | Your Anthropic account team. Run `/feedback` first. On a cloud provider, it **[writes a local archive](https://code.claude.com/docs/en/data-usage)**, and nothing leaves the computer until you send that file.                                                                                                                                                                                                                                                              |
| Nobody can sign in to claude.ai after an IdP change          | **[Anthropic Support](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**, from an Owner's or Primary Owner's email address                                                                                                                                                                                                                                                                                                                         |
| Access programs and restricted models                        | The **[Verification Portal](https://support.claude.com/en/articles/14604842-cyber-verification-program)** for applications and linked cloud accounts. **[Your Anthropic account team](https://support.claude.com/en/articles/15425695-covered-models)** for limited-availability models and grants.                                                                                                                                                                          |
| Planning your rollout                                        | **[Your Anthropic account team](https://claude.com/blog/the-full-claude-desktop-experience-on-aws-google-cloud-and-microsoft-foundry)**                                                                                                                                                                                                                                                                                                                                      |

## Related resources

- **[Claude Desktop on 3P overview](https://claude.com/docs/third-party/claude-desktop/overview)**

- **[Feature comparison](https://claude.com/docs/third-party/claude-desktop/feature-matrix)**

- **[Import history from claude.ai](https://claude.com/docs/third-party/claude-desktop/import)**

- **[Installation and setup](https://claude.com/docs/third-party/claude-desktop/installation)**

- **[Deploy with Enterprise Admin Console](https://claude.com/docs/third-party/claude-desktop/admin-console)**

- **[Configuration reference](https://claude.com/docs/third-party/claude-desktop/configuration)**

- **[Enterprise deployment overview for Claude Code](https://code.claude.com/docs/en/third-party-integrations)**

- **[Export your organization's data](https://support.claude.com/en/articles/13346720-export-your-organization-s-data)**

- **[Switching to a different Identity Provider (IdP)](https://support.claude.com/en/articles/13443687-switching-to-a-different-identity-provider-idp)**

- **[Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program)**

- **[Covered Models](https://support.claude.com/en/articles/15425695-covered-models)**

- **[Migrate Claude Desktop from a cloud provider to Claude Enterprise](https://claude.com/docs/third-party/claude-desktop/move-to-claude-enterprise)**
---

SOURCE: https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps

# Restrict access to Claude Mobile apps

Owners, Primary Owners, and users in custom roles with Owner access can use the **Mobile app restriction** setting to choose whether members of their organization can use Claude Mobile apps and Claude in mobile browsers with their work account. This article explains the restriction options, how to apply them to your organization or to specific roles, and what users see when they're blocked.

Starting December 9, 2026, existing restrictions also cover Claude in mobile browsers. Admins don't need to do anything.

This setting is available on Team and Enterprise plans. Restricting by role is only available on Enterprise plans.

## Choose an option

The Mobile app restriction setting has three options. These options determine which Claude Mobile apps users can use with their work account, and whether they can use Claude in mobile browsers.

The default setting is **No restriction**, except for organizations that enable HIPAA for the first time starting December 2, 2026. Both block options also cover Claude in mobile browsers, which includes browsers on phones and tablets. The setting doesn't affect Claude Desktop or Claude in a computer's browser.

| **Setting option**    | **Claude for iOS** | **Claude for Android** | **Claude for Intune** | **Claude in mobile browsers** |
| --------------------- | ------------------ | ---------------------- | --------------------- | ----------------------------- |
| No restriction        | Works              | Works                  | Works                 | Works                         |
| Block unmanaged apps  | Blocked            | Blocked                | Works                 | Blocked                       |
| Block all mobile apps | Blocked            | Blocked                | Blocked               | Blocked                       |

Claude for Intune is available for iOS on Enterprise plans, and has to be set up first. Without it, **Block unmanaged apps** leaves users with no mobile app. With **Block unmanaged apps**, users can still sign in to Claude for Intune through their browser. Learn more about **[setting up Claude for Intune](https://support.claude.com/en/articles/17203415)**.

Claude Duet’s mobile apps are treated like Claude for iOS and Android, so both block options also block them.

## Restrict your whole organization

To restrict your whole organization:

1. Go to **Organization settings > Capabilities > Claude mobile apps**.

2. Select an option under **Mobile app restriction**.

3. If you're adding a restriction or making it stricter, confirm the change.

This applies to every user in your organization, including owners. A blocked owner can change the setting from a computer.

Allow up to 15 minutes for a change to take effect. Some things that are already open can continue longer. See **[Current limitations](#h_93f592a940)**.

## Restrict specific people on Enterprise plans

To use a custom role to restrict only some people:

1. Go to **Organization settings > Roles**, and create or open a custom role.

2. On the **Restrictions** tab, select an option. A new role starts with all the capabilities, connectors, and models your organization allows, and access adds up across custom roles, so before you save, turn off anything these people shouldn’t have.

3. Click "Save."

4. Assign the role to a group, and add people to that group.

5. On the **Members** page, set each person's role to **Custom**. They'll then have only the access their custom roles give. Learn more about **[managing custom roles](https://support.claude.com/en/articles/13930452)**.

If the organization setting and a user's custom roles differ, the most restrictive option applies. A role can add to your organization's restriction but can't loosen it, and one restricting role is enough to block someone. To block everyone except a few people, leave the organization at **No restriction**. Then assign a custom role with a restriction to a group that contains everyone else, and change each of those people's role to **Custom** on the **Members** page.

Anyone who can manage roles can remove a role's restriction, including one that applies to them. These changes are recorded in your audit logs and in the Compliance API.

## What blocked users see

When a blocked user opens your organization in a blocked Claude Mobile app, they see **Not available in this app** in place of the chat. In a mobile browser, they see **Not available in a mobile browser** in place of Claude. They can log out, or switch to another organization if they have one. Claude Duet may show different wording. Newer app versions may also hide your organization and later remove its saved copy from the phone, including unsent drafts. Nothing is deleted from the user's account.

Users stay signed in and can still use their personal account or other organizations. They aren't notified ahead of time, so tell them before you turn on a restriction.

Older app versions are blocked too, but may show a generic error and don't remove saved data. A phone that's offline keeps its copy.

## Current limitations

- Blocked apps may still show some notifications, such as those sent before the restriction, product updates from Anthropic (not in Claude Duet), and ones from users' other accounts or organizations. Mobile browsers may still show notifications, including short previews of Claude's responses.

- Voice calls that are already open continue until they end, for up to about an hour.

- Dictation and read aloud may occasionally work in blocked apps, including Claude Duet.

- Claude Code and Cowork screens that are already open can keep updating. Most stop within an hour, but on some older app versions an open Claude Code session has no time limit.

- With Block unmanaged apps, some web content inside Claude for iOS, such as artifacts, may still open.

- On older Claude for iOS versions, files and images already on screen may still open.

- Some mobile browsers can't be detected and aren't blocked. A few parts of Claude, such as Claude Design, still open in a mobile browser.

- A tab that's already open may keep showing what it has for a while.

- With Block unmanaged apps, links to Claude that open in a browser from Claude for Intune are blocked too.

- Computers that run Android are treated as mobile devices.

This setting is a policy control for official Claude apps and mobile browsers. It isn't designed to stop a modified app, a custom client, or a browser that hides what it is. For stronger controls, use it with SSO, **[IP allowlisting](https://support.claude.com/en/articles/13200993)** (public beta, Enterprise plans), and device management.

## HIPAA-ready organizations

Organizations that enable HIPAA for the first time starting December 2, 2026 begin with **Block all mobile apps**, which also covers mobile browsers that we can detect. Users' phone apps may hide your organization and later remove its saved copy.

Owners, Primary Owners, and users in custom roles with Owner access can change the **Mobile app restriction** setting. Changing this setting doesn't change which features your BAA covers. Learn more about **[HIPAA-ready Enterprise plans](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans)**.

Organizations that enabled HIPAA before December 2, 2026 start with **No restriction**. Applying the HIPAA configuration later doesn't change the setting.

## Audit logs and the Compliance API on Enterprise plans

Changes to the **Mobile app restriction** setting are recorded as these events in your audit logs and the Compliance API:

| **Change**           | **Audit log**                                                                                                                              | **Compliance API**                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Organization setting | `org_public_mobile_apps_enabled`, `org_public_mobile_apps_disabled`, `org_managed_mobile_apps_enabled`, `org_managed_mobile_apps_disabled` | `claude_organization_settings_updated`                       |
| Role restriction     | `org_role_permission_added`, `org_role_permission_removed`                                                                                 | `rbac_role_permission_added`, `rbac_role_permission_removed` |

In both places, the `action` field of the role events shows the restriction. **Block unmanaged apps** appears as `taint_public_mobile_apps_blocked`. **Block all mobile apps** appears as both that value and `taint_managed_mobile_apps_blocked`. Individual blocked attempts aren't logged.

## Frequently asked questions

### Can users still use Claude in their phone’s browser?

With **No restriction**, yes. Both block options also cover mobile browsers, though some can't be detected. Users can still use Claude in a computer's browser.
---

SOURCE: https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac

# Install and use Claude Duet for Mac

**[Claude Duet](https://claude.com/product/claude-duet)** for Mac gives Claude Duet its own window with the same account, chats, and tasks as on your phone and the web. This article explains how to install, sign in to, and update the app, and what it can use on your Mac.

[Download Claude Duet for Mac](https://downloads.claude.ai/claude-duet/mac/latest/Claude-Duet.dmg)

Claude Duet for Mac is available on Pro, Max, Ultra, and Team plans, and on Enterprise plans in the private beta.

## What you need

- A Mac with Apple silicon and macOS 26.5 or later

- A supported plan. On Team and Enterprise plans, Claude Duet must be on for your organization.

- A country where Claude Duet is available. Learn more about **[getting started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)**.

On other Macs, use Claude Duet at **[claude.ai/duet](https://claude.ai/duet)**.

## Install the app

To install Claude Duet for Mac:

1. Download **[Claude Duet for Mac](https://downloads.claude.ai/claude-duet/mac/latest/Claude-Duet.dmg)**.

2. Open the file you downloaded.

3. Drag Claude Duet to **Applications**.

4. Open Claude Duet from **Applications** and sign in.

If the app asks you to move it to **Applications**, it's running from the download and can't update itself there. To move it:

1. Click "Quit and show in Finder."

2. Drag the app to **Applications**. If your Mac asks for an administrator's password, drag it to your home folder instead.

3. Open the app again.

## Sign in

Sign in with Google, your email address, or your organization's single sign-on. macOS may ask to share your age range first. You must be 18 or older.

To sign in by email, click "Sign in" in the email we send. The page that opens shows a six-digit code. Type it into Claude Duet.

If you have trouble signing in:

- If Google blocks sign-in with your work account, sign in with your email instead.

- Sign in with Apple isn't available in the Mac app. If you made your account with Apple, use the email address shown in your Claude account settings.

- If your Mac uses Reduced Security on macOS 27 and you can't sign in, use **[claude.ai/duet](https://claude.ai/duet)**.

- If your organization requires a specific browser for single sign-on, sign-in may not finish in the app. Use **[claude.ai/duet](https://claude.ai/duet)** for now.

You buy plans and usage credits on the web, not in the app. The app opens claude.ai for you.

## Get updates

The app downloads updates by itself and usually installs them when you quit. To check now, choose **Claude Duet > Check for Updates**.

If your Mac account isn't an administrator and the app is in **Applications**:

1. Click "Install Update" when asked.

2. Enter an administrator's password.

3. Click "Install and Relaunch" if asked.

If you see **Can't update on this Mac**, follow the message in the alert. If your organization manages updates, ask your admin.

## Choose what the app can use

macOS asks you before the app sends notifications or uses your microphone, camera, photos, location, calendars, or reminders. Change these in **System Settings > Privacy & Security** and **System Settings > Notifications**.

To share a file, attach it, drop it in, or open it with the app.

To attach a picture of another app's window, click "+" and choose "Take Window Screenshot." The picture uploads when you pick the window, and Claude sees it when you send it.

**Show your status in the menu bar**, in **Settings > General**, is off by default. To use it, first turn on **Show Claude Duet in the menu bar**. When it's on, a short status like "In a call" appears only in your menu bar. To do this, the app checks:

- When you last typed, clicked, or scrolled

- The app in front

- Other apps' microphone use and calls

- Screen mirroring, screen lock, sleep, the screen saver, and user switching

- Connected displays, power, and time zone

## Use calls, Calendar, Reminders, apps, and folders

### Calls

Choose "Talk with Claude" or press Control-Command-T to start a voice call.

The call keeps listening while you use other apps, for up to an hour, and after you minimize or close the window or hide the app. The call ends sooner if nobody speaks. Claude may act on requests it hears without waiting for you to click "Send." On Enterprise plans and in some organizations, requests it hears while you're in other apps wait for "Send." Locking your Mac or putting it to sleep ends the call.

**Note:** What's said on a call, including by people nearby, can be saved in the chat, so let them know before you start.

### Calendar and Reminders

Calendar and Reminders are available on Pro, Max, and Ultra plans in the United States. Claude can read, add, change, and delete events and reminders on your Mac after you allow it.

Choose whether it asks first in **Settings > This Mac**. With **Always**, Claude still asks before deleting, changing more than five items at once, changing an event with invitees, or changing a whole repeating series. It can also ask when the chat isn't on screen, such as for a message from your phone.

### Apps and folders

Claude can see, click, and type in apps you allow. You approve each app, not each step, and Claude can see your whole screen when it has full control. This is in beta and off by default. On Team and Enterprise plans, an Owner must turn on computer use for your organization first. Then, to use it on your Mac, turn it on in **Settings > This Mac** and allow **Accessibility** and **Screen Recording** in **System Settings**.

Claude takes screenshots as it works, even if your Mac is locked, and saves them with your conversation. It can do anything the apps you allow can do, including changing or deleting files anywhere on your computer. What Claude sees on screen can contain instructions meant to mislead it. This is called prompt injection. Claude can make mistakes, no safeguards are perfect, and some actions can't be undone.

Claude can also search and read files in folders you add in **Settings > This Mac**, even while your Mac is locked. It's designed to ask first unless "Always allow" is on. Adding a folder doesn't let Claude change the files in it. You can add your home folder, except its Library and hidden files. You can't add system or source code folders. Files Claude uses are processed on Anthropic's servers, and what it finds stays with your conversation even if you remove the folder. On Team and Enterprise plans, your organization's computer use setting covers folders too.

To use apps and folders from your phone, turn on "Use this Mac from your other devices" in **Settings > This Mac** and allow computer use there. You can use one Mac at a time. It must be awake with Claude Duet open, and unlocked to use apps. To keep your Mac available, confirm it's you on the Mac every 18 hours. On Team and Enterprise plans, your organization must also have **Remote Control** (a Claude Code setting that's off by default) and **Computer access** turned on.

The first time you use your Mac from your phone, Claude asks to limit the chat to your trusted devices. This can't be undone. Sign in again if prompted. To keep using that chat, verify each device every 18 hours with your face, fingerprint, or passkey, or by signing in again. Some features, such as routines, work differently in that chat.

## What's not in the Mac app yet

You can't look up people in your Mac's contacts yet.

## Remove the app

To remove Claude Duet from your Mac:

1. Log out of each account.

2. Quit the app.

3. Move the app from **Applications** to the Trash.

Your chats stay in your Claude account.

## Manage the app for your organization

The Mac app follows your organization's Claude Duet setting. The **[Mobile app restriction](https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps)** setting doesn't apply to it.

Apps and folders follow your organization's **Computer use** setting for Claude Desktop, which is off by default. An Owner or Primary Owner can turn it on in **Organization settings > Capabilities > Claude Desktop > Computer use**. Members with a custom role also need the **Computer use** permission. If it's already on for Claude Desktop, it's on for Claude Duet too. Each member still chooses whether to use it.

Your **App access list** also applies to Claude Duet, except when a member shares their screen on a call. Computer use and folders aren't available to organizations with the HIPAA-ready configuration, zero data retention (ZDR) for Claude Code, customer-managed encryption keys (CMEK), a custom data retention period, or FERPA or K-12 settings. If you limit Claude Desktop's folders in Organization settings, folders aren't available in Claude Duet. If your organization blocks unattended use, computer use and folders aren't available.

On Enterprise plans, Claude Duet chats are available in the Compliance API, in beta. For computer use and folders, the API shows which tools Claude used, but not the screenshots or file text those tools returned. If Claude repeats any of it in a written reply, the API includes that reply. Some other content, such as Claude's side of voice calls, isn't included. Learn more about **[Claude Duet sessions in the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-sessions#claude-duet-sessions)**.

Don't rely on Cowork monitoring for a record of Claude Duet chats. Turning off Cowork or auto mode for your organization doesn't affect Claude Duet. Using hooks to restrict computer use or folders isn't supported. Rules for other tools, such as Read, don't apply to either feature.

Computer use and folders follow the computer use, folder, and organization limits in Claude Desktop's configuration profile, but not its tool policies. To apply other settings, deploy a second profile for the preference domain com.anthropic.aibo.macOS, with the same key names.

Learn more about **[enterprise configuration for Claude Desktop](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop)**.

You can use the following keys:

- `forceLoginOrgUUID`: Only users in the listed organizations can sign in.

- `disableMultiAccount`: true allows one account at a time and removes the others from the Mac.

- `disableAutoUpdates`: true turns automatic updates off. It also turns off **Check for Updates**, so deploy new versions yourself.

- `computerUseEnabled`: false turns computer use off. It doesn't turn off folders.

To block all Claude accounts, set `inferenceProvider` or `bootstrapUrl`, together with `deploymentMode` set to `3p` or `disableDeploymentModeChooser` set to `true`.

`bootstrapUrl` doesn't count when `bootstrapEnabled` is `false`, and `deploymentMode` set to `1p` lifts the block.

Values count only when the profile enforces them. Sign-in limits apply the next time the app opens. Claude Duet doesn't read Claude Desktop's other keys, such as its proxy settings.
---

SOURCE: https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop

# Use quick write in Claude Desktop

Quick write lets you hold a key, speak, and have your words typed at your cursor in almost any app. Two more keys ask Claude to write, edit, or answer right where you're working.

Quick write is in beta on the Free, Pro, Max, and Ultra plans. You need Claude Desktop 19.28495.0 or later on macOS 14 or later, Windows, or Linux with X11 (Wayland isn't supported).

## Set up quick write

To turn on quick write:

1. In Claude Desktop, go to **Settings > Desktop app** (or **Settings > System**, under **This computer**, in the older **Settings** layout).

2. Under **Quick write**, turn on **Dictate anywhere**.

3. Read the notice about what's sent, then click "Got it."

4. On macOS, allow **Accessibility** and **Microphone** access when asked.

While quick write is on, Claude checks which key you press, but doesn't keep what you type. To stop it, turn off **Dictate anywhere**.

## Use quick write

Click where you want text, hold a key, and let go when you're done.

- **Dictate:** Hold Right Command (macOS) or Right Ctrl (Windows and Linux) and speak. Your words are typed as you said them, or tidied up by Claude first if **Clean up dictation** is on. If there's nowhere to type, they're copied to your clipboard.

- **Write for me:** Tell Claude what you need, and it drafts or edits for you.

- **Speak:** Hold Right Command + Right Option (macOS) or Right Ctrl + Right Shift (Windows and Linux), then say what you want, such as "reply that Thursday works."

- **Type:** Hold Right Option (macOS) or Right Alt (Windows and Linux), then type your request.

To cancel, press Esc. If Claude is cleaning up your dictation, Esc types your words as you said them. Dictation stops by itself after two minutes.

Select text first to have Claude change it or answer a question about it. Replacements are plain text, so links, bold, and other formatting in the selection are lost.

Short new text is usually typed right away. Otherwise, you'll see a preview or an answer card.

Requests and cleaned-up dictations don't appear in chat history, but they count toward your usage limits. Claude can make mistakes, and text on your screen can steer it, so check the result. You're responsible for following the terms of the apps you use.

## Change your settings

Change or turn off keys in **Settings > Desktop app**, under **Quick write**. There you can also turn **Clean up dictation** on or off, add **Words to recognize**, pick a model, and list apps Claude should never type into.

## Your data

### What's sent

When you hold the key to dictate or speak to Claude, up to 30 of your Words to recognize are sent right away. Audio, including people speaking nearby, is sent after 0.7 seconds. With **Clean up dictation** on, your dictated words, your Words to recognize, and the kind of app are also sent to Claude.

A request to Claude includes:

- Your request

- Selected text, or the last text quick write inserted

- Anything you pasted into the typing field

- Window text you allowed

- Your Words to recognize

- Your account instructions

- The kind of app

- Your model choice

### What's kept

Audio isn't stored. Dictated text isn't either, unless Claude cleans it up or you then ask Claude to work on it. You can find and delete saved dictations in **Settings > Privacy**.

Your quick write list keeps each request or cleaned-up dictation, its source text, the response, date, kind of app, and kind of result until you delete it. It doesn't keep clipboard content, images, or window text.

We also keep a record of the full request or cleaned-up dictation, including anything you pasted and window text you allowed, for a limited time, even if you delete it from your list. Canceled requests may still be saved. Requests flagged by our safety systems can be kept longer, even if you delete them. Learn more about **[how long we store your data](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**.

### Model training

Quick write requests and dictation aren't used to train our models, whatever your **Help improve our AI models** setting is, unless they're flagged for safety review. Content flagged for safety review is handled as described in the **[Privacy Center](https://privacy.claude.com/)**.

### Usage information

Claude Desktop records the outcome, key, kind of app, hold time, and character count, but never the app's name or what was said, selected, or written.

To see or delete requests in your list:

1. Navigate to **Settings > Privacy.**

2. Go to **Your data > Quick write > Manage**.

To get a copy of your quick write requests:

1. Navigate to **Settings > Privacy**.

2. Select "Export data."

Your export includes each request and cleaned-up dictation in your quick write list, with its source text, the response, date, kind of app, and kind of result. It doesn't include which model answered, clipboard content, window text, your Words to recognize, or your account instructions.

Your quick write settings, saved answers about reading windows, and Words to recognize are saved on your computer. They're shared by Claude accounts in the same computer user profile.

## Frequently asked questions

### Where doesn't quick write work?

It won't type into terminals, password managers, secure fields, apps on your never-type list, or anything that isn't a text field. In code editors, it offers a Copy button for text with more than one line.

In Claude Desktop, it doesn't work in previews or embedded pages, and only dictation works in artifacts and incognito chats.

In Google Docs, paste the text you want changed into the typing field.

### Can Claude see my screen?

Quick write doesn't take screenshots. With nothing selected, Claude may ask to read the window's text, and only does so if you say yes. "Always" covers every window of that app, or every page on that site. Window text can include other people's messages.

You can change your answers, or choose "Never," in settings.

Quick write is designed not to read password fields, clipboard entries a password manager marked hidden, or private windows in browsers it recognizes. On macOS and Windows, it never reads claude.ai or claude.com pages in your browser. Text you select there is still sent with your request.

### Why does nothing happen when I hold a key?

Hold a little longer without pressing other keys. Check that **Dictate anywhere** is on, the key isn't set to **Off**, Claude has microphone access, and you're online.

If you don't see Quick write in Settings, check your plan, update Claude Desktop, or ask whether your computer is managed. Learn more about **[controlling quick write on managed computers](https://support.claude.com/en/articles/12622667-enterprise-configuration-for-claude-desktop#h_4097e36d61)**.

### How is quick write different from quick entry?

Quick entry starts a chat with Claude from anywhere on your Mac. Quick write types at your cursor in the app you're using and doesn't start a chat. Learn more about **[using quick entry with Claude Desktop on Mac](https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac)**.
---

SOURCE: https://support.claude.com/en/articles/18999073-make-your-own-home-screen-widgets-with-claude-for-android

# Make your own home screen widgets with Claude for Android

You can ask Claude to make a widget in a chat, then add it to the home screen of your Android phone or tablet. This article explains how to make, change, and delete a widget, what it can access, and where its data is saved.

Widgets are in beta on the Pro, Max, and Ultra plans.

These widgets are separate from the Claude widget that starts a new chat. Learn more about **[using the Claude widget on Android](https://support.claude.com/en/articles/10534883-use-the-claude-widget-on-android)**.

## Before you begin

- You need the latest version of the Claude app on Android 12 or later, and Android System WebView 140 or later.

- Claude makes the best widgets with the newest Opus or Sonnet model.

## Make a widget

Ask Claude for a widget in a chat. For example, "Make me a home screen widget that tracks my water." You can also start from a template in **Settings > Widgets** in the Claude app.

You can't make a widget in an incognito chat.

## Add a widget to your home screen

### Add it from the chat

1. On the widget's card in the chat, tap "Allow" if it asks.

2. Pick a size.

3. Tap "Add to home screen."

4. Confirm when your home screen asks.

### Add it from your home screen

1. Touch and hold your home screen, then tap "Widgets."

2. Find **Claude**, then add **Widget** in the size you want.

3. Choose your widget from the list.

Widgets work in your default home app, and aren't made for the lock screen.

### Change the size

Touch and hold the widget, then drag its edges. Widget text grows with your font size where it has room. If the text is too small, ask Claude for larger text, or use a larger size.

### Open the widget's page

To open the widget's page, tap the widget outside its buttons, or tap it in Artifacts.

## Change or fix a widget

To change or fix a widget, ask Claude in the chat where you made it, or use the **Tell Claude what to change** box on the widget's page. If a widget can't load or a new version can't be installed, you may see "Fix with Claude."

Changes to widgets usually install by themselves. If the widget shows "Update," the old version runs until you update it. You'll see the option to update your widget when:

- It has a scheduled task

- You asked for the change on another device, and the widget uses a connected app or Claude, or sends your text to a website

If a new version needs more access, it asks before updating.

## Sharing

You can't share a widget. Another person can ask Claude for their own.

## What a widget can access

### Allow access

A widget that uses a connected app (a connector), Claude, or an outside website waits until you tap "Allow" in the Claude app. After that, it can use them even while the app is closed. Each widget can use one connected app, and a scheduled task can combine content from more.

A widget that gets an app's content from a scheduled task doesn't ask. A scheduled task can use most apps you've connected to Claude, including ones you connect later.

To stop new content, delete the task. Deleting a widget removes its content from the widget, but copies may still be in other places, for example, the chat where you made the widget.

For some sites that ask for a credit, the widget's page names the source of the data. You're responsible for following the terms of the services your widget uses, including any limits on automated access.

- **Changes:** A widget normally changes things in a connected app only after you tap it. To delete or take a similar action, it usually shows "Tap again," and a second tap runs it. In some cases, the app shows the details and asks first, for example before it sends an email or a message, or when the widget also uses Claude.

- **Safety checks:** Claude can check what a widget sends out, including between your taps. These checks count toward your usage limits.

- **Links:** The app usually shows the address and asks before it opens a link. A link to a site you allowed can open right away.

- **Your home screen app:** This app shows the widget, so it can read what the widget shows and press its buttons.

## Take back access

To take back access to Claude or a connected app:

1. Open the widget's page.

2. Tap the menu at the top, then tap "Permissions."

3. Turn off the switch.

The widget pauses until you tap "Allow" again. If it uses a connected app or a scheduled task's data, the Claude app asks first, because the widget's saved data is deleted.

You can also delete the widget, or disconnect its app in **Settings**. A widget that uses the app then loses its saved data. So does a widget whose scheduled task was set up to read that app, but the task keeps running. Data that a task took from your other connected apps can stay until you delete the widget. To take back a website's access, delete the widget.

## Type or share text

Some widgets take text, up to 500 characters at a time. You can type it in a sheet that the Claude app shows, or choose "Send to widget" in another app's share or text menu. What you type or share can go to Claude, a connected app, or a site you allowed, and the sheet says where. Be mindful of the content you enter, and avoid sharing sensitive information like passwords or verification codes.

## Apps and sites a widget can't use

A widget can't use:

- Most apps for finance, health, or fitness. This kind of information can still reach a widget through a connector you add yourself, a website, an email, or text that you type or share

- Some other connectors that the directory lists under finance or health

- Claude Docs (Google Sheets works), Claude Data, and the connector that starts Claude Code sessions

- Sites that need a key

- Your location. Tell Claude the city instead

A timer or reminder on a widget doesn't ring or send a notification.

## How often a widget updates

A widget usually loads new data every 15 to 60 minutes, even while the screen is off. It loads less often when the phone isn't being used. With Battery Saver on, it updates only when you tap a button on it or open Claude.

Open the Claude app while you're online at least once a week. Otherwise, the widget can stop getting new content from connected apps, Claude, or a scheduled task, and say "Update in Claude." A scheduled task may keep running until you delete it.

## Usage and limits

Making or changing a widget counts toward your plan's usage limits. So does each answer a widget gets from Claude. Each widget can ask Claude 30 times a day on each device. After that, it says "Daily limit reached."

Past your plan's limit, new widgets, changes, answers, task runs, and safety checks use your usage credits if they're on, even while the app is closed. If you turned on auto-reload, it can buy more credits. To stop this, open the widget's page in the Claude app and delete the widget, or turn off usage credits. Deleting the widget usually stops its scheduled task too. If it doesn't, delete the task under **Scheduled**. Learn more about **[managing usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)**.

Without credits, a widget that asks Claude says "Usage limit reached," and that can stay for 30 minutes or more after you add credits.

## Widgets with a scheduled task

For content such as a morning digest, Claude sets up a scheduled task in the chat, and each run counts toward your usage limits. Claude is told not to send email or messages from a widget's task. It can save a Gmail draft, or show the text on the widget.

The task may keep running if you remove the widget from the home screen, sign out, or uninstall the app. To stop it, delete the task under **Scheduled**. Deleting the widget in the app usually does that too. Learn more about **[scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)**.

## Your widget's data

Counts, lists, and other things you enter are saved on the device where you entered them. They don't sync to another device, and they aren't in your backups. A widget can send them to a site you allowed, a connected app, or Claude.

You lose them when you:

- Sign out of Claude, or your session ends (for example, it expires or you use **Log out of all devices**)

- Uninstall Claude, or clear its storage

- Move to a new phone

- Switch to another account or organization, if the widget uses a connected app or a scheduled task

- Delete the widget or its artifact

- Disconnect or turn off an app the widget uses

- Take back the widget's access under **Permissions**, if it uses a connected app or a scheduled task's data

- Ask Claude to change which services or actions the widget uses

If you get signed out and sign back in to the same account within 30 days, your widgets usually come back by themselves, without what you entered. Otherwise, open each widget in Artifacts, tap "Allow" if it asks, and choose it again on your home screen.

### Sensitive information

Claude is told not to show passwords or bank, card, or government ID numbers in a widget. Text from a connected app can still show one.

## If a widget shows a notice

- **"Couldn't update":** Tap it. If it stays, open the widget's page and tap "Fix with Claude" or "Ask Claude" if one shows.

- **"Couldn't load widget":** Tap it, or ask Claude to fix it.

- **"Update the Claude app" or "Update Android System WebView":** Update it in Google Play.

- **"This widget isn't available for this account":** Your plan doesn't include widgets. If the widget has a scheduled task, delete the task under **Scheduled**.

## Report a widget

Open the widget's page, tap the menu at the top, then tap "Report content."

## Remove or delete a widget

To remove a widget, drag it to **Remove** on your home screen. This doesn't delete the widget and may not stop its scheduled task.

To delete a widget, open its page, tap the menu at the top, then tap "Delete widget." This also deletes its artifact, its copies on your other devices, and usually its scheduled task with the past runs and their chats. It can't be undone. If you delete the artifact somewhere else, delete its task under **Scheduled** too.

Requests the widget already sent to Claude, including safety checks, are kept according to our data retention practices, even after you delete it. Learn more in **[How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**
---

SOURCE: https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios

# Make your own Home Screen widgets with Claude for iOS

You can ask Claude to make a widget in a chat, then add it to the Home Screen on your iPhone or iPad. This article explains how to make, change, and delete a widget, what it can access, and where its data is saved.

Widgets are in beta on the Pro, Max, and Ultra plans.

These widgets are separate from the Claude widget that starts a new chat, dictation, or a photo. Learn more about **[using the Claude widget on iOS](https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios)**.

## Before you begin

- You need the latest version of the Claude app on an iPhone or iPad with iOS 26.4 or iPadOS 26.4 or later. On older versions, Widgets isn't in the Add Widget list.

- The extra large size needs an iPad, or an iPhone with iOS 27. For an older widget, ask Claude to add the iPad size.

- Claude makes the best widgets with the newest Opus or Sonnet model.

## Make a widget

Ask Claude for a widget in a chat. For example, "Make me a water tracker widget." You can also start from a template in **Settings > Widgets** in the Claude app.

You can't make a widget in an incognito chat.

## Add a widget to your Home Screen

On iPhone or iPad:

1. Open the Claude app once so your device gets the widget.

2. Touch and hold the Home Screen, then tap "Edit."

3. Tap "Add Widget."

4. Choose Claude, then swipe to **Widgets** in the size you want.

5. Tap "Add Widget." A sheet opens.

6. Tap "Choose," then tap your widget.

7. Tap outside the sheet to close it.

A small widget can also show in StandBy, CarPlay, and on an iPad Lock Screen.

### Show another widget

Touch and hold the widget, tap "Edit Widget," and choose another.

### Change the size

Touch and hold the widget, then tap a size.

If your device's text size is above the default, widget text gets larger where it has room. At accessibility text sizes, a large widget shows less content in larger text.

### If you can't find or use Widgets

- **Claude isn't in the Add Widget list:** iOS hides the widgets of apps that require Face ID or Touch ID. Touch and hold the Claude icon, then tap "Don't Require Face ID."

- **Claude is in the Add Widget list, but Widgets isn't:** Update to iOS 26.4 or iPadOS 26.4 or later, and update the Claude app.

- **You see "This widget isn't available for this account":** Your plan doesn't include widgets.

## Add a widget to your Lock Screen

To add a widget to your Lock Screen:

1. Touch and hold the Lock Screen.

2. Tap "Customize."

3. Tap the area above or below the clock.

4. Choose "Claude."

5. Add "Widgets."

Tap the widget you just added to choose which one it shows.

## Use a widget from Control Center

A control runs your widget's main action, such as logging a glass of water. To add one:

1. Open Control Center.

2. Tap "+."

3. Tap "Add a Control."

4. Under Claude, choose "Widget action."

5. Choose your widget.

You can also use this control as a Lock Screen button or with the Action button.

Not every widget has a Lock Screen version or a control. If yours doesn't, ask Claude to add one.

## Change or fix a widget

To change or fix a widget, ask Claude in the chat where you made the widget. For example, "Set the goal to 10." You can also open the widget in Artifacts and type the change in the box at the bottom. This starts a new chat. If the widget fails to load, you may see "Fix with Claude." If colors are hard to tell apart, ask Claude to add words or symbols.

A new version usually installs by itself. If it needs more access, or changes a widget that gets its content from a scheduled task or a chat, the widget shows "Update." Tap it, then tap "Allow" or "Update" in the Claude app.

## Sharing

You can't share a widget, in the app or on the web. If you copy its link, the link opens only for you. Another person can ask Claude for their own widget.

## What a widget can access

### Allow access

A widget that uses a connected app (a connector), your location, Claude, or an outside website waits until you tap "Allow" in the Claude app. After that, it can use them even while the app is closed. Each widget can use one connected app, and a scheduled task can combine content from more. You're responsible for following the terms of the services your widget uses, including any limits on automated access.

A widget that gets an app's content from a scheduled task or a chat doesn't ask. A scheduled task can use most apps you've connected to Claude, including ones you connect later.

To stop new content, delete the task. Deleting a widget removes its content from the widget, but copies may still be in other places, for example, the chat where you made the widget.

If the sheet where you tap "Allow" says "Can read and make changes," tapping a button in the widget can change things in the connected app, such as archiving an email. For some sites that ask for a credit, the widget's page names the source of the data.

Claude can check a widget's actions for safety. These checks count toward your usage limits.

### Take back access

- **For a connected app or Claude:** Open the widget in Artifacts, tap "···," then "Permissions," and turn off the switch. For a connected app, tap "Pause widget and delete data." On the web, open the menu on its title, then "Details," then "Permissions." The widget stops at once on the device you use, and on others the next time it tries to use the app or Claude, or when you open the Claude app. It then says "Update in Claude." If you take back access to a connected app, the widget also loses its saved data.

- **For websites or your location:** Delete the widget. Turning off location for Claude in your iOS Settings stops new location readings.

### If you disconnect an app

If you disconnect an app or turn off its connector, a widget that uses the app or connector loses its saved data. A widget that gets the app's content from a scheduled task loses its data if Claude also listed that app in the widget. The task keeps running, and its last content comes back when you connect again and open the Claude app.

### Apps and sites a widget can't use

A widget can't use:

- Claude Docs, including documents and sheets (Google Sheets works)

- Claude Data

- Most apps for finance, health, or fitness, such as QuickBooks, TurboTax, Credit Karma, Stripe, and Strava. This kind of information can still reach a widget through a connector you add yourself, a website, or an email.

- Some other connectors that the directory lists under finance or health

- Connectors that start Claude Code sessions

A widget that needs one of these apps says so, for example, "Can't use Stripe."

Some widgets can't use sites that need a key.

If the card says it "Can't reach" a connector you added yourself, give it a short, plain name and try again.

### Use your location

Add the widget like any other, then tap "Allow." iOS asks for location access once for Claude widgets. The request may appear on a widget that doesn't use your location. If the Claude app has no location access yet, iOS asks for that too.

If the widget shows "Tap to use location," "Turn on location," or "Allow location for widgets," tap it. A widget that uses your location can send it to Claude and to the sites you allowed, even while the app is closed. By default, the location is rounded to about one kilometer.

To give a widget your exact location, turn on **Exact location** on its page. To update a widget as you move, turn on **Update when you move**. iOS then asks to always allow location. Turning it on applies only to that widget (or to all your location widgets in app versions before 1.261218), and will allow the widget to access your location in the background. You can change this permission at any time in iOS Settings.

## How often a widget updates

iOS decides when a widget loads new data. For a widget you look at often, expect new data every 15 to 60 minutes. This may take longer at certain times of day, for example at night.

Open the Claude app at least once a week if the widget uses a connected app, Claude, or your location, or gets its content from a scheduled task or a chat. After about seven days without the app, the widget can stop getting new content and say "Update in Claude." It stops reading your location after seven days. A scheduled task may keep running until you delete it.

## Usage and limits

Making or changing a widget counts toward your plan's usage limits. So does each answer a widget gets from Claude. Each widget can ask Claude 30 times a day on each device. After that, it can say "Daily limit reached."

Past your plan's limit, new widgets, changes, answers, and safety checks use your usage credits if they're on, even while the app is closed. If you turned on auto-reload, it can buy more credits. To stop this, delete the widget and check **Scheduled** for its task, or turn off usage credits in **Settings > Usage**. Without credits, a widget that asks Claude says "Usage limit reached." Learn more about **[managing usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)**.

## Widgets with a scheduled task

For content such as a morning digest, Claude sets up a scheduled task. Each run counts toward your usage limits, and past them it uses usage credits if you have them on.

The task may keep running if you remove the widget from the Home Screen, sign out, or delete the app. To stop it, ask Claude, delete the task under **Scheduled**, or delete the widget. Deleting the widget doesn't stop a task in a project or a task you made yourself. Learn more about **[scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)**.

## Report a widget

Open the widget in Artifacts, or tap it on the Home Screen outside its buttons. Then tap "···" and "Report content."

## If you change to a plan without widgets

The next time you open the Claude app, the widget says "This widget isn't available for this account." If your new plan has no scheduled tasks, the widget's task is saved but won't run. If it has them, delete the task under **Scheduled**.

## Your widget's data

Counts, streaks, lists, and other things you enter are saved on the device where you entered them. They don't sync to another device, and they aren't in your device's backups. A widget can send them to a site you allowed, a connected app, or Claude.

You lose them when you:

- Sign out of Claude, or your session ends (for example, it expires or you use **Log out of all devices**)

- Switch to another account or organization, if the widget uses a connected app or your location, or gets its content from a scheduled task or a chat (other widgets keep them until you switch back)

- Delete the Claude app

- Move to a new device

- Delete the widget or its artifact

- Disconnect or turn off an app the widget uses

- Disconnect or turn off an app the widget's scheduled task uses, if Claude listed that app in the widget

- Take back the widget's access to an app

- Ask Claude for a change that adds a site or more access, or that removes a connected app, your location, Claude, or content from a scheduled task or a chat

After you sign in again, reinstall the app, or move to a new device, your widgets come back when you open the Claude app. What you entered is gone. You may need to add the widgets to the Home Screen and tap "Allow" again.

### Hide private values on a locked device

Claude tries to mark values such as money, health, and messages as private, and it can miss some. iOS hides them only if you turn off **Lock Screen Widgets** in **Settings > Face ID & Passcode**.

Claude is told not to show passwords or bank, card, or government ID numbers in a widget. Text from a connected app can still show one.

## Remove or delete a widget

To remove a widget from your Home Screen, touch and hold it, tap "Remove Widget," then tap "Remove." This doesn't delete the widget and may not stop its scheduled task.

To delete a widget:

1. Open the widget in Artifacts.

2. Tap the three-dot menu "···."

3. Tap "Delete."

If the alert names a scheduled task, that task and its past runs are deleted too. Chats from those runs can be deleted too. If you delete the artifact somewhere else, delete its task under Scheduled too.

Requests that the widget already sent to Claude, including safety checks, are kept according to our data retention practices, even after you delete it. Learn more in **[How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)**
---

SOURCE: https://support.claude.com/en/articles/9266462-install-claude-for-ios

# Install Claude for iOS

## How do I install the Claude for iOS app?

You can install the Claude app onto your iOS device by navigating to the App Store and searching for “Claude by Anthropic”, or by navigating directly to our **[App Store listing](https://apps.apple.com/us/app/claude/id6473753684)**. Click on “Get” from the app listing to prompt your download.

## Which Claude app should I install?

Anthropic has two Claude apps on the App Store:

- **[Claude by Anthropic](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)** is the standard Claude app.

- **[Claude for Intune](https://apps.apple.com/us/app/claude-intune/id6812855318)** is a managed version of Claude for iOS for Enterprise plans that use Microsoft Intune.

If your organization hasn't asked you to use Claude for Intune, install Claude by Anthropic.

**Note:** If your organization uses Microsoft Intune, it may require you to use Claude for Intune instead of the standard Claude app. Check with your IT team before you install. Admins can learn more in **[Set up Claude for Intune](https://support.claude.com/en/articles/17203415)**.

## Why can’t I find Claude for iOS in the App Store?

If you’re unable to locate Claude for iOS or Claude for Intune in your App Store, you may be located in an **[unsupported region](https://support.claude.com/en/articles/8461763-where-can-i-access-claude)**, using an unsupported device, or using an unsupported version of iOS.

If your organization requires Claude for Intune and you can't find it, contact your IT administrator.

## What versions of iOS are supported?

We currently support iOS version 18.0 and above, and iPadOS 18.0 and above. This applies to both the standard Claude app and Claude for Intune.

## How do I uninstall the Claude for iOS app?

To uninstall the Claude for iOS from your device, hold down on the app from your home screen until you see the menu options. Click on “Remove App.” From the next series of options, select “Delete App.”

Note that if you have an active paid Claude subscription and would like to uninstall the app, your subscription will not be automatically canceled. To cancel your subscription follow the instructions here: **[Cancel your Pro, Max, or Ultra subscription](https://support.claude.com/en/articles/8325617)**.
---

SOURCE: https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios

# How do I sign up for Claude Pro on the Claude app for iOS?

To sign up for Claude Pro on Claude for iOS:

1. Open the app, then open the side menu.

2. Tap the gear (or your initials or photo) at the bottom left.

3. In Settings, tap “Upgrade” on the “Get more Claude” card.

4. Tap “Get Pro plan.”

5. Follow the payment instructions to complete your in-app purchase.
---

SOURCE: https://support.claude.com/en/articles/9612887-install-claude-for-android

# Install Claude for Android

## Install the Claude for Android app

You can install the Claude app onto your device by navigating to the Play Store and searching for "Claude by Anthropic," or by navigating directly to our **[Play Store listing](https://play.google.com/store/apps/details?id=com.anthropic.claude)**. Click on “Install” from the app listing to prompt your download.

## Why can’t I find Claude for Android in the Play Store?

If you’re unable to locate Claude for Android in your Play Store, you may be located in an **[unsupported region](https://support.claude.com/en/articles/8461763)**, using an unsupported device, or using an unsupported version of Android.

## What versions of Android are supported?

We currently support Android 8.0 Oreo and above.

## Uninstall the Claude for Android app

To uninstall the Claude app from your Android device, hold down on the app from your screen until you see the menu options. Click on "App Info." From the next series of options, select "Uninstall."

Note that if you have an active paid subscription and would like to uninstall the app, your subscription will not be automatically canceled. To cancel your subscription, follow the instructions here: **[Cancel your Pro, Max, or Ultra subscription on Claude for Android](https://support.claude.com/en/articles/8325617-cancel-your-pro-or-max-subscription#h_916bc20742)**.
---

SOURCE: https://support.claude.com/en/articles/9612892-how-do-i-sign-up-for-claude-pro-on-claude-for-android

# How do I sign up for Claude Pro on Claude for Android?

To sign up for Claude Pro on Claude for Android:

1. Open the app, then open the side menu.

2. Tap the gear (or your initials or photo) at the bottom.

3. In Settings, tap “Upgrade” on the “Want more Claude?” card, then tap “Pro.” If you see a “Claude Pro” card instead, tap the button on it that starts with “Get Pro plan” and go to step 5.

4. Choose monthly or annual billing, then tap “Get Pro plan.”

5. Follow the payment instructions to complete your in-app purchase.