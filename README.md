# Personal Website

A modern, animated personal portfolio website built with Next.js 16, React 19, and Tailwind CSS.

## ✨ Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Fully responsive design for all devices
- **Performance Optimized**: Static export for fast loading
- **Interactive Elements**: 
  - 3D card effects
  - Particle backgrounds
  - Typewriter effects
  - Smooth scroll animations
- **Sections**:
  - Hero section with animated avatar
  - About me
  - Skills & expertise
  - Projects showcase
  - Work experience
  - Contact information

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/)

## 📦 Installation

`ash
# Clone the repository
git clone https://github.com/Acciy/personal-website.git
cd personal-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
`

## 🏗️ Project Structure

`
src/
├── app/              # Next.js app directory
├── components/       # React components
├── context/          # React context providers
├── data/             # JSON data files
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── styles/           # Global styles
`

## 📝 Customization

### Personal Data
Edit the JSON files in src/data/ to customize:
- profile.json - Personal information
- skills.json - Skills and expertise
- projects.json - Project showcase
- experience.json - Work experience

### Styling
- Colors: Edit 	ailwind.config.ts
- Animations: Modify components in src/components/
- Global styles: src/app/globals.css

## 🚀 Deployment

This project is configured for static export and deployed on Cloudflare Pages.

### Build Command
`ash
npm run build
`

### Output Directory
`
out/
`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Acciy**
- GitHub: [@Acciy](https://github.com/Acciy)

---

⭐ Star this repo if you like it!
