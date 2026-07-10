document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Header shadow on scroll ---------- */
    const header = document.querySelector('.main-header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    const translations = {
        en: {
            nav_destinations: "Destinations", nav_hotels: "Hotels", nav_flights: "Flights", nav_bookings: "Bookings",
            hero_tag: "Best destinations around the world",
            hero_title: "Travel, enjoy and live a new and full life",
            hero_desc: "Discover breathtaking places, plan effortlessly and turn every trip into a story worth telling. Jadoo brings the whole world within easy reach.",
            hero_btn: "Find out more",
            services_title: "CATEGORY", services_name: "We Offer Best Services",
            service1_title: "Calculated Weather", service1_desc: "Real-time forecasts for every destination so you always pack and plan right.",
            service2_title: "Best Flights", service2_desc: "Compare and book the most convenient flights at the best available prices.",
            service3_title: "Local Events", service3_desc: "Find concerts, festivals and hidden local gems happening near you.",
            service4_title: "Customization", service4_desc: "Tailor every trip to your own pace, budget and taste with full control.",
            destination_title: "Top Selling", destination_name: "Top Destinations",
            dest1_name: "Rome, Italy", dest1_days: "10 Days Trip",
            dest2_name: "Full Europe", dest2_days: "28 Days Trip",
            dest3_name: "London, UK", dest3_days: "12 Days Trip",
            booktrip_title: "Easy and Fast", booktrip_heading: "Book Your Next Trip In 3 Easy Steps",
            step1_title: "Choose Destination", step1_desc: "Browse hundreds of curated destinations and pick the one that speaks to you.",
            step2_title: "Make Payment", step2_desc: "Pay securely in a few clicks with any card or wallet you prefer.",
            step3_title: "Reach Airport on Selected Date", step3_desc: "Relax — we handle the details, you just show up and fly.",
            card_title: "Trip To Greece", card_sub: "14-29 June | by Robbin", card_people: "24 people going",
            testi_title: "Testimonials", testi_name: "What People Say About Us",
            testi1_quote: "\"Jadoo made planning our honeymoon effortless — every recommendation felt handpicked just for us.\"",
            testi1_location: "Lahore, Pakistan",
            testi2_quote: "\"As a CEO with zero free time, Jadoo booked my entire trip to Rome in under ten minutes.\"",
            testi2_location: "CEO of Red Button",
            testi3_quote: "\"Best travel platform I've used. Clean, fast, and the local event suggestions were a nice surprise.\"",
            testi3_location: "Seoul, South Korea",
            subscribe_heading: "Subscribe to get information, latest news and other interesting offers about Jadoo",
            subscribe_placeholder: "Your email", subscribe_btn: "Subscribe",
            subscribe_success: "Thank you! Please check your inbox to confirm.",
            footer_desc: "Book your trip in minutes, get full control for much longer.",
            footer_company: "Company", footer_about: "About", footer_careers: "Careers", footer_mobile: "Mobile",
            footer_contact: "Contact", footer_help: "Help/FAQ", footer_press: "Press", footer_affiliates: "Affiliates",
            footer_more: "More", footer_airlinefees: "Airline fees", footer_airline: "Airline", footer_lowfare: "Low fare tips",
            footer_discover: "Discover our app", footer_rights: "All rights reserved © Jadoo.co",
            email_required: "Please enter your email address.", email_invalid: "This email format looks incorrect."
        },
        uz: {
            nav_destinations: "Yo'nalishlar", nav_hotels: "Mehmonxonalar", nav_flights: "Parvozlar", nav_bookings: "Bandlash",
            hero_tag: "Dunyodagi eng yaxshi manzillar",
            hero_title: "Sayohat qiling, zavqlaning va yangi to'liq hayot kechiring",
            hero_desc: "Ajoyib joylarni kashf eting, oson reja tuzing va har bir safarni eslab qolarli hikoyaga aylantiring. Jadoo butun dunyoni sizga yaqinlashtiradi.",
            hero_btn: "Batafsil ma'lumot",
            services_title: "KATEGORIYA", services_name: "Eng Yaxshi Xizmatlarni Taklif Etamiz",
            service1_title: "Ob-havo hisoboti", service1_desc: "Har bir manzil uchun real vaqtdagi ob-havo ma'lumotlari, doim to'g'ri tayyorlanasiz.",
            service2_title: "Eng Yaxshi Parvozlar", service2_desc: "Eng qulay parvozlarni solishtiring va eng yaxshi narxlarda bron qiling.",
            service3_title: "Mahalliy Tadbirlar", service3_desc: "Atrofingizdagi kontsert, festival va qiziqarli tadbirlarni toping.",
            service4_title: "Moslashtirish", service4_desc: "Har bir safarni o'z sur'atingiz, byudjetingiz va didingizga moslang.",
            destination_title: "Ko'p Sotiladigan", destination_name: "Top Yo'nalishlar",
            dest1_name: "Rim, Italiya", dest1_days: "10 Kunlik Sayohat",
            dest2_name: "Butun Yevropa", dest2_days: "28 Kunlik Sayohat",
            dest3_name: "London, Buyuk Britaniya", dest3_days: "12 Kunlik Sayohat",
            booktrip_title: "Oson va Tez", booktrip_heading: "Keyingi Safaringizni 3 Oson Bosqichda Bron Qiling",
            step1_title: "Yo'nalishni Tanlang", step1_desc: "Yuzlab tanlangan manzillarni ko'rib chiqing va sizga yoqqanini tanlang.",
            step2_title: "To'lovni Amalga Oshiring", step2_desc: "Istalgan karta yoki hamyon orqali bir necha bosishda xavfsiz to'lang.",
            step3_title: "Belgilangan Sanada Aeroportga Yetib Boring", step3_desc: "Xotirjam bo'ling — qolganini biz hal qilamiz, siz shunchaki uchib ketasiz.",
            card_title: "Gretsiyaga Sayohat", card_sub: "14-29 Iyun | Robbin bilan", card_people: "24 kishi qatnashmoqda",
            testi_title: "Fikrlar", testi_name: "Mijozlarimiz Nima Deydi",
            testi1_quote: "\"Jadoo bizning asal oyimizni rejalashtirishni osonlashtirdi — har bir tavsiya xuddi biz uchun tanlangandek edi.\"",
            testi1_location: "Lahor, Pokiston",
            testi2_quote: "\"Vaqtim juda tanqis bo'lishiga qaramay, Jadoo Rimga butun safarimni o'n daqiqada bron qildi.\"",
            testi2_location: "Red Button kompaniyasi rahbari",
            testi3_quote: "\"Foydalangan eng yaxshi sayohat platformasi. Toza, tez va mahalliy tadbirlar bo'yicha maslahatlari yoqimli kutilmagan hodisa bo'ldi.\"",
            testi3_location: "Seul, Janubiy Koreya",
            subscribe_heading: "Jadoo haqida ma'lumot, so'nggi yangiliklar va qiziqarli takliflarni olish uchun obuna bo'ling",
            subscribe_placeholder: "Emailingiz", subscribe_btn: "Obuna bo'lish",
            subscribe_success: "Rahmat! Tasdiqlash uchun pochta qutingizni tekshiring.",
            footer_desc: "Safaringizni bir necha daqiqada bron qiling, uzoq muddat to'liq nazoratga ega bo'ling.",
            footer_company: "Kompaniya", footer_about: "Biz haqimizda", footer_careers: "Karyera", footer_mobile: "Mobil ilova",
            footer_contact: "Aloqa", footer_help: "Yordam/FAQ", footer_press: "Matbuot", footer_affiliates: "Hamkorlar",
            footer_more: "Ko'proq", footer_airlinefees: "Aviakompaniya to'lovlari", footer_airline: "Aviakompaniya", footer_lowfare: "Arzon narx maslahatlari",
            footer_discover: "Ilovamizni kashf eting", footer_rights: "Barcha huquqlar himoyalangan © Jadoo.co",
            email_required: "Iltimos, email manzilingizni kiriting.", email_invalid: "Email manzil noto'g'ri formatda."
        },
        ru: {
            nav_destinations: "Направления", nav_hotels: "Отели", nav_flights: "Рейсы", nav_bookings: "Бронирования",
            hero_tag: "Лучшие направления по всему миру",
            hero_title: "Путешествуйте, наслаждайтесь и живите новой полной жизнью",
            hero_desc: "Откройте для себя невероятные места, планируйте без усилий и превращайте каждую поездку в историю. Jadoo делает весь мир ближе.",
            hero_btn: "Узнать больше",
            services_title: "КАТЕГОРИЯ", services_name: "Мы предлагаем лучшие услуги",
            service1_title: "Точная погода", service1_desc: "Прогнозы в реальном времени для каждого направления, чтобы вы всегда были готовы.",
            service2_title: "Лучшие рейсы", service2_desc: "Сравнивайте и бронируйте самые удобные рейсы по лучшим ценам.",
            service3_title: "Местные события", service3_desc: "Находите концерты, фестивали и скрытые местные жемчужины рядом с вами.",
            service4_title: "Индивидуальность", service4_desc: "Настройте каждую поездку под свой темп, бюджет и вкус.",
            destination_title: "Хит продаж", destination_name: "Топ направлений",
            dest1_name: "Рим, Италия", dest1_days: "Поездка на 10 дней",
            dest2_name: "Вся Европа", dest2_days: "Поездка на 28 дней",
            dest3_name: "Лондон, Великобритания", dest3_days: "Поездка на 12 дней",
            booktrip_title: "Легко и быстро", booktrip_heading: "Забронируйте следующую поездку за 3 простых шага",
            step1_title: "Выберите направление", step1_desc: "Просмотрите сотни направлений и выберите то, что вам по душе.",
            step2_title: "Оплатите", step2_desc: "Оплачивайте безопасно в несколько кликов любой картой или кошельком.",
            step3_title: "Прибудьте в аэропорт в назначенную дату", step3_desc: "Расслабьтесь — детали мы берём на себя, вам остаётся только полететь.",
            card_title: "Поездка в Грецию", card_sub: "14-29 июня | с Роббином", card_people: "24 человека собираются",
            testi_title: "Отзывы", testi_name: "Что говорят о нас",
            testi1_quote: "\"Jadoo сделал планирование нашего медового месяца лёгким — каждая рекомендация была словно для нас.\"",
            testi1_location: "Лахор, Пакистан",
            testi2_quote: "\"Будучи руководителем без свободного времени, я забронировал всю поездку в Рим через Jadoo за десять минут.\"",
            testi2_location: "Генеральный директор Red Button",
            testi3_quote: "\"Лучшая платформа для путешествий, которой я пользовался. Быстро, удобно, а советы по местным событиям приятно удивили.\"",
            testi3_location: "Сеул, Южная Корея",
            subscribe_heading: "Подпишитесь, чтобы получать информацию, новости и интересные предложения от Jadoo",
            subscribe_placeholder: "Ваш email", subscribe_btn: "Подписаться",
            subscribe_success: "Спасибо! Проверьте почту для подтверждения.",
            footer_desc: "Забронируйте поездку за минуты, получите полный контроль надолго.",
            footer_company: "Компания", footer_about: "О нас", footer_careers: "Карьера", footer_mobile: "Мобильное приложение",
            footer_contact: "Контакты", footer_help: "Помощь/FAQ", footer_press: "Пресса", footer_affiliates: "Партнёры",
            footer_more: "Ещё", footer_airlinefees: "Сборы авиакомпаний", footer_airline: "Авиакомпания", footer_lowfare: "Советы по низким тарифам",
            footer_discover: "Откройте наше приложение", footer_rights: "Все права защищены © Jadoo.co",
            email_required: "Пожалуйста, введите ваш email.", email_invalid: "Неверный формат email."
        }
    };

    const langSelect = document.getElementById('langSelect');

    function applyLanguage(lang){
        const dict = translations[lang] || translations.en;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
        });

        document.documentElement.lang = lang;
        try { localStorage.setItem('jadoo_lang', lang); } catch (e) { /* storage unavailable */ }
    }

    if (langSelect) {
        let savedLang = 'en';
        try { savedLang = localStorage.getItem('jadoo_lang') || 'en'; } catch (e) { /* ignore */ }

        langSelect.value = savedLang;
        applyLanguage(savedLang);

        langSelect.addEventListener('change', (e) => {
            applyLanguage(e.target.value);
        });
    }

    const burger = document.getElementById('burger');
    const navItems = document.getElementById('mainNavItems');
    const overlay = document.getElementById('navOverlay');

    function closeMenu(){
        burger.classList.remove('active');
        navItems.classList.remove('active');
        overlay.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    function toggleMenu(){
        const isActive = navItems.classList.toggle('active');
        burger.classList.toggle('active', isActive);
        overlay.classList.toggle('active', isActive);
        burger.setAttribute('aria-expanded', String(isActive));
        document.body.style.overflow = isActive ? 'hidden' : '';
    }

    if (burger) {
        burger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', closeMenu);
        navItems.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) closeMenu();
        });
    }

    /* ---------- Scroll reveal animations ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }

    /* ---------- Testimonials slider ---------- */
    const track = document.getElementById('testiTrack');
    const dots = document.querySelectorAll('.testi_dot');
    let currentSlide = 0;
    let autoplayTimer;

    function goToSlide(index){
        if (!track) return;
        currentSlide = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

    function nextSlide(){
        const next = (currentSlide + 1) % dots.length;
        goToSlide(next);
    }

    function startAutoplay(){
        autoplayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoplay(){
        clearInterval(autoplayTimer);
        startAutoplay();
    }

    if (track && dots.length) {
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                goToSlide(Number(dot.dataset.index));
                resetAutoplay();
            });
        });
        startAutoplay();
    }

    /* ---------- Subscribe form validation ---------- */
    const form = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('subscribeEmail');
    const emailError = document.getElementById('emailError');
    const successMsg = document.getElementById('subscribeSuccess');

    function isValidEmail(value){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const value = emailInput.value.trim();
            const currentLang = (langSelect && langSelect.value) || 'en';
            const dict = translations[currentLang] || translations.en;

            if (!value) {
                emailInput.classList.add('invalid');
                emailError.textContent = dict.email_required;
                successMsg.classList.remove('show');
                return;
            }

            if (!isValidEmail(value)) {
                emailInput.classList.add('invalid');
                emailError.textContent = dict.email_invalid;
                successMsg.classList.remove('show');
                return;
            }

            emailInput.classList.remove('invalid');
            emailError.textContent = '';
            successMsg.classList.add('show');
            form.reset();

            setTimeout(() => successMsg.classList.remove('show'), 5000);
        });

        emailInput.addEventListener('input', () => {
            if (emailInput.classList.contains('invalid') && isValidEmail(emailInput.value.trim())) {
                emailInput.classList.remove('invalid');
                emailError.textContent = '';
            }
        });
    }

});