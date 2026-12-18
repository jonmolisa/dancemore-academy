 <script>
        const translations = {
            no: {
                nav_about: "Om oss", nav_classes: "Kurs", nav_instructors: "Instruktører", nav_events: "Arrangementer", nav_contact: "Kontakt", nav_enroll: "MELD DEG PÅ →",
                hero_eyebrow: "Beveg deg. Koble deg. Uttrykk deg.",
                hero_title1: "DANS MER.", hero_title2: "LEV MER.",
                hero_text: "Hev din lidenskap med salsa på verdensklassenivå for kropp, sinn og sjel.",
                hero_btn1: "SE KURS →", hero_btn2: "SE TRAILER",
                feat1_title: "Ekspertinstruktører", feat1_text: "Lær av de beste i salsa.",
                feat2_title: "Alle nivåer velkommen", feat2_text: "Fra nybegynner til avansert.",
                feat3_title: "Fellesskap og kultur", feat3_text: "Koble deg. Dans. Hør til.",
                feat4_title: "Forvandle dansen din", feat4_text: "Selvtillit. Eleganse. Frihet.",
                courses_title: "Våre kurs", courses_sub: "6-ukers kurs for voksne. Alle nivåer.",
                company_title: "Bedriftstilbud", company_sub: "Spice up your after work.",
                btn_enroll: "Meld deg på"
            },
            en: {
                nav_about: "About", nav_classes: "Classes", nav_instructors: "Instructors", nav_events: "Events", nav_contact: "Contact", nav_enroll: "ENROLL NOW →",
                hero_eyebrow: "Move. Connect. Express.",
                hero_title1: "DANCE MORE.", hero_title2: "LIVE MORE.",
                hero_text: "Elevate your passion with world-class salsa training for body, mind, and soul.",
                hero_btn1: "EXPLORE CLASSES →", hero_btn2: "WATCH TRAILER",
                feat1_title: "Expert Instructors", feat1_text: "Learn from the best in salsa.",
                feat2_title: "All Levels Welcome", feat2_text: "From beginner to advanced.",
                feat3_title: "Community & Culture", feat3_text: "Connect. Dance. Belong.",
                feat4_title: "Transform Your Dance", feat4_text: "Confidence. Grace. Freedom.",
                courses_title: "Our Courses", courses_sub: "6-week courses for adults. All levels.",
                company_title: "Company Offers", company_sub: "Spice up your after work.",
                btn_enroll: "Enroll"
            },
            es: {
                nav_about: "Sobre nosotros", nav_classes: "Cursos", nav_instructors: "Instructores", nav_events: "Eventos", nav_contact: "Contacto", nav_enroll: "INSCRÍBETE →",
                hero_eyebrow: "Muévete. Conecta. Exprésate.",
                hero_title1: "BAILA MÁS.", hero_title2: "VIVE MÁS.",
                hero_text: "Eleva tu pasión con entrenamiento de salsa de clase mundial para cuerpo, mente y alma.",
                hero_btn1: "VER CURSOS →", hero_btn2: "VER TRÁILER",
                feat1_title: "Instructores expertos", feat1_text: "Aprende de los mejores en salsa.",
                feat2_title: "Todos los niveles", feat2_text: "Desde principiantes hasta avanzados.",
                feat3_title: "Comunidad y cultura", feat3_text: "Conecta. Baila. Pertenece.",
                feat4_title: "Transforma tu baile", feat4_text: "Confianza. Elegancia. Libertad.",
                courses_title: "Nuestros cursos", courses_sub: "Cursos de 6 semanas para adultos. Todos los niveles.",
                company_title: "Ofertas para empresas", company_sub: "Spice up your after work.",
                btn_enroll: "Inscríbete"
            },
            pl: {
                nav_about: "O nas", nav_classes: "Kursy", nav_instructors: "Instruktorzy", nav_events: "Wydarzenia", nav_contact: "Kontakt", nav_enroll: "ZAPISZ SIĘ →",
                hero_eyebrow: "Ruszaj się. Łącz się. Wyrażaj.",
                hero_title1: "TAŃCZ WIĘCEJ.", hero_title2: "ŻYJ WIĘCEJ.",
                hero_text: "Podnieś swoją pasję dzięki treningowi salsy na światowym poziomie dla ciała, umysłu i duszy.",
                hero_btn1: "ZOBACZ KURSY →", hero_btn2: "ZOBACZ ZWIASTUN",
                feat1_title: "Eksperci instruktorzy", feat1_text: "Ucz się od najlepszych w salsie.",
                feat2_title: "Wszystkie poziomy", feat2_text: "Od początkujących do zaawansowanych.",
                feat3_title: "Społeczność i kultura", feat3_text: "Łącz się. Tańcz. Należ.",
                feat4_title: "Przemień swój taniec", feat4_text: "Pewność siebie. Elegancja. Wolność.",
                courses_title: "Nasze kursy", courses_sub: "6-tygodniowe kursy dla dorosłych. Wszystkie poziomy.",
                company_title: "Oferty dla firm", company_sub: "Spice up your after work.",
                btn_enroll: "Zapisz się"
            }
        };

        function setLang(lang) {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang] && translations[lang][key]) {
                    el.textContent = translations[lang][key];
                }
            });
            document.querySelectorAll('.lang-switch button').forEach(b => b.classList.remove('active'));
            event.target.classList.add('active');
            document.documentElement.lang = lang;
        }

        const images = document.querySelectorAll('.carousel img');
        let current = 0;
        setInterval(() => {
            images[current].classList.remove('active');
            current = (current + 1) % images.length;
            images[current].classList.add('active');
        }, 4000);
    </script>