# TheraCare — Mental Wellness App

Built with **Expo Router** · **React Native** · **TypeScript** · **Anthropic Claude API**

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npx expo start

# 3. Open on device
#    Android: press 'a'  |  iOS: press 'i'  |  Web: press 'w'
#    Or scan the QR code with the Expo Go app
```

---

## 📁 Project Structure

```
THERACARE/
├── app/
│   ├── _layout.tsx              ← Root layout (AuthProvider + StatusBar)
│   ├── index.tsx                ← Entry redirect (auth check)
│   ├── register.tsx             ← Auth screen (welcome, role, sign up, login)
│   ├── modal.tsx                ← Crisis resources modal
│   └── (tabs)/
│       ├── _layout.tsx          ← Tab layout (TopBar + HamburgerDrawer)
│       ├── home.tsx             ← User: Home dashboard
│       ├── ai.tsx               ← User: Thera AI chat
│       ├── journal.tsx          ← User: Private journal
│       ├── therapists.tsx       ← User: Browse & book therapists
│       ├── resources.tsx        ← Shared: Articles & resources
│       ├── profile.tsx          ← User: Profile & settings
│       ├── dashboard.tsx        ← Therapist: Overview & stats
│       ├── bookings.tsx         ← Therapist: Session management
│       ├── clients.tsx          ← Therapist: Client list
│       └── therapist-profile.tsx← Therapist: Profile & settings
│
├── components/
│   ├── HamburgerDrawer.tsx      ← Slide-in navigation drawer
│   ├── TopBar.tsx               ← Top header with ☰ hamburger button
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Sheet.tsx            ← Bottom sheet modal
│
├── constants/
│   └── theme.ts                 ← Colors, typography, spacing, demo data
│
├── context/
│   └── AuthContext.tsx          ← Auth state, login, register, updateUser
│
├── hooks/
│   ├── useColorScheme.ts
│   └── useStorage.ts            ← AsyncStorage typed wrappers
│
├── services/
│   └── ai.ts                    ← Anthropic API (askThera function)
│
├── assets/images/               ← App icons (add icon.png, splash.png etc.)
├── scripts/reset-project.js
├── app.json
├── package.json
└── tsconfig.json
```

---

## 🔑 API Key Setup

The AI chat calls Anthropic's API directly from the app for development.
**For production**, proxy through your own backend to keep keys secure.

The API is called in `services/ai.ts`. No key configuration needed for
the Claude.ai artifact preview — the key is injected automatically.

For your own deployment, create a `.env` file:
```
ANTHROPIC_API_KEY=sk-ant-...
```
Then update `services/ai.ts` to read from env.

---

## 👥 User Roles

| Feature             | User (patient)   | Therapist         |
|---------------------|-----------------|-------------------|
| Mood tracking       | ✅              | —                 |
| AI chat (Thera)     | ✅              | —                 |
| Journal             | ✅              | —                 |
| Book sessions       | ✅              | —                 |
| View bookings       | —               | ✅                |
| Client list         | —               | ✅                |
| Certificate upload  | —               | ✅ (on signup)    |
| Verification badge  | —               | ✅                |
| Profile photo       | ✅              | ✅                |

---

## 🛠 Tech Stack

- **Expo SDK 51** + Expo Router v3
- **React Native 0.74**
- **TypeScript**
- **AsyncStorage** — local data persistence
- **Expo Image Picker** — profile photo uploads
- **Expo Document Picker** — certificate uploads
- **Anthropic Claude API** — Thera AI chat

---

*TheraCare v1.0 — Your safe space 💜*
