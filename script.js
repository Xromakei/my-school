// --- ЛОГИКА ПРИЛОЖЕНИЯ ---

let subjectsData = []; // Сюда сохраним данные

document.addEventListener("DOMContentLoaded", () => {
    // Загружаем данные из JSON
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            subjectsData = data;
            renderSubjects(data);
        })
        .catch(error => console.error("Ошибка:", error));

    initSnow(); // Запускаем снегопад
});

// Отрисовка карточек на главном экране
function renderSubjects(data) {
    const container = document.getElementById('subjects-list');
    container.innerHTML = '';

    data.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        // Задержка для красивой анимации появления
        card.style.animationDelay = `${index * 0.1}s`; 
        
        card.innerHTML = `
            <h2>${item.subject}</h2>
            <div class="grade">${item.grade}</div>
        `;
        
        // При клике открываем детали
        card.onclick = () => openDetail(item);
        container.appendChild(card);
    });
}

// Открытие экрана с домашкой
function openDetail(item) {
    document.getElementById('detail-subject').innerText = item.subject;
    document.getElementById('detail-teacher').innerText = `Учитель: ${item.teacher}`;
    document.getElementById('detail-homework').innerText = item.homework;
    
    document.getElementById('detail-screen').classList.add('active');
}

// Закрытие экрана с домашкой
function closeDetail() {
    document.getElementById('detail-screen').classList.remove('active');
}

// Профиль
function openProfile() {
    document.getElementById('profile-modal').classList.add('active');
}

function closeProfile() {
    document.getElementById('profile-modal').classList.remove('active');
}

// --- ЭФФЕКТ СНЕГОПАДА ---
function initSnow() {
    const canvas = document.getElementById('snow');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    let particles = [];
    
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1, // Размер снежинок
            density: Math.random() * 20 + 10, // Скорость падения
            opacity: Math.random() * 0.5 + 0.3 // Прозрачность
        });
    }
    
    function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            ctx.fill();
            
            // Движение вниз
            p.y += p.density / 50;
            
            // Небольшое покачивание
            p.x += Math.sin(p.y / 50) * 0.5;
            
            // Если снежинка упала вниз, возвращаем её наверх
            if (p.y > height) {
                p.y = -10;
                p.x = Math.random() * width;
            }
        });
        
        requestAnimationFrame(drawSnow);
    }
    
    drawSnow();
    
    // Обновляем размеры при повороте экрана
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}
