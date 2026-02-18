// سكربت بسيط للتحكم في القائمة وتجربة المستخدم
        const menuToggle = document.getElementById('mobile-menu');
        const navList = document.getElementById('nav-list');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                navList.classList.toggle('active');
                menuToggle.textContent = navList.classList.contains('active') ? '✕' : '☰';
            });
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if(targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetElement = document.querySelector(targetId);
                    if(targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                    if (navList.classList.contains('active')) {
                        navList.classList.remove('active');
                        menuToggle.textContent = '☰';
                    }
                }
            });
        });