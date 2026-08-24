// ===== Mobile Navigation =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Typing Effect =====
const typedTextSpan = document.getElementById('typed-text');
const roles = ['Data Scientist', 'ML Engineer', 'AI Enthusiast', 'Problem Solver', 'NLP Practitioner'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 100;

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeDelay = 50;
    } else {
        typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeDelay = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeDelay = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeDelay = 500;
    }

    setTimeout(typeEffect, typeDelay);
}

document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
});

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== Education Data =====
const education = [
    {
        degree: 'Master of Science, Applied Data Science',
        institution: 'University of Southern California',
        location: 'Los Angeles, CA',
        period: 'Jan 2025 - Dec 2026',
        description: 'Focusing on advanced data science, machine learning, and big data technologies.'
    },
    {
        degree: 'Bachelor of Technology, Biosciences and Bioengineering',
        institution: 'Indian Institute of Technology, Guwahati',
        location: 'Guwahati, India',
        period: 'Sep 2020 - Jul 2024',
        description: 'Major in Biosciences and Bioengineering, Minor in Mathematics. Institute Merit Scholarship 2021.'
    }
];

// ===== Experience Data =====
const experiences = [
    {
        title: 'Research Intern',
        company: 'Hanyang University ERICA Campus',
        period: 'May 2023 - Jul 2023',
        description: 'Developed and implemented a custom algorithm to process 10+ unique datasets for image classification, achieving a 15-hour weekly time reduction for data analysis team. Streamlined image classification pipeline leveraging MATLAB, decreasing manual labor by 30% and improving efficiency.',
        tags: ['MATLAB', 'Image Classification', 'Data Processing', 'Research']
    },
    {
        title: 'Core Team, Consulting and Analytics Club',
        company: 'IIT Guwahati',
        period: 'May 2021 - Jul 2024',
        description: 'Organized four hackathons and led two training camps, fostering coding and analytical interest within community. Finalist in Cascade Cup Hackathon.',
        tags: ['Leadership', 'Hackathons', 'Mentoring', 'Community']
    }
];

// ===== Projects Data =====
const projects = [
    {
        title: 'CareCollab - AI Patient Case Collaboration System',
        description: 'Built a collaborative platform for managing and analyzing patient cases, supporting real-time contributions from multiple concurrent users and cutting down case review turnaround time by ~30%. Integrated NLP/LLM-based modules to automatically summarize patient histories, reducing manual review effort by ~40%. Constructed backend services and data pipelines to process structured and unstructured medical data, enhancing data retrieval speed by ~25%.',
        icon: 'fa-hospital',
        tags: ['Python', 'NLP', 'LLM', 'Flask', 'Medical Data'],
        live: '#',
        github: 'https://github.com/ATHISH-RAJ-MOHAN/AI-Patient-Case-Collaboration-System.git'
    },
    {
        title: 'ChatDB – Natural Language Interface for Database',
        description: 'Created Flask-based web application to translate natural language queries into SQL using an LLM API, enabling seamless interaction with MySQL databases, supporting advanced operations like multi-table joins, and conditional filtering. Implemented query execution pipelines with error handling, caching, and API usage optimization.',
        icon: 'fa-database',
        tags: ['Python', 'Flask', 'SQL', 'LLM', 'MySQL'],
        live: '#',
        github: 'https://github.com/aadarshghiya/DSCI-551-ChatDB.git'
    },
    {
        title: 'Tumor Detection using Brain MRI',
        description: 'Designed a generalizable and robust deep learning model with image augmentation, attaining 98.4% accuracy in detecting brain tumors from MRI images. Utilized transfer learning to leverage pre-trained models, reducing training time and improving performance by 5%.',
        icon: 'fa-brain',
        tags: ['Deep Learning', 'CNN', 'TensorFlow', 'Medical Imaging'],
        live: '#',
        github: 'https://github.com/aadarshghiya/Tumor-Detection-using-MRI.git'
    },
    {
        title: 'Target Dependence on Features for NYC Taxi Trip Duration',
        description: 'Created web application deploying Streamlit to visualize and predict taxi trip duration, increasing user engagement by 30%. Developed interactive visualizations with Plotly for a 250,000-entry dataset, enhancing communication of complex data to non-technical stakeholders.',
        icon: 'fa-taxi',
        tags: ['Streamlit', 'Plotly', 'Data Visualization', 'Predictive Modeling'],
        live: '#',
        github: 'https://github.com/aadarshghiya/NYC_Taxi_Trips.git'
    }
];

