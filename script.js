// Создаем наблюдатель за элементами
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Если элемент появился на экране, добавляем ему класс visible (появление)
            entry.target.classList.add('show');
        }
    });
});

// Ищем все карточки и прячем их
const hiddenElements = document.querySelectorAll('.card');
hiddenElements.forEach((el) => {
    el.classList.add('hidden'); // Добавляем класс, который делает их невидимыми
    observer.observe(el);
});

const modal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('demoVideo');
const closeBtn = document.querySelector('.close-btn');

// Источники видео для разных проектов
const videoSources = {
    'weather': 'weather_demo.mp4',
    'parser': 'parser_demo.mp4',
    'booking': 'booking_demo.mp4' 
};

// Открытие при клике на карточку
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
        const projectType = this.getAttribute('data-project');
        const videoSrc = videoSources[projectType];
        
        if (videoSrc) {
            videoPlayer.src = videoSrc;
            modal.classList.add('show-modal');
            videoPlayer.play();
        } else {
            alert("Видео для этого проекта еще не добавлено.");
        }
    });
});

// Закрытие по крестику
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show-modal');
    videoPlayer.pause();
});

// Закрытие при клике на пустое место (фон)
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show-modal');
        videoPlayer.pause();
    }
});
