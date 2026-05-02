# Saqib Javid Zargar - Portfolio Website

A modern, responsive portfolio website built with React.js showcasing professional experience, skills, and projects. Features smooth animations, responsive design, and a professional layout.

## 🎨 Features

- ✨ **Smooth Animations** - Fade-in, slide, and float animations throughout the site
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🎯 **Interactive Components** - Navigation, form validation, and smooth scrolling
- 🎨 **Modern Design** - Clean, professional UI with gradient backgrounds and smooth transitions
- ⚡ **Fast Performance** - Optimized React components and CSS
- 📊 **Skills Showcase** - Visual skill cards and proficiency bars
- 💼 **Experience Timeline** - Interactive timeline of professional experience
- 🏆 **Project Highlights** - Key projects and achievements with impact metrics
- 📧 **Contact Form** - Functional contact form for inquiries

## 📋 Project Structure

```
saqib-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Skills.js
│   │   ├── Experience.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── skills.css
│   │   ├── experience.css
│   │   ├── projects.css
│   │   ├── contact.css
│   │   └── footer.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

1. **Extract the project folder**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to `http://localhost:3000`

## 🛠️ Available Commands

### Development
```bash
npm start
```
Runs the app in development mode. The page will reload when you make changes.

### Production Build
```bash
npm build
```
Builds the app for production in the `build` folder.

### Testing
```bash
npm test
```
Runs the test suite.

## 📱 Sections

### 1. **Header & Navigation**
- Sticky header with smooth navigation
- Mobile hamburger menu
- Quick links to all sections

### 2. **Hero Section**
- Professional introduction
- Call-to-action buttons
- Social media links
- Animated floating code icon

### 3. **Skills Section**
- Four skill categories with icons
- 15+ technologies listed
- Proficiency bars with animated progress
- Hover effects on skill tags

### 4. **Experience Timeline**
- Interactive timeline view
- Current and past roles
- Key achievements with checkmarks
- Impact statistics

### 5. **Projects & Achievements**
- 6 key project highlights
- Technologies used for each project
- Impact metrics
- Hackathon achievement highlight

### 6. **Contact Section**
- Contact information cards
- Functional contact form
- Social media links
- Multiple ways to connect

### 7. **Footer**
- Quick navigation links
- Social media links
- Copyright information

## 🎨 Customization

### Update Personal Information
Edit the following files to customize with your information:

**Hero Section** (`src/components/Hero.js`)
- Change name and subtitle
- Update resume download link
- Add your social media URLs

**Skills Section** (`src/components/Skills.js`)
- Update skill categories and items
- Modify proficiency percentages

**Experience Section** (`src/components/Experience.js`)
- Update company name and dates
- Add your achievements
- Modify statistics

**Contact Section** (`src/components/Contact.js`)
- Update email address
- Change phone number
- Update location
- Modify social media links

### Styling Customization

All colors are defined as CSS variables in `src/styles/global.css`:

```css
:root {
  --primary-color: #1f3a93;
  --secondary-color: #ff6b6b;
  --accent-color: #4ecdc4;
  /* ... other variables ... */
}
```

Edit these variables to change the color scheme throughout the entire website.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### Option 2: Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Your site will be live!

### Option 3: GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio"
   ```
3. Run: `npm run build && npm run deploy`

### Option 4: Your Own Server
1. Build: `npm run build`
2. Upload the `build` folder to your server
3. Configure server to serve `index.html` for all routes

## 📊 Performance Optimization

- Code splitting with React.lazy()
- Optimized images and icons from FontAwesome
- CSS animations using GPU-accelerated transforms
- Smooth scroll behavior
- Lazy loading of components

## 🔧 Troubleshooting

**Port 3000 already in use?**
```bash
npm start -- --port 3001
```

**Dependencies installation fails?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build folder not appearing?**
```bash
npm run build
```

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Key Technologies

- **React 18.2.0** - UI framework
- **React DOM** - DOM manipulation
- **CSS3** - Styling with animations
- **Font Awesome 6.4.0** - Icons
- **ES6+ JavaScript** - Modern JavaScript

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact

- Email: saqibjavidzargar@gmail.com
- Phone: +91 9906138257
- Location: Mumbai, India

## 🙏 Credits

Built with ❤️ using React.js

---

**Happy coding! Feel free to customize this portfolio to make it your own!** 🚀
