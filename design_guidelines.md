# Smart Shopping List Application - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Utility-Focused)

Drawing inspiration from productivity tools like Notion, Todoist, and Linear for their clean list management interfaces and efficient workflows. This application prioritizes speed, clarity, and ease of use for frequent daily interactions.

**Core Design Principles:**
- Clarity over decoration - every element serves a functional purpose
- Scannable information hierarchy for quick item location
- Efficient workflows with minimal clicks to complete tasks
- Consistent patterns that users learn once and apply everywhere

---

## Typography System

**Font Family:** Inter (Google Fonts) - excellent readability at all sizes, modern yet neutral

**Hierarchy:**
- Page Titles: 2xl (24px), semibold (600)
- Section Headers: xl (20px), semibold (600)
- Category Headers: lg (18px), medium (500)
- Item Names: base (16px), medium (500)
- Metadata/Counts: sm (14px), regular (400)
- Helper Text: xs (12px), regular (400)
- Button Text: sm (14px), medium (500)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, and 12
- Tight spacing (p-2, gap-2): Within compact components, badges
- Standard spacing (p-4, gap-4): Between list items, form fields
- Section spacing (p-6, gap-6): Card padding, modal content
- Large spacing (p-8, gap-8): Page sections, major separators
- Extra spacing (p-12): Top-level container padding

**Layout Structure:**
- Fixed sidebar navigation (240px width) on desktop
- Collapsible to icon-only (64px) on tablet
- Full-width mobile with bottom tab navigation
- Main content area: max-w-6xl with responsive padding (px-4 md:px-6 lg:px-8)
- Two-column layouts where appropriate: 2/3 main content + 1/3 sidebar for context

---

## Component Library

### Navigation Components

**Sidebar Navigation (Desktop/Tablet):**
- Full height, fixed position
- Logo/app name at top (p-6)
- Main navigation links with icons (p-3, gap-3)
- Active state: slightly elevated background treatment
- Bottom section for user settings/profile
- Icons: Heroicons outline style (20px)

**Mobile Bottom Navigation:**
- Fixed bottom bar with 4-5 primary actions
- Icons with labels (text-xs)
- Active indicator above selected tab
- Safe area padding for modern devices

**Top Bar (All Views):**
- Search bar: full-width on mobile, max-w-md on desktop
- Action buttons: Add Item, Create List (right aligned)
- Breadcrumb navigation when deep in context
- Height: h-16 with px-4 md:px-6

### List Components

**Shopping List Display:**
- Card-based container with rounded-lg borders
- Category sections with collapsible headers
- Items within categories: py-3 px-4, border-b between items
- Checkbox on left (20px), item name, quantity/notes, action menu (right)
- Strikethrough text for completed items
- Empty state: centered illustration + helpful text

**Item Cards (Database View):**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: p-4, rounded-lg, hover state elevation
- Item name (font-medium), category badge, frequency indicator
- Last purchased date (text-sm, muted)
- Quick-add button overlaid on hover

**Category Headers:**
- Sticky positioning during scroll
- Flex layout: category name + item count + collapse icon
- Divider line extends full width
- py-2 px-4 for comfortable tap targets

### Form Components

**Add Item Form:**
- Modal overlay or slide-in panel from right
- Stacked form fields with gap-4
- Input fields: h-10, px-3, rounded-md
- Labels above inputs: text-sm, mb-1
- Category dropdown with icons
- Submit button: full-width on mobile, auto on desktop
- Cancel/Close clearly accessible

**Search & Filter Bar:**
- Combined search input with filter dropdown
- Search: leading icon (magnifying glass), h-10
- Filter chips below search (if active): gap-2, removable
- Real-time search results dropdown (absolute positioned)

### Data Display Components

**Frequency Indicators:**
- Badge style: px-2.5 py-0.5, rounded-full, text-xs
- "Daily", "Weekly", "Monthly" with appropriate visual weight
- Positioned next to item name or in metadata row

**Purchase History:**
- Timeline style vertical list
- Date on left, item details on right
- Subtle connecting lines between entries
- Grouped by month with sticky month headers

**Statistics Cards:**
- 3-column grid on desktop (grid-cols-3)
- Each card: p-6, rounded-lg
- Large number (text-3xl), label below (text-sm)
- Icon in top-right corner (24px)

### Interactive Elements

**Buttons:**
- Primary action: px-4 py-2, rounded-md, font-medium
- Secondary: similar size with border treatment
- Icon buttons: w-10 h-10, rounded-md (for compact actions)
- Danger actions (delete): clear visual distinction
- All buttons: hover/active states with subtle transforms

**Checkboxes:**
- Large tap targets: w-5 h-5 minimum
- Custom styled to match brand
- Indeterminate state for partial selections
- Smooth check animation (duration-200)

**Dropdown Menus:**
- Triggered by icon buttons (ellipsis vertical)
- Shadow-lg, rounded-md, py-1
- Menu items: px-4 py-2, hover state
- Dividers between logical groups
- Icons for important actions (16px)

### Feedback Components

**Empty States:**
- Centered content: max-w-sm mx-auto
- Icon or illustration (w-32 h-32)
- Descriptive heading + supporting text
- Primary action button below
- Different states per context (no items, no lists, no results)

**Toast Notifications:**
- Fixed bottom-right on desktop
- Full-width bottom on mobile  
- Auto-dismiss after 4 seconds
- Success/error/info variants
- Slide-in animation

**Loading States:**
- Skeleton screens for list items (animate-pulse)
- Spinner for button actions (inline with text)
- Full-page loader only for initial load

---

## Page-Specific Layouts

**Dashboard/Home:**
- Hero section: Quick stats + recent activity (2-column on desktop)
- Upcoming items to buy (auto-generated list preview)
- Quick actions: Create List, Add Item (prominent buttons)

**Active Shopping List View:**
- Full-width list with category grouping
- Progress indicator at top (X of Y items completed)
- Floating action button for quick add (mobile)
- Completed items collapsed at bottom

**Item Database View:**
- Search/filter bar at top
- Category tabs or sidebar filter
- Grid of item cards with search highlighting
- Bulk action toolbar when items selected

**Item Detail/Edit:**
- Modal or dedicated page
- Form layout with clear sections
- Purchase history timeline
- Frequency chart or visual indicator
- Related items suggestions

---

## Icons & Assets

**Icon Library:** Heroicons (via CDN)
- Navigation: outline style, 20px
- In-content: outline or solid based on emphasis, 20px
- Large feature icons: 24px
- Tiny indicators: 16px

**No Custom Illustrations Needed:** Use icon-based empty states and status indicators for clarity and consistency.

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, bottom nav)
- Tablet: 768px - 1024px (collapsible sidebar)
- Desktop: > 1024px (full sidebar)

**Key Adaptations:**
- Forms: stacked on mobile, 2-column on desktop where logical
- Lists: full-width always, but increase padding on larger screens
- Modals: full-screen on mobile, centered with max-width on desktop
- Statistics: stack on mobile, grid on desktop

---

## Animation Guidelines

**Minimal, Purposeful Motion:**
- Page transitions: none (instant)
- Modal open/close: fade + scale (duration-200)
- Dropdown menus: fade in (duration-150)
- List item check: smooth checkbox animation only
- Hover states: subtle background changes (duration-150)
- Loading: skeleton pulse or spinner only

**No scroll-triggered or decorative animations** - prioritize speed and clarity.