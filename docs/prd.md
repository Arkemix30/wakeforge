# 📘 Product Requirements Document (PRD)  
## **Product Name (Working Title):** WakeForge  
## **Version:** 1.0  
## **Owner:** You  
## **Last Updated:** Today  

---

# 1. Product Overview

## 1.1 Purpose
WakeForge is a mobile app that helps chronic snoozers, students, shift workers, and productivity-driven users reliably wake up by requiring them to complete cognitively or physically engaging tasks before the alarm can be dismissed. This solves the problem of oversleeping and poor self-discipline using task-based enforcement, urgency-driven UI, and gamified streak-building.

## 1.2 Target Users
- Chronic snoozers  
- Students with early classes  
- Shift workers  
- Productivity-focused individuals  
- Anyone who struggles with consistent wake-up habits  

## 1.3 Value Proposition
**“Wake up on time—every time—by making your brain or body work before dismissing your alarm.”**

Key differentiators:  
- Multiple enforced tasks  
- Anti-cheating design  
- High-urgency alarm screen  
- Gamified streaks  
- Custom task difficulty  

---

# 2. Goals & Success Metrics

## 2.1 Goals
- Reduce snoozing & oversleeping  
- Improve morning consistency  
- Help users build wake-up habits  
- Provide actionable feedback through analytics  
- Convert users to premium unlocks  

## 2.2 Success Metrics (KPIs)
- Alarm completion rate  
- Average streak length  
- Daily/Weekly active users  
- Premium conversion rate  
- D7/D30 retention  

---

# 3. User Personas

### Persona A – Chronic Snoozer  
Needs forced tasks to resist snoozing.

### Persona B – Student  
Needs reliability for classes/exams.

### Persona C – Shift Worker  
Needs flexible scheduling.

### Persona D – Productivity Enthusiast  
Attracted by streaks, analytics, and gamification.

---

# 4. User Journey Summary

1. Onboard → understand concept, enable permissions  
2. Create alarm → choose time + task  
3. Alarm rings → full-screen urgency  
4. Task must be completed  
5. Alarm stops → streak increases  
6. User checks analytics  

---

# 5. Core Features & Requirements

---

## 5.1 Onboarding Flow

**Objectives:**  
- Introduce the purpose  
- Encourage permissions (notifications, sensors)  
- Set basic goals  

**Requirements:**  
- 3–5 screens with bold typography  
- Permission prompts for notifications/camera/motion  
- Quick-start flow  
- “Create first alarm” CTA  

---

## 5.2 Alarm Scheduler

**Features:**  
- Create, edit, delete, duplicate alarms  
- Recurring alarms  
- Choose enforcement task  
- Volume override if OS allows  
- Snooze disabled by default  

**Data Fields:**  
- Alarm time  
- Repeat pattern  
- Task type  
- Difficulty  
- Sound  
- Label  

**UX Style:**  
- High-contrast  
- Fast to set an alarm  
- Bold, minimal  

---

## 5.3 Task Selector Module

### MVP Tasks:
1. **Math Challenge**  
2. **Puzzle (slider/pattern)**  
3. **Shake-to-Wake / Movement**

### Post-MVP Tasks (Premium):  
- Photo proofs  
- QR scan tasks  
- Custom objects  
- Sequence memory  

**Features:**  
- Icons + short task descriptions  
- Difficulty slider  
- Preview/test button  

---

## 5.4 Wake-Up Screen (Alarm Active)

**Characteristics:**  
- Full-screen takeover  
- Maximum brightness  
- Vibrations/haptics  
- Alarm loops until task is completed  
- No snooze (unless explicitly enabled)

**UI Requirements:**  
- Large, bold time  
- Flashing/high-urgency visuals  
- Task overlay  
- Anti-cheat (app must not close)  

---

## 5.5 Analytics & Streaks Page

**Metrics:**  
- Current streak  
- Longest streak  
- Wake-up consistency graph  
- Calendar heatmap  
- Completion rate  

**Motivational Elements:**  
- Progress rings  
- Success badges  
- Encouraging messages  

**Premium:**  
- Detailed analytics  
- Exportable history  
- Month-over-month comparison  

---

## 5.6 Settings Page

**Options:**  
- Ringtone selection  
- Task difficulty defaults  
- Vibration toggle  
- Dark mode (default)  
- Language/region  
- Manage premium  
- permissions  
- Privacy  

---

## 5.7 Premium Upsell Flow

**Premium Includes:**  
- Advanced tasks  
- Detailed analytics  
- Unlimited alarms  
- Custom sounds  
- Cloud sync  
- Faster streak recovery  

**Upsell Screens:**  
- Onboarding upsell  
- Locked-feature popups  
- Dedicated upgrade page  

---

# 6. Non-Functional Requirements

## Performance
- Alarm must trigger instantly  
- Task verification must be fast  

## Stability
- Alarms must ring even if app is closed (where OS permits)  

## Security
- No biometric storage  
- Local data protected  
- Optional sync uses secure cloud  

## Compatibility
- iOS and Android  
- Graceful fallback for limited permissions  

---

# 7. Technical Architecture (High-Level)

## Frontend (Recommended)
- React Native (TypeScript)  
- Native modules for alarms, sensors  
- Local storage (SQLite or Secure Storage)

## Backend (Optional for MVP)
- Fully local offline-first  
- Add Firebase/Supabase later for sync + auth  

## ML Options (Post-MVP)
- On-device models for object recognition  

---

# 8. Release Plan

## MVP Scope (Included)
- Onboarding  
- Alarm scheduler  
- Math/puzzle/shake tasks  
- Wake-up screen  
- Basic analytics  
- Settings  
- Premium upsell (static)

## Post-MVP
- Photo tasks  
- QR tasks  
- Cloud sync  
- Smart alarms  
- Wearable integration  

## Timeline (Example)
- Weeks 1–2: Wireframes + Architecture  
- Weeks 3–6: Alarm system  
- Weeks 7–9: Tasks module  
- Weeks 10–12: Analytics + streaks  
- Week 13: QA  
- Week 14: Launch  

---

# 9. Future Iterations (Long-Term)

- AI-based personalized difficulty  
- Sleep-cycle aware smart alarms  
- Wearable integration  
- Community challenges  
- Social leaderboards  

---

# 10. Design Direction Summary

- Bold, high-urgency UI  
- Dark theme with red/yellow accents  
- Large, strong typography  
- Motivational but slightly intimidating tone  
- Gamified progress elements  

