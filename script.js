document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Scroll Reveal Animation & Count Up
    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger count up for stats
                if (entry.target.classList.contains('stat-card') && !entry.target.dataset.counted) {
                    const numberElement = entry.target.querySelector('.stat-number');
                    if (numberElement) {
                        const target = parseInt(numberElement.getAttribute('data-target'));
                        animateValue(numberElement, 0, target, 2000);
                        entry.target.dataset.counted = "true";
                    }
                }
            }
        });
    };

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Count Up Function
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        // For formatting (e.g. 100% vs 500+)
        const isPercent = obj.nextElementSibling.innerText.includes('%');
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            
            let currentValue = Math.floor(easeProgress * (end - start) + start);
            
            // Add symbols depending on context
            if (targetValueText(end, currentValue, isPercent)) {
                 obj.innerHTML = targetValueText(end, currentValue, isPercent);
            } else {
                 obj.innerHTML = currentValue;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        function targetValueText(target, current, percent) {
            if (target >= 300) return current + "+";
            if (percent) return "%" + current;
            return current;
        }

        window.requestAnimationFrame(step);
    }
});
