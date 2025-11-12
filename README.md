# Tailwind Color Finder Documentation

A TypeScript React application that helps you find the closest Tailwind CSS color class for any hex color code.

## 🚀 Features

- **Instant Color Matching**: Paste any hex color and get immediate results
- **Exact Match Detection**: Automatically identifies when your color perfectly matches a Tailwind color
- **Top 10 Matches**: Shows the 10 closest Tailwind colors sorted by similarity
- **One-Click Copy**: Copy both `bg-` and `text-` class names with a single click
- **Visual Comparison**: Side-by-side color swatches for easy comparison
- **TypeScript Support**: Full type safety and IntelliSense support

## 📦 Installation

### Prerequisites

- Node.js 16+ 
- npm or yarn
- React 18+
- TypeScript 4.5+

### Dependencies

```bash
npm install react lucide-react
# or
yarn add react lucide-react
```

### Tailwind CSS Setup

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Configure your `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add Tailwind directives to your CSS:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🎯 Usage

### Basic Usage

```tsx
import TailwindColorPicker from './TailwindColorPicker';

function App() {
  return <TailwindColorPicker />;
}
```

### Input Formats

The tool accepts hex colors in multiple formats:

- With hash: `#3B82F6`
- Without hash: `3B82F6`
- Lowercase: `#3b82f6`
- Uppercase: `#3B82F6`

### Example Inputs

| Input | Best Match |
|-------|-----------|
| `#3B82F6` | `blue-500` |
| `#EF4444` | `red-500` |
| `#10B981` | `emerald-500` |
| `#8B5CF6` | `violet-500` |

## 🏗️ Architecture

### Component Structure

```
TailwindColorPicker/
├── State Management
│   ├── inputColor (string) - User's hex input
│   └── copied (string) - Recently copied class name
├── Color Matching Logic
│   ├── hexToRgb() - Converts hex to RGB
│   ├── colorDistance() - Calculates Euclidean distance
│   └── findClosestColors() - Finds top 10 matches
└── UI Components
    ├── Search Input
    ├── Color Match Cards
    └── Copy Buttons
```

### Type Definitions

```typescript
interface RGB {
  r: number;
  g: number;
  b: number;
}

interface ColorMatch {
  name: string;        // Color family (e.g., "blue")
  shade: string;       // Shade number (e.g., "500")
  hex: string;         // Hex value (e.g., "#3B82F6")
  distance: number;    // Euclidean distance from input
  className: string;   // Full class name (e.g., "blue-500")
  isExact: boolean;    // True if distance is 0
}

type ColorShades = {
  [key: number]: string;
};

type TailwindColorPalette = {
  [colorName: string]: ColorShades;
};
```

## 🔧 API Reference

### Core Functions

#### `hexToRgb(hex: string): RGB | null`

Converts a hex color string to RGB values.

**Parameters:**
- `hex` - Hex color string (with or without #)

**Returns:**
- `RGB` object or `null` if invalid

**Example:**
```typescript
hexToRgb('#3B82F6') // { r: 59, g: 130, b: 246 }
hexToRgb('invalid') // null
```

#### `colorDistance(color1: string, color2: string): number`

Calculates the Euclidean distance between two colors in RGB space.

**Parameters:**
- `color1` - First hex color
- `color2` - Second hex color

**Returns:**
- Distance value (0 = identical, higher = more different)

**Formula:**
```
distance = √[(r₁-r₂)² + (g₁-g₂)² + (b₁-b₂)²]
```

#### `findClosestColors(inputHex: string): ColorMatch[]`

Finds the 10 closest Tailwind colors to the input.

**Parameters:**
- `inputHex` - User's input hex color

**Returns:**
- Array of `ColorMatch` objects sorted by distance

### Utility Functions

#### `copyToClipboard(text: string): void`

Copies text to clipboard and shows confirmation for 2 seconds.

## 🎨 Supported Colors

The tool includes all Tailwind CSS v3+ colors:

### Grayscale Colors
- slate (11 shades)
- gray (11 shades)
- zinc (11 shades)
- neutral (11 shades)
- stone (11 shades)

### Primary Colors
- red, orange, amber, yellow, lime
- green, emerald, teal, cyan, sky
- blue, indigo, violet, purple
- fuchsia, pink, rose

**Total:** 22 color families × 11 shades = 242 colors

## 🧪 Algorithm Details

### Color Matching Algorithm

The tool uses **Euclidean distance in RGB color space** to find similar colors:

1. Convert input hex to RGB
2. Calculate distance to every Tailwind color
3. Sort by distance (ascending)
4. Return top 10 matches

### Why Euclidean Distance?

Euclidean distance is simple, fast, and provides good results for most use cases. While perceptual color spaces (like LAB) offer better accuracy for human perception, RGB Euclidean distance is sufficient for finding close Tailwind matches.

### Performance Optimization

- Uses `useMemo` to cache color calculations
- Processes only 242 colors (negligible computation)
- Updates instantly on input change

## 🎨 Customization

### Styling

The component uses Tailwind utility classes. Customize by modifying class names:

```tsx
// Change primary color scheme
<button className="bg-purple-100 hover:bg-purple-200">
  {/* ... */}
</button>

// Adjust card styling
<div className="bg-white rounded-3xl shadow-2xl">
  {/* ... */}
</div>
```

### Add More Colors

Extend the `tailwindColors` object:

```typescript
const tailwindColors: TailwindColorPalette = {
  // ... existing colors
  custom: {
    500: '#FF6B6B',
    600: '#EE5A5A',
  },
};
```

### Change Results Limit

Modify the slice value in `findClosestColors`:

```typescript
return matches.sort((a, b) => a.distance - b.distance).slice(0, 20); // Show 20 instead of 10
```

## 🐛 Troubleshooting

### Common Issues

**Issue:** Colors not displaying correctly
- **Solution:** Ensure Tailwind CSS is properly configured and imported

**Issue:** Copy button not working
- **Solution:** Check if clipboard API is available (requires HTTPS in production)

**Issue:** Invalid color error
- **Solution:** Ensure input is a valid 6-digit hex code

### Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Clipboard API requires secure context (HTTPS).

## 📝 License

This component is provided as-is for use in your projects.

## 🤝 Contributing

Suggestions for improvements:

1. Add support for RGB/HSL input formats
2. Implement LAB color space for better perceptual matching
3. Add color harmony suggestions
4. Export color palette functionality
5. Dark mode support

## 📚 Resources

- [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors)
- [Color Theory](https://en.wikipedia.org/wiki/Color_difference)
- [Euclidean Distance](https://en.wikipedia.org/wiki/Euclidean_distance)

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**