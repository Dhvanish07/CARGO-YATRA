# 🚛 Cargoयात्रा

<div align="center">

**Revolutionizing Logistics Through Immersive Technology & Storytelling**

*Where Every Package Has a Story*

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.159.0-000000?style=for-the-badge&logo=three.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 🌟 Overview

Cargoयात्रा is a **next-generation logistics visualization platform** that transforms traditional tracking dashboards into an **immersive, cinematic experience**. Built for modern supply chain stakeholders—shippers, recipients, and operations teams—it combines **real-time data**, **3D animations**, and **storytelling** to make logistics transparent, engaging, and human-centric.

### ✨ Why Cargoयात्रा?

Traditional logistics platforms are cluttered, confusing, and lack emotional connection. Cargoयात्रा solves this by:
- 🎬 **Cinematic UI/UX** - Video backgrounds, smooth animations, neon aesthetics
- 🗺️ **Interactive Tracking** - Live journey visualization with 6-stage progress
- 📊 **Transparent Data** - Real-time telemetry, ETAs, and delay explanations
- 🌍 **Global Reach** - Worldwide logistics news and multi-modal freight options
- 📱 **Responsive Design** - Beautiful on desktop, tablet, and mobile

---

## � Core Features

### 🎥 Cinematic Experience
- **Video Backgrounds** - Looping cargo/freight videos on hero and service pages
- **Animated Navbar** - 3D road with moving car indicator
- **Typewriter Effects** - Dynamic text animations throughout
- **Smooth Transitions** - Framer Motion-powered page transitions
- **3D Elements** - React Three Fiber for floating cargo boxes and globes

### 📦 Smart Tracking System
- **6-Stage Journey Visualization** - Order Placed → Warehouse → In Transit → Customs → Out for Delivery → Delivered
- **Live Telemetry Panel** - Real-time temperature, weight, speed, and location
- **Interactive World Map** - Click to expand, see live route and checkpoints
- **Predictive ETAs** - Smart estimates with delay explanations
- **Multi-Modal Support** - Air, Ocean, and Land freight tracking

### 📰 News & Insights Hub
- **Global Logistics News** - Curated worldwide supply chain updates
- **Trending Articles** - Top stories with engagement metrics
- **Smart Search** - Filter by keyword, date, or category
- **Newsletter Subscription** - Stay updated with weekly insights

### 🏢 About & Trust Signals
- **Mission/Vision/Values** - Clear company positioning
- **Interactive Timeline** - Company milestones with hover effects
- **Certifications** - ISO compliance badges
- **Leadership Team** - Meet the experts
- **Customer Testimonials** - Real feedback from shippers
- **Technology Showcase** - AI, IoT, Blockchain integrations

### 🚚 Service Pages
- **Air Freight** - Fast, global, priority shipping
- **Ocean Freight** - Cost-effective bulk transport
- **Land Freight** - Regional trucking and rail
- Each with video demos, feature cards, and CTAs

---

## 🛠️ Technology Stack

### Frontend Framework
- **React 18** - Modern UI library with hooks
- **Vite** - Lightning-fast build tool and dev server
- **React Router DOM** - Client-side routing

### Styling & Animation
- **Tailwind CSS** - Utility-first CSS with custom neon theme
- **Framer Motion** - Smooth animations and transitions
- **Custom CSS** - Gradients, shadows, and effects

### 3D & Visualization
- **Three.js** - WebGL 3D graphics engine
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F

### Additional Tools
- **PostCSS & Autoprefixer** - CSS processing
- **Git** - Version control
- **npm** - Package management

---

## � Project Structure

