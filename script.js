let moon = document.getElementById("moon");

        window.addEventListener("scroll", () => {
            let scroll = window.scrollY;
            moon.style.transform = `translateY(-50%) rotate(${scroll * 0.3}deg)`;
        });
        let earth = document.getElementById("earth");

        window.addEventListener("scroll", () => {
            let scroll = window.scrollY;
            earth.style.transform = `translateY(-50%) rotate(${scroll * (-0.3)}deg)`;
        });
        moon.style.transform = `
translateY(-50%)
rotate(${scroll * 0.5}deg)
scale(${1 + scroll * 0.0005})
`;

       
        function createStarfield(elementId, numberOfStars, size, animationDuration) {
            const layer = document.getElementById(elementId);
            let shadows = [];

           
            for (let i = 0; i < numberOfStars; i++) {
                let x = Math.floor(Math.random() * 2000);
                let y = Math.floor(Math.random() * 2000);
                shadows.push(`${x}px ${y}px white`);
            }

            
            let seamlessShadows = [...shadows];
            for (let i = 0; i < numberOfStars; i++) {
                let parts = shadows[i].split(' ');
                let x = parts[0];
                let y = parseInt(parts[1]) + 2000; 
                seamlessShadows.push(`${x} ${y}px white`);
            }

        
            layer.style.width = `${size}px`;
            layer.style.height = `${size}px`;
            layer.style.boxShadow = seamlessShadows.join(', ');
            layer.style.animationDuration = `${animationDuration}s`;
        }

       
        createStarfield('stars-fast', 100, 2, 40);

        createStarfield('stars-slow', 200, 1, 80);

       
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const href = link.getAttribute('href');
                const box = document.querySelector(`${href} div[class^="box"]`);
                if (box) {
                    box.style.animation = 'none';
                    box.style.opacity = '0';
                    setTimeout(() => {
                        box.style.animation = 'float-animation 3s cubic-bezier(0.16, 1.53, 0.58, 1) forwards';
                    }, 10);
                }
            });
        });

        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('nav ul');

        navToggle?.addEventListener('click', () => {
            navMenu?.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('open');
            });
        });