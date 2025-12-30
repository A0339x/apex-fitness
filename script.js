/**
 * APEX FITNESS - Phoenix Personal Trainer
 * Interactive JavaScript
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initCounterAnimation();
    initTestimonialSlider();
    initCalendar();
    initCardGlowEffect();
    initFormEffects();
    initSmoothScroll();
});

/**
 * Navigation Functionality
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/**
 * Scroll-triggered Animations
 */
function initScrollEffects() {
    // Add animation class to elements
    const animateElements = document.querySelectorAll(
        '.section-header, .about-content, .service-card, .testimonial-card, ' +
        '.booking-info, .booking-widget, .contact-info, .contact-form, ' +
        '.cert-item, .timeline-item, .info-card'
    );

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Add stagger effect for grid items
                if (entry.target.classList.contains('service-card')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    // Section header animation on scroll
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        const title = header.querySelector('.section-title');
        if (title) {
            const words = title.innerHTML.split(' ');
            title.innerHTML = words.map((word, i) =>
                `<span style="animation-delay: ${i * 0.1}s">${word}</span>`
            ).join(' ');
        }
    });
}

/**
 * Counter Animation for Stats
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    };

    // Trigger when hero section is in view
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                animated = true;
                animateCounters();
            }
        }, { threshold: 0.5 });

        observer.observe(heroStats);
    }
}

/**
 * Testimonial Slider
 */
function initTestimonialSlider() {
    const track = document.querySelector('.slider-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    const totalSlides = cards.length;
    let autoSlideInterval;

    const updateSlider = () => {
        // Move track
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update active states
        cards.forEach((card, i) => {
            card.classList.toggle('active', i === currentIndex);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    };

    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    const stopAutoSlide = () => {
        clearInterval(autoSlideInterval);
    };

    // Event listeners
    nextBtn?.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    prevBtn?.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateSlider();
            stopAutoSlide();
            startAutoSlide();
        });
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        stopAutoSlide();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        startAutoSlide();
    }, { passive: true });

    // Initialize
    updateSlider();
    startAutoSlide();
}

/**
 * Calendar Functionality
 */
function initCalendar() {
    const calendarGrid = document.querySelector('.calendar-grid');
    const currentMonthEl = document.querySelector('.current-month');
    const prevMonthBtn = document.querySelector('.month-btn.prev');
    const nextMonthBtn = document.querySelector('.month-btn.next');
    const timeSlots = document.querySelectorAll('.time-slot');
    const bookBtn = document.querySelector('.book-btn');

    if (!calendarGrid) return;

    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const renderCalendar = () => {
        // Clear existing day cells (keep headers)
        const existingDays = calendarGrid.querySelectorAll('.calendar-day');
        existingDays.forEach(day => day.remove());

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        currentMonthEl.textContent = `${months[month]} ${year}`;

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();

        // Empty cells for days before first day of month
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarGrid.appendChild(emptyDay);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            dayEl.textContent = day;

            const dayDate = new Date(year, month, day);

            // Disable past dates
            if (dayDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
                dayEl.classList.add('disabled');
            } else {
                dayEl.addEventListener('click', () => selectDate(dayEl, dayDate));
            }

            // Highlight selected date
            if (selectedDate && dayDate.toDateString() === selectedDate.toDateString()) {
                dayEl.classList.add('selected');
            }

            calendarGrid.appendChild(dayEl);
        }
    };

    const selectDate = (dayEl, date) => {
        document.querySelectorAll('.calendar-day.selected').forEach(el => {
            el.classList.remove('selected');
        });
        dayEl.classList.add('selected');
        selectedDate = date;
        updateBookButton();
    };

    const updateBookButton = () => {
        if (selectedDate && selectedTime) {
            bookBtn.disabled = false;
            bookBtn.style.opacity = '1';
        } else {
            bookBtn.disabled = true;
            bookBtn.style.opacity = '0.5';
        }
    };

    // Time slot selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            timeSlots.forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            selectedTime = slot.textContent;
            updateBookButton();
        });
    });

    // Month navigation
    prevMonthBtn?.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn?.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    // Book button click
    bookBtn?.addEventListener('click', () => {
        if (selectedDate && selectedTime) {
            const formattedDate = selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            alert(`Booking confirmed for ${formattedDate} at ${selectedTime}!\n\nThis is a demo. In production, this would connect to a booking system.`);
        }
    });

    // Initialize
    renderCalendar();
    updateBookButton();
}

/**
 * Card Glow Effect (follows mouse)
 */
function initCardGlowEffect() {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

/**
 * Form Effects
 */
function initFormEffects() {
    const form = document.querySelector('.contact-form');
    const inputs = form?.querySelectorAll('input, textarea, select');

    if (!form) return;

    // Add focus effects
    inputs?.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('span').textContent;

        // Animation
        submitBtn.querySelector('span').textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate sending (replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 1500));

        submitBtn.querySelector('span').textContent = 'Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        // Reset after delay
        setTimeout(() => {
            form.reset();
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 2000);
    });
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Parallax Effect for Hero
 */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;

    if (hero && scrolled < window.innerHeight) {
        hero.style.setProperty('--scroll', `${scrolled * 0.5}px`);
    }
});

/**
 * Icon Glow Effect on Pointer Movement
 */
document.addEventListener('mousemove', (e) => {
    const icons = document.querySelectorAll('.cert-icon, .service-icon, .info-icon');

    icons.forEach(icon => {
        const rect = icon.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
            Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );

        if (distance < 150) {
            const intensity = 1 - (distance / 150);
            icon.style.boxShadow = `0 0 ${20 * intensity}px rgba(255, 107, 53, ${0.5 * intensity})`;
        } else {
            icon.style.boxShadow = '';
        }
    });
});

/**
 * Loading Animation (Optional)
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
