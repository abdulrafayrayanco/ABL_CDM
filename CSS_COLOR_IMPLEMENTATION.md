# Allied Bank CDM - Tailwind CSS Color & Design Implementation

## 🎨 Color Palette

### Primary Colors (Allied Bank Branding)

| Color Name | Hex Code | Usage | Tailwind Class |
|------------|----------|-------|----------------|
| **ABL Blue** | `#002147` | Primary text, headings, borders | `text-abl-blue`, `bg-abl-blue`, `border-abl-blue` |
| **ABL Orange** | `#F58220` | Accent color, primary buttons, highlights | `text-abl-orange`, `bg-abl-orange`, `border-abl-orange` |
| **Gradient Start** | `#E6F0FA` | Background gradient start (light blue) | `from-abl-gradient-start` |
| **Gradient End** | `#FFFFFF` | Background gradient end (white) | `to-abl-gradient-end` |

### Standard Colors Used

| Color | Hex Code | Usage | Tailwind Class |
|-------|----------|-------|----------------|
| **White** | `#FFFFFF` | Card backgrounds, button backgrounds | `bg-white`, `text-white` |
| **Gray 700** | `#374151` | Body text | `text-gray-700` |
| **Gray 800** | `#1F2937` | Dark text | `text-gray-800` |
| **Gray 600** | `#4B5563` | Secondary text | `text-gray-600` |
| **Gray 200** | `#E5E7EB` | Borders, dividers | `border-gray-200` |
| **Red 600** | `#DC2626` | Error states, cancel buttons | `bg-red-600`, `text-red-600`, `border-red-600` |
| **Green 600** | `#00843D` | Success states | `text-green-600` |

---

## 📐 Layout & Spacing

