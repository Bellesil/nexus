// =================================================================
// ARQUIVO: alunos_busca.js - REVISADO
// =================================================================

// 1. FUNÇÃO DE REDIRECIONAMENTO: Deve estar no ESCOPO GLOBAL
function verDetalhes(matricula) {
    
    // ATENÇÃO: Confirme que 'perfil_aluno.html' é o nome EXATO do seu arquivo de perfil.
    const nomeDoArquivoPerfil = 'telaTest.html'; 
    
    // Constrói a URL: ex. 'perfil_aluno.html?matricula=M1001'
    const urlPerfil = `${nomeDoArquivoPerfil}?matricula=${matricula}`;
    
    // Faz o redirecionamento
    window.location.href = urlPerfil;
}

// ==============================================================
// SIMULAÇÃO DE DADOS (USADO NA TABELA E NO FILTRO)
// ==============================================================
const mockAlunos = [
    { matricula: 'M1001', nome: 'Richard Carmona', turma: '1º Ano A', status: 'Ativo' },
    { matricula: 'M1002', nome: 'Isabelle Rocha', turma: '6º Ano C', status: 'Ativo' },
    { matricula: 'M1003', nome: 'Lais Gabriele', turma: '9º Ano D ', status: 'Ativo' },
    { matricula: 'M1004', nome: 'Richard Silvestre', turma: '2º Série B', status: 'Ativo' },
    { matricula: 'M1005', nome: 'Matheus Vinicius', turma: '1º Ano D', status: 'Inativo' },
    { matricula: 'M1006', nome: 'Denis Henrique', turma: '1º Ano B', status: 'Ativo' },
    { matricula: 'M1007', nome: 'Miguel Fusari', turma: '1º Série A', status: 'Ativo' },
    { matricula: 'M1008', nome: 'Marcos Geovanne', turma: '9º Ano D', status: 'Ativo' },
    { matricula: 'M1009', nome: 'Andressa Lucas', turma: '2º Série B', status: 'Ativo' },
    { matricula: 'M1010', nome: 'Breno Nunes', turma: '1º Ano D', status: 'Ativo' },
];


// ==============================================================
// 2. FUNÇÕES DE RENDERIZAÇÃO E FILTRO
// ==============================================================

function popularTurmaFilter(alunos) {
    const turmaFilter = document.getElementById('turma-filter');
    const turmasUnicas = [...new Set(alunos.map(aluno => aluno.turma))].sort();

    turmaFilter.innerHTML = '<option value="">Todas as Turmas</option>';
    
    turmasUnicas.forEach(turma => {
        const option = document.createElement('option');
        option.value = turma;
        option.textContent = turma;
        turmaFilter.appendChild(option);
    });
}

function renderizarTabela(alunos) {
    const tableBody = document.getElementById('alunos-table-body');
    tableBody.innerHTML = ''; 
    
    if (alunos.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5">Nenhum aluno encontrado.</td></tr>';
        return;
    }

    alunos.forEach(aluno => {
        const row = document.createElement('tr');
        const statusClass = aluno.status === 'Ativo' ? 'status-active' : 'status-inactive';

        row.innerHTML = `
            <td>${aluno.matricula}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.turma}</td>
            <td class="${statusClass}">${aluno.status}</td>
            
        `;
        tableBody.appendChild(row);
    });
}

function aplicarFiltros() {
    const searchInput = document.getElementById('search-input');
    const turmaFilter = document.getElementById('turma-filter');
    
    const termoBusca = searchInput.value.toLowerCase().trim(); 
    const turmaSelecionada = turmaFilter.value;
    
    const resultadosFiltrados = mockAlunos.filter(aluno => {
        const matchBusca = termoBusca === '' ||
                            aluno.nome.toLowerCase().includes(termoBusca) ||
                            aluno.turma.toLowerCase().includes(termoBusca) ||
                            aluno.matricula.toLowerCase().includes(termoBusca);
        
        const matchTurma = turmaSelecionada === '' || aluno.turma === turmaSelecionada;

        return matchBusca && matchTurma;
    });
    
    renderizarTabela(resultadosFiltrados);
}

// ==============================================================
// 3. EVENT LISTENERS E INICIALIZAÇÃO (Bloco DOMContentLoaded único)
// ==============================================================
document.addEventListener('DOMContentLoaded', function() {
    
    // --- Referências de Elementos ---
    const searchInput = document.getElementById('search-input');
    const turmaFilter = document.getElementById('turma-filter');

    // --- Inicialização de Filtros e Tabela ---
    popularTurmaFilter(mockAlunos);
    aplicarFiltros(); // Carrega todos os alunos ao iniciar a página

    // --- Event Listeners ---
    searchInput.addEventListener('input', aplicarFiltros);
    turmaFilter.addEventListener('change', aplicarFiltros);


    // --- Lógica de Destaque do Menu Lateral ---
    const ACTIVE_CLASS = 'active'; 
    const fullPath = window.location.pathname;
    const currentPageFile = fullPath.substring(fullPath.lastIndexOf('/') + 1) || 'telaPrinc.Adm.html'; // Assume tela principal se vazio

    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const itemPage = item.getAttribute('data-page');

        if (itemPage && itemPage === currentPageFile) {
            item.classList.add(ACTIVE_CLASS);
        } else {
            item.classList.remove(ACTIVE_CLASS);
        }
    });
});