```
CARGO-YATRA/
│
├── public/
│   ├── videos/              # Video assets (bg.mp4, air-cargo.mp4, etc.)
│   └── [other assets]
│
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Animated road navbar
│   │   ├── Hero.jsx         # Landing hero section
│   │   ├── Services.jsx     # Service overview cards
│   │   ├── Tracking.jsx     # Tracking input form
│   │   └── ...
│   │
│   ├── components/three/    # 3D React Three Fiber scenes
│   │   ├── HeroScene.jsx    # 3D floating cargo boxes
│   │   ├── TrackingScene.jsx # Globe/map visualization
│   │   └── ...
│   │
│   ├── pages/               # Full page components
│   │   ├── Home.jsx         # Landing page
│   │   ├── About.jsx        # About/company page
│   │   ├── Contact.jsx      # Contact form page
│   │   ├── News.jsx         # News hub
│   │   ├── TrackingPage.jsx # Detailed tracking view
│   │   ├── AirService.jsx   # Air freight page
│   │   ├── OceanService.jsx # Ocean freight page
│   │   └── LandService.jsx  # Land freight page
│   │
│   ├── App.jsx              # Main app component with routing
│   ├── index.css            # Global styles, Tailwind imports
│   └── main.jsx             # React entry point
│
├── .gitignore
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite build configuration
├── README.md                # This file
└── requirements.txt         # Dependency reference
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Dhvanish07/CARGO-YATRA.git
   cd CARGO-YATRA
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install all packages listed in `package.json`:
   - React & React DOM
   - React Router DOM
   - Three.js & React Three Fiber
   - Framer Motion
   - Tailwind CSS
   - Vite & dev dependencies

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   Optimized build output in `dist/` folder

5. **Preview production build**
   ```bash
   npm run preview
   ```---

## 🎨 Key Pages & User Flows

### 🏠 Home Page
- Hero section with video background and 3D floating cargo
- Animated navbar with road and moving car
- Service overview cards (Air/Ocean/Land)
- Tracking input form
- Footer with contact info

### 📦 Tracking Page
- Enter tracking number (e.g., `CY2025001`)
- See 6-stage journey progress with animations
- Live telemetry panel (temperature, weight, speed)
- Interactive world map with route visualization
- Expandable map with checkpoints
- Clear delay explanations and updated ETAs

### ✈️ Service Pages (Air/Ocean/Land)
- Full-screen looping video backgrounds
- Service features in grid cards
- Call-to-action buttons
- Back to home navigation

### 📰 News Page
- Latest logistics news from around the world
- Trending articles sidebar
- Search and filter functionality
- Newsletter subscription form

### 🏢 About Page
- Mission, vision, and values
- Interactive company timeline
- ISO certifications and compliance
- Leadership team profiles
- Customer testimonials
- Technology integrations (AI, IoT, Blockchain)

### 📞 Contact Page
- Contact form (name, email, message)
- Office locations map
- Email and phone details
- Social media links

---

## 🎯 Problem Statement & Solution

### The Problem
Traditional logistics platforms suffer from:
- ❌ Cluttered, confusing interfaces
- ❌ Lack of transparency (hidden delays, unclear statuses)
- ❌ No emotional connection or trust-building
- ❌ Poor mobile experience
- ❌ Limited real-time visibility

### Our Solution: Cargoयात्रा
- ✅ **Cinematic UI** - Beautiful, intuitive, engaging
- ✅ **Full Transparency** - Clear ETAs, delay reasons, live data
- ✅ **Storytelling** - Every shipment is a journey
- ✅ **Mobile-First** - Responsive design for all devices
- ✅ **Real-Time Tracking** - Live updates with 3D visualization

### Impact
- 📈 Increased customer trust and satisfaction
- ⏱️ Reduced support queries (self-service tracking)
- 🌍 Global reach with multi-modal freight options
- 💼 Professional, modern brand image

---

## � Screenshots & Demo

> 🎥 **Live Demo**: [Deploy and add link here]

### Preview
*Add screenshots/GIFs of:*
- Hero section with animated navbar
- Tracking page with journey visualization
- Interactive world map
- News hub
- About page timeline
- Service pages with video backgrounds

---

## 🔮 Future Enhancements

- [ ] **Backend Integration** - Connect to real tracking APIs
- [ ] **User Authentication** - Login/signup for personalized tracking
- [ ] **Push Notifications** - Real-time alerts for shipment updates
- [ ] **Multi-Language Support** - Hindi, Spanish, French, etc.
- [ ] **Mobile App** - React Native version
- [ ] **AI Chatbot** - Smart assistant for tracking queries
- [ ] **Advanced Analytics** - Dashboard for shipping history
- [ ] **Payment Integration** - Book and pay for shipments online

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

Please ensure your code:
- Follows the existing code style
- Includes comments for complex logic
- Is tested on desktop and mobile
- Updates documentation as needed

---

## ⚠️ Important Notes

### Large Files
- Video files (e.g., `public/videos/bg.mp4`) are **>50MB**
- Consider using [Git LFS](https://git-lfs.github.com/) for version control
- For production, host videos on a CDN (Cloudflare, AWS S3, etc.)

### Demo Data
- All tracking data, news, and testimonials are **mock/sample data**
- Integrate with real APIs for production use

### Browser Compatibility
- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- WebGL support required for 3D visualizations

### Performance
- Initial load may be slow due to large video assets
- Optimize videos (compress, reduce resolution) for faster loading
- Consider lazy loading for non-critical assets

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Dhvanish**
- GitHub: [@Dhvanish07](https://github.com/Dhvanish07)
- Repository: [CARGO-YATRA](https://github.com/Dhvanish07/CARGO-YATRA)

---

## 🙏 Acknowledgements

Special thanks to the amazing open-source community:

- **[React](https://react.dev/)** - UI library
- **[Vite](https://vitejs.dev/)** - Build tool
- **[Three.js](https://threejs.org/)** - 3D graphics
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)** - React renderer for Three.js
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[Tailwind CSS](https://tailwindcss.com/)** - CSS framework
- **[React Router](https://reactrouter.com/)** - Routing library

And all contributors who make the web beautiful! 🌐

---

<div align="center">

### 🚛 **Cargoयात्रा – Where Every Package Has a Story** 📦

*Made with ❤️ and lots of ☕*

⭐ **Star this repo if you found it helpful!** ⭐

</div>
