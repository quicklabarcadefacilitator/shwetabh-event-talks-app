document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('category-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const talks = document.querySelectorAll('.talk');
            talks.forEach(talk => {
                const categories = talk.dataset.categories.toLowerCase();
                if (categories.includes(searchTerm)) {
                    talk.classList.remove('hidden');
                } else {
                    talk.classList.add('hidden');
                }
            });
        });
    }
});
