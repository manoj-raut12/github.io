# Employee Profile Website

A modern, responsive, and customizable employee profile website perfect for job seekers. This template provides a professional online presence with a clean design and smooth animations.

## 🚀 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with persistent preference
- **Smooth Animations**: Scroll-triggered animations and smooth transitions
- **Interactive Navigation**: Mobile-friendly navigation with smooth scrolling
- **Contact Form**: Functional contact form with validation
- **Easy Customization**: Simple data structure for quick personalization
- **Modern UI**: Clean, professional design with gradient accents
- **SEO Friendly**: Semantic HTML structure for better search visibility

## 📁 Project Structure

```
Digital-Profile/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality and data
└── README.md           # This file
```

## 🎨 Sections Included

1. **Hero Section**: Name, title, description, and call-to-action buttons
2. **About Section**: Personal description and key statistics
3. **Skills Section**: Organized skill categories with visual tags
4. **Experience Section**: Timeline-style work experience
5. **Projects Section**: Featured projects with descriptions and links
6. **Education Section**: Educational background and certifications
7. **Contact Section**: Contact information and functional contact form

## 🛠️ Customization Guide

### Quick Start

1. **Clone or download** the project files
2. **Open `script.js`** and locate the `employeeData` object
3. **Update the information** with your personal details
4. **Open `index.html`** in your browser to see the changes

### Detailed Customization

#### 1. Basic Information

Update the following in the `employeeData` object in `script.js`:

```javascript
const employeeData = {
    // Basic Information
    name: "Your Full Name",
    title: "Your Job Title",
    description: "Your professional description...",
    profilePhoto: "path/to/your/photo.jpg",
    
    // About Section
    aboutDescription: "Detailed about section...",
    stats: {
        yearsExperience: "5+",
        projectsCompleted: "50+",
        happyClients: "30+"
    },
    // ... rest of the data
};
```

#### 2. Skills Section

Modify the skills array to match your expertise:

```javascript
skills: [
    {
        category: "Frontend Development",
        skills: ["React", "Vue.js", "JavaScript", "HTML5", "CSS3"]
    },
    {
        category: "Backend Development", 
        skills: ["Node.js", "Python", "Java", "Express.js"]
    }
    // Add more categories as needed
]
```

#### 3. Work Experience

Update your work history:

```javascript
experience: [
    {
        date: "2022 - Present",
        title: "Senior Developer",
        company: "Your Company",
        description: "Your role description and achievements..."
    }
    // Add more positions
]
```

#### 4. Projects

Showcase your best work:

```javascript
projects: [
    {
        title: "Project Name",
        description: "Project description...",
        image: "path/to/project/image.jpg",
        technologies: ["React", "Node.js", "MongoDB"],
        liveUrl: "https://your-project.com",
        githubUrl: "https://github.com/yourusername/project"
    }
    // Add more projects
]
```

#### 5. Education

Add your educational background:

```javascript
education: [
    {
        degree: "Bachelor of Science in Computer Science",
        school: "Your University",
        date: "2015 - 2019",
        description: "Relevant coursework and achievements..."
    }
    // Add more education entries
]
```

#### 6. Contact Information

Update your contact details:

```javascript
contact: {
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "Your City, State",
    social: {
        linkedin: "https://linkedin.com/in/yourprofile",
        github: "https://github.com/yourusername",
        twitter: "https://twitter.com/yourusername"
    }
}
```

### Visual Customization

#### Colors and Themes

The website uses CSS custom properties for easy color customization. In `styles.css`, modify the `:root` variables:

```css
:root {
    --primary-color: #4f46e5;      /* Main brand color */
    --secondary-color: #6366f1;    /* Secondary color */
    --accent-color: #8b5cf6;       /* Accent color */
    /* ... other variables */
}
```

#### Fonts

Change the font family by updating the Google Fonts import in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Then update the font-family in `styles.css`:

```css
body {
    font-family: 'YourFont', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### Adding Your Resume

1. **Add your resume PDF** to the project folder
2. **Update the resume URL** in the `employeeData` object:

```javascript
resumeUrl: "path/to/your/resume.pdf"
```

### Adding Real Images

Replace placeholder images with your actual photos:

1. **Profile Photo**: Update the `profilePhoto` URL in `employeeData`
2. **Project Images**: Update the `image` property for each project
3. **About Section Image**: Replace the placeholder in the about section

## 🚀 Deployment

### Option 1: GitHub Pages

1. **Create a GitHub repository**
2. **Upload your files** to the repository
3. **Go to Settings** → **Pages**
4. **Select source** as "Deploy from a branch"
5. **Choose main branch** and save
6. **Your site will be live** at `https://yourusername.github.io/repository-name`

### Option 2: Netlify

1. **Drag and drop** your project folder to [Netlify](https://netlify.com)
2. **Your site will be deployed** automatically
3. **Customize the domain** if needed

### Option 3: Vercel

1. **Connect your GitHub repository** to [Vercel](https://vercel.com)
2. **Deploy automatically** with each push
3. **Get a custom domain** for free

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 SEO Optimization

The website includes:

- Semantic HTML structure
- Meta tags for social sharing
- Optimized images with alt text
- Fast loading times
- Mobile-first responsive design

## 🔧 Advanced Customization

### Adding New Sections

1. **Add HTML structure** in `index.html`
2. **Add CSS styles** in `styles.css`
3. **Add data structure** in `script.js`
4. **Add JavaScript functionality** for interactivity

### Custom Animations

The website uses CSS animations and JavaScript intersection observers. You can:

- Modify animation timing in CSS
- Add new animation classes
- Customize scroll-triggered effects

### Form Integration

The contact form is currently set up for demonstration. To make it functional:

1. **Use a service like Formspree** or **Netlify Forms**
2. **Update the form action** in the HTML
3. **Modify the JavaScript** form handler

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the template, please:

1. **Check the documentation** above
2. **Open an issue** on GitHub
3. **Contact the developer**

---

**Happy job hunting! 🎉**

*Remember to keep your profile updated and showcase your best work. Good luck with your job search!*
