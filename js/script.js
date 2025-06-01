document.addEventListener('DOMContentLoaded', function() {
    // Constants for animation timings
    const ANIMATION = {
        SHORT: 300,
        MEDIUM: 600,
        LONG: 1000,
        TYPING_SPEED: 20,
        DELAY_BETWEEN_ELEMENTS: 100
    };

    // Set current date and time in footer
    const currentYear = document.getElementById('current-year');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Set current date and user info
    const terminalDate = document.querySelectorAll('.terminal-date');
    terminalDate.forEach(el => {
        el.textContent = "2025-05-27 04:25:11";
    });

    const terminalUser = document.querySelectorAll('.terminal-user');
    terminalUser.forEach(el => {
        el.textContent = "nix-shadow";
    });

    // Handle profile image
    function updateProfileImage() {
        const hexagonBg = document.querySelector('.hexagon-bg');
        if (hexagonBg) {
            // Try with your image first
            const image = new Image();
            image.onload = function() {
                hexagonBg.style.backgroundImage = `url('images/hii.jpg')`;

                // Add animation once image is loaded
                const hexagon = document.querySelector('.hexagon');
                if (hexagon) {
                    setTimeout(() => {
                        hexagon.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            hexagon.style.transform = 'scale(1)';
                        }, 300);
                    }, 500);
                }
            };
            image.onerror = function() {
                // If your image fails to load, use a fallback from a free image service
                const fallbackUrl = `https://ui-avatars.com/api/?name=nix+shadow&background=111927&color=00ff9d&size=500`;
                hexagonBg.style.backgroundImage = `url('${fallbackUrl}')`;
                console.warn('Profile image not found. Using fallback image.');
                console.info('To add your profile picture, place a file named "hii.jpg" in the "images" folder');
            };
            image.src = 'images/hii.jpg';
        }
    }

    // Call this function after a short delay
    setTimeout(updateProfileImage, 500);

    // Enhanced particles.js configuration
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles', {
            particles: {
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#00ff9d', '#0066ff', '#ffffff', '#00ffff']
                },
                shape: {
                    type: ['circle', 'triangle', 'edge'],
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#00ff9d',
                    opacity: 0.2,
                    width: 1,
                    shadow: {
                        enable: true,
                        color: "#00ffff",
                        blur: 5
                    }
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 180,
                        line_linked: {
                            opacity: 0.6
                        }
                    },
                    push: {
                        particles_nb: 6
                    },
                    repulse: {
                        distance: 100,
                        duration: 0.4
                    }
                }
            },
            retina_detect: true
        });
    }

    // Advanced terminal typing effect with realistic cursor
    function typeInTerminal(element, text, delay = 0, callback) {
        if (!element) return;

        const originalText = text || element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--accent-primary)';

        setTimeout(() => {
            let i = 0;
            const interval = setInterval(() => {
                if (i < originalText.length) {
                    element.textContent += originalText.charAt(i);
                    i++;
                } else {
                    clearInterval(interval);
                    if (callback) callback();
                }
            }, ANIMATION.TYPING_SPEED);
        }, delay);
    }

    // Apply typewriter effect to terminal responses
    document.querySelectorAll('.terminal-line .response').forEach((line, index) => {
        const originalText = line.textContent;
        line.textContent = '';

        setTimeout(() => {
            typeInTerminal(line, originalText);
        }, ANIMATION.MEDIUM + (index * 500));
    });

    // Apply typewriter effect to hero title
    const heroTitle = document.querySelector('.typewriter-text');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.innerHTML = ''; // Clear the content

        // Create a span for the text and a span for the cursor
        const textSpan = document.createElement('span');
        const cursorSpan = document.createElement('span');

        cursorSpan.classList.add('cursor');
        cursorSpan.innerHTML = '|';
        cursorSpan.style.marginLeft = '1px';
        cursorSpan.style.animation = 'blink-caret 0.75s step-end infinite';

        heroTitle.appendChild(textSpan);
        heroTitle.appendChild(cursorSpan);

        // Type the text with proper timing
        let i = 0;
        const typeText = function() {
            if (i < originalText.length) {
                textSpan.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeText, ANIMATION.TYPING_SPEED * 1.5);
            }
        };

        // Start typing after a short delay
        setTimeout(typeText, ANIMATION.SHORT);
    }

    // Enhanced mobile navigation
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');

            // Animate hamburger menu to X
            const bars = document.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                bar.classList.toggle('active');

                // Apply different transitions to each bar
                if (bar.classList.contains('active')) {
                    if (index === 0) {
                        bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    } else if (index === 1) {
                        bar.style.opacity = '0';
                    } else if (index === 2) {
                        bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                    }
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });

            // Animate nav items when menu opens
            if (nav.classList.contains('active')) {
                document.querySelectorAll('.nav-item').forEach((item, index) => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-20px)';

                    setTimeout(() => {
                        item.style.transition = 'all 0.3s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100 + (index * 50));
                });
            }
        });
    }

    // Advanced smooth scrolling with progress indicator
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Create a progress indicator
                const indicator = document.createElement('div');
                indicator.style.position = 'fixed';
                indicator.style.top = '0';
                indicator.style.left = '0';
                indicator.style.height = '3px';
                indicator.style.width = '0%';
                indicator.style.backgroundColor = 'var(--accent-primary)';
                indicator.style.zIndex = '1000';
                indicator.style.transition = 'width 0.3s ease-out';
                document.body.appendChild(indicator);

                // Calculate distance to scroll
                const startPosition = window.scrollY;
                const targetPosition = targetElement.getBoundingClientRect().top + startPosition - 80;
                const distance = targetPosition - startPosition;

                // Smooth scroll with custom easing
                const duration = 1000;
                let start = null;

                function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const percentage = Math.min(progress / duration, 1);

                    // Update progress indicator
                    indicator.style.width = `${percentage * 100}%`;

                    // Easing function (easeInOutCubic)
                    const easeInOutCubic = percentage < 0.5
                        ? 4 * percentage * percentage * percentage
                        : 1 - Math.pow(-2 * percentage + 2, 3) / 2;

                    window.scrollTo(0, startPosition + distance * easeInOutCubic);

                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    } else {
                        // Remove indicator when done
                        setTimeout(() => {
                            document.body.removeChild(indicator);
                        }, 300);
                    }
                }

                window.requestAnimationFrame(step);
            }
        });
    });

    // Improved header scroll effect with transparency transition
    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            const maxScroll = 100; // Full effect at 100px scroll

            if (scrollPosition > 0) {
                const opacity = Math.min(scrollPosition / maxScroll * 0.9, 0.9);
                header.style.backgroundColor = `rgba(10, 14, 23, ${0.7 + opacity})`;
                header.style.backdropFilter = `blur(${5 + (scrollPosition / maxScroll * 5)}px)`;
                header.style.boxShadow = `0 ${2 + (scrollPosition / maxScroll * 8)}px ${10 + (scrollPosition / maxScroll * 15)}px rgba(0, 0, 0, ${0.1 + (scrollPosition / maxScroll * 0.2)})`;
                header.classList.add('scrolled');
            } else {
                header.style.backgroundColor = 'rgba(10, 14, 23, 0.7)';
                header.style.backdropFilter = 'blur(5px)';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                header.classList.remove('scrolled');
            }

            animateOnScroll();
        });
    }

    // Enhanced PGP Modal with smoother transitions
    const pgpLinks = document.querySelectorAll('a[href="#"][download="nix-shadow_pgp.asc"], .contact-item:nth-child(3) a');
    const overlay = document.getElementById('overlay');
    const pgpModal = document.getElementById('pgp-modal');
    const closeModal = document.querySelector('.close-modal');
    const copyPgpBtn = document.getElementById('copy-pgp');

    if (pgpLinks.length && overlay && pgpModal && closeModal) {
        pgpLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();

                // Fade in overlay
                overlay.style.display = 'block';
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.style.opacity = '1';
                    overlay.style.transition = 'opacity 0.3s ease';
                }, 10);

                // Zoom in modal
                pgpModal.style.display = 'block';
                pgpModal.style.opacity = '0';
                pgpModal.style.transform = 'translate(-50%, -45%) scale(0.95)';
                setTimeout(() => {
                    pgpModal.style.opacity = '1';
                    pgpModal.style.transform = 'translate(-50%, -50%) scale(1)';
                    pgpModal.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                }, 10);
            });
        });

        const closeModalFunc = function() {
            // Fade out overlay
            overlay.style.opacity = '0';

            // Zoom out modal
            pgpModal.style.opacity = '0';
            pgpModal.style.transform = 'translate(-50%, -45%) scale(0.95)';

            setTimeout(() => {
                overlay.style.display = 'none';
                pgpModal.style.display = 'none';
            }, 300);
        };

        closeModal.addEventListener('click', closeModalFunc);
        overlay.addEventListener('click', closeModalFunc);

        // Add key press escape to close
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && pgpModal.style.display === 'block') {
                closeModalFunc();
            }
        });

        if (copyPgpBtn) {
            copyPgpBtn.addEventListener('click', function() {
                const pgpKeyText = document.querySelector('.pgp-key').textContent;
                navigator.clipboard.writeText(pgpKeyText.trim())
                    .then(() => {
                        const originalText = copyPgpBtn.textContent;

                        // Add success indicator
                        copyPgpBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                        copyPgpBtn.style.backgroundColor = 'var(--success-color)';

                        setTimeout(() => {
                            // Restore button state with smooth transition
                            copyPgpBtn.style.backgroundColor = '';
                            copyPgpBtn.textContent = originalText;
                        }, 2000);
                    })
                    .catch(err => {
                        console.error('Failed to copy text: ', err);

                        // Show error indicator
                        copyPgpBtn.innerHTML = '<i class="fas fa-times"></i> Error';
                        copyPgpBtn.style.backgroundColor = 'var(--danger-color)';

                        setTimeout(() => {
                            copyPgpBtn.style.backgroundColor = '';
                            copyPgpBtn.textContent = 'Copy Key';
                        }, 2000);
                    });
            });
        }
    }

    // Advanced animation on scroll
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
            rect.bottom >= 0
        );
    }

    function animateOnScroll() {
        // Advanced section title animations
        document.querySelectorAll('.section-title').forEach(title => {
            if (isElementInViewport(title) && !title.classList.contains('animated')) {
                title.classList.add('animated');

                // Create the glitch effect on titles
                const text = title.textContent;
                const highlight = title.querySelector('.highlight');
                const highlightText = highlight ? highlight.textContent : '';

                title.innerHTML = '';

                // Main text parts (excluding highlight)
                const mainText = text.replace(highlightText, '');
                const textParts = mainText.split(highlightText);

                if (textParts[0]) {
                    const span = document.createElement('span');
                    span.textContent = textParts[0];
                    span.style.opacity = '0';
                    span.style.transform = 'translateY(20px)';
                    span.style.display = 'inline-block';
                    title.appendChild(span);

                    setTimeout(() => {
                        span.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    }, 100);
                }

                if (highlightText) {
                    const span = document.createElement('span');
                    span.classList.add('highlight');
                    span.textContent = highlightText;
                    span.style.opacity = '0';
                    span.style.transform = 'translateY(20px)';
                    span.style.display = 'inline-block';
                    title.appendChild(span);

                    setTimeout(() => {
                        span.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    }, 300);
                }

                if (textParts[1]) {
                    const span = document.createElement('span');
                    span.textContent = textParts[1];
                    span.style.opacity = '0';
                    span.style.transform = 'translateY(20px)';
                    span.style.display = 'inline-block';
                    title.appendChild(span);

                    setTimeout(() => {
                        span.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    }, 500);
                }

                // Add the line after title with animation
                setTimeout(() => {
                    const line = document.createElement('div');
                    line.style.position = 'absolute';
                    line.style.bottom = '-10px';
                    line.style.left = '0';
                    line.style.height = '3px';
                    line.style.width = '0';
                    line.style.background = 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))';
                    title.appendChild(line);

                    setTimeout(() => {
                        line.style.transition = 'width 0.8s ease';
                        line.style.width = '60%';
                    }, 100);
                }, 700);
            }
        });

        // Animate about image with enhanced effects
        const aboutImage = document.querySelector('.about-image');
        if (aboutImage && isElementInViewport(aboutImage) && !aboutImage.classList.contains('animated')) {
            aboutImage.classList.add('animated');
            aboutImage.style.opacity = '0';
            aboutImage.style.transform = 'scale(0.8) rotate(-5deg)';

            setTimeout(() => {
                aboutImage.style.transition = 'opacity 1s ease, transform 1s ease';
                aboutImage.style.opacity = '1';
                aboutImage.style.transform = 'scale(1) rotate(0)';
            }, 300);
        }

        // Animate about text with paragraph staggering
        const aboutText = document.querySelector('.about-text');
        if (aboutText && isElementInViewport(aboutText) && !aboutText.classList.contains('animated')) {
            aboutText.classList.add('animated');

            const paragraphs = aboutText.querySelectorAll('p');
            paragraphs.forEach((paragraph, index) => {
                paragraph.style.opacity = '0';
                paragraph.style.transform = 'translateX(30px)';

                setTimeout(() => {
                    paragraph.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    paragraph.style.opacity = '1';
                    paragraph.style.transform = 'translateX(0)';
                }, 300 + (index * 200));
            });

            // Animate stats with bouncing effect
            const stats = aboutText.querySelectorAll('.stat');
            stats.forEach((stat, index) => {
                stat.style.opacity = '0';
                stat.style.transform = 'translateY(30px)';

                setTimeout(() => {
                    stat.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    stat.style.opacity = '1';
                    stat.style.transform = 'translateY(0)';
                }, 800 + (index * 150));
            });
        }

        // Enhanced animation for skill categories
        document.querySelectorAll('.skill-category').forEach((category, categoryIndex) => {
            if (isElementInViewport(category) && !category.classList.contains('animated')) {
                category.classList.add('animated');
                category.style.opacity = '0';
                category.style.transform = 'translateY(30px)';

                setTimeout(() => {
                    category.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    category.style.opacity = '1';
                    category.style.transform = 'translateY(0)';

                    // Animate skill bars with delay after category appears
                    const skillBars = category.querySelectorAll('.skill-level');
                    skillBars.forEach((bar, barIndex) => {
                        const width = bar.style.width;
                        bar.style.width = '0';

                        setTimeout(() => {
                            bar.style.transition = 'width 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                            bar.style.width = width;
                        }, 300 + (barIndex * 100));
                    });
                }, 300 + (categoryIndex * 200));
            }
        });

        // Advanced animation for project and certification cards
        const cards = document.querySelectorAll('.project-card, .certification-card, .contact-item');
        cards.forEach((card, index) => {
            if (isElementInViewport(card) && !card.classList.contains('animated')) {
                card.classList.add('animated');
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';

                setTimeout(() => {
                    card.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';

                    // Animate card elements with cascade effect
                    const cardElements = card.querySelectorAll('.project-icon, .project-title, .project-description, .project-tags, .project-links, .certification-icon, .certification-content, .contact-item i, .contact-item div');

                    cardElements.forEach((element, elIndex) => {
                        element.style.opacity = '0';
                        element.style.transform = 'translateY(15px)';

                        setTimeout(() => {
                            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                        }, 300 + (elIndex * 100));
                    });
                }, 200 + (index * 150));
            }
        });

        // Terminal animations
        const terminals = document.querySelectorAll('.terminal:not(.animated)');
        terminals.forEach(terminal => {
            if (isElementInViewport(terminal) && !terminal.classList.contains('animated')) {
                terminal.classList.add('animated');

                // Initial startup animation
                terminal.style.opacity = '0';
                terminal.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    terminal.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    terminal.style.opacity = '1';
                    terminal.style.transform = 'translateY(0)';

                    // Flicker effect after appearing
                    setTimeout(() => {
                        terminal.style.opacity = '0.7';
                        setTimeout(() => {
                            terminal.style.opacity = '1';
                            setTimeout(() => {
                                terminal.style.opacity = '0.9';
                                setTimeout(() => {
                                    terminal.style.opacity = '1';
                                }, 50);
                            }, 30);
                        }, 20);
                    }, 600);
                }, 300);
            }
        });
    }

    // Run animation on scroll initially and on window load
    animateOnScroll();
    window.addEventListener('load', animateOnScroll);

    // Debounce scroll event for better performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }

        scrollTimeout = window.requestAnimationFrame(function() {
            animateOnScroll();
        });
    });

    // Matrix rain effect for cybersecurity theme
    function createMatrixRain() {
        const canvas = document.createElement('canvas');
        canvas.id = 'matrix-rain';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9';
        canvas.style.opacity = '0.07';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        const columns = Math.floor(canvas.width / 15);
        const drops = [];

        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100;
        }

        function draw() {
            ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#00ff9d';
            ctx.font = '15px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = characters.charAt(Math.floor(Math.random() * characters.length));
                ctx.fillText(text, i * 15, drops[i] * 15);

                if (drops[i] * 15 > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }

                drops[i]++;
            }

            window.requestAnimationFrame(draw);
        }

        draw();

        // Handle window resize
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const newColumns = Math.floor(canvas.width / 15);
            if (newColumns > drops.length) {
                for (let i = drops.length; i < newColumns; i++) {
                    drops[i] = Math.random() * -100;
                }
            }
        });
    }

    // Create matrix rain with delay to ensure page is loaded
    setTimeout(createMatrixRain, 1000);

    // Add subtle glitch effects to elements
    function addGlitchEffects() {
        const elements = document.querySelectorAll('.logo, .footer-logo, .terminal-title');

        elements.forEach(el => {
            // Random glitch effect every 5-10 seconds
            setInterval(() => {
                if (Math.random() > 0.7) { // 30% chance of glitch
                    const originalText = el.textContent;
                    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/\\';

                    // Create glitch effect
                    let glitchedText = '';
                    for (let i = 0; i < originalText.length; i++) {
                        if (Math.random() > 0.8) {
                            glitchedText += glitchChars.charAt(Math.floor(Math.random() * glitchChars.length));
                        } else {
                            glitchedText += originalText[i];
                        }
                    }

                    el.textContent = glitchedText;

                    // Add visual glitch
                    el.style.textShadow = `
                        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 rgba(255, 0, 0, 0.7),
                        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 rgba(0, 255, 0, 0.7),
                        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 rgba(0, 0, 255, 0.7)
                    `;

                    // Reset after a short time
                    setTimeout(() => {
                        el.textContent = originalText;
                        el.style.textShadow = '';
                    }, 100 + Math.random() * 200);
                }
            }, 5000 + Math.random() * 5000);
        });
    }

    // Add the glitch effects with delay
    setTimeout(addGlitchEffects, 2000);

    // Add blinking cursor to terminal
    function addBlinkingCursors() {
        document.querySelectorAll('.terminal-line:last-child .command.blink').forEach(cursor => {
            setInterval(() => {
                cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
            }, 600);
        });
    }

    addBlinkingCursors();

    // Add CSS for cursor animation if not already present
    if (!document.getElementById('cursor-style')) {
        const style = document.createElement('style');
        style.id = 'cursor-style';
        style.textContent = `
            @keyframes blink-caret {
                from, to { opacity: 1; }
                50% { opacity: 0; }
            }
            
            .cursor {
                display: inline-block;
                animation: blink-caret 0.75s step-end infinite;
                color: var(--accent-primary);
                font-weight: bold;
            }
            
            .typewriter-text {
                display: inline-block;
                white-space: nowrap;
                overflow: visible !important;
                width: auto !important;
            }
            
            @keyframes hexagon-pulse {
                0% {
                    transform: scale(1);
                    box-shadow: 0 0 0 0 rgba(0, 255, 157, 0);
                }
                50% {
                    transform: scale(1.03);
                    box-shadow: 0 0 0 10px rgba(0, 255, 157, 0.2);
                }
                100% {
                    transform: scale(1);
                    box-shadow: 0 0 0 0 rgba(0, 255, 157, 0);
                }
            }
            
            .hexagon {
                animation: hexagon-pulse 5s infinite alternate;
            }
        `;
        document.head.appendChild(style);
    }
});