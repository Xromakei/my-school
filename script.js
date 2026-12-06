// Когда страница загрузится, запускаем функцию
document.addEventListener("DOMContentLoaded", () => {
    // Идем на наш "сервер" (файл data.json) и забираем данные
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('app');
            container.innerHTML = ''; // Очищаем экран перед отрисовкой

            // Перебираем каждый предмет из файла
            data.forEach(item => {
                // Создаем карточку
                const card = document.createElement('div');
                card.className = 'card';

                // Вставляем в нее текст и оценку
                card.innerHTML = `
                    <h2>${item.subject}</h2>
                    <p>Домашнее задание: ${item.homework}</p>
                    <div class="grade">${item.grade}</div>
                `;

                // Добавляем карточку на экран
                container.appendChild(card);
            });
        })
        .catch(error => console.error("Ошибка загрузки данных:", error));
});
