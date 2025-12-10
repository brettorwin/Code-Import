# CIS Guardian Path - Design Guidelines

## Design Approach
**System Selected**: Material Design with Carbon Design dashboard patterns
**Rationale**: Cybersecurity applications require trust, clarity, and efficient information processing. Material Design provides robust form patterns and feedback systems, while Carbon Design excels at data-heavy enterprise interfaces.

## Core Design Principles
1. **Professional Trust**: Convey security expertise through clean, precise layouts
2. **Information Clarity**: Complex security data must be instantly scannable
3. **Progressive Disclosure**: Guide users through assessments without overwhelming
4. **Status Visibility**: Always show assessment progress and security posture

## Typography

**Font Family**: 
- Primary: Inter (via Google Fonts) - body text, forms, data
- Accent: JetBrains Mono - code snippets, technical identifiers

**Hierarchy**:
- Page Headers: text-3xl font-bold (assessment titles, dashboard headers)
- Section Headers: text-xl font-semibold (control categories, chart titles)
- Body Text: text-base font-normal (question text, descriptions)
- Labels: text-sm font-medium uppercase tracking-wide (form labels, metric labels)
- Data Display: text-2xl font-bold (scores, percentages)
- Technical Text: font-mono text-sm (control IDs, references)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Tight spacing: p-2, gap-2 (form elements, table cells)
- Standard spacing: p-4, gap-4 (card padding, list items)
- Section spacing: p-8, gap-8 (page sections, major components)
- Page margins: px-6 md:px-12 lg:px-16

**Grid System**:
- Dashboard: 12-column grid with gap-6
- Questionnaire: Single column max-w-3xl centered
- Results/Analytics: 2-3 column grid for charts (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with shadow-sm
- Logo left, primary nav center, user menu right
- Height: h-16
- Nav items: Assessment | Dashboard | History | Premium
- Active state: border-b-2 with accent color

**Sidebar (Dashboard View)**:
- Width: w-64 on desktop, collapsible on mobile
- Control framework categories as expandable tree
- Sticky positioning during scroll

### Assessment Components

**Question Cards**:
- White background with border-l-4 (status indicator)
- p-6 padding
- Question number badge (top-right, rounded-full)
- Question text: text-lg font-medium
- Input options with clear radio/checkbox styling
- Help text: text-sm text-gray-600 mt-2

**Progress Indicator**:
- Fixed bottom bar on mobile, top bar on desktop
- Segmented progress with completed/current/upcoming states
- Percentage display: text-sm font-semibold
- Visual: h-2 rounded-full progress bar

**Assessment Flow Navigation**:
- Bottom-fixed on mobile (shadow-lg)
- Buttons: Previous (secondary) | Save Draft | Next (primary)
- Button spacing: gap-4

### Dashboard Components

**Metric Cards**:
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Card structure: p-6, rounded-lg, border
- Metric value: text-3xl font-bold
- Metric label: text-sm uppercase tracking-wide
- Trend indicator: Small arrow icon + percentage
- Risk level color coding on left border (border-l-4)

**Risk Level Indicators**:
- Critical: Red accent
- High: Orange accent  
- Medium: Yellow accent
- Low: Green accent
- Minimal: Blue accent

**Charts & Visualizations**:
- Use Chart.js or Recharts library
- Radar chart: Overall security posture (5-8 control areas)
- Bar chart: Control category scores (horizontal)
- Donut chart: Compliance percentage
- Line chart: Assessment history over time
- Consistent height: h-64 md:h-80 for all charts
- Legend: text-xs below or beside charts

**Assessment History Table**:
- Striped rows for readability
- Columns: Date | Framework | Score | Status | Actions
- Row height: h-12
- Sortable headers with icon
- Action buttons: View Report | Compare | Export

### Forms & Inputs

**Form Structure**:
- Labels: text-sm font-medium mb-2
- Inputs: h-10, rounded-md, border with focus ring
- Radio/Checkbox groups: space-y-3
- Text areas: min-h-24 for comments
- Error states: border-red-500 with text-red-600 message

**Premium Feature Paywall**:
- Modal overlay with backdrop blur
- Card: max-w-2xl, p-8, centered
- Feature comparison: 2-column grid (Free vs Premium)
- Checkmark icons for included features
- Stripe payment button: Large, prominent, w-full
- Trust badges below payment button

### Data Display

**Assessment Results Summary**:
- Hero section: Overall score (text-6xl font-bold) with circular progress
- Description: max-w-prose, text-center
- Key findings: 3-column grid of insight cards
- Recommendations: Numbered list with priority badges

**Control Framework Details**:
- Accordion pattern for control categories
- Each section: Control name, description, assessment status
- Sub-controls: Nested list with indent (pl-8)
- Compliance icons: Pass (checkmark) / Fail (X) / N/A (dash)

### Modals & Overlays

**Export PDF Modal**:
- Options checkboxes: Include charts, Include details, Include recommendations
- File name input
- Export button with loading state

**Payment Success/Error**:
- Centered modal with icon (success: checkmark, error: warning)
- Clear messaging: text-lg
- Next steps / Return to dashboard buttons

## Images

**No large hero images** - This is a professional assessment tool, not a marketing site.

**Icon Usage**:
- Use Heroicons throughout (via CDN)
- Dashboard metrics: Shield, lock, chart icons
- Navigation: Home, clipboard, clock, star icons  
- Status indicators: Check-circle, x-circle, exclamation icons
- Sizes: h-5 w-5 (inline), h-8 w-8 (metric cards), h-12 w-12 (empty states)

**Illustrations** (optional):
- Empty states: Simple line illustrations for "No assessments yet"
- Onboarding: Step-by-step security assessment graphics

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layouts
- Bottom-fixed navigation for assessments
- Collapsible sidebar menu (hamburger)
- Stacked metric cards
- Charts: Scroll horizontally if needed

**Desktop (≥ 768px)**:
- Multi-column dashboards
- Sidebar navigation visible
- Side-by-side comparisons enabled
- Expanded table views

## Accessibility

- Focus indicators: ring-2 ring-offset-2 on all interactive elements
- ARIA labels on all charts and complex components
- Keyboard navigation: Full questionnaire traversal with Tab/Enter
- Color contrast: WCAG AA minimum (4.5:1 for text)
- Screen reader announcements for progress updates and score changes

## Professional Polish

- Subtle shadows: shadow-sm for cards, shadow-md for elevated elements
- Border radius: rounded-lg (8px) standard, rounded-full for badges
- Loading states: Skeleton screens for dashboards, spinners for actions
- Transitions: transition-all duration-200 for hover states
- Consistent spacing rhythm creates professional, organized feel