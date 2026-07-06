document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations (Intersection Observer)
    const animateElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || '0s';
                entry.target.style.transitionDelay = delay;
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    // 4. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = contactForm.querySelector('.btn-submit');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Basic UI feedback
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok) {
                formStatus.textContent = 'Message sent successfully!';
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                formStatus.textContent = result.error || 'Failed to send message. Please try again.';
                formStatus.classList.add('error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            formStatus.textContent = 'An error occurred. Please check your connection and try again.';
            formStatus.classList.add('error');
        } finally {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });

    // 5. Falling Leaves Animation
    const heroSection = document.querySelector('.hero');
    
    function createLeaf() {
        if (!heroSection) return;
        
        const leaf = document.createElement('div');
        leaf.classList.add('leaf');
        
        // Randomize leaf appearance
        const classes = ['dark', 'secondary', ''];
        const randomClass = classes[Math.floor(Math.random() * classes.length)];
        if (randomClass) leaf.classList.add(randomClass);
        
        // Randomize starting position (mostly from the right side where the tree is)
        const startPosX = (window.innerWidth * 0.4) + Math.random() * (window.innerWidth * 0.5);
        leaf.style.left = `${startPosX}px`;
        leaf.style.top = `${Math.random() * 80}px`; // Start near the top
        
        // Randomize fall duration and rotation speed
        const duration = 6 + Math.random() * 6; // 6 to 12 seconds
        leaf.style.animationDuration = `${duration}s`;
        
        // Randomize size
        const size = 10 + Math.random() * 12;
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;

        heroSection.appendChild(leaf);

        // Remove leaf after animation completes
        setTimeout(() => {
            leaf.remove();
        }, duration * 1000);
    }

    // Create a new leaf periodically
    setInterval(createLeaf, 400);

    // 6. Bee following cursor
    const cursorBee = document.getElementById('cursor-bee');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let beeX = window.innerWidth / 2;
    let beeY = window.innerHeight / 2;
    
    // Store cursor position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    if (cursorBee) {
        function animateBee() {
            // Calculate distance
            const dx = mouseX - beeX;
            const dy = mouseY - beeY;
            
            // Move bee towards cursor (easing)
            beeX += dx * 0.05;
            beeY += dy * 0.05;

            // Calculate angle for rotation
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;
            
            // Flip the bee vertically if moving left to avoid upside-down bee
            let scaleY = 1;
            if (dx < 0) {
                scaleY = -1;
            }

            // Apply transformation
            cursorBee.style.transform = `translate(${beeX - 20}px, ${beeY - 20}px) rotate(${angle}deg) scaleY(${scaleY})`;
            
            requestAnimationFrame(animateBee);
        }
        animateBee();
    }

    // 7. Parallax Effect on Mouse Move
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        const elements = document.querySelectorAll('.hero-text, .hero-visual');
        
        elements.forEach(el => {
            const speed = el.getAttribute('data-speed') || 0.05;
            
            const moveX = (window.innerWidth / 2 - x) * speed;
            const moveY = (window.innerHeight / 2 - y) * speed;
            
            // Only apply parallax if it has finished intro animating, or if it doesn't have it
            if (el.hasAttribute('data-animate') && !el.classList.contains('is-visible')) {
                return;
            }
            
            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
});
