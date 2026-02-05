# Apple iOS Notification System — 1:1 Clone Prompt

Covers every notification variant: banner (top of screen), lock screen, notification center, grouped stacks, expanded views, action buttons, and system alerts.

---

## THE PROMPT

```
You are building a PIXEL-PERFECT clone of the Apple iOS 18 notification system.
This is for web (HTML/CSS/JS or React). Every detail must match the native iOS
experience exactly. Read EVERY specification before writing ANY code.

CRITICAL AI FAILURES TO AVOID:
  ❌ Using colored/gradient notification backgrounds (Apple uses ONLY frosted glass)
  ❌ Making rounded-corner rectangles instead of Apple's specific squircle (superellipse)
  ❌ Using the wrong corner radius (it's exactly 16px on the outer card, NOT 8, NOT 12, NOT 20)
  ❌ Putting the app icon at the wrong size (it's 20px in banners, NOT 40, NOT 32)
  ❌ Forgetting the frosted glass backdrop blur (this is the #1 most important visual effect)
  ❌ Using solid white/dark backgrounds instead of translucent materials
  ❌ Making the notification too wide (max-width is 390px on phone, inset from edges)
  ❌ Wrong text hierarchy (app name is TINY and gray, NOT bold, NOT large)
If your output has ANY of these, it is WRONG. Start over.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 1 — THE MATERIAL (FROSTED GLASS BACKGROUND)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Every notification surface in iOS uses Apple's "material" system — a translucent,
blurred background that lets content behind it bleed through softly. This is NOT
optional. A notification without the frosted glass effect looks completely wrong.

── LIGHT MODE MATERIAL ──
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);

── DARK MODE MATERIAL ──
  background: rgba(30, 30, 30, 0.65);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);

── LOCK SCREEN MATERIAL (over wallpaper) ──
  background: rgba(255, 255, 255, 0.55);   /* light wallpaper */
  background: rgba(40, 40, 40, 0.55);      /* dark wallpaper */
  backdrop-filter: saturate(200%) blur(30px);
  -webkit-backdrop-filter: saturate(200%) blur(30px);

IMPORTANT:
  - The blur value must be 20-30px. Lower values look flat.
  - The saturation boost (180-200%) is what gives it that Apple vibrancy.
  - NEVER use a solid color. The whole point is seeing wallpaper/content behind it.
  - For demo purposes, always place notifications OVER a colorful background
    (a wallpaper image or gradient) so the blur effect is visible.
  - If backdrop-filter is not supported, fall back to:
    background: rgba(245, 245, 247, 0.95); /* light */
    background: rgba(44, 44, 46, 0.95);    /* dark */

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 2 — SHARED DIMENSIONS & SPACING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

── NOTIFICATION CARD ──
  Max width:        calc(100% - 16px)  (8px margin on each side)
  Actual max:       390px on standard iPhone
  Corner radius:    16px  (this is a SUPERELLIPSE / continuous corner, NOT a
                    simple border-radius. In CSS, use border-radius: 16px
                    which is close enough for web. For perfect match, use
                    a clip-path or SVG mask with smooth corners.)
  Internal padding: 14px on all sides
  Margin between
  stacked notifs:   6px vertical gap

── APP ICON (top-left of notification) ──
  Size:             20×20px (banner/notification center)
                    36×36px (lock screen expanded, optional)
  Corner radius:    4.5px (for 20px icon — same ratio as iOS home screen icons:
                    the corner radius is always ~22.37% of the icon size)
  Position:         Top-left of content area, aligned with first line of text
  Margin-right:     10px to text content

── THUMBNAIL IMAGE (optional, right side) ──
  Size:             40×40px (or 44×44px for rich notifications)
  Corner radius:    6px
  Position:         Top-right of content area, vertically centered with text block
  Margin-left:      10px from text

── TOUCH TARGETS ──
  Minimum:          44×44px for any interactive element
  The entire notification card is tappable

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 3 — TYPOGRAPHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Font stack:
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text",
               "Helvetica Neue", Helvetica, Arial, sans-serif;

── TEXT HIERARCHY (3-LINE ANATOMY) ──

Line 1: APP NAME + TIMESTAMP
  App name:         13px, weight 600 (semibold), color var(--text-secondary)
  Timestamp:        13px, weight 400, color var(--text-tertiary)
  Layout:           App name left, timestamp right, same baseline
  The app name is SMALL and GRAY. This is the most commonly botched detail.
  It is NOT large. It is NOT bold. It is NOT the dominant text.

Line 2: TITLE
  Font:             15px, weight 600 (semibold), color var(--text-primary)
  Max lines:        1 (truncate with ellipsis if longer)
  Margin-top:       2px below app name line

Line 3+: BODY / MESSAGE
  Font:             15px, weight 400, color var(--text-primary)
  Max lines:        2-4 depending on notification type (banner=2, expanded=10+)
  Line-height:      1.35 (approximately 20px)
  Margin-top:       0px (immediately below title, same text block)
  Overflow:         text-overflow: ellipsis; display: -webkit-box;
                    -webkit-line-clamp: 2; /* or 4 for lock screen */

── TEXT COLORS ──

  Light mode:
    --text-primary:    #000000
    --text-secondary:  rgba(60, 60, 67, 0.6)     /* app name */
    --text-tertiary:   rgba(60, 60, 67, 0.3)     /* timestamp */
    --text-tint:       #007AFF                     /* action buttons */
    --text-destructive:#FF3B30                     /* destructive actions */

  Dark mode:
    --text-primary:    #FFFFFF
    --text-secondary:  rgba(235, 235, 245, 0.6)
    --text-tertiary:   rgba(235, 235, 245, 0.3)
    --text-tint:       #0A84FF
    --text-destructive:#FF453A

  Lock screen (over wallpaper):
    All text is white (#FFFFFF) with subtle text shadow for legibility:
    text-shadow: 0 0.5px 2px rgba(0, 0, 0, 0.15);

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 4 — NOTIFICATION TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

── 4A. BANNER NOTIFICATION (appears at top of screen while using device) ──

  Position:         Fixed, top of viewport
  Top offset:       8px below dynamic island / safe area (~59px from top on
                    iPhone 15, or use env(safe-area-inset-top) + 8px)
  Horizontal:       Centered, 8px margin each side
  Height:           Auto (based on content), typically ~76px
  Max text lines:   Title: 1, Body: 2

  ┌──────────────────────────────────────────────────┐
  │  [icon]  APP NAME                        2m ago  │
  │  [icon]  Title of Notification                   │
  │          Body text that can span up to two       │
  │          lines before truncating with elli...     │
  └──────────────────────────────────────────────────┘

  With thumbnail:
  ┌──────────────────────────────────────────────────┐
  │  [icon]  APP NAME                   2m ago [img] │
  │  [icon]  Title of Notification             [img] │
  │          Body text up to two lines...      [img] │
  └──────────────────────────────────────────────────┘

  Shadow:           box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12),
                                0 1px 4px rgba(0, 0, 0, 0.08);

  ANIMATION (slide in from top):
    Entry:          transform: translateY(-100%) → translateY(0)
                    opacity: 0 → 1
                    Duration: 0.35s
                    Easing: cubic-bezier(0.32, 0.72, 0, 1)  (spring)
    Auto-dismiss:   After 4-6 seconds
    Exit:           transform: translateY(0) → translateY(-100%)
                    opacity: 1 → 0
                    Duration: 0.25s
                    Easing: cubic-bezier(0.4, 0, 1, 1)
    Swipe up:       User can swipe up to dismiss early
    Swipe down:     Expands to show full content + actions
    Tap:            Opens the app (navigate to relevant content)

  HAPTIC CUE:       On arrival, trigger a subtle vibration if supported:
                    navigator.vibrate?.(10)


── 4B. LOCK SCREEN NOTIFICATION ──

  Position:         Vertically centered or bottom-half of screen, above
                    home indicator, over wallpaper
  Horizontal:       Centered, 16px margin each side (slightly more inset)
  Max text lines:   Title: 1, Body: 4
  Material:         Lock screen variant (more transparent, more blur)

  Same internal layout as banner, but:
    - Text is white (regardless of light/dark mode) with text-shadow
    - Material is more transparent to show wallpaper
    - Slightly larger touch target for lock screen use
    - Grouped notifications stack visually (see § 6)

  TIME DISPLAY (lock screen header):
    Above notifications, centered:
    Time:           80px, weight 700, letter-spacing -2px, color white
    Date:           17px, weight 600, color white, opacity 0.85
    Both have text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3)


── 4C. NOTIFICATION CENTER (swipe down from top on unlocked device) ──

  Similar to lock screen but:
    - Background is the blurred current app (not wallpaper)
    - Uses standard light/dark mode colors (not all-white text)
    - Grouped by app
    - Has a "Clear All" button at top-right
    - Header: "Notification Center" or date, 15px weight 600, centered


── 4D. EXPANDED NOTIFICATION (long press or swipe down on notification) ──

  Same card shape but:
    - Height expands to show full message (up to ~200px)
    - Below the message, ACTION BUTTONS appear (see § 5)
    - If the app provides a custom view (e.g. a map preview, inline reply
      field), it appears between the message and action buttons
    - Animation: height expansion with spring curve, 0.3s
    - Shadow slightly increases:
      box-shadow: 0 8px 40px rgba(0, 0, 0, 0.18),
                  0 2px 8px rgba(0, 0, 0, 0.1);

  INLINE REPLY (for messaging apps):
    Text field:      Full width within card, 36px height
    Background:      var(--fill) — rgba(120, 120, 128, 0.12)
    Border-radius:   18px (pill)
    Placeholder:     "Type a message...", 15px, color var(--text-tertiary)
    Send button:     Blue arrow circle, 28px, right side of field
                     Color: #007AFF, fill when text is present

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 5 — ACTION BUTTONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action buttons appear below the notification content when expanded.

── LAYOUT ──
  Position:         Below message content, full width of card
  Separator:        1px line above button area, color var(--separator)
  Buttons stack:    Vertically (one per row), each full width
  Between buttons:  1px separator line

── EACH BUTTON ──
  Height:           44px
  Background:       Transparent (inherits card material)
  Text:             17px, weight 400, centered
  Color:            #007AFF / #0A84FF (standard action)
                    #FF3B30 / #FF453A (destructive, e.g. "Delete")
                    Weight 600 for primary/destructive actions
  Tap state:        Background → rgba(120, 120, 128, 0.12) for 0.1s
  Border-radius:    0px (buttons are rectangular within the rounded card)
                    EXCEPT bottom button gets border-radius: 0 0 16px 16px
                    (matches card's bottom corners)

── COMMON ACTION SETS ──

  Messages:         "Reply" (tint), "Mute" (tint), "Clear" (destructive)
  Mail:             "Reply" (tint), "Archive" (tint), "Trash" (destructive)
  Calendar:         "Accept" (tint), "Decline" (destructive), "Maybe" (tint)
  General:          "Open" (tint), "Dismiss" (tint)
  Settings:         "Settings" (tint), "Dismiss" (tint)

── SWIPE ACTIONS (on notification card itself) ──

  Swipe LEFT reveals: "Manage" (gray) + "Clear" / "View" (blue)
    Manage button:    Background #8E8E93 (gray), text white, 17px weight 400
    Clear button:     Background #007AFF (blue), text white, 17px weight 400
    View button:      Background #007AFF (blue), text white, 17px weight 400
  Swipe RIGHT:        Opens the app
  Button shape:       Rounded rectangle matching notification height, ~74px wide

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 6 — GROUPED / STACKED NOTIFICATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When multiple notifications come from the same app, they stack.

── COLLAPSED STACK (default view) ──

  Renders as 3 visible layers, back two are just "peeking" edges:

  Layer 3 (backmost):   Visible as ~4px strip at bottom
                        Same material, same corner radius
                        Slightly smaller width (calc(100% - 16px))
                        Offset: 8px below front card bottom
                        Scale: scale(0.94)
                        Opacity: 0.7

  Layer 2 (middle):     Visible as ~4px strip
                        Same material, same corner radius
                        Slightly smaller width (calc(100% - 8px))
                        Offset: 4px below front card bottom
                        Scale: scale(0.97)
                        Opacity: 0.85

  Layer 1 (front):      Full notification card, fully visible
                        Normal width, normal position
                        Scale: scale(1)
                        Opacity: 1

  COUNT INDICATOR:      On the front card, below the app name line OR
                        as part of the app name: "MESSAGES  3 Notifications"
                        The "3 Notifications" part is in var(--text-tertiary)

  Total visible height: ~84px (front card) + ~8px (peeking layers) = ~92px

  CSS for the stack effect:
    .notification-stack {
      position: relative;
    }
    .notification-stack::before {  /* layer 3 */
      content: '';
      position: absolute;
      left: 8px; right: 8px;
      bottom: -8px;
      height: 100%;
      background: var(--material-bg);
      backdrop-filter: saturate(180%) blur(20px);
      border-radius: 16px;
      transform: scale(0.94);
      opacity: 0.7;
    }
    .notification-stack::after {  /* layer 2 */
      content: '';
      position: absolute;
      left: 4px; right: 4px;
      bottom: -4px;
      height: 100%;
      background: var(--material-bg);
      backdrop-filter: saturate(180%) blur(20px);
      border-radius: 16px;
      transform: scale(0.97);
      opacity: 0.85;
    }

── EXPANDED STACK (after tapping a collapsed stack) ──

  All notifications from that app spread out vertically with 6px gap.
  Animation: cards fan out from stacked position, 0.4s, staggered 0.05s per card
    Each card: translateY(collapsed) → translateY(expanded), opacity 0 → 1
    Easing: cubic-bezier(0.32, 0.72, 0, 1)  (spring)
  Header: "MESSAGES" or app name, 13px weight 600 uppercase, #8E8E93, above stack
  "Show Less" or "X" button to collapse back

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 7 — SYSTEM ALERT / DIALOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

System alerts are centered modals, NOT top banners. Different from notifications.

── OVERLAY / BACKDROP ──
  Background:       rgba(0, 0, 0, 0.4)
  Fills entire viewport
  Tap outside:      May or may not dismiss (depends on alert type)

── ALERT CARD ──
  Width:            270px (ALWAYS — this is fixed, NOT responsive)
  Corner radius:    14px
  Background:       Material (frosted glass, same as notification but thicker):
                    Light: rgba(255, 255, 255, 0.82)
                    Dark:  rgba(44, 44, 46, 0.82)
                    backdrop-filter: saturate(180%) blur(40px)
  Position:         Centered both horizontally and vertically
  Shadow:           box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);

── ALERT CONTENT ──
  Padding:          16px top, 16px sides, 16px bottom (before buttons)
  Title:            17px, weight 600, centered, color var(--text-primary)
  Message:          13px, weight 400, centered, color var(--text-primary)
                    Line-height: 1.38
                    Margin-top: 4px below title
  Max height:       Content area scrolls if text is very long

── ALERT BUTTONS ──
  Separator:        1px, full width, color var(--separator), above buttons
  Layout:
    2 buttons:      Side by side (equal width), separated by 1px vertical line
    3+ buttons:     Stacked vertically, each full width, 1px separator between

  Each button:
    Height:         44px
    Background:     Transparent
    Text:           17px, centered
    Colors:
      Default action:       #007AFF / #0A84FF, weight 400
      Preferred/primary:    #007AFF / #0A84FF, weight 600 (BOLD, only one per alert)
      Destructive:          #FF3B30 / #FF453A, weight 400
      Cancel:               #007AFF / #0A84FF, weight 600
    Tap state:      Background → rgba(120, 120, 128, 0.15)

  Corner radius:
    Single button:    0 0 14px 14px (bottom corners match card)
    Two side-by-side: Left gets 0 0 0 14px, Right gets 0 0 14px 0
    Stacked bottom:   Last button gets 0 0 14px 14px

── ALERT ANIMATION ──
  Appear:           scale(1.05) → scale(1), opacity 0 → 1
                    Duration: 0.2s, easing: cubic-bezier(0.4, 0, 0.2, 1)
  Dismiss:          scale(1) → scale(0.95), opacity 1 → 0
                    Duration: 0.15s
  Backdrop:         opacity 0 → 0.4, duration 0.2s (slightly faster than card)

── TEXT FIELD ALERT (e.g. "Enter Password") ──
  Text field:       Full width - 32px (16px padding each side)
                    Height: 36px
                    Border: 1px solid var(--separator)
                    Border-radius: 8px
                    Background: var(--bg-tertiary)
                    Font: 15px weight 400
                    Padding: 0 10px
                    Margin-top: 10px below message

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 8 — NOTIFICATION BADGE (on app icons)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The red badge on app icons showing unread count.

  Shape:            Circle (1-2 digits) or pill (3+ digits)
  Min size:         18×18px
  Background:       #FF3B30 (system red)
  Text:             White, 13px, weight 700 (bold), centered
  Border:           2px solid white (or transparent on dark wallpapers)
  Position:         Top-right of app icon, offset ~25% outside the icon edge
  Border-radius:    9px (half of height for circle), 9px for pill
  Padding:          0px horizontal for 1 digit, 4px horizontal for 2+ digits

  Numbers:
    1-99:           Show exact number
    100+:           Show "99+"
    No number:      Show plain red dot (10×10px, no text)

  Animation (on count change):
    Scale: 1 → 1.3 → 1, duration 0.3s, cubic-bezier(0.34, 1.56, 0.64, 1)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 9 — COMPLETE CSS VARIABLE SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ALWAYS implement both light and dark modes:

:root {
  /* Surfaces */
  --notification-material: rgba(255, 255, 255, 0.72);
  --alert-material: rgba(255, 255, 255, 0.82);
  --lockscreen-material: rgba(255, 255, 255, 0.55);

  /* Text */
  --text-primary: #000000;
  --text-secondary: rgba(60, 60, 67, 0.6);
  --text-tertiary: rgba(60, 60, 67, 0.3);
  --text-tint: #007AFF;
  --text-destructive: #FF3B30;

  /* Dividers & fills */
  --separator: rgba(60, 60, 67, 0.12);
  --fill: rgba(120, 120, 128, 0.12);

  /* Backdrop */
  --blur: saturate(180%) blur(20px);
  --overlay: rgba(0, 0, 0, 0.4);

  /* Badge */
  --badge-bg: #FF3B30;

  /* Shadows */
  --notification-shadow: 0 4px 24px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08);
  --alert-shadow: 0 8px 32px rgba(0,0,0,0.2);
}

@media (prefers-color-scheme: dark) {
  :root {
    --notification-material: rgba(30, 30, 30, 0.65);
    --alert-material: rgba(44, 44, 46, 0.82);
    --lockscreen-material: rgba(40, 40, 40, 0.55);
    --text-primary: #FFFFFF;
    --text-secondary: rgba(235, 235, 245, 0.6);
    --text-tertiary: rgba(235, 235, 245, 0.3);
    --text-tint: #0A84FF;
    --text-destructive: #FF453A;
    --separator: rgba(84, 84, 88, 0.36);
    --fill: rgba(120, 120, 128, 0.24);
    --notification-shadow: 0 4px 24px rgba(0,0,0,0.3), 0 1px 4px rgba(0,0,0,0.2);
    --alert-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 10 — ANIMATION REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Banner slide in:      cubic-bezier(0.32, 0.72, 0, 1)     0.35s
  Banner dismiss:       cubic-bezier(0.4, 0, 1, 1)         0.25s
  Stack expand:         cubic-bezier(0.32, 0.72, 0, 1)     0.4s staggered
  Alert appear:         cubic-bezier(0.4, 0, 0.2, 1)       0.2s
  Alert dismiss:        cubic-bezier(0.4, 0, 0.2, 1)       0.15s
  Badge bounce:         cubic-bezier(0.34, 1.56, 0.64, 1)  0.3s
  Notification expand:  cubic-bezier(0.32, 0.72, 0, 1)     0.3s
  Swipe gesture:        linear (follows finger 1:1)
  Button tap:           instant bg change, 0.1s release

  Respect prefers-reduced-motion: disable all animations, use instant transitions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 11 — EXAMPLE NOTIFICATION DATA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use realistic content when building demos:

  {
    appName: "Messages",
    appIcon: "green speech bubble with white text icon",
    timestamp: "2m ago",
    title: "Sarah Chen",
    body: "Hey! Are we still on for dinner tonight? I was thinking we could try that new place on 5th.",
    thumbnail: null,
    actions: ["Reply", "Mute", "Clear"]
  },
  {
    appName: "Instagram",
    appIcon: "gradient camera icon",
    timestamp: "15m ago",
    title: null,
    body: "alex.design liked your photo.",
    thumbnail: "square photo thumbnail",
    actions: ["Open", "Clear"]
  },
  {
    appName: "Mail",
    appIcon: "blue gradient envelope icon",
    timestamp: "1h ago",
    title: "John Miller",
    body: "Re: Project Update — Sounds good, I'll review the latest changes and get back to you by end of day.",
    thumbnail: null,
    actions: ["Reply", "Archive", "Trash"]
  },
  {
    appName: "Calendar",
    appIcon: "white square with red date number",
    timestamp: "30m ago",
    title: "Team Standup",
    body: "in 15 minutes · Zoom Meeting",
    thumbnail: null,
    actions: ["Accept", "Decline", "Maybe"]
  }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 12 — WHAT NOT TO DO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ❌ NEVER use solid white or solid dark backgrounds on notifications
  ❌ NEVER skip the backdrop-filter blur (it's the defining visual trait)
  ❌ NEVER use corner radius other than 16px on notification cards
  ❌ NEVER use corner radius other than 14px on alert dialogs
  ❌ NEVER make app icons larger than 20px in banner notifications
  ❌ NEVER make the app name the largest/boldest text (it's the SMALLEST)
  ❌ NEVER use colored backgrounds per notification (all use same material)
  ❌ NEVER put notification cards edge-to-edge (always 8px+ margin from sides)
  ❌ NEVER forget the shadow on notification cards
  ❌ NEVER use more than 270px width for system alerts (it's FIXED, not responsive)
  ❌ NEVER use linear easing for any animation
  ❌ NEVER show notifications on a plain white/black background in demos
     (ALWAYS show over a colorful wallpaper or app content so blur is visible)
  ❌ NEVER use icons/emoji for action buttons (they are TEXT ONLY)
  ❌ NEVER use gradient buttons or colored button backgrounds
  ❌ NEVER use thick separators (always exactly 1px, translucent)
  ❌ NEVER stack alert buttons side-by-side if there are 3+ buttons
  ❌ NEVER use rounded corners on action buttons (they're flat within the card)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 § 13 — QUALITY CHECKLIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Before outputting code, verify ALL of these:

  □ Notifications are displayed OVER a colorful background (wallpaper/gradient)
  □ Frosted glass backdrop-filter blur is applied (20-30px)
  □ Background is translucent rgba, NOT solid
  □ Corner radius is exactly 16px on notification cards
  □ App icon is 20×20px with 4.5px corner radius
  □ App name is 13px semibold GRAY — the smallest text in the hierarchy
  □ Title is 15px semibold, body is 15px regular
  □ Timestamp is 13px regular, right-aligned, lightest color
  □ Shadow is present: multi-layer, subtle
  □ Cards have 14px internal padding
  □ Cards have 8px margin from screen edges
  □ Action buttons are text-only, #007AFF, separated by 1px lines
  □ Grouped stacks show 3 layers with decreasing scale and opacity
  □ Alert dialogs are exactly 270px wide, centered, with overlay backdrop
  □ Alert buttons: 2 side-by-side, 3+ stacked vertically
  □ Spring easing curves used for all entry animations
  □ Dark mode fully implemented with CSS variables
  □ No emoji anywhere in the UI
  □ Separators are 1px translucent, never solid gray
  □ All interactive targets are minimum 44×44px
```

---

## USAGE

Paste the prompt above, then describe what you need:

**Banner notification:**
> "Build an iOS banner notification that slides in from the top showing a Messages notification from Sarah, with slide-in animation and swipe-to-dismiss."

**Lock screen:**
> "Build a full iOS lock screen with time display, 3 grouped notification stacks, and frosted glass material over a gradient wallpaper."

**System alert:**
> "Build an iOS system alert dialog that says 'Delete this message?' with Cancel and Delete (destructive) buttons."

**Complete notification center:**
> "Build a scrollable iOS notification center with grouped stacks from Messages (3), Mail (2), and Instagram (1), with expand/collapse on tap."

**Interactive demo:**
> "Build a notification system where I can trigger banner notifications with a button, they auto-dismiss after 5 seconds, and I can swipe them away."
