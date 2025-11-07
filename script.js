// ================================
// SMOOTH SCROLLING
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Start Investigation Button
const startBtn = document.getElementById('startInvestigation');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        document.getElementById('timeline').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// ================================
// NAVBAR SCROLL EFFECT
// ================================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ================================
// SCROLL ANIMATIONS (AOS)
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
});

// ================================
// COUNTER ANIMATION
// ================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-number').forEach(counter => {
    counterObserver.observe(counter);
});

// ================================
// EVIDENCE FILTERS
// ================================

const filterButtons = document.querySelectorAll('.filter-btn');
const evidenceCards = document.querySelectorAll('.evidence-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        evidenceCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                // Re-trigger animation
                card.classList.remove('aos-animate');
                setTimeout(() => card.classList.add('aos-animate'), 10);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ================================
// MODAL FUNCTIONALITY
// ================================

const modal = document.getElementById('evidenceModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

// Modal content for each evidence card
const modalContent = {
    'modal-1': {
        title: 'Учредительные документы МММ',
        content: `
            <h3>Учредительные документы МММ</h3>
            <p>
                Анализ учредительных документов компании МММ показывает классические признаки
                финансовой пирамиды с самого момента создания организации.
            </p>
            <p>
                <strong>Ключевые находки:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>Отсутствие описания реальной коммерческой деятельности</li>
                <li>Размытые формулировки о "финансовых операциях"</li>
                <li>Нет указаний на конкретные источники дохода</li>
                <li>Система выплат построена на привлечении новых участников</li>
            </ul>
            <p>
                Эксперты-юристы отмечают, что уставные документы были составлены таким
                образом, чтобы формально соответствовать законодательству, но фактически
                скрывать истинную природу деятельности компании.
            </p>
        `
    },
    'modal-2': {
        title: 'Финансовые потоки',
        content: `
            <h3>Схемы движения денег</h3>
            <p>
                Детальный анализ финансовых потоков МММ выявил классическую схему Понци,
                где выплаты старым участникам производились за счет взносов новых.
            </p>
            <p>
                <strong>Финансовая структура:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>Нет следов реальных инвестиций в бизнес-проекты</li>
                <li>Деньги аккумулировались на личных счетах Мавроди</li>
                <li>Выплаты производились исключительно из новых поступлений</li>
                <li>На рекламу тратилось до 30% привлеченных средств</li>
            </ul>
            <p>
                По оценкам следствия, реальные активы компании составляли менее 1% от
                объема привлеченных средств. Остальное - виртуальные обязательства.
            </p>
        `
    },
    'modal-3': {
        title: 'Показания сотрудников',
        content: `
            <h3>Свидетельства изнутри</h3>
            <p>
                Бывшие сотрудники МММ раскрыли детали работы компании и методы обмана
                вкладчиков, которые применялись на всех уровнях организации.
            </p>
            <p>
                <strong>Из показаний работников офиса:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>"Нас учили, как успокаивать паникующих вкладчиков"</li>
                <li>"Билеты МММ печатались в обычной типографии без защиты"</li>
                <li>"Мы знали, что это пирамида, но молчали из страха"</li>
                <li>"Мавроди лично контролировал рекламную стратегию обмана"</li>
            </ul>
            <p>
                Особенно ценными стали показания бухгалтеров компании, которые
                подтвердили отсутствие реальной инвестиционной деятельности.
            </p>
        `
    },
    'modal-4': {
        title: 'Рекламные материалы',
        content: `
            <h3>Пропагандистская машина МММ</h3>
            <p>
                Рекламная кампания МММ стала образцом массовой манипуляции. Созданные
                персонажи (Лёня Голубков, Марина Сергеевна) внедрились в массовое сознание.
            </p>
            <p>
                <strong>Методы манипуляции:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>Создание эмоциональной привязки через сериализованные ролики</li>
                <li>Эксплуатация образа "простого человека, который разбогател"</li>
                <li>Обещания роста благосостояния на 100-3000% годовых</li>
                <li>Формирование культа личности вокруг Мавроди</li>
            </ul>
            <p>
                Психологи отмечают, что реклама МММ использовала надежды людей в
                кризисное время, создавая иллюзию легкого обогащения.
            </p>
        `
    },
    'modal-5': {
        title: 'Судебные решения',
        content: `
            <h3>Правовая оценка деятельности МММ</h3>
            <p>
                Суды различных инстанций вынесли десятки приговоров по делам, связанным
                с финансовой пирамидой МММ, в России и за рубежом.
            </p>
            <p>
                <strong>Ключевые судебные решения:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>2007: Приговор Мавроди - 4,5 года колонии за мошенничество</li>
                <li>Признание МММ финансовой пирамидой</li>
                <li>Сотни гражданских исков от пострадавших вкладчиков</li>
                <li>Международные судебные разбирательства в 23 странах</li>
            </ul>
            <p>
                Несмотря на судебные решения, вернуть деньги удалось менее чем 1%
                пострадавших, так как реальных активов у компании не было.
            </p>
        `
    },
    'modal-6': {
        title: 'Аудиторские отчеты',
        content: `
            <h3>Независимая финансовая экспертиза</h3>
            <p>
                Аудиторские проверки, проведенные по требованию следственных органов,
                выявили полное отсутствие реальных активов и инвестиционной деятельности.
            </p>
            <p>
                <strong>Выводы аудиторов:</strong>
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>Отсутствие бухгалтерского учета по международным стандартам</li>
                <li>Нет документального подтверждения инвестиций</li>
                <li>Балансовая стоимость компании близка к нулю</li>
                <li>Обязательства перед вкладчиками превышают активы в 1000+ раз</li>
            </ul>
            <p>
                Эксперты-аудиторы констатировали, что МММ являлась классической схемой
                Понци без каких-либо признаков реальной коммерческой деятельности.
            </p>
        `
    }
};

// Open modal
document.querySelectorAll('.evidence-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        const content = modalContent[modalId];

        if (content) {
            modalBody.innerHTML = content.content;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ================================
// FORM SUBMISSION
// ================================

const storyForm = document.getElementById('storyForm');
const formMessage = document.getElementById('formMessage');

if (storyForm) {
    storyForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(storyForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            year: formData.get('year'),
            story: formData.get('story'),
            anonymous: formData.get('anonymous') === 'on',
            consent: formData.get('consent') === 'on'
        };

        // Validate
        if (!data.consent) {
            showMessage('Необходимо согласие с условиями публикации', 'error');
            return;
        }

        // Simulate submission (replace with actual API call)
        submitStory(data);
    });
}

function submitStory(data) {
    // Show loading state
    const submitBtn = storyForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Отправка...</span>';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Success
        showMessage('Спасибо! Ваша история получена и будет рассмотрена.', 'success');
        storyForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Log to console (in production, send to server)
        console.log('Story submitted:', data);
    }, 1500);
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

// ================================
// PARALLAX EFFECT
// ================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 700);
    }
});

// ================================
// LAZY LOADING IMAGES (if needed)
// ================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// PERFORMANCE: Debounce scroll events
// ================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy operations if needed
const debouncedScroll = debounce(() => {
    // Additional scroll operations
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ================================
// INIT: Page Load
// ================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mavrodi Investigation Site Loaded');

    // Add any initialization code here

    // Prevent right-click on images (optional, for documentary feel)
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
    });
});

// ================================
// WARNING BEFORE LEAVING (optional)
// ================================

// Uncomment if you want to warn users before leaving
/*
window.addEventListener('beforeunload', (e) => {
    // Only show if form has content
    const form = document.getElementById('storyForm');
    if (form) {
        const hasContent = form.querySelector('textarea').value.length > 0;
        if (hasContent) {
            e.preventDefault();
            e.returnValue = '';
        }
    }
});
*/
