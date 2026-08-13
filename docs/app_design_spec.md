# 📱 Tarot App (Emerald Sun Tarot / Duangdee UI) - Specification & Design Architecture

---

## 🎨 1. Design System & Visual Identity

Based on the provided design mockup (**Emerald Sun Tarot / ดวงดี**):

### 🌈 Color Palette (Luxurious Dark Celestial Theme)
- **Background Primary**: `#0E1015` / `#13161F` (Deep Void Black & Midnight Navy)
- **Background Surface / Cards**: `#1C202B` / `#232836` (Subtle Dark Slate with Soft Elevation Borders)
- **Accent Gold / Bronze Primary**: `#D4AF37` / `#C5A059` / `#E6C687` (Celestial Sun Gold)
- **Accent Gold Hover / Glow**: `#F3E5AB` / `rgba(212, 175, 55, 0.25)`
- **Text Primary**: `#F8F9FA` (Pure Celestial White)
- **Text Secondary / Muted**: `#A0A5B5` (Muted Starlight Gray)
- **Borders & Dividers**: `rgba(212, 175, 55, 0.15)` (Subtle Metallic Gold Strokes)

### ✒️ Typography
- **Headings / Logos**: Elegantly tracked Serif font (Cinzel / Playfair Display / Cormorant Garamond)
- **Body & Controls**: Clean Sans-Serif font for high legibility (Inter / Plus Jakarta Sans)

---

## 📱 2. Screen Breakdown & Flow Architecture (12 Core Screens)

| # | Screen Name | Description & Key UI Components | Connected Backend API (`Kong Gateway :8000`) |
|---|---|---|---|
| 1 | **Splash Screen** | Sun & Moon Celestial Logo, Tagline "DISCOVER GUIDANCE, CLARITY & INNER LIGHT" | Client Local Init |
| 2 | **Onboarding** | App introduction carousel, Mystic Tarot Illustration, "Get Started" & "Skip" buttons | Local State |
| 3 | **Sign In / Sign Up** | Email & Password Login, Google/Apple/LINE OAuth triggers, "Sign In" CTA | `POST /api/v1/auth/login`<br>`POST /api/v1/auth/register` |
| 4 | **Home Dashboard** | User Greeting ("Hello, Joana"), Daily Guidance CTA Card, Quick Menu (Single Card, Love, Life, Spreads), Special Offers banner, Bottom Nav Bar | `GET /api/v1/auth/me`<br>`GET /api/v1/payments/balance`<br>`GET /api/v1/payments/packages` |
| 5 | **Draw Card Interaction** | Arc-shaped deck layout, interactive card picking, "Draw a Card" CTA, Focus/Question Prompt | `POST /api/v1/readings/initiate` |
| 6 | **Card Reading Result** | Single/Multi Card Flip Animation, Card Name (e.g. "The Sun"), Upright/Reversed Meaning summary, "Save to Journal" CTA | `POST /api/v1/readings/:session_id/draw`<br>`GET /api/v1/readings/:session_id` |
| 7 | **Readings (All History)** | Filter tabs (All, Single, Love, Life, Spreads), Reading history cards with timestamps & status | `GET /api/v1/readings/history` |
| 8 | **Choose a Spread** | Catalog grid of Tarot Spreads (Single Card, Three Card, Celtic Cross, Love Spread) with fee tags | `GET /api/v1/tarot/spreads` |
| 9 | **Journal / Saved Readings** | Searchable personal reading diary with notes & user reflections, FAB "+" button | Client DB / `reading_db` |
| 10 | **User Profile** | Avatar image, Name, Email, Stats counter (Readings, Journal Entries, Spreads), Menu items (Account Settings, Preferences, Notifications, Help, About) | `GET /api/v1/auth/me`<br>`GET /api/v1/payments/balance` |
| 11 | **Special Offers / Coin Packages** | Purchase packages list (e.g. £20.00 / 300 Coins + 50 Bonus), PromptPay QR checkout trigger | `GET /api/v1/payments/packages`<br>`POST /api/v1/payments/checkout` |
| 12 | **Settings** | Account Management, Appearance (Theme/Glow), Privacy, Language, Payment Methods, Subscription, Terms, Log Out | `PUT /api/v1/auth/me`<br>`PUT /api/v1/notifications/preferences` |

---

## 🧭 3. Navigation Bar Architecture (Bottom Navigation)

All main app screens feature a sticky bottom navigation bar with 4 primary tabs:
1. 🏠 **Home** (Screen 4)
2. 🔮 **Readings** (Screen 7 & 8)
3. 📖 **Journal** (Screen 9)
4. 👤 **Profile** (Screen 10)

---

## 🔄 4. Full End-to-End User Journey Map

```mermaid
graph TD
    A[1. Splash Screen] --> B[2. Onboarding]
    B --> C[3. Sign In / Sign Up]
    C -->|JWT Auth Success| D[4. Home Dashboard]
    
    D -->|Daily Guidance / Quick Menu| E[8. Choose a Spread]
    D -->|Special Offer Banner| F[11. Special Offers / Coin Packages]
    D -->|Bottom Nav| G[9. Journal]
    D -->|Bottom Nav| H[10. Profile]
    
    E -->|Select Spread & Deduct Coin| I[5. Draw Card Interaction]
    I -->|Pick Cards & Submit| J[6. Card Reading Result]
    J -->|Save Result| G
    
    H -->|Click Settings| K[12. Settings]
    F -->|Checkout Order| L[PromptPay QR Payment]
    L -->|Kafka Webhook Credit| D
```

---

## 🛠️ 5. Technical Stack Specification

- **App Framework**: React Native (Expo) / Cross-platform Mobile & PWA Web
- **State Management**: React Query / Zustand (Token management & User Balance)
- **API Client**: Axios with Bearer Interceptor pointed to Kong API Gateway (`http://localhost:8000`)
- **Animation Engine**: React Native Reanimated / CSS 3D Transforms (Card Shuffle & Flip Effect)
