document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-turma');
    const filterSelect = document.getElementById('filter-status');
    const turmaCards = document.querySelectorAll('.turma-card');

    // Função principal de filtragem e busca
    const filterTurmas = () => {
        const searchText = searchInput.value.toLowerCase().trim();
        const selectedStatus = filterSelect.value;

        turmaCards.forEach(card => {
            // 1. Coleta dados relevantes do card para busca
            const turmaTitle = card.querySelector('.turma-title').textContent.toLowerCase();
            const professor = card.querySelector('.turma-body p:nth-child(1)').textContent.toLowerCase();
            const turno = card.querySelector('.turma-body p:nth-child(3)').textContent.toLowerCase();
            
            // 2. Define a String de Busca Completa (NOVO: Junta todos os campos)
            const searchableContent = `${turmaTitle} ${professor} ${turno}`;

            // 3. Verifica se a Turma deve ser visível

            // Verifica a busca: O texto digitado está contido no conteúdo de busca completo?
            const matchesSearch = searchableContent.includes(searchText);

            // Verifica o status (se 'todas' for selecionado, passa)
            const cardStatus = card.getAttribute('data-status');
            const matchesStatus = (selectedStatus === 'todas' || cardStatus === selectedStatus);

            // 4. Exibe ou esconde o card
            if (matchesSearch && matchesStatus) {
                card.style.display = 'block'; 
            } else {
                card.style.display = 'none';
            }
        });
    };

    // --- MANTÉM OS LISTENERS DE INTERATIVIDADE ---
    
    // Busca em tempo real (a cada letra digitada)
    searchInput.addEventListener('input', filterTurmas);

    // Filtro por status (ao selecionar uma opção)
    filterSelect.addEventListener('change', filterTurmas);

    // (OPCIONAL) Torna o card clicável (Mantido)
    turmaCards.forEach(card => {
        card.addEventListener('click', (event) => {
            if (!event.target.classList.contains('btn-small-action')) {
                const manageButton = card.querySelector('.btn-small-action');
                if (manageButton) {
                    manageButton.click();
                }
            }
        });
    });

    // Filtra ao carregar a página
    filterTurmas(); 
});