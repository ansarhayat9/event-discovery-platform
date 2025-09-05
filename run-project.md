# EventSphere - How to Run the Project

## Prerequisites
- Node.js (version 18 or higher)
- npm (comes with Node.js)

## Steps to Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Access the Application
- Open your browser and go to `http://localhost:3000`
- The development server will automatically reload when you make changes

## New Features Added

### ✅ Fixed "Your Ambition" Text Visibility
- The "Your Ambition" text now uses a new `theme-text` class that provides better visibility
- It dynamically changes color based on the selected theme

### ✅ Dynamic Color Theme System
- **8 Color Themes Available**: Blue, Orange, Green, Purple, Red, Pink, Cyan, Yellow
- **Theme Selector**: Located in the header (desktop and mobile)
- **Persistent Storage**: Your theme choice is saved in localStorage
- **Dynamic Updates**: All theme colors update instantly when changed

### 🎨 Theme Colors Include:
- **Blue** (default): Professional and modern
- **Orange**: Energetic and creative  
- **Green**: Fresh and growth-oriented
- **Purple**: Creative and innovative
- **Red**: Bold and attention-grabbing
- **Pink**: Playful and modern
- **Cyan**: Clean and tech-focused
- **Yellow**: Bright and optimistic

## How to Use Theme Selector
1. Look for the "Theme" button in the header
2. Click to open the color palette
3. Select any of the 8 available colors
4. The entire interface will update instantly
5. Your choice is automatically saved

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure
- **Theme System**: `contexts/theme-context.tsx`
- **Theme Selector**: `components/theme-selector.tsx`
- **Updated Components**: All components now use dynamic theme colors
- **CSS Variables**: Dynamic theme colors applied via CSS custom properties

The project is now ready to run with full theme customization functionality!
