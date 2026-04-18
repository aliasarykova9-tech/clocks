document.addEventListener('DOMContentLoaded', () => {
    // Функция обновления времени
    function updateClock() {
        const now = new Date();
        
        const timeParts = {
            hours: String(now.getHours()).padStart(2, '0'),
            minutes: String(now.getMinutes()).padStart(2, '0'),
            seconds: String(now.getSeconds()).padStart(2, '0')
        };

        // Обновляем каждый блок отдельно, если значение изменилось
        for (const [unit, value] of Object.entries(timeParts)) {
            const el = document.getElementById(unit);
            if (el && el.innerText !== value) {
                el.innerText = value;
                
                // Перезапуск анимации вспышки
                el.classList.remove('flash');
                void el.offsetWidth; // Магический хак для сброса CSS анимации
                el.classList.add('flash');
            }
        }
    }

    // Запуск часов
    setInterval(updateClock, 1000);
    updateClock();

    // Интерактив: легкое движение фона за мышкой
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        // Плавно меняем позицию градиента
        document.body.style.backgroundPosition = `${x}% ${y}%`;
    });
});