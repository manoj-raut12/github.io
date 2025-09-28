// Employee Profile Data - Easy to customize for different employees
const employeeData = {
    // Basic Information
    name: "John Doe",
    title: "Software Developer",
    description: "Passionate about creating innovative solutions and building scalable applications. I love turning complex problems into simple, beautiful designs.",
    profilePhoto: "https://via.placeholder.com/400x400/4f46e5/ffffff?text=Profile+Photo",
    
    // About Section
    aboutDescription: "I'm a dedicated software developer with over 5 years of experience in building web applications and mobile solutions. My passion lies in creating user-friendly interfaces and robust backend systems that solve real-world problems.",
    stats: {
        yearsExperience: "5+",
        projectsCompleted: "50+",
        happyClients: "30+"
    },
    
    // Skills
    skills: [
        {
            category: "Frontend Development",
            skills: ["React", "Vue.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "Sass", "Tailwind CSS"]
        },
        {
            category: "Backend Development",
            skills: ["Node.js", "Python", "Java", "C#", "Express.js", "Django", "Spring Boot", "ASP.NET Core"]
        },
        {
            category: "Database & Cloud",
            skills: ["MongoDB", "PostgreSQL", "MySQL", "AWS", "Azure", "Docker", "Kubernetes", "Redis"]
        },
        {
            category: "Tools & Others",
            skills: ["Git", "GitHub", "VS Code", "Figma", "Jira", "Agile", "Scrum", "CI/CD"]
        }
    ],
    
    // Work Experience
    experience: [
        {
            date: "2022 - Present",
            title: "Senior Software Developer",
            company: "TechCorp Solutions",
            description: "Led development of scalable web applications using React and Node.js. Mentored junior developers and implemented CI/CD pipelines that reduced deployment time by 40%."
        },
        {
            date: "2020 - 2022",
            title: "Full Stack Developer",
            company: "InnovateLab",
            description: "Developed full-stack applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality software solutions on time."
        },
        {
            date: "2019 - 2020",
            title: "Junior Developer",
            company: "StartupXYZ",
            description: "Built responsive web applications and contributed to the development of mobile apps. Gained experience in agile development methodologies."
        }
    ],
    
    // Projects
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and inventory management.",
            image: "https://via.placeholder.com/400x200/6366f1/ffffff?text=E-Commerce+Platform",
            technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
            liveUrl: "#",
            githubUrl: "#"
        },
        {
            title: "Task Management App",
            description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
            image: "https://via.placeholder.com/400x200/8b5cf6/ffffff?text=Task+Management",
            technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
            liveUrl: "#",
            githubUrl: "#"
        },
        {
            title: "Weather Dashboard",
            description: "A responsive weather dashboard that displays current weather conditions and forecasts for multiple cities with interactive charts.",
            image: "https://via.placeholder.com/400x200/06b6d4/ffffff?text=Weather+Dashboard",
            technologies: ["JavaScript", "Chart.js", "OpenWeather API", "CSS3"],
            liveUrl: "#",
            githubUrl: "#"
        }
    ],
    
    // Education
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            school: "University of Technology",
            date: "2015 - 2019",
            description: "Graduated with honors. Focused on software engineering, algorithms, and data structures. Completed several projects in web development and mobile applications."
        },
        {
            degree: "Full Stack Web Development Bootcamp",
            school: "Tech Academy",
            date: "2019",
            description: "Intensive 6-month program covering modern web development technologies including React, Node.js, and database management."
        }
    ],
    
    // Contact Information
    contact: {
        email: "john.doe@email.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        social: {
            linkedin: "https://linkedin.com/in/johndoe",
            github: "https://github.com/johndoe",
            twitter: "https://twitter.com/johndoe"
        }
    },
    
    // Resume
    resumeUrl: "#" // Add path to resume PDF
};

// DOM Elements
const elements = {
    // Navigation
    navToggle: document.getElementById('nav-toggle'),
    navMenu: document.getElementById('nav-menu'),
    themeToggle: document.getElementById('theme-toggle'),
    
    // Hero Section
    employeeName: document.getElementById('employee-name'),
    employeeTitle: document.getElementById('employee-title'),
    employeeDescription: document.getElementById('employee-description'),
    profilePhoto: document.getElementById('profile-photo'),
    resumeDownload: document.getElementById('resume-download'),
    
    // About Section
    aboutDescription: document.getElementById('about-description'),
    yearsExperience: document.getElementById('years-experience'),
    projectsCompleted: document.getElementById('projects-completed'),
    happyClients: document.getElementById('happy-clients'),
    
    // Skills Section
    skillsContainer: document.getElementById('skills-container'),
    
    // Experience Section
    experienceContainer: document.getElementById('experience-container'),
    
    // Projects Section
    projectsContainer: document.getElementById('projects-container'),
    
    // Education Section
    educationContainer: document.getElementById('education-container'),
    
    // Contact Section
    contactEmail: document.getElementById('contact-email'),
    contactPhone: document.getElementById('contact-phone'),
    contactLocation: document.getElementById('contact-location'),
    linkedinLink: document.getElementById('linkedin-link'),
    githubLink: document.getElementById('github-link'),
    twitterLink: document.getElementById('twitter-link'),
    contactForm: document.getElementById('contact-form'),
    
    // Footer
    footerName: document.getElementById('footer-name')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupScrollAnimations();
    setupSmoothScrolling();
});

