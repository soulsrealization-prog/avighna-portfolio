# Design Guidelines: AI-Powered Product Manager Data Analytics Platform

## Design Approach

**System-Based Approach**: Drawing from modern productivity tools (Linear, Notion) and data analytics platforms (Amplitude, Mixpanel) to create a clean, function-first interface optimized for data analysis and dashboard building.

**Core Principles**:
- Clarity over decoration - every element serves the data story
- Consistent spatial rhythm for cognitive ease
- Information density balanced with breathing room
- Hierarchy through scale and weight, not embellishment

---

## Typography System

**Font Stack**: Inter (primary), JetBrains Mono (data/code)

**Scale**:
- Hero/Dashboard Titles: text-3xl font-semibold (30px)
- Section Headers: text-xl font-semibold (20px)
- Widget Titles: text-lg font-medium (18px)
- Body/Data: text-base font-normal (16px)
- Labels/Captions: text-sm font-medium (14px)
- Metadata: text-xs font-normal (12px)

**Weight Distribution**: Use font-semibold for titles, font-medium for labels, font-normal for content. Numbers in charts use tabular-nums for alignment.

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Page margins: p-8 to p-12
- Card spacing: space-y-4

**Grid Structure**:
- Dashboard builder: 12-column grid system for flexible widget placement
- Sidebar navigation: Fixed 16rem width (w-64)
- Main content area: Fluid with max-w-screen-2xl container
- Responsive breakpoints: Mobile stacks to single column, tablet 2-column, desktop up to 4-column grids

---

## Component Library

### Navigation & Layout
**Top Navigation Bar**: 
- Fixed header (h-16) with app logo left, search center, user profile/settings right
- Includes breadcrumb navigation below for context

**Sidebar Navigation**:
- Persistent left sidebar with icon + label menu items
- Collapsible sections for "Dashboards," "Reports," "Data Sources," "AI Insights"
- Active state indicated with subtle background treatment

### Dashboard Components

**Metric Cards**:
- Compact card design (min-h-32) displaying single KPI
- Large number (text-3xl font-bold) with trend indicator (arrow + percentage)
- Sparkline mini-chart showing 7-day trend
- Subtle border, rounded-lg corners

**Chart Widgets**:
- Standardized widget container with header (title + time range selector + menu)
- Chart area with padding p-6
- Support for line, bar, pie, area charts using Chart.js or Recharts
- Legend positioned below or right depending on chart type
- Responsive sizing: col-span-6 (half width) or col-span-12 (full width)

**Data Tables**:
- Zebra striping for row distinction
- Fixed header with sort indicators
- Compact row height (h-12) with proper vertical alignment
- Pagination controls at bottom

**AI Insight Panel**:
- Dedicated card with distinct header styling
- Natural language query input (rounded-full search bar)
- AI-generated insights displayed as bullet points with confidence indicators
- "Ask a question" placeholder prominently featured

### Interactive Elements

**Drag-and-Drop Builder**:
- Grid overlay (dashed borders) when in edit mode
- Widget placeholder zones with "+" icon to add new widgets
- Drag handles appear on hover (6-dot grip icon)
- Drop zones highlight on drag-over

**Form Controls**:
- Input fields: rounded-md, border, h-10, px-4
- Dropdowns: Consistent height with chevron indicator
- Date pickers: Calendar popup with range selection
- File upload: Drag-drop zone with border-dashed treatment

**Buttons**:
- Primary: rounded-md, px-4, py-2, font-medium
- Secondary: border variant of primary
- Icon buttons: Square (w-10 h-10) with centered icon
- CTAs use backdrop-blur-sm when over images

**Modal Dialogs**:
- Centered overlay with max-w-2xl
- Header with title (text-xl) and close button
- Content area with p-6
- Footer with action buttons aligned right

### Data Visualization Standards
- Use consistent color palette across all charts (6-8 distinct colors for series)
- Gridlines: subtle, dashed for reference without distraction
- Tooltips: Rounded shadow card appearing on hover
- Axis labels: text-sm with appropriate truncation
- Zero baseline for bar/line charts

---

## Page Templates

**Dashboard View**:
- Full-bleed grid layout with customizable 2-4 column arrangement
- Empty state shows "Create your first dashboard" with template gallery
- Edit mode toggle in top-right enables drag-drop reorganization

**Report Builder**:
- Left panel: Data source selector + filter builder
- Center: Preview area showing generated report
- Right panel: AI suggestions and export options
- Split layout with resizable panels

**Data Import Screen**:
- Step-by-step wizard (upload → map fields → preview → confirm)
- Large dropzone area for file upload
- Table preview with column type detection indicators

**AI Insights Hub**:
- Masonry layout (2-3 columns) of insight cards
- Each card shows: finding title, supporting chart, confidence score, action suggestions
- Filter sidebar for time range and metric category

---

## Images

**Not Required**: This is a data-focused application tool without marketing needs. No hero images or decorative imagery needed. Focus on functional iconography (Heroicons) and data visualizations.

---

## Animations

**Minimal Motion**:
- Smooth transitions for panel slides (transition-transform duration-200)
- Chart data updates with ease-in-out timing
- Hover states: subtle scale or opacity shifts (duration-150)
- NO scroll-triggered animations or complex effects