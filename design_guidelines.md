# Chest Software - Design Guidelines

## Design Approach
**Reference-Based: Hacker/Cyberpunk Terminal Aesthetic**
Drawing inspiration from cyberpunk interfaces, terminal applications, and hacker-themed UIs. Think Black Hat conferences, Matrix digital rain, and retro terminal screens with modern polish.

## Layout System

**Single-Page Application Structure:**
- Full viewport height (100vh) centered layout
- Maximum content width: 900px for main interface
- Centered positioning with subtle vignette edge treatment
- Tailwind spacing units: 2, 4, 6, 8, 12, 16 for consistency

**Grid Structure:**
```
- Header: Full-width, h-16
- Main Container: Centered, max-w-4xl, min-h-screen flex
- Content Area: Single column, space-y-8
- Stats Grid: 3-column on desktop (grid-cols-3), stack on mobile
```

## Typography Hierarchy

**Fonts:**
- Primary: 'Fira Code' or 'JetBrains Mono' (monospace, via Google Fonts)
- Fallback: 'Courier New', monospace

**Text Scales:**
- App Title: text-4xl, font-bold, tracking-wider, uppercase
- Section Headers: text-2xl, font-semibold, tracking-wide
- Input Labels: text-sm, font-medium, uppercase, tracking-widest
- Terminal Output: text-xs, font-mono, leading-relaxed
- Stats: text-3xl, font-bold (numbers), text-xs uppercase (labels)

## Component Library

### Header Section
- Fixed top bar with "CHEST SOFTWARE" branding
- Small terminal-style status indicator (e.g., "[ONLINE]")
- Subtle scan-line animation overlay

### Input Section
- Large text input field (h-14) for URL entry
- Label: "TARGET URL" in small caps
- Input styling: border-2, rounded-none (sharp corners), px-4
- Submit button: Full-width on mobile, auto on desktop, h-14, uppercase text, tracking-wide

### Terminal Display Area
- Dark container (p-6, rounded-lg)
- Scrollable content area (max-h-96, overflow-y-auto)
- Pre-formatted text blocks for "code output"
- Each line prefixed with ">" or timestamp format "[HH:MM:SS]"
- Animated typing effect for text appearance

### Server ID Display
- Grid of cards showing fake server data
- Each card: p-4, border-2, rounded
- Contains: Server ID, IP address, Status badge, Region
- Compact layout: 2-3 items per row on desktop

### Progress Indicators
- Multiple progress bars showing different metrics
- Label above each bar (e.g., "PACKETS SENT", "BANDWIDTH USAGE")
- Bar height: h-3, rounded-full
- Container: Full-width, space-y-3
- Animated fill from 0-100%

### Statistics Dashboard
- 3-column grid (grid-cols-1 md:grid-cols-3, gap-4)
- Each stat card:
  - Large number display (text-4xl)
  - Small label below (text-xs, uppercase)
  - Icon or symbol prefix
  - Padding: p-6
  - Border: border-2

### Action Buttons
- Primary: "INITIATE ATTACK" - large, h-14, w-full md:w-auto
- Secondary: "STOP", "CLEAR", "EXPORT LOG" - h-10, px-6
- All buttons: uppercase, tracking-wide, rounded-sm, font-semibold
- Group with gap-4 on desktop, stack on mobile

## Layout Components

### Background Effects
- Matrix-style falling characters (absolute positioned, behind content, opacity-20)
- Scanline overlay (repeating gradient, pointer-events-none)
- Subtle grid pattern on main background

### Containers & Spacing
- Main wrapper: p-4 md:p-8
- Sections separated by mb-12
- Card padding: p-6
- Form groups: space-y-4
- Button groups: space-x-4 (horizontal), space-y-2 (vertical mobile)

## Animations

**Essential Only:**
- Typing effect for terminal text (1-2 characters per frame)
- Progress bar fills (smooth 2-3s transitions)
- Pulse effect on "ATTACK" button (subtle, 2s interval)
- Glitch effect on title (brief, triggers on page load only)
- Matrix rain: slow, constant background movement

**No Hover Animations** - Keep interface static and terminal-like

## Accessibility

- All interactive elements: min-h-11 (44px touch target)
- Form inputs: Clear labels, placeholder text, focus states with border highlight
- Keyboard navigation: Full tab order through all controls
- Screen reader labels for icon-only elements
- Sufficient contrast ratios throughout

## Images

**No Hero Images** - This is a terminal/dashboard interface. Background consists of:
- Matrix-style character rain effect (CSS/canvas generated)
- Grid pattern overlay (SVG or CSS)
- Optional: Small logo/icon next to "CHEST SOFTWARE" title (32x32px, monochrome)

## Special UI Elements

### Status Badges
- Small pill shapes (px-3, py-1, rounded-full, text-xs)
- States: "ACTIVE", "IDLE", "COMPLETE", "ERROR"
- Inline with server cards and header

### Code Block Style
- Background: Slightly different shade from main background
- Border-left accent (border-l-4)
- Monospace font throughout
- Line numbers optional but adds authenticity

### Terminal Prompt
- Each terminal line starts with styled prompt: "> " or "root@chest:~$ "
- Cursor blink animation at end of active line (1s interval)

## Page Structure

```
[HEADER - Fixed]
  CHEST SOFTWARE [STATUS: ONLINE]

[MAIN CONTENT - Centered, max-w-4xl]
  
  [INPUT SECTION]
    Label: TARGET URL
    Input Field (large)
    Button: INITIATE ATTACK
  
  [TERMINAL DISPLAY]
    Scrollable console output
    Status messages with timestamps
  
  [SERVER GRID]
    3-column cards with server data
  
  [PROGRESS SECTION]
    4-5 labeled progress bars
  
  [STATISTICS]
    3-column stat cards (Packets, Bandwidth, Duration)
  
  [ACTIONS]
    Secondary buttons row

[BACKGROUND EFFECTS]
  Matrix rain (absolute, behind all)
  Scan lines (fixed overlay)
```