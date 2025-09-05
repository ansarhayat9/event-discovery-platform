<img width="1350" height="643" alt="image" src="https://github.com/user-attachments/assets/577ce183-8ea5-414b-9c66-4d154433bb57" />
<img width="1339" height="593" alt="image" src="https://github.com/user-attachments/assets/c6463751-38bc-4049-9cc1-c14a30b4806f" />
<img width="1346" height="546" alt="image" src="https://github.com/user-attachments/assets/3288e4da-7330-4e27-a7e8-5af77061e42e" />
<img width="1351" height="449" alt="image" src="https://github.com/user-attachments/assets/27818d71-3869-4fb5-a3cb-c302c6062910" />





# EventSphere 🎉

A modern, responsive event discovery and management platform built with Next.js 14, TypeScript, and Tailwind CSS. EventSphere helps users discover amazing events, from concerts to conferences, with a beautiful and intuitive interface.

## ✨ Features

- **🎨 Modern UI/UX**: Beautiful, responsive design with dark theme and glassmorphism effects
- **🔍 Event Discovery**: Browse events by category, location, and date
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🎯 Event Categories**: Technology, Music, Art, Business, Health, Food, Gaming, Education
- **📍 Location-based**: Filter events by city and location
- **💫 Interactive Elements**: Smooth animations and hover effects
- **🌙 Dark Theme**: Built-in dark theme with theme switching capability
- **📊 Event Statistics**: View event details, attendee counts, and pricing
- **🎪 Featured Events**: Highlighted events with special styling
- **🔧 TypeScript**: Full type safety and better development experience

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel (recommended)

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/eventsphere.git
   cd eventsphere
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
eventsphere/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── event-card.tsx    # Event card component
│   ├── hero-section.tsx  # Hero section
│   └── ...               # Other components
├── contexts/             # React contexts
├── hooks/                # Custom hooks
├── lib/                  # Utility functions and data
├── public/               # Static assets
├── styles/               # Additional stylesheets
└── ...                   # Configuration files
```

## 🎨 Key Components

- **HeroSection**: Animated hero with glassmorphism effects
- **EventCard**: Interactive event display cards
- **EventFilters**: Category and location filtering
- **FeaturedEvents**: Highlighted event showcase
- **StatsSection**: Platform statistics display
- **Header/Footer**: Navigation and site information



## 🎯 Features Overview

### Event Discovery
- Browse events by category (Technology, Music, Art, etc.)
- Filter by location and city
- View event details including pricing and attendee information
- Featured events with special highlighting

### User Interface
- Responsive design that works on all devices
- Dark theme with beautiful glassmorphism effects
- Smooth animations and transitions
- Interactive elements with hover effects

### Performance
- Optimized images and assets
- Fast loading times
- SEO-friendly structure
- Analytics integration

## 🔧 Customization

### Adding New Event Categories
Edit `lib/events-data.ts` to add new categories:
```typescript
export const eventCategories = [
  "All",
  "Technology",
  "Music",
  "Art",
  "Business",
  "Health",
  "Food",
  "Gaming",
  "Education",
  "Your New Category" // Add here
]
```

### Styling
- Global styles: `app/globals.css`
- Component styles: `styles/` directory
- Tailwind configuration: `tailwind.config.js`



## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vercel](https://vercel.com/) for hosting and analytics



