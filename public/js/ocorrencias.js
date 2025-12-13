document.addEventListener('DOMContentLoaded', function() {
    // A classe CSS que será aplicada ao item ativo
    const ACTIVE_CLASS = 'active'; 

    // Obtém o nome do arquivo HTML atual da URL (ex: "ocorrencias_listagem.html")
    const fullPath = window.location.pathname;
    const currentPageFile = fullPath.substring(fullPath.lastIndexOf('/') + 1);

    // Se o nome do arquivo for vazio (em caso de raiz ou erro), encerra
    if (!currentPageFile) return; 

    // Seleciona todos os itens do menu com a classe 'menu-item'
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        // Pega o nome do arquivo de destino do atributo 'data-page'
        const itemPage = item.getAttribute('data-page');

        // Compara o destino do item com o nome do arquivo atual
        if (itemPage && itemPage === currentPageFile) {
            // Se corresponder, aplica a classe de destaque
            item.classList.add(ACTIVE_CLASS);
        } else {
            // Se não for a página atual, remove a classe de destaque
            item.classList.remove(ACTIVE_CLASS);
        }
    });
});

//botao de voltar no gerenciar
// Adicione isto no bloco DOMContentLoaded no seu arquivo ocorrencias.js
document.addEventListener('DOMContentLoaded', () => {
    // ... todo o seu código existente (filtros, tabs, etc.) ...

    // NOVO: LÓGICA DO BOTÃO VOLTAR
    const btnVoltar = document.getElementById('btn-voltar');
    if (btnVoltar) {
        btnVoltar.addEventListener('click', () => {
            // Usa a função nativa do navegador para voltar à página anterior no histórico
            window.history.back();
        });
    }

    // ... continue com o restante do seu código ...
});