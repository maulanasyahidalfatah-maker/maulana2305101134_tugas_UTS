document.addEventListener('DOMContentLoaded', () => {

    // ==== Logika Splash Screen (100% Original, durasi diubah) ====
    const splashScreen = document.getElementById('splash-screen');
    const splashLogoContainer = document.querySelector('.splash-logo-container');
    const mainContent = document.getElementById('main-content');
    const heroContent = document.querySelector('.hero-content'); 

    if(splashLogoContainer) {
         splashLogoContainer.classList.add('animate');
    }

    // FIX: Diubah ke 3 detik sesuai prompt
    const totalSplashDisplayTime = 3000; 
    
    // ==== BARU: Variabel Elemen Modal (ditaruh di atas) ====
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalSpecsGrid = document.getElementById('modal-specs-grid');


    setTimeout(() => {
        if(splashScreen) {
            splashScreen.classList.add('fade-out');
        }

        setTimeout(() => {
            if(splashScreen) splashScreen.style.display = 'none';
            if(mainContent) mainContent.classList.add('visible');
            if(heroContent) heroContent.classList.add('start-hero-animation');
            
            initializeMainSite();

        }, 1500);

    }, totalSplashDisplayTime);


    // ==== Fungsi ini membungkus semua kodingan Anda yang lama + FITUR BARU ====
    function initializeMainSite() {

        // --- Navbar Active Link (100% Original) ---
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar nav ul li a');

        function updateActiveLink() {
            let scrollY = window.pageYOffset;
            let currentSectionId = null;
            const navbarHeight = document.querySelector('.navbar').offsetHeight;

            sections.forEach(current => {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - navbarHeight - 50; // Disesuaikan
                const sectionId = current.getAttribute('id');
                
                if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
                    currentSectionId = sectionId;
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSectionId) {
                    link.classList.add('active');
                }
            });

            if (currentSectionId === null && scrollY < 300) {
                const homeLink = document.querySelector('.navbar nav ul li a[href="#home"]');
                if(homeLink) homeLink.classList.add('active');
            }
        }
        updateActiveLink();
        window.addEventListener('scroll', updateActiveLink);

        // --- VIDEO HERO SECTION (100% Original) ---
        const heroVideo = document.getElementById('hero-video');
        if (heroVideo) {
            heroVideo.play().catch(e => {
                console.warn("Video autoplay diblokir atau gagal diputar:", e);
            });
        }
        
        // --- Animasi Logo & Sports Car (About Us) (100% Original) ---
        const zavronLogo = document.getElementById('phoenix-animated-logo');
        const sportsCar = document.getElementById('sports-car-visual');
        let logoAnimationStarted = false; 

        if (zavronLogo && sportsCar) {
            const logoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !logoAnimationStarted) {
                        zavronLogo.classList.add('animate');
                        logoAnimationStarted = true; 
                        logoObserver.unobserve(zavronLogo); 
                    }
                });
            }, { threshold: 0.1 });
            logoObserver.observe(zavronLogo);

            zavronLogo.addEventListener('animationend', () => {
                setTimeout(() => {
                    zavronLogo.style.display = 'none'; 
                    sportsCar.classList.add('visible'); 
                    if (sportsCar.tagName === 'VIDEO') {
                        sportsCar.play().catch(e => console.warn("Video play failed"));
                    }
                }, 1000); 
            });
        }

        // --- Animasi Background Fade (About Us) (100% Original) ---
        const aboutSection = document.getElementById('about-us');
        const aboutBackgrounds = document.querySelectorAll('.about-background-image');
        let currentBgIndex = 0;
        let backgroundCycleInterval;
        let aboutSectionVisible = false;

        function startAboutBackgroundCycle() {
            if (!aboutSectionVisible || aboutBackgrounds.length < 2) return; 
            if (backgroundCycleInterval) clearInterval(backgroundCycleInterval);
            
            aboutBackgrounds.forEach(bg => bg.classList.remove('active-bg'));
            aboutBackgrounds[currentBgIndex].classList.add('active-bg');

            backgroundCycleInterval = setInterval(() => {
                aboutBackgrounds.forEach(bg => bg.classList.remove('active-bg'));
                currentBgIndex = (currentBgIndex + 1) % aboutBackgrounds.length;
                aboutBackgrounds[currentBgIndex].classList.add('active-bg');
            }, 5000); 
        }

        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!aboutSectionVisible) { 
                        aboutSectionVisible = true;
                        startAboutBackgroundCycle();
                    }
                } else {
                    aboutSectionVisible = false;
                    if (backgroundCycleInterval) clearInterval(backgroundCycleInterval);
                }
            });
        }, { threshold: 0.3 });

        if (aboutSection) {
            aboutObserver.observe(aboutSection);
        }

        // --- Animasi "Wah" (Kiri) (100% Original) ---
        // INI YANG MENJALANKAN ANIMASI GESER "ABOUT US"
        const scrollElements = document.querySelectorAll('.about-content');
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        scrollElements.forEach(el => scrollObserver.observe(el));


        /* =================================================================== */
        /* ===== JS UNTUK FITUR DARI PROMPT (DATA & LOGIC BARU) ===== */
        /* =================================================================== */

        // --- Smooth Scroll untuk Navbar ---
        const allNavLinks = document.querySelectorAll('.navbar a[href^="#"], button#nav-contact-btn');
        
        allNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight; 
                let targetId = (this.tagName === 'BUTTON') ? '#contact' : this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - (navbarHeight + 20);

                    window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                    });
                }
            });
        });

        // --- Animasi Scroll-In untuk Section Baru ---
        // INI YANG MEMUNCULKAN "COLLECTION", "CATEGORY", DLL.
        const newScrollElements = document.querySelectorAll('.new-section');
        const newSectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    newSectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        newScrollElements.forEach(el => newSectionObserver.observe(el));


        // --- Database Mobil "Forza Style" (32 Mobil) ---
        const zavronCars = [
            // Merek Sesuai Permintaan
            {
                id: 'bugatti-bolide',
                name: "Bugatti Bolide",
                brand: "Bugatti",
                category: "hypercar",
                img: "/BUGATTI_BOLIDE.jpg",
                desc: "The ultimate track-only expression of the Bugatti W16 engine, prioritizing downforce and minimal weight.",
                specs: { engine: "8.0L W16 Quad-Turbo", cc: 7993, horsepower: 1825, torque: 1850, zeroTo100: 2.17, topSpeed: 500, transmission: "7-Speed DCT", drivetrain: "AWD", weight: 1240 }
            },
            {
                id: 'mercedes-amg-one',
                name: "Mercedes-AMG ONE",
                brand: "Mercedes-AMG",
                category: "hypercar",
                img: "/Mercedes_AMG_ONE.jpg", // Placeholder
                desc: "A street-legal Formula 1 car, integrating an F1 hybrid powertrain with a revolutionary aerodynamic design.",
                specs: { engine: "1.6L V6 Hybrid Turbo", cc: 1599, horsepower: 1049, torque: null, zeroTo100: 2.9, topSpeed: 352, transmission: "7-Speed AMT", drivetrain: "AWD (e-AWD)", weight: 1695 }
            },
            {
                id: 'pagani-utopia',
                name: "Pagani Utopia",
                brand: "Pagani",
                category: "hypercar",
                img: "/Pagani_Utopia.jpg", // Placeholder
                desc: "Pagani's third creation, focusing on lightness, simplicity, and the pure joy of driving with a V12 and manual option.",
                specs: { engine: "6.0L V12 Twin-Turbo (AMG)", cc: 5980, horsepower: 852, torque: 1100, zeroTo100: 2.9, topSpeed: 370, transmission: "7-Speed Manual / AMT", drivetrain: "RWD", weight: 1280 }
            },
            {
                id: 'byd-yangwang-u9',
                name: "BYD Yangwang U9",
                brand: "BYD",
                category: "electric_supercar",
                img: "/BYD_YANGWANG_U9.jpg", // Placeholder
                desc: "A revolutionary electric supercar from BYD, featuring advanced DiSus-X active suspension and quad-motor torque vectoring.",
                specs: { engine: "Quad E-Motor", cc: null, horsepower: 1300, torque: 1680, zeroTo100: 2.36, topSpeed: 309, transmission: "1-Speed Direct", drivetrain: "AWD", weight: 2475 }
            },
            
            // Koenigsegg
            {
                id: 'koenigsegg-jesko',
                name: "Koenigsegg Jesko Absolut",
                brand: "Koenigsegg",
                category: "hypercar",
                img: "/KOENIGGSEGG_JESKO_ABSOLUTE.jpg",
                desc: "The fastest Koenigsegg ever made, engineered with a low-drag profile to reach theoretical speeds over 300 mph.",
                specs: { engine: "5.1L V8 Twin-Turbo", cc: 5065, horsepower: 1600, torque: 1500, zeroTo100: 2.5, topSpeed: 531, transmission: "9-Speed LST", drivetrain: "RWD", weight: 1390 }
            },
            {
                id: 'koenigsegg-regera',
                name: "Koenigsegg Regera",
                brand: "Koenigsegg",
                category: "hypercar",
                img: "/KOENIGGSEGG_REGERA.jpg", // Placeholder
                desc: "A luxury megacar with a unique direct-drive hybrid powertrain, blending extreme performance with comfort.",
                specs: { engine: "5.0L V8 TT + 3 E-Motors", cc: 5000, horsepower: 1500, torque: 2000, zeroTo100: 2.8, topSpeed: 410, transmission: "1-Speed Direct Drive (KDD)", drivetrain: "RWD", weight: 1590 }
            },
             {
                id: 'koenigsegg-gemera',
                name: "Koenigsegg Gemera (HV8)",
                brand: "Koenigsegg",
                category: "hypercar",
                img: "/KOENIGGSEGG_GEMERA.jpg", // Placeholder
                desc: "The world's first 'Mega-GT'. A four-seater hybrid combining V8 power with electric motors for unprecedented family hauling.",
                specs: { engine: "5.0L V8 TT + E-Motor", cc: 5000, horsepower: 2300, torque: 2750, zeroTo100: 1.9, topSpeed: 400, transmission: "9-Speed LST", drivetrain: "AWD", weight: 1988 }
            },

            // Bugatti
            {
                id: 'bugatti-chiron-ss',
                name: "Bugatti Chiron Super Sport 300+",
                brand: "Bugatti",
                category: "hypercar",
                img: "/Bugatti_chiron_300+.jpg", // Placeholder
                desc: "The record-breaking hypercar that became the first production car to break the 300 mph (490 kph) barrier.",
                specs: { engine: "8.0L W16 Quad-Turbo", cc: 7993, horsepower: 1578, torque: 1600, zeroTo100: 2.3, topSpeed: 490, transmission: "7-Speed DCT", drivetrain: "AWD", weight: 1978 }
            },
            {
                id: 'bugatti-divo',
                name: "Bugatti Divo",
                brand: "Bugatti",
                category: "hypercar",
                img: "/BUGATTI_DIVO.jpg", // Placeholder
                desc: "A coachbuilt hypercar based on the Chiron, focused on high-G cornering agility and aerodynamic downforce.",
                specs: { engine: "8.0L W16 Quad-Turbo", cc: 7993, horsepower: 1479, torque: 1600, zeroTo100: 2.4, topSpeed: 380, transmission: "7-Speed DCT", drivetrain: "AWD", weight: 1961 }
            },

            // Pagani
            {
                id: 'pagani-huayra-r',
                name: "Pagani Huayra R",
                brand: "Pagani",
                category: "hypercar",
                img: "/PAGANI_HUAYRA-ZONDA_R.jpg", // Placeholder
                desc: "A track-only masterpiece featuring a bespoke, naturally-aspirated Pagani V12 engine that revs to 9000 RPM.",
                specs: { engine: "6.0L V12 (NA)", cc: 5980, horsepower: 838, torque: 750, zeroTo100: 2.8, topSpeed: 380, transmission: "6-Speed Sequential", drivetrain: "RWD", weight: 1050 }
            },
            {
                id: 'pagani-zonda-r',
                name: "Pagani Zonda R",
                brand: "Pagani",
                category: "hypercar",
                img: "/PAGANI_HUAYRA-ZONDA_R.jpg", // Placeholder
                desc: "The ultimate track evolution of the Zonda, built almost entirely from scratch with a focus on raw performance.",
                specs: { engine: "6.0L V12 (NA, AMG)", cc: 5987, horsepower: 740, torque: 710, zeroTo100: 2.7, topSpeed: 375, transmission: "6-Speed Sequential", drivetrain: "RWD", weight: 1070 }
            },

            // McLaren
            {
                id: 'mclaren-720s',
                name: "McLaren 720S",
                brand: "McLaren",
                category: "supercar",
                img: "/MCLAREN_720S.jpg",
                desc: "A lightweight marvel of aerodynamic design and relentless performance that redefined the supercar class.",
                specs: { engine: "4.0L V8 Twin-Turbo", cc: 3994, horsepower: 710, torque: 770, zeroTo100: 2.9, topSpeed: 341, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1419 }
            },
            {
                id: 'mclaren-p1',
                name: "McLaren P1",
                brand: "McLaren",
                category: "hypercar",
                img: "/McLaren_P1.jpg", // Placeholder
                desc: "Part of the 'Holy Trinity', this hybrid hypercar uses IPAS boost and DRS for an F1-like driving experience.",
                specs: { engine: "3.8L V8 Hybrid Turbo", cc: 3799, horsepower: 903, torque: 900, zeroTo100: 2.8, topSpeed: 350, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1490 }
            },
             {
                id: 'mclaren-senna',
                name: "McLaren Senna",
                brand: "McLaren",
                category: "hypercar",
                img: "/MCLaren_Senna.jpg", // Placeholder
                desc: "The most track-focused road car McLaren has ever built, with extreme aerodynamics and a brutal 800 PS V8.",
                specs: { engine: "4.0L V8 Twin-Turbo", cc: 3994, horsepower: 789, torque: 800, zeroTo100: 2.8, topSpeed: 335, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1309 }
            },

            // Ferrari
            {
                id: 'ferrari-sf90',
                name: "Ferrari SF90 Stradale",
                brand: "Ferrari",
                category: "hypercar",
                img: "/Ferrari_SF90_Stradale.jpg", // Placeholder
                desc: "Ferrari's first-ever PHEV (Plug-in Hybrid), combining a V8 engine with three electric motors for staggering performance.",
                specs: { engine: "4.0L V8 Hybrid Turbo", cc: 3990, horsepower: 986, torque: 800, zeroTo100: 2.5, topSpeed: 340, transmission: "8-Speed DCT", drivetrain: "AWD", weight: 1570 }
            },
             {
                id: 'ferrari-laferrari',
                name: "Ferrari LaFerrari",
                brand: "Ferrari",
                category: "hypercar",
                img: "/Ferrari_LaFerrari.jpg", // Placeholder
                desc: "The definitive Ferrari hypercar. A 'Holy Trinity' member with a V12 KERS hybrid system for instant power.",
                specs: { engine: "6.3L V12 Hybrid (KERS)", cc: 6262, horsepower: 950, torque: 900, zeroTo100: 2.6, topSpeed: 350, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1585 }
            },
            {
                id: 'ferrari-812-comp',
                name: "Ferrari 812 Competizione",
                brand: "Ferrari",
                category: "supercar",
                img: "/Ferrari_812_Competizione.jpg", // Placeholder
                desc: "The ultimate expression of Ferrari's front-engine V12 Berlinetta, with 819 hp and advanced aerodynamics.",
                specs: { engine: "6.5L V12 (NA)", cc: 6496, horsepower: 819, torque: 692, zeroTo100: 2.85, topSpeed: 340, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1487 }
            },

            // Lamborghini
            {
                id: 'lamborghini-revuelto',
                name: "Lamborghini Revuelto",
                brand: "Lamborghini",
                category: "hypercar",
                img: "/Lamborghini_Revuelto.jpg", // Placeholder
                desc: "The successor to the Aventador, Lamborghini's first V12 plug-in hybrid, heralding a new era for the brand.",
                specs: { engine: "6.5L V12 Hybrid", cc: 6498, horsepower: 1001, torque: 725, zeroTo100: 2.5, topSpeed: 350, transmission: "8-Speed DCT", drivetrain: "AWD", weight: 1772 }
            },
            {
                id: 'lamborghini-sian',
                name: "Lamborghini Sián FKP 37",
                brand: "Lamborghini",
                category: "hypercar",
                img: "/Lamborghini_Sián_FKP_37.jpg", // Placeholder
                desc: "Lamborghini's first hybrid, using a supercapacitor for instant electric boost to its legendary V12 engine.",
                specs: { engine: "6.5L V12 Hybrid", cc: 6498, horsepower: 808, torque: 758, zeroTo100: 2.8, topSpeed: 350, transmission: "7-Speed ISR", drivetrain: "AWD", weight: 1620 }
            },
            {
                id: 'lamborghini-huracan-sto',
                name: "Lamborghini Huracán STO",
                brand: "Lamborghini",
                category: "supercar",
                img: "/LAMBORGHINI_HURACAN_STO.jpg", // Placeholder
                desc: "A street-legal version of a Super Trofeo race car, focused on raw, naturally-aspirated V10 track performance.",
                specs: { engine: "5.2L V10 (NA)", cc: 5204, horsepower: 631, torque: 565, zeroTo100: 3.0, topSpeed: 310, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1339 }
            },

            // Porsche
            {
                id: 'porsche-911-gt3rs',
                name: "Porsche 911 GT3 RS (992)",
                brand: "Porsche",
                category: "supercar",
                img: "/Porsche_911_GT3_RS_(992).jpg", // Placeholder
                desc: "A street-legal race car, focused on extreme aerodynamics and track capability with its high-revving flat-six engine.",
                specs: { engine: "4.0L Flat-6 (NA)", cc: 3996, horsepower: 518, torque: 465, zeroTo100: 3.2, topSpeed: 296, transmission: "7-Speed PDK", drivetrain: "RWD", weight: 1450 }
            },
             {
                id: 'porsche-918-spyder',
                name: "Porsche 918 Spyder",
                brand: "Porsche",
                category: "hypercar",
                img: "/Porsche_918_Spyder.jpg", // Placeholder
                desc: "A 'Holy Trinity' member, this hybrid hypercar combines a high-revving V8 with electric motors for AWD traction.",
                specs: { engine: "4.6L V8 Hybrid", cc: 4593, horsepower: 875, torque: 1280, zeroTo100: 2.5, topSpeed: 345, transmission: "7-Speed PDK", drivetrain: "AWD", weight: 1674 }
            },

            // Electric
            {
                id: 'rimac-nevera',
                name: "Rimac Nevera",
                brand: "Rimac",
                category: "electric_hypercar",
                img: "/RIMAC_NEVERA.jpg", // Placeholder
                desc: "The all-electric hypercar that redefined acceleration, holding multiple world records for speed and braking.",
                specs: { engine: "Quad E-Motor", cc: null, horsepower: 1914, torque: 2360, zeroTo100: 1.85, topSpeed: 412, transmission: "1-Speed Direct (x4)", drivetrain: "AWD", weight: 2150 }
            },
            {
                id: 'pininfarina-battista',
                name: "Pininfarina Battista",
                brand: "Pininfarina",
                category: "electric_hypercar",
                img: "Pininfarina_Battista.jpg", // Placeholder
                desc: "Italy's most powerful road car. An electric hyper-GT that blends Rimac's powertrain with timeless Italian design.",
                specs: { engine: "Quad E-Motor", cc: null, horsepower: 1900, torque: 2300, zeroTo100: 1.86, topSpeed: 350, transmission: "1-Speed Direct (x4)", drivetrain: "AWD", weight: 1996 }
            },
            {
                id: 'lotus-evija',
                name: "Lotus Evija",
                brand: "Lotus",
                category: "electric_hypercar",
                img: "/LOTUS_EVIJA.jpg", // Placeholder
                desc: "The first all-electric British hypercar, featuring dramatic 'porous' aerodynamics and over 2000 horsepower.",
                specs: { engine: "Quad E-Motor", cc: null, horsepower: 2011, torque: 1704, zeroTo100: 2.8, topSpeed: 350, transmission: "1-Speed Direct (x4)", drivetrain: "AWD", weight: 1680 }
            },

            // American
            {
                id: 'hennessey-venom-f5',
                name: "Hennessey Venom F5",
                brand: "Hennessey",
                category: "hypercar",
                img: "/honnessey_venom_f5.jpg", // Placeholder
                desc: "An American hypercar built from the ground up to exceed 300 mph, powered by a massive 6.6L V8 named 'Fury'.",
                specs: { engine: "6.6L V8 Twin-Turbo", cc: 6555, horsepower: 1817, torque: 1617, zeroTo100: 2.6, topSpeed: 500, transmission: "7-Speed AMT", drivetrain: "RWD", weight: 1360 }
            },
            {
                id: 'ssc-tuatara',
                name: "SSC Tuatara",
                brand: "SSC",
                category: "hypercar",
                img: "/SSC_TUATARA.jpg", // Placeholder
                desc: "A lightweight American hypercar with an extremely low drag coefficient, designed for one thing: top speed.",
                specs: { engine: "5.9L V8 Twin-Turbo", cc: 5900, horsepower: 1750, torque: 1735, zeroTo100: 2.5, topSpeed: 475, transmission: "7-Speed AMT", drivetrain: "RWD", weight: 1247 }
            },
            {
                id: 'czinger-21c',
                name: "Czinger 21C",
                brand: "Czinger",
                category: "hypercar",
                img: "/Czinger_21C.jpg", // Placeholder
                desc: "A 3D-printed American hybrid hypercar with a unique tandem seating arrangement and a high-revving V8.",
                specs: { engine: "2.88L V8 Hybrid TT", cc: 2880, horsepower: 1250, torque: 1440, zeroTo100: 1.9, topSpeed: 452, transmission: "7-Speed Sequential", drivetrain: "AWD", weight: 1250 }
            },
            {
                id: 'ford-gt-mk-iv',
                name: "Ford GT Mk IV",
                brand: "Ford",
                category: "hypercar",
                img: "FORD_GT_MK_IV.jpg", // Placeholder
                desc: "The ultimate track-only evolution of the Ford GT, with a unique long-tail body and an 800 hp EcoBoost engine.",
                specs: { engine: "3.5L V6 Twin-Turbo", cc: 3497, horsepower: 800, torque: null, zeroTo100: 2.7, topSpeed: 340, transmission: "6-Speed Sequential", drivetrain: "RWD", weight: 1385 }
            },
            
            // JDM
             {
                id: 'lexus-lfa',
                name: "Lexus LFA",
                brand: "Lexus",
                category: "supercar",
                img: "/LEXUS_LFA.jpg", // Placeholder
                desc: "A legendary Japanese supercar renowned for its carbon-fiber body and one of the best-sounding V10 engines ever made.",
                specs: { engine: "4.8L V10 (NA)", cc: 4805, horsepower: 552, torque: 480, zeroTo100: 3.7, topSpeed: 325, transmission: "6-Speed ASG", drivetrain: "RWD", weight: 1480 }
            },

            // British
            {
                id: 'aston-martin-valkyrie',
                name: "Aston Martin Valkyrie",
                brand: "Aston Martin",
                category: "hypercar",
                img: "/ASTON_MARTIN_VALKYRIE.jpg", // Placeholder
                desc: "A road-legal hypercar born from F1, co-developed with Red Bull Racing, featuring a 11,000 RPM Cosworth V12.",
                specs: { engine: "6.5L V12 Hybrid (Cosworth)", cc: 6499, horsepower: 1160, torque: 900, zeroTo100: 2.5, topSpeed: 355, transmission: "7-Speed DCT", drivetrain: "RWD", weight: 1270 }
            }
        ];

        const blogPosts = [
            { title: "The Future is Electric", img: "/RIMAC_NEVERA.jpg", excerpt: "Exploring how electric powertrains are shattering performance records." },
            { title: "Aerodynamics: The Art of Speed", img: "/KOENIGGSEGG_JESKO_ABSOLUTE.jpg", excerpt: "A deep dive into the design that allows hypercars to slice through the air." },
            { title: "Inside ZAVRON: Our Vision", img: "/BUGATTI_BOLIDE.jpg", excerpt: "An exclusive look at the philosophy that drives our pursuit of perfection." }
        ];

        
        /* =================================================================== */
        /* ===== Fungsi Modal & Logika Klik ===== */
        /* =================================================================== */

        // --- Fungsi untuk Show/Hide Modal ---
        function showModal() {
            if(modalOverlay) modalOverlay.classList.add('visible');
        }
        function hideModal() {
            if(modalOverlay) modalOverlay.classList.remove('visible');
        }

        // --- Fungsi untuk mengisi Modal Mobil ---
        function populateCarModal(carId) {
            const car = zavronCars.find(c => c.id === carId);
            if (!car) return;

            modalImage.src = car.img;
            modalTitle.textContent = car.name;
            modalDescription.textContent = car.desc;

            // Buat HTML untuk grid spek
            modalSpecsGrid.innerHTML = `
                <div class="spec-item">
                    <span>Engine</span>
                    <strong>${car.specs.engine || 'N/A'}</strong>
                </div>
                <div class="spec-item">
                    <span>Horsepower</span>
                    <strong>${car.specs.horsepower || 'N/A'} HP</strong>
                </div>
                <div class="spec-item">
                    <span>Torque</span>
                    <strong>${car.specs.torque || 'N/A'} Nm</strong>
                </div>
                <div class="spec-item">
                    <span>0-100 kph</span>
                    <strong>${car.specs.zeroTo100 || 'N/A'} s</strong>
                </div>
                <div class="spec-item">
                    <span>Top Speed</span>
                    <strong>${car.specs.topSpeed || 'N/A'} kph</strong>
                </div>
                <div class="spec-item">
                    <span>Drivetrain</span>
                    <strong>${car.specs.drivetrain || 'N/A'}</strong>
                </div>
                <div class="spec-item">
                    <span>Transmission</span>
                    <strong>${car.specs.transmission || 'N/A'}</strong>
                </div>
                <div class="spec-item">
                    <span>Weight</span>
                    <strong>${car.specs.weight || 'N/A'} kg</strong>
                </div>
                <div class="spec-item">
                    <span>CC</span>
                    <strong>${car.specs.cc || 'N/A'} cc</strong>
                </div>
            `;
            
            showModal();
        }

        // --- Fungsi untuk mengisi Modal Blog ---
        function populateBlogModal(blogTitle) {
            const post = blogPosts.find(p => p.title === blogTitle);
            if (!post) return;

            modalImage.src = post.img;
            modalTitle.textContent = post.title;
            modalDescription.textContent = post.excerpt + " (Full blog post coming soon...)";

            // Kosongkan grid spek karena ini blog
            modalSpecsGrid.innerHTML = ""; 
            
            showModal();
        }

        // --- Listener untuk menutup Modal ---
        if(modalCloseBtn) modalCloseBtn.addEventListener('click', hideModal);
        if(modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                // Hanya tutup jika klik di overlay, bukan di konten modal
                if (e.target === modalOverlay) {
                    hideModal();
                }
            });
        }

        // --- Fungsi Helper untuk Render Card (DIBENAHI) ---
        function createCarCard(car) {
            const formatCategory = (cat) => cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

            // ===== PERBAIKAN: Mengganti 'classd' menjadi 'class' =====
            return `
                <div class="card" data-car-id="${car.id}">
                    <img src="${car.img}" alt="${car.name}">
                    <div class="card-content">
                        <span class="card-tag">${formatCategory(car.category)}</span>
                        <h3>${car.name}</h3>
                        <p>${car.desc}</p>
                        
                        <div class="card-specs">
                            <div><span><strong>HP:</strong> ${car.specs.horsepower || 'N/A'}</span></div>
                            <div><span><strong>0-100:</strong> ${car.specs.zeroTo100 || 'N/A'} s</span></div>
                            <div><span><strong>Top:</strong> ${car.specs.topSpeed || 'N/A'} kph</span></div>
                            <div><span><strong>Eng:</strong> ${car.specs.engine}</span></div>
                        </div>

                        <a href="#contact" class="btn order-btn" data-car-name="${car.name}">Order Now</a>
                    </div>
                </div>
            `;
        }

        // --- Fungsi Render ---
        const collectionGrid = document.getElementById('collection-grid');
        const categoryGrid = document.getElementById('category-grid');
        const blogGrid = document.getElementById('blog-grid');
        const searchResultsGrid = document.getElementById('search-results-grid');

        function renderCollection() {
            if(collectionGrid) {
                collectionGrid.innerHTML = zavronCars.map(createCarCard).join('');
            }
        }

        function renderCategory(category = 'all') {
            if(categoryGrid) {
                let filteredCars = (category === 'all')
                    ? zavronCars
                    : zavronCars.filter(car => car.category === category);
                
                if (filteredCars.length === 0) {
                     categoryGrid.innerHTML = "<p>No cars in this category yet.</p>";
                } else {
                    categoryGrid.innerHTML = filteredCars.map(createCarCard).join('');
                }
            }
        }

        function renderBlog() {
            if(blogGrid) {
                blogGrid.innerHTML = blogPosts.map(post => {
                    // ===== MODIFIKASI: Menambahkan data-blog-title dan mengubah tombol "Read More" =====
                    return `
                        <div class="card" data-blog-title="${post.title}">
                            <img src="${post.img}" alt="${post.title}">
                            <div class="card-content">
                                <h3>${post.title}</h3>
                                <p>${post.excerpt}</p>
                                <a href="#" class="btn outline read-more-btn">Read More</a>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }
        
        function renderResults(filteredCars) {
             if(searchResultsGrid) {
                 if (filteredCars.length === 0) {
                    searchResultsGrid.innerHTML = "<p>No vehicles match your criteria.</p>";
                    return;
                 }
                searchResultsGrid.innerHTML = filteredCars.map(createCarCard).join('');
             }
        }

        // --- Mengisi Dropdown Brand secara dinamis ---
        function populateBrandFilter() {
            const brandFilter = document.getElementById('filter-brand');
            if (!brandFilter) return;
            
            const brands = [...new Set(zavronCars.map(car => car.brand))];
            brands.sort(); 
            
            brands.forEach(brand => {
                const option = document.createElement('option');
                option.value = brand;
                option.textContent = brand;
                brandFilter.appendChild(option);
            });
        }

        // --- Event Listeners untuk Interaksi (Diperbarui) ---

        const catButtons = document.querySelectorAll('.cat-btn');
        catButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                catButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderCategory(btn.dataset.cat);
            });
        });

        const searchBtn = document.getElementById('search-btn');
        const filterBtn = document.getElementById('filter-btn');

        function performSearchAndFilter() {
            const query = document.getElementById('search-input').value.toLowerCase();
            const brand = document.getElementById('filter-brand').value;
            const category = document.getElementById('filter-category').value;
            const speed = document.getElementById('filter-speed').value;

            let results = zavronCars;

            if (query) {
                results = results.filter(car => car.name.toLowerCase().includes(query) || car.brand.toLowerCase().includes(query));
            }
            if (brand !== 'all') {
                results = results.filter(car => car.brand === brand);
            }
            if (category !== 'all') {
                results = results.filter(car => car.category === category);
            }
            if (speed !== 'all') {
                const minSpeed = parseInt(speed); 
                results = results.filter(car => car.specs.topSpeed >= minSpeed);
            }
            
            renderResults(results);
        }

        if(searchBtn) searchBtn.addEventListener('click', performSearchAndFilter);
        if(filterBtn) filterBtn.addEventListener('click', performSearchAndFilter);


        // --- Contact Form Handler ---
        const contactForm = document.getElementById('contact-form');
        if(contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('name').value;
                alert(`Thank you, ${name}. Your message has been received (demo).`);
                contactForm.reset();
            });
        }

        // --- Footer Year ---
        const yearSpan = document.getElementById('footer-year');
        if(yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }

        // === Event Listener untuk Tombol Order (Event Delegation) ===
        document.body.addEventListener('click', function(e) {
            // Cek apakah yang diklik adalah tombol .order-btn
            const orderButton = e.target.closest('.order-btn');
            if (orderButton) {
                e.preventDefault(); // Hentikan link anchor default
                
                const carName = orderButton.getAttribute('data-car-name');
                const contactSection = document.getElementById('contact');
                const messageArea = document.getElementById('message');
                
                // Isi text area
                if (messageArea) {
                    messageArea.value = `I am interested in acquiring the ${carName}. Please contact me with more details.`;
                }
                
                // Scroll ke form kontak
                if (contactSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - (navbarHeight + 20);

                    window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                    });
                    
                    if(messageArea) messageArea.focus(); // Langsung fokus ke text area
                }
            }
        });
        
        // === Event Listener untuk MEMBUKA MODAL (Event Delegation) ===
        document.body.addEventListener('click', function(e) {
            
            // 1. Cek apakah yang diklik adalah kartu
            const card = e.target.closest('.card');
            if (!card) return; // Jika tidak, hentikan

            // 2. Cek apakah yang diklik adalah tombol ORDER
            // Jika iya, biarkan listener di atas yang menanganinya, JANGAN buka modal.
            if (e.target.closest('.order-btn')) {
                return;
            }

            // 3. Jika yang diklik adalah kartu (atau tombol 'Read More' di dalam kartu)
            // Hentikan aksi default (seperti 'Read More' yang punya href="#")
            e.preventDefault();

            const carId = card.dataset.carId;
            const blogTitle = card.dataset.blogTitle;

            if (carId) {
                // Ini adalah kartu mobil, panggil modal mobil
                populateCarModal(carId);
            } else if (blogTitle) {
                // Ini adalah kartu blog, panggil modal blog
                populateBlogModal(blogTitle);
            }
        });


        // --- PANGGIL FUNGSI RENDER AWAL ---
        renderCollection();
        renderCategory('all');
        renderBlog();
        renderResults(zavronCars);
        populateBrandFilter(); // Panggil fungsi untuk mengisi filter brand

    } // Penutup fungsi initializeMainSite()

}); // Penutup DOMContentLoaded