// Initialize application with employee data
function initializeApp() {
    // Update hero section
    elements.employeeName.textContent = employeeData.name;
    elements.employeeTitle.textContent = employeeData.title;
    elements.employeeDescription.textContent = employeeData.description;
    elements.profilePhoto.src = employeeData.profilePhoto;
    elements.profilePhoto.alt = `${employeeData.name} Profile Photo`;
    
    // Update about section
    elements.aboutDescription.textContent = employeeData.aboutDescription;
    elements.yearsExperience.textContent = employeeData.stats.yearsExperience;
    elements.projectsCompleted.textContent = employeeData.stats.projectsCompleted;
    elements.happyClients.textContent = employeeData.stats.happyClients;
    
    // Update contact section
    elements.contactEmail.textContent = employeeData.contact.email;
    elements.contactPhone.textContent = employeeData.contact.phone;
    elements.contactLocation.textContent = employeeData.contact.location;
    elements.linkedinLink.href = employeeData.contact.social.linkedin;
    elements.githubLink.href = employeeData.contact.social.github;
    elements.twitterLink.href = employeeData.contact.social.twitter;
    
    // Update footer
    elements.footerName.textContent = employeeData.name;
    
    // Update resume download link
    elements.resumeDownload.href = employeeData.resumeUrl;
    
    // Populate dynamic sections
    populateSkills();
    populateExperience();
    populateProjects();
    populateEducation();
    
    // Set page title
    document.title = `${employeeData.name} - ${employeeData.title}`;
}

// Populate skills section
function populateSkills() {
    elements.skillsContainer.innerHTML = '';
    
    employeeData.skills.forEach(category => {
        const skillCategory = document.createElement('div');
        skillCategory.className = 'skill-category fade-in';
        
        skillCategory.innerHTML = `
            <h3>${category.category}</h3>
            <div class="skill-list">
                ${category.skills.map(skill => `<span class="skill-item">${skill}</span>`).join('')}
            </div>
        `;
        
        elements.skillsContainer.appendChild(skillCategory);
    });
}

// Populate experience section
function populateExperience() {
    elements.experienceContainer.innerHTML = '';
    
    employeeData.experience.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item fade-in';
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-date">${exp.date}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <div class="timeline-company">${exp.company}</div>
                <p class="timeline-description">${exp.description}</p>
            </div>
        `;
        
        elements.experienceContainer.appendChild(timelineItem);
    });
}

// Populate projects section
function populateProjects() {
    elements.projectsContainer.innerHTML = '';
    
    employeeData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in';
        
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveUrl}" class="project-link" target="_blank">Live Demo</a>
                    <a href="${project.githubUrl}" class="project-link" target="_blank">GitHub</a>
                </div>
            </div>
        `;
        
        elements.projectsContainer.appendChild(projectCard);
    });
}

// Populate education section
function populateEducation() {
    elements.educationContainer.innerHTML = '';
    
    employeeData.education.forEach(edu => {
        const educationCard = document.createElement('div');
        educationCard.className = 'education-card fade-in';
        
        educationCard.innerHTML = `
            <h3 class="education-degree">${edu.degree}</h3>
            <div class="education-school">${edu.school}</div>
            <div class="education-date">${edu.date}</div>
            <p class="education-description">${edu.description}</p>
        `;
        
        elements.educationContainer.appendChild(educationCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile navigation toggle
    elements.navToggle.addEventListener('click', toggleMobileNav);
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Contact form submission
    elements.contactForm.addEventListener('submit', handleContactForm);
    
    // Close mobile nav when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
}

// Toggle mobile navigation
function toggleMobileNav() {
    elements.navMenu.classList.toggle('active');
    elements.navToggle.classList.toggle('active');
}

// Close mobile navigation
function closeMobileNav() {
    elements.navMenu.classList.remove('active');
    elements.navToggle.classList.remove('active');
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle icon
    const icon = elements.themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const icon = elements.themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Handle navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            navbar.style.background = 'rgba(17, 24, 39, 0.98)';
        }
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            navbar.style.background = 'rgba(17, 24, 39, 0.95)';
        }
    }
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        // Reset form
        e.target.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Message sent successfully!', 'success');
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '0.5rem',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Utility function to update employee data
function updateEmployeeData(newData) {
    Object.assign(employeeData, newData);
    initializeApp();
}

// Export for external use
window.EmployeeProfile = {
    updateData: updateEmployeeData,
    data: employeeData
};

// Load theme on page load
loadTheme();
