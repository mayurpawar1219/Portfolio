# Portfolio React Application

This is a React.js conversion of the original HTML/CSS/JavaScript portfolio website.

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your system. You can download them from [nodejs.org](https://nodejs.org/).

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd portofolio3-main
```

2. Install all dependencies:
```bash
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- React Scripts 5.0.1 (includes webpack, babel, and other build tools)

### Running the Application

After installing dependencies, start the development server:

```bash
npm start
```

The application will open automatically in your browser at `http://localhost:3000`. If it doesn't, manually navigate to that address.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production to the `build` folder
- `npm test` - Launches the test runner
- `npm run eject` - **Note: This is a one-way operation. Once you eject, you can't go back!**

## 📁 Project Structure

```
portofolio3-main/
├── public/
│   ├── images/          # All image assets
│   └── index.html       # HTML template
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── BackToTop.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   ├── Header.js
│   │   ├── Home.js
│   │   ├── LoadingScreen.js
│   │   ├── Projects.js
│   │   ├── Services.js
│   │   └── hooks/
│   │       └── useInView.js
│   ├── App.js           # Main App component
│   ├── index.js         # Entry point
│   └── index.css        # All styles
├── package.json
└── README.md
```

## 🎨 Features

- **Loading Screen**: Animated loading screen on initial page load
- **Smooth Navigation**: Smooth scrolling navigation with active section highlighting
- **Typing Animation**: Animated typing effect in the Home section
- **Scroll Animations**: Elements reveal on scroll
- **Back to Top Button**: Appears after scrolling down
- **Responsive Design**: Works on all device sizes
- **Contact Form**: Form handling with validation

## 🛠️ Technologies Used

- **React** - UI library
- **React Hooks** - useState, useEffect, useRef
- **CSS3** - Styling and animations
- **Font Awesome** - Icons
- **Google Fonts** - Typography

## 📝 Notes

- All images are stored in the `public/images/` directory
- The contact form currently shows an alert on submit. You can integrate it with email services like EmailJS or a backend API.
- The CV download button needs to be connected to your actual CV file.
- Update social media links in the Footer and Contact components with your actual profiles.

## 🐛 Troubleshooting

If you encounter any issues:

1. **Port already in use**: If port 3000 is busy, React will automatically try the next available port.

2. **Dependencies issues**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again.

3. **Images not loading**: Make sure images are in the `public/images/` folder and paths in components use `/images/` (not `./images/`).

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that you can deploy to any static hosting service.

## 📄 License

This project is open source and available under the original project's license.

---

**Happy Coding! 🎉**
