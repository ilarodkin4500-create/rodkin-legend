document.addEventListener('DOMContentLoaded', () => {
    const pool = document.querySelector('.pool-games');
    const dropzones = document.querySelectorAll('.tier-dropzone');
    const searchInput = document.querySelector('.search-input');

    let draggedItem = null;

    // Делаем нижнюю панель тоже зоной для сброса (чтобы можно было вернуть игру обратно)
    if (pool) {
        pool.addEventListener('dragover', (e) => {
            e.preventDefault();
            pool.classList.add('drag-over');
        });

        pool.addEventListener('dragleave', () => {
            pool.classList.remove('drag-over');
        });

        pool.addEventListener('drop', (e) => {
            e.preventDefault();
            pool.classList.remove('drag-over');
            if (draggedItem) {
                pool.appendChild(draggedItem);
            }
        });
    }

    // Обработка перетаскивания через делегирование 
    document.addEventListener('dragstart', (e) => {
        const target = e.target.closest('img');
        if (!target) return;

        draggedItem = target;
        target.classList.add('dragging');

        // Нужно для Firefox, чтобы drag-and-drop работал
        e.dataTransfer.setData('text/plain', '');
        e.dataTransfer.effectAllowed = 'move';
    });

    document.addEventListener('dragend', (e) => {
        if (draggedItem) {
            draggedItem.classList.remove('dragging');
            draggedItem = null;
        }
        dropzones.forEach(zone => zone.classList.remove('drag-over'));
        if (pool) pool.classList.remove('drag-over');
    });

    // Зоны тиров S, A, B, C, D
    dropzones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');

            if (draggedItem) {
                // Перемещаем сам элемент (он удалится со старого места, в т.ч. снизу)
                zone.appendChild(draggedItem);
            }
        });
    });

    // Поиск по нижней панели (по alt или названию файла)
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLowerCase();
            const games = pool.querySelectorAll('img');

            games.forEach(game => {
                const name = (game.alt || game.src || '').toLowerCase();
                game.style.display = name.includes(query) ? 'block' : 'none';
            });
        });
    }
});