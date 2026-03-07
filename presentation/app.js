// presentation/app.js

document.addEventListener("DOMContentLoaded", () => {

    // 1. Intersection Observer for Slide Animations
    const observerOptions = {
        root: document.querySelector('.presentation-container'), // Use the container with overflow-scroll
        rootMargin: '0px',
        threshold: 0.4 // Trigger when 40% of the slide is visible
    };

    const slideObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the .in-view class to trigger CSS animations inside this slide
                entry.target.classList.add('in-view');

                // Update navigation dots
                updateNavDots(entry.target.id);

                // Special handlers for specific slides
                if (entry.target.id === 'laws') {
                    // Trigger the progress bar fill
                    setTimeout(() => {
                        const fill = entry.target.querySelector('.progress-fill');
                        if (fill) fill.style.width = '100%';

                        // Light up markers sequentially
                        const markers = entry.target.querySelectorAll('.marker');
                        markers.forEach((m, idx) => {
                            setTimeout(() => { m.classList.add('active'); }, idx * 500);
                        });
                    }, 800);
                }
            } else {
                // Optional: remove class to replay animation when scrolling back up
                // entry.target.classList.remove('in-view');

                if (entry.target.id === 'laws') {
                    const fill = entry.target.querySelector('.progress-fill');
                    if (fill) fill.style.width = '0%';
                    const markers = entry.target.querySelectorAll('.marker');
                    markers.forEach(m => m.classList.remove('active'));
                }
            }
        });
    }, observerOptions);

    // Observe all slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slideObserver.observe(slide);
    });

    // 2. Navigation Dots Logic
    function updateNavDots(activeId) {
        const dots = document.querySelectorAll('.nav-dots .dot');
        dots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('href') === `#${activeId}`) {
                dot.classList.add('active');
            }
        });
    }

    // Smooth scrolling for dots
    const dots = document.querySelectorAll('.nav-dots .dot');
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = dot.getAttribute('href').substring(1);
            const targetSlide = document.getElementById(targetId);

            // Scroll inside the presentation container
            const container = document.querySelector('.presentation-container');
            container.scrollTo({
                top: targetSlide.offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Initial Trigger for the first slide (if already visible on load)
    setTimeout(() => {
        const introSlide = document.getElementById('intro');
        if (introSlide) introSlide.classList.add('in-view');
    }, 100);

});
