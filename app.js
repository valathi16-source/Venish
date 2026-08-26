document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Populate Data ---
    
    // Update Document Title
    document.title = `${portfolioData.personalInfo.name} - Portfolio`;
    
    // Navbar & Footer Name
    document.getElementById('nav-brand-name').textContent = portfolioData.personalInfo.name.split(' ')[0] + '.';
    document.getElementById('footer-name').textContent = portfolioData.personalInfo.name;
    document.getElementById('copyright-name').textContent = portfolioData.personalInfo.name;
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Resume Links
    document.getElementById('nav-resume-btn').href = portfolioData.personalInfo.resumeLink;
    document.getElementById('about-resume-btn').href = portfolioData.personalInfo.resumeLink;
    
    // Hero Section
    document.getElementById('hero-greeting').textContent = portfolioData.personalInfo.greeting;
    document.getElementById('hero-name').textContent = portfolioData.personalInfo.name;
    document.getElementById('hero-intro').textContent = portfolioData.personalInfo.introduction;
    
    // Set Profile Image
    if (portfolioData.personalInfo.profileImg) {
        document.getElementById('hero-img').src = portfolioData.personalInfo.profileImg;
    }
    
    // Social Links mapping
    const socialIcons = {
        github: "fa-brands fa-github",
        linkedin: "fa-brands fa-linkedin-in",
        twitter: "fa-brands fa-x-twitter",
        instagram: "fa-brands fa-instagram",
        youtube: "fa-brands fa-youtube",
        whatsapp: "fa-brands fa-whatsapp",
        email: "fa-solid fa-envelope"
    };

    const heroSocialContainer = document.getElementById('hero-social-links');
    const footerSocialContainer = document.getElementById('footer-social-links');
    
    Object.entries(portfolioData.socialLinks).forEach(([platform, url]) => {
        if(url && url !== '#') {
            const link = document.createElement('a');
            link.href = url;
            link.className = 'social-btn';
            link.target = '_blank';
            link.innerHTML = `<i class="${socialIcons[platform] || 'fa-solid fa-link'}"></i>`;
            
            heroSocialContainer.appendChild(link.cloneNode(true));
            footerSocialContainer.appendChild(link);
        }
    });

    // About Section
    document.getElementById('about-description').textContent = portfolioData.about.description;
    
    const aboutInfoList = document.getElementById('about-info-list');
    const infoItems = [
        { label: 'Name', value: portfolioData.personalInfo.name },
        { label: 'Email', value: portfolioData.personalInfo.email },
        { label: 'Phone', value: portfolioData.personalInfo.phone },
        { label: 'Location', value: portfolioData.personalInfo.location },
        { label: 'Experience', value: portfolioData.personalInfo.yearsExperience }
    ];
    
    infoItems.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="info-label">${item.label}:</span> <span>${item.value}</span>`;
        aboutInfoList.appendChild(li);
    });

    // Stats
    document.getElementById('stat-exp').textContent = portfolioData.personalInfo.yearsExperience;
    document.getElementById('stat-proj').textContent = portfolioData.personalInfo.projectsCompleted;
    document.getElementById('stat-tech').textContent = portfolioData.personalInfo.technologiesMastered;
    document.getElementById('stat-cert').textContent = portfolioData.personalInfo.certifications;

    // Skills Section
    const skillsContainer = document.getElementById('skills-container');
    Object.entries(portfolioData.skills).forEach(([category, skills]) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skills-category';
        
        const title = document.createElement('h3');
        title.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categoryDiv.appendChild(title);
        
        const grid = document.createElement('div');
        grid.className = 'skills-grid';
        
        skills.forEach(skill => {
            const skillCard = document.createElement('div');
            skillCard.className = 'glass skill-card';
            skillCard.innerHTML = `
                <i class="${skill.icon} skill-icon"></i>
                <div class="skill-info">
                    <div class="skill-name">${skill.name}</div>
                    <div class="skill-level-text">${skill.level}</div>
                    <div class="skill-progress-bg">
                        <div class="skill-progress-fill" style="width: ${skill.level}"></div>
                    </div>
                </div>
            `;
            grid.appendChild(skillCard);
        });
        
        categoryDiv.appendChild(grid);
        skillsContainer.appendChild(categoryDiv);
    });

    // Experience Section
    const expTimeline = document.getElementById('experience-timeline');
    portfolioData.experience.forEach(job => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        
        const techTags = job.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('');
        
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="glass timeline-content">
                <div class="timeline-date">${job.duration}</div>
                <h3 class="timeline-title">${job.position}</h3>
                <div class="timeline-subtitle">${job.company} | ${job.location}</div>
                <p>${job.description}</p>
                <div class="timeline-tech">
                    ${techTags}
                </div>
            </div>
        `;
        expTimeline.appendChild(item);
    });

    // Education Section
    const eduTimeline = document.getElementById('education-timeline');
    portfolioData.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="glass timeline-content">
                <div class="timeline-date">${edu.year}</div>
                <h3 class="timeline-title">${edu.degree}</h3>
                <div class="timeline-subtitle">${edu.institution}</div>
                <p>${edu.description}</p>
            </div>
        `;
        eduTimeline.appendChild(item);
    });

    // Projects Section
    const projectsGrid = document.getElementById('projects-grid');
    portfolioData.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = `glass project-card ${project.category}`;
        card.dataset.category = project.category;
        
        const techTags = project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('');
        
        card.innerHTML = `
            <div class="project-img-wrapper">
                <img src="${project.image}" alt="${project.name}" class="project-img">
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.name}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="timeline-tech" style="margin-bottom: 1rem;">
                    ${techTags}
                </div>
                <div class="project-links">
                    <a href="${project.github}" class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.8rem;"><i class="fa-brands fa-github"></i> Code</a>
                    <a href="${project.liveDemo}" class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.8rem;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
    });

    // Services Section
    const servicesGrid = document.getElementById('services-grid');
    portfolioData.services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'glass service-card';
        card.innerHTML = `
            <i class="${service.icon} service-icon"></i>
            <h3>${service.title}</h3>
            <p style="color: var(--text-muted); margin-top: 1rem;">${service.description}</p>
        `;
        servicesGrid.appendChild(card);
    });

    // Contact Info
    const contactDetails = document.getElementById('contact-details');
    contactDetails.innerHTML = `
        <div class="contact-item">
            <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
            <div>
                <h4 style="margin-bottom: 0.2rem;">Email</h4>
                <a href="mailto:${portfolioData.personalInfo.email}" style="color: var(--text-muted); text-decoration: none;">${portfolioData.personalInfo.email}</a>
            </div>
        </div>
        <div class="contact-item">
            <div class="contact-icon"><i class="fa-solid fa-phone"></i></div>
            <div>
                <h4 style="margin-bottom: 0.2rem;">Phone</h4>
                <span style="color: var(--text-muted);">${portfolioData.personalInfo.phone}</span>
            </div>
        </div>
        <div class="contact-item">
            <div class="contact-icon"><i class="fa-solid fa-location-dot"></i></div>
            <div>
                <h4 style="margin-bottom: 0.2rem;">Location</h4>
                <span style="color: var(--text-muted);">${portfolioData.personalInfo.location}</span>
            </div>
        </div>
    `;


    // --- 2. Interactive Logic & Animations ---

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-xmark');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // Typewriter Effect
    const typewriterText = document.getElementById('typewriter-text');
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    
    function typeWriter() {
        const currentTitle = portfolioData.personalInfo.titles[titleIndex];
        
        if (isDeleting) {
            typewriterText.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        } else {
            typewriterText.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }
        
        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingDelay = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % portfolioData.personalInfo.titles.length;
            typingDelay = 500; // Pause before new word
        }
        
        setTimeout(typeWriter, typingDelay);
    }
    
    setTimeout(typeWriter, 1000); // Initial start delay

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => { card.classList.add('hide'); }, 300);
                }
            });
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('success-msg');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Change button state
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            contactForm.reset();
            
            // Show success message
            successMsg.style.display = 'block';
            
            // Hide after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }, 1500);
    });

    // Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});