### Container Layout
```jsx
className="min-h-screen flex flex-col bg-gradient-to-br from-abl-gradient-start to-abl-gradient-end"
```
- **min-h-screen**: Full viewport height
- **flex flex-col**: Vertical flexbox layout
- **bg-gradient-to-br**: Gradient from top-left to bottom-right
- **from-abl-gradient-start to-abl-gradient-end**: Light blue (#E6F0FA) → White (#FFFFFF)

### Card Layout
```jsx
className="bg-white rounded-lg shadow-md p-6 w-full max-w-2xl flex flex-col items-center gap-6"
```
- **bg-white**: White background (#FFFFFF)
- **rounded-lg**: 8px border radius
- **shadow-md**: Medium shadow for depth
- **p-6**: 24px padding all sides
- **max-w-2xl**: Maximum width 672px (600px+ responsive)
- **gap-6**: 24px spacing between child elements

---

## 🔤 Typography

### Headings
```jsx
className="text-xl font-bold text-abl-blue text-center"
```
- **text-xl**: 20px font size
- **font-bold**: Bold weight (700)
- **text-abl-blue**: Allied Bank Blue (#002147)
- **text-center**: Center aligned

### Body Text
```jsx
className="text-base text-gray-700 text-center"
```
- **text-base**: 16px font size
- **text-gray-700**: Dark gray (#374151)

### Small Text
```jsx
className="text-sm text-gray-600"
```
- **text-sm**: 14px font size
- **text-gray-600**: Medium gray (#4B5563)

### Extra Small Text (Footer)
```jsx
className="text-xs text-abl-blue"
```
- **text-xs**: 12px font size

---

## 🔘 Button Styles

### Primary Button (Orange)
```jsx
className="w-56 h-12 bg-abl-orange rounded-md text-base font-bold text-white hover:bg-orange-600 transition-all"
```
- **w-56**: Width 224px
- **h-12**: Height 48px
- **bg-abl-orange**: Orange background (#F58220)
- **rounded-md**: 6px border radius
- **text-white**: White text
- **hover:bg-orange-600**: Darker orange on hover (#EA580C)
- **transition-all**: Smooth transitions

### Secondary Button (Blue Border)
```jsx
className="w-56 h-12 bg-white border-2 border-abl-blue rounded-md text-base font-bold text-abl-blue hover:bg-blue-50"
```
- **bg-white**: White background
- **border-2 border-abl-blue**: 2px blue border (#002147)
- **text-abl-blue**: Blue text (#002147)
- **hover:bg-blue-50**: Light blue on hover

### Button with Orange Border
```jsx
className="w-56 h-12 bg-white border-2 border-abl-orange rounded-md text-base font-bold text-abl-blue hover:bg-abl-orange hover:text-white"
```
- **border-abl-orange**: Orange border (#F58220)
- **hover:bg-abl-orange hover:text-white**: Orange background + white text on hover

### Cancel/Error Button
```jsx
className="flex-1 h-12 bg-white border-2 border-red-600 rounded-md text-base font-bold text-red-600 hover:bg-red-600 hover:text-white"
```
- **border-red-600**: Red border (#DC2626)
- **text-red-600**: Red text
- **hover:bg-red-600 hover:text-white**: Red background on hover

---

## 📝 Input Fields

### Standard Input
```jsx
className="w-72 p-3 border-2 border-gray-200 rounded-md text-base text-center bg-white text-gray-800 focus:border-abl-orange focus:outline-none"
```
- **w-72**: Width 288px
- **p-3**: 12px padding
- **border-2 border-gray-200**: 2px gray border
- **rounded-md**: 6px border radius
- **text-center**: Centered text
- **focus:border-abl-orange**: Orange border on focus (#F58220)
- **focus:outline-none**: Remove default outline

### Active Input
```jsx
className="border-2 border-abl-orange"
```
- Active state shows orange border

### Input Label
```jsx
className="text-sm font-medium text-abl-blue text-left"
```
- **text-sm**: 14px font size
- **font-medium**: Medium weight (500)
- **text-abl-blue**: Blue text (#002147)
- **text-left**: Left aligned

---

## 🎯 Component-Specific Styles

### 1. WelcomeScreen
**Background**: Light blue to white gradient
**Card**: White with shadow
**Buttons**: White with orange border, hover to orange background
**Text**: Blue headings, gray body text

### 2. CashDepositSelection
**Background**: Light blue to white gradient
**Card**: White with shadow
**Option Buttons**: White with gray border, hover to orange
**Icons**: 24px emoji icons

### 3. DialPadCNIC
**Background**: Light blue to white gradient
**Card**: White with shadow
**Inputs**: 288px width, orange border on focus
**Keypad**: White keys with gray border, orange/red action buttons

### 4. Keypad Component
```jsx
// Number keys
className="w-20 h-20 rounded-md text-lg font-bold bg-white border-2 border-gray-200 text-gray-800 hover:bg-gray-100 hover:border-abl-orange"

// Delete button
className="w-20 h-20 rounded-md text-lg font-bold bg-red-600 text-white hover:bg-red-700"

// OK button
className="w-20 h-20 rounded-md text-lg font-bold bg-abl-orange text-white hover:bg-orange-600"
```

### 5. FingerprintPrompt
**Background**: Light blue to white gradient
**Card**: White with shadow
**Icon**: Blue (#002147) with pulse animation
**Text**: Blue heading, gray body text

### 6. FingerprintVerification
**Background**: Light blue to white gradient
**Card**: White with shadow
**Spinner**: Gray border with orange top, rotating animation
**Text**: Blue heading, gray body text

### 7. DialPadAccount
**Background**: Light blue to white gradient
**Card**: White with shadow
**Mode Buttons**: White/Orange toggle buttons
**Input**: Orange border, centered text

### 8. TransactionDetails
**Background**: Light blue to white gradient
**Card**: White with shadow
**Details Card**: White with gray borders
**Labels**: Blue text (#002147)
**Values**: Dark gray text (#1F2937)
**Buttons**: Blue border (Go Back), Orange (Confirm)

### 9. CashInsert
**Background**: Light blue to white gradient
**Card**: White with shadow
**Timer Circle**: Blue (#002147) progress ring
**Timer Text**: Orange (#F58220)
**Denominations**: Orange border chips

### 10. NotesSummary
**Background**: Light blue to white gradient
**Card**: White with shadow
**Table Header**: Blue background (#002147), white text
**Table Rows**: Gray borders
**Grand Total**: Blue label, orange value
**Buttons**: Red border (Cancel), Orange (Confirm)

### 11. TransactionReceipt
**Background**: Light blue to white gradient
**Card**: White with shadow
**Success Icon**: Green (#00843D) circle with white checkmark
**Title**: Green text
**Details**: Blue labels, gray values
**Buttons**: Orange (Print), Blue border (Exit)

### 12. ErrorScreen
**Background**: Light blue to white gradient
**Card**: White with shadow
**Error Icon**: Red (#DC2626) circle with white X
**Title**: Red text
**Buttons**: Orange (Retry), Red border (Exit)

### 13. Header
**Background**: White (#FFFFFF)
**Shadow**: Medium shadow
**Time**: Orange text (#F58220)
**Date**: Dark gray text
**Weather**: Blue text (#002147)

### 14. Footer
**Background**: White (#FFFFFF)
**Shadow**: Medium shadow (top)
**Text**: Blue text (#002147), 12px font size
**Separator**: Gray text

---

## 🎭 Animations

### Pulse Animation
```jsx
className="animate-pulse"
```
Used in: FingerprintPrompt icon

### Spin Animation
```jsx
className="animate-spin"
```
Used in: FingerprintVerification spinner, NotesSummary loader

### Scale Animation
```jsx
className="active:scale-95"
```
Used in: Keypad buttons (press effect)

### Transition
```jsx
className="transition-all duration-300"
```
Used in: All buttons for smooth hover effects

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: Default (< 640px)
- **Tablet**: sm: (≥ 640px)
- **Desktop**: md: (≥ 768px), lg: (≥ 1024px)

### Max Widths
- **Cards**: `max-w-2xl` (672px)
- **Inputs**: `w-72` (288px)
- **Buttons**: `w-56` (224px)

---

## 🌐 RTL Support

### RTL Direction
```jsx
dir={language === 'ur' ? 'rtl' : 'ltr'}
```

### RTL-Specific Classes
```css
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}
```

### Urdu Typography
```jsx
className="urdu-text"
```
```css
.urdu-text {
  font-family: 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif;
  font-size: 1.1em;
}
```

---

## 🔧 Configuration Files

### tailwind.config.js
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'abl-blue': '#002147',
        'abl-orange': '#F58220',
        'abl-gradient-start': '#E6F0FA',
        'abl-gradient-end': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### postcss.config.js
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### global.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans;
  }
}
```

---

## 📊 Color Usage Summary

| Component | Background | Card | Primary Button | Secondary Button | Text |
|-----------|------------|------|----------------|------------------|------|
| WelcomeScreen | Gradient | White | Orange border | - | Blue/Gray |
| CashDepositSelection | Gradient | White | Orange hover | - | Blue/Gray |
| DialPadCNIC | Gradient | White | Orange (OK) | Red (Del) | Blue/Gray |
| FingerprintPrompt | Gradient | White | - | - | Blue/Gray |
| FingerprintVerification | Gradient | White | - | - | Blue/Gray |
| DialPadAccount | Gradient | White | Orange (OK) | Red (Del) | Blue/Gray |
| TransactionDetails | Gradient | White | Orange | Blue border | Blue/Gray |
| CashInsert | Gradient | White | - | - | Blue/Orange |
| NotesSummary | Gradient | White | Orange | Red border | Blue/Orange |
| TransactionReceipt | Gradient | White | Orange | Blue border | Green/Blue |
| ErrorScreen | Gradient | White | Orange | Red border | Red/Gray |
| Header | - | White | - | - | Orange/Blue |
| Footer | - | White | - | - | Blue |

---

## 🚀 Installation & Usage

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm start
```

3. **Build for production:**
```bash
npm run build
```

---

## ✅ Checklist

- ✅ Allied Bank Blue (#002147) - Primary color
- ✅ Allied Bank Orange (#F58220) - Accent color
- ✅ Gradient background (#E6F0FA → #FFFFFF)
- ✅ White cards with shadows
- ✅ Consistent button sizing (224px × 48px)
- ✅ Consistent input sizing (288px width)
- ✅ Typography hierarchy (20px/16px/14px/12px)
- ✅ Hover states on all interactive elements
- ✅ RTL support for Urdu
- ✅ Responsive design
- ✅ Accessibility (ARIA labels)
- ✅ Smooth transitions and animations

---

## 📝 Notes

- All colors follow Allied Bank brand guidelines
- Tailwind CSS v3 is used for compatibility with Create React App
- Custom colors are defined in `tailwind.config.js`
- All components use utility-first Tailwind classes
- No CSS Modules are used (replaced with Tailwind)
- Gradient backgrounds create professional banking atmosphere
- Orange accent color used for primary actions
- Blue used for branding and trust
