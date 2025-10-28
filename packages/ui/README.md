# @repo/ui

Shared React component library for the app Frontend project.

## Components

### UI Components

- **Button**: Primary button component with Tailwind styling
- **Card**: Flexible card component with optional title and link functionality
- **Code**: Inline code display component
- **Navbar**: Navigation bar with language switcher
- **Sidebar**: Configurable sidebar navigation

### Chart Components

Interactive chart components powered by [Apache ECharts](https://echarts.apache.org/en/index.html).

- **LineChart**: For trend and time-series data
- **BarChart**: For comparison and categorical data
- **AreaChart**: For filled area charts and cumulative data
- **PieChart**: For proportional and percentage data
- **BaseChart**: Foundation component for custom ECharts configurations

## Usage

### UI Components

```tsx
import { Button, Card, Code, Navbar, Sidebar } from "@repo/ui";
import "@repo/ui/styles.css";

function App() {
  return (
    <Card title="Example">
      <Button appName="web">Click me</Button>
      <Code>console.log("hello")</Code>
    </Card>
  );
}
```

### Chart Components

```tsx
import { LineChart, BarChart, PieChart } from "@repo/ui/charts";

// Line Chart Example
const lineData = {
  xAxis: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  series: [
    { name: "Sales", data: [120, 200, 150, 80, 70, 110] },
    { name: "Revenue", data: [220, 182, 191, 234, 290, 330] },
  ],
};

<LineChart data={lineData} title="Sales Trend" />;

// Bar Chart Example
const barData = {
  xAxis: ["Q1", "Q2", "Q3", "Q4"],
  series: [
    { name: "Target", data: [100, 120, 150, 180] },
    { name: "Actual", data: [90, 110, 140, 170] },
  ],
};

<BarChart data={barData} title="Quarterly Performance" />;

// Area Chart Example
const areaData = {
  xAxis: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  series: [
    { name: "Revenue", data: [220, 182, 191, 234, 290, 330] },
    { name: "Profit", data: [120, 132, 101, 134, 90, 230] },
  ],
};

<AreaChart data={areaData} title="Revenue vs Profit" />;

// Pie Chart Example
const pieData = [
  { name: "Desktop", value: 40 },
  { name: "Mobile", value: 35 },
  { name: "Tablet", value: 25 },
];

<PieChart data={pieData} title="Device Usage" />;
```

### Custom Charts with BaseChart

```tsx
import { BaseChart } from "@repo/ui/charts";

const customOption = {
  title: { text: "Custom Chart" },
  xAxis: { type: "category", data: ["A", "B", "C"] },
  yAxis: { type: "value" },
  series: [{ type: "line", data: [1, 2, 3] }],
};

<BaseChart
  option={customOption}
  style={{ height: "400px" }}
  onChartReady={(echartsInstance) => {
    console.log("Chart ready:", echartsInstance);
  }}
/>;
```

## Chart Features

### Built-in Features

- **Responsive**: Charts automatically adapt to container size
- **Interactive**: Tooltips, legends, and hover effects
- **Animated**: Smooth transitions and animations
- **Accessible**: Keyboard navigation and screen reader support

### Configuration Options

- **Themes**: Support for ECharts themes via the `theme` prop (string or object)
- **Loading States**: Built-in loading indicators with `loading` and `showLoading` props
- **Renderer**: Choose between Canvas and SVG rendering via `opts.renderer`
- **Device Pixel Ratio**: High-DPI display support via `opts.devicePixelRatio`
- **Events**: Custom event handlers via `onEvents` prop
- **Styling**: Custom CSS classes and inline styles
- **Performance**: Lazy loading (`lazyUpdate`) and merge optimization (`notMerge`)

### ECharts Documentation

For advanced configurations and additional chart types, refer to the [Apache ECharts Documentation](https://echarts.apache.org/en/index.html).

### Supported Chart Types

- **Line Charts**: Trend lines, stepped lines, smooth curves
- **Bar Charts**: Vertical/horizontal, stacked, grouped bars
- **Area Charts**: Filled area charts with smooth curves
- **Pie Charts**: Standard, doughnut, rose (radial) variants
- **Scatter Plots**: Point clouds with custom symbols
- **Radar Charts**: Multi-dimensional data visualization
- **Heat Maps**: Matrix data with color encoding
- **Tree Maps**: Hierarchical data with nested rectangles
- **And many more** via the BaseChart component with full ECharts API access

### Next.js Compatibility

- **Client Components**: All chart components use `"use client"` directive
- **SSR Compatible**: Charts render on the client side only
- **Dynamic Imports**: Can be lazy-loaded for performance
- **TypeScript**: Full type safety with ECharts interfaces

### Data Format

All chart components accept data in a structured format:

```tsx
// For LineChart and BarChart
{
  xAxis: string[], // Categories on x-axis
  series: Array<{
    name: string,    // Series name (for legend)
    data: number[],  // Data points
    type?: string    // Chart type override
  }>
}

// For PieChart
Array<{
  name: string,   // Segment name
  value: number   // Segment value
}>
```

## Development

```bash
# Build CSS
pnpm build

# Watch mode
pnpm dev

# Type checking
pnpm check-types

# Linting
pnpm lint
```

## Styling

Components use the `ui:` prefix for Tailwind classes to prevent conflicts with consuming applications.
