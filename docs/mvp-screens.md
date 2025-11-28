1. ONBOARDING FLOW
1.1 Onboarding – Welcome Screen

Prompt:
“Design a bold, high-urgency onboarding welcome screen for a wake-up enforcement app. Dark background, high-contrast colors (black/red/yellow). Strong typography saying: ‘Wake Up on Time. Every Time.’ Add a short subtitle explaining: ‘Complete tasks to stop your alarm.’ Include primary CTA button ‘Get Started’, secondary ‘Learn More’. Minimal illustrations, motivational but slightly intimidating tone.”

1.2 Onboarding – Permissions

Prompt:
“Design the onboarding permissions screen asking the user to enable notifications. Use strong urgency messaging: ‘To wake you up reliably, we need permission.’ High-contrast visuals, toggle UI, large CTA ‘Enable Notifications’. Dark theme with bold color accents. Include secondary ‘Maybe Later’ link. Show sample notification preview.”

Variants:

With permission modal opened

After permission is granted

Permission denied error banner

1.3 Onboarding – Goals Setup

Prompt:
“Design an onboarding goals screen where the user chooses why they want to wake up on time. Options: ‘Stop Snoozing’, ‘Wake Up Earlier’, ‘Build Consistency’, ‘Improve Productivity’. Use icon-based cards the user can select. Bold typography, dark background, high-energy red/yellow accent. CTA ‘Continue’.”

Variants:

One card selected

Multiple selected

Disabled ‘Continue’ until user selects at least one

2. ALARM SCHEDULER
2.1 Alarm List Screen

Prompt:
“Design the alarm list screen in a dark, high-contrast UI. Show all alarms as large toggle cards with time, label, recurrence, and task type. Include a floating action button ‘+’ to add a new alarm. Minimal but strict design aesthetic. Slightly intimidating tone. Bold typography.”

Variants:

Empty state (no alarms)

With many alarms

One alarm enabled + others disabled

2.2 Create Alarm – Time Picker

Prompt:
“Design the Create Alarm screen with a wheel-style or digital time picker. Dark background, high-urgency accent colors. Sections: Time, Repeat, Task Type, Sound. Primary CTA ‘Continue’. Large font for time selection.”

Variants:

12-hour format

24-hour format

Time selected vs. default

2.3 Create Alarm – Repeat Options

Prompt:
“Design the repeat selection screen for an alarm. Show weekday pills (Mon–Sun), toggle style. Dark mode with red/yellow highlights. CTA ‘Next’. Include optional info text: ‘Select the days this alarm should ring.’”

Variants:

Single day selected

All weekdays selected

Every day selected

2.4 Create Alarm – Task Selector

Prompt:
“Design the task selector screen where the user chooses the enforcement task required to dismiss the alarm. Present tasks as large cards with icons: Math, Puzzle, Shake to Wake, Word Scramble. Bold, motivating, intimidating aesthetic. Include difficulty dropdown. CTA ‘Save Alarm’.”

Variants:

Task detail modal opened

Difficulty options expanded

No task selected - disabled CTA

3. TASK MODULES (MVP)
3.1 Math Challenge Task

Prompt:
“Design a math challenge screen for waking up. Large question in center (‘12 × 7 = ?’). Numeric keypad at bottom. Countdown timer at top. High-urgency red/black theme. No close button. Alarm still visually active until solved.”

Variants:

Incorrect answer error

Completed successfully

Hard mode multi-step question

3.2 Puzzle Task (Slider or Pattern)

Prompt:
“Design a simple tile slider puzzle task required to dismiss an alarm. 3×3 grid. Bold outlines. Timer at top. Dark background with glowing red accents. Emphasis on urgency and focus. Buttons disabled until puzzle solved.”

Variants:

Almost solved state

With tutorial overlay

Task failed (timer expired)

3.3 Shake Task / Movement Tracking

Prompt:
“Design a shake-to-wake task screen. Large visual indicator of shake intensity (motion bars or circular progress). Step count or shake count. Timer at top. Vibrating alarm aesthetic with bold colors.”

Variants:

Progress 0%

Progress 50%

Completed 100% with success badge

4. WAKE-UP / ALARM RINGING SCREEN
Alarm Active – Core Screen

Prompt:
“Design the full-screen wake-up alarm interface. Maximum urgency: dark background, huge red typography showing current time, flashing elements, vibrating visual cues. Sound waves or pulsing circles. CTA disabled until task completed. Include small text: ‘Complete the task to stop the alarm.’”

Variants:

With math task overlay

With puzzle task overlay

With shake task overlay

Task completed – success animation

Dark mode only

5. ANALYTICS / STREAKS
5.1 Analytics Dashboard

Prompt:
“Design the analytics dashboard showing wake-up streaks and performance. Clean, minimal but bold. Elements: progress ring for streak, line graph of wake times, monthly calendar heatmap. Dark theme with motivating red/yellow accents.”

Variants:

Empty state (no data yet)

7-day streak active

Streak broken warning style

5.2 Streak Badge Detail

Prompt:
“Design a streak detail modal showing: current streak, longest streak, average wake-up time, alarms completed vs. failed. Motivational messaging like ‘You’re on fire!’ Dark UI, bold typography.”

Variants:

Success highlight

Broken streak sadness (but no guilt-trip)

6. SETTINGS PAGE
Settings Home

Prompt:
“Design the settings screen with a dark minimalist layout. Sections: Account, Alarm Behavior, Task Difficulty, Sounds, Privacy, Subscription. Use simple list items and toggles. Bold typography but lightweight visual noise.”

Variants:

Premium-locked items

Sound selector modal opened

Difficulty slider expanded

7. PREMIUM UPSELL
Premium Upsell Page

Prompt:
“Design an upgrade-to-premium screen with a bold and motivational tone. Dark theme with gold/red accents. Show premium benefits in cards: advanced tasks, unlimited alarms, detailed analytics, custom sounds, cloud sync. Large CTA ‘Upgrade Now’. Include pricing options: Monthly, Yearly (highlight yearly).”

Variants:

Monthly selected

Yearly selected (recommended badge)

Collapsed vs. expanded benefits list

8. ERRORS, STATES, & MICROSCREENS
8.1 Alarm Saved Confirmation

Prompt:
“Design a small confirmation modal: ‘Alarm Saved!’ with green checkmark, dark theme, subtle success glow. Auto-dismiss styling.”

8.2 Missing Permissions

Prompt:
“Design an alert screen telling user they must enable camera or motion permissions for chosen task. High-contrast, bold messaging. CTA ‘Open Settings’.”

8.3 Task Failed / Try Again

Prompt:
“Design a strict failure screen if the user tries to bypass a task. Use urgent red visuals. Messaging: ‘Task not completed. Try again.’ Show timer or restart button.”