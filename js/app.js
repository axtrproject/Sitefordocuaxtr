document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    const toggleMenu = () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    };

    menuToggle?.addEventListener('click', toggleMenu);
    overlay?.addEventListener('click', toggleMenu);

    // Close menu when clicking a link on mobile
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                toggleMenu();
            }
        });
    });

    // --- Chapter Collapse/Expand ---
    const chapterToggles = document.querySelectorAll('.chapter-toggle');
    chapterToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const chapter = toggle.parentElement;
            chapter.classList.toggle('active');
        });
    });

    // --- Scroll Spy ---
    const subsections = document.querySelectorAll('.doc-subsection');
    const sidebarLinks = document.querySelectorAll('.nav-link');

    const scrollSpy = () => {
        let currentId = '';
        const scrollPosition = window.scrollY + 100;

        subsections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentId = section.getAttribute('id');
            }
        });

        if (currentId) {
            sidebarLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                    // Ensure the parent chapter is expanded
                    const chapter = link.closest('.nav-chapter');
                    if (chapter) chapter.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // Initial check

    // --- Copy Code Blocks ---
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.parentElement.nextElementSibling.querySelector('code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                const originalText = btn.innerText;
                btn.innerText = 'Copied!';
                btn.classList.add('copied');
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('copied');
                }, 2000);
            });
        });
    });

    // --- Smooth Scroll Enhancement ---
    // (Already handled by CSS scroll-behavior: smooth, but we can handle offsets here if needed)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offset = window.innerWidth <= 1024 ? 80 : 40;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
