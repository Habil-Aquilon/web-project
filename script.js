// Переключение темы
document.addEventListener('DOMContentLoaded', function() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Установка начальной темы
    setTheme(currentTheme);
    
    // Обработчик переключения темы
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    // Кнопка "Наверх"
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', scrollToTop);
        
        // Показать/скрыть кнопку при прокрутке
        window.addEventListener('scroll', toggleBackToTopButton);
    }
    
    // Активное меню
    setActiveNavLink();
    
    // Обработчик формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

// Функция установки темы
function setTheme(theme) {
    const themeToggleBtn = document.getElementById('themeToggle');
    const currentStylesheet = document.querySelector('link[href*=".css"]:not([href*="https://cdnjs"])');
    
    if (theme === 'light') {
        currentStylesheet.href = 'light.css';
        if (themeToggleBtn) themeToggleBtn.textContent = 'Темная тема';
    } else {
        currentStylesheet.href = 'dark.css';
        if (themeToggleBtn) themeToggleBtn.textContent = 'Светлая тема';
    }
    
    localStorage.setItem('theme', theme);
}

// Переключение темы
function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Прокрутка наверх
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Показать/скрыть кнопку "Наверх"
function toggleBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;
    
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
}

// Установка активной ссылки в меню
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Обработка отправки формы
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const formMessage = document.getElementById('formMessage');
    
    // Простая валидация
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    if (!name || !email || !message) {
        showFormMessage('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Пожалуйста, введите корректный email', 'error');
        return;
    }
    
    // В реальном приложении здесь был бы AJAX запрос к серверу
    console.log('Форма отправлена:', {
        name: name,
        email: email,
        requestType: formData.get('requestType'),
        message: message
    });
    
    // Показать сообщение об успехе
    showFormMessage('Спасибо! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время.', 'success');
    
    // Очистить форму
    form.reset();
}

// Проверка email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Показать сообщение формы
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (!formMessage) return;
    
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Скрыть сообщение через 5 секунд
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// Простая анимация при прокрутке
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Наблюдать за элементами для анимации
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.project-card, .skill-item, .tool-item, .fact-item');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});