// ===== Certifications Data =====
const certifications = [
    {
        name: 'Azure Fundamentals',
        url: 'https://simpli-web.app.link/e/1iVuuEXyO5b' // replace with your link
    },
    {
        name: 'Deep Learning Specialization [DeepLearning.ai]',
        url: 'https://coursera.org/share/ae99a64dc97f222d00cd14749c91f70c'
    },
    {
        name: 'IBM Data Science Specialization',
        url: 'https://coursera.org/share/fd56b3e91250e4c4443e7d878cdf5ece'
    },
    {
        name: 'IBM Introduction to Data Science Specialization',
        url: 'https://coursera.org/share/361c153d966cdce3c9bc57a07d99f6f2' // replace with your link
    },
    {
        name: 'Kaggle Feature Engineering',
        url: 'https://www.kaggle.com/learn/certification/aadarshsudhirghiya/feature-engineering'
    },
    {
        name: 'CnA Club - Summer Analytics',
    },
    {
        name: 'Python Functions, Files, and Dictionaries',
        url: 'https://coursera.org/share/7967345569a9538dad559f546707436d' // replace with your link
    },
    {
        name: 'Python Basics',
        url: 'https://coursera.org/share/0445550e893272b70d3e11c9480b8f81'
    },
    {
        name: 'Python Data Structures',
        url: 'https://coursera.org/share/397c307fe6e427dc441c3948f4e2ed2f'
    },
    {
        name: 'Programming for Everybody',
        url: 'https://coursera.org/share/6f05a8983ae443581146a5b01e535993' // replace with your link
    },
    {
        name: 'Introduction to Artificial Intelligence (AI)',
        url: 'https://coursera.org/share/3c5ac293d2528bd11ca89b87cec29664'
    }
];

// ===== Render Functions =====
function renderEducation() {
    const grid = document.getElementById('education-grid');
    grid.innerHTML = education.map(edu => `
        <div class="education-card">
            <h3>${edu.degree}</h3>
            <h4>${edu.institution}</h4>
            <span class="education-date">${edu.period}</span>
            <p>${edu.description}</p>
        </div>
    `).join('');
}

function renderExperience() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = experiences.map(exp => `
        <div class="timeline-item">
            <span class="timeline-dot"></span>
            <div class="timeline-content">
                <h3>${exp.title}</h3>
                <h4>${exp.company}</h4>
                <span class="timeline-date">${exp.period}</span>
                <p>${exp.description}</p>
                <div class="timeline-tags">
                    ${exp.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = projects.map(proj => `
        <div class="project-card">
            <div class="project-image">
                <i class="fas ${proj.icon}"></i>
            </div>
            <div class="project-body">
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
                <div class="timeline-tags">
                    ${proj.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${proj.github}" target="_blank"><i class="fab fa-github"></i>Source Code</a>
                </div>
            </div>
        </div>
    `).join('');
}

function renderCertifications() {
    const grid = document.getElementById('certifications-grid');
    grid.innerHTML = certifications.map(cert => {
        const content = `
            <i class="fas fa-certificate"></i>
            <p>${cert.name}</p>
            ${cert.url ? '<i class="fas fa-external-link-alt"></i>' : ''}
        `;
        if (cert.url) {
            return `
                <a href="${cert.url}" target="_blank" class="certification-card certification-link">
                    ${content}
                </a>
            `;
        } else {
            return `
                <div class="certification-card">
                    ${content}
                </div>
            `;
        }
    }).join('');
}

// // ===== Contact Form Handler =====
// document.getElementById('contact-form').addEventListener('submit', function(e) {
//     e.preventDefault();
//     const name = document.getElementById('name').value;
//     const email = document.getElementById('email').value;
//     const subject = document.getElementById('subject').value;
//     const message = document.getElementById('message').value;

//     console.log({ name, email, subject, message });
//     alert('Thank you for your message! I will get back to you soon.');
//     this.reset();
// });

// ===== Initialize All Dynamic Content =====
document.addEventListener('DOMContentLoaded', () => {
    renderEducation();
    renderExperience();
    renderProjects();
    renderCertifications();
});