# NeuraChat — Chat UI Assignment

**Student:** Jeevitha Divakar
**Assignment:** Chat UI Development — CampusPe / EWIT Gen AI  


---

##  Project Structure

```
Jeevitha_ChatUI/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All custom styles
├── js/
│   └── chat.js         ← All JavaScript / jQuery logic
├── screenshots
└── README.md           ← This file
```

---

##  How to Run


1. **Open** `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
2. No server or build step required — it runs purely in the browser!

---

##  Features Implemented

### Task 1 — HTML Structure
- Semantic HTML5 with `<header>`, `<main>`, `<section>`, `<aside>`
- Bootstrap 5, Font Awesome 6, Google Fonts (Syne + DM Sans) linked
- Full app container layout with sidebar and main area
- Welcome screen with 4 suggestion cards in a 2×2 grid
- Typing indicator with animated dots
- Input area with textarea, attach button, and send button

### Task 2 — CSS Styling 
- CSS custom properties for all colors, spacing, shadows, transitions
- Dark theme (default) and Light theme (toggle)
- User messages: right-aligned, purple bubble
- AI messages: left-aligned, dark/light bubble with border
- Circular gradient avatars for user and AI
- Smooth animations: `fadeSlideUp`, `messageIn`, `bounce`, `logoPulse`
- Focus state with accent-color glow on input
- Send button disabled state (greyed out)
- Custom scrollbars

### Task 3 — JavaScript / jQuery
- `addMessage(text, sender)` creates and appends message HTML
- Timestamps on every message using `Date.toLocaleTimeString()`
- `scrollToBottom()` with smooth animation
- Input enable/disable based on content
- `Enter` sends message; `Shift+Enter` adds a new line
- Auto-resize textarea (up to 160px)
- Empty message prevention
- Array of 8 unique mock AI responses
- Typing indicator shown for 1–2 seconds before AI response
- Welcome screen hides after first message

### Task 4 — Sidebar & Mobile 
- Sidebar: 260px fixed width, New Chat button, scrollable history, user profile
- New Chat resets conversation and adds a history entry
- Hamburger button (hidden on desktop, visible on mobile)
- Sidebar slides in from left on mobile with overlay
- Suggestion cards stack vertically on small screens
- Message bubbles expand to 90% width on mobile
- Tested from 320px to 1920px

### Bonus Features (+10 pts)
-  **Dark/Light mode toggle** with smooth CSS variable transition (4 pts)
-  **Message formatting**: bold `**text**`, italic `*text*`, `inline code`, \`\`\`code blocks\`\`\` (3 pts)
-  **Typewriter animation**: AI response types out character by character (4 pts)
-  **Export chat as .txt** using JavaScript Blob API (3 pts)
-  **Custom scrollbar styling** (2 pts)

---

##  Design Notes

- **Font**: Syne (headings, brand) + DM Sans (body) — distinctive, modern pairing
- **Color**: Deep dark background with violet/purple accent (`#7c6aff`)
- **Theme**: Futuristic, minimal, inspired by Claude and ChatGPT but distinctly styled
- **Animations**: Subtle — message fade-in, logo pulse, typing bounce dots
- **Accessibility**: High contrast text, WCAG AA compliant color choices

---

##  External Libraries Used

| Library | Version | Purpose |
|---|---|---|
| Bootstrap | 5.3 | Grid system, responsive utilities |
| Font Awesome | 6.4 | Icons throughout the UI |
| Google Fonts | — | Syne + DM Sans typography |
| jQuery | 3.7.1 | DOM manipulation, animations, event handling |

---

