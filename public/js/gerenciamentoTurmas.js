// ==========================================================
// FUNÇÕES AUXILIARES (DECLARAÇÃO)
// ==========================================================

// FUNÇÃO PARA ORDENAR OS ALUNOS NA TABELA DE ALUNOS
function ordenarAlunosPorNome() {
    const tabela = document.querySelector('#alunos table');
    if (!tabela) return; 

    const tbody = tabela.querySelector('tbody');
    const linhas = Array.from(tbody.querySelectorAll('tr'));

    linhas.sort((linhaA, linhaB) => {
        // Coluna 0: Matrícula | Coluna 1: Nome Completo
        const nomeA = linhaA.cells[1].textContent.trim().toUpperCase();
        const nomeB = linhaB.cells[1].textContent.trim().toUpperCase();

        if (nomeA < nomeB) {
            return -1; 
        }
        if (nomeA > nomeB) {
            return 1; 
        }
        return 0; 
    });

    linhas.forEach(linha => {
        tbody.appendChild(linha);
    });
    
    console.log("Lista de alunos em #alunos ordenada alfabeticamente.");
}


// LÓGICA PARA NAVEGAÇÃO COMPLETA (Enter e Setas)
function handleNavigationKeys(event) {
    if (['Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
        
        event.preventDefault(); 
        
        const inputs = Array.from(document.querySelectorAll('.input-falta'));
        const currentIndex = inputs.indexOf(document.activeElement); 
        
        if (currentIndex === -1) return; 
        
        const NUMERO_DE_DIAS = 31; 
        let nextIndex = currentIndex;

        switch (event.key) {
            case 'ArrowRight':
                nextIndex = currentIndex + 1;
                break;
                
            case 'ArrowLeft':
                nextIndex = currentIndex - 1;
                break;
                
            case 'Enter':
            case 'ArrowDown':
                nextIndex = currentIndex + NUMERO_DE_DIAS;
                break;
                
            case 'ArrowUp':
                nextIndex = currentIndex - NUMERO_DE_DIAS;
                break;
        }
        
        if (nextIndex >= 0 && nextIndex < inputs.length) {
            inputs[nextIndex].focus();
        }
    }
}


// FUNÇÃO PARA GERAR AS 31 CÉLULAS DE FALTA DINAMICAMENTE
function gerarCelulasDeFalta() {
    if (document.querySelector('.tabela-diario') && document.querySelector('.tabela-diario').hasAttribute('data-celulas-geradas')) {
        return; 
    }

    const linhasAlunos = document.querySelectorAll('.tabela-diario tbody .linha-aluno');
    const TOTAL_DIAS = 31;
    const tabelaDiario = document.querySelector('.tabela-diario');

    if (linhasAlunos.length > 0 && tabelaDiario) {
        linhasAlunos.forEach(linha => {
            const celulaTotalFaltas = linha.querySelector('.total-faltas');

            for (let dia = 1; dia <= TOTAL_DIAS; dia++) {
                
                const novaCelula = document.createElement('td');
                
                const inputFalta = document.createElement('input');
                inputFalta.type = 'text';
                inputFalta.className = 'input-falta';
                inputFalta.maxLength = 1; 
                inputFalta.setAttribute('data-day', dia); 
                inputFalta.setAttribute('placeholder', '');
                
                novaCelula.appendChild(inputFalta);

                linha.insertBefore(novaCelula, celulaTotalFaltas);
            }
        });

        tabelaDiario.setAttribute('data-celulas-geradas', 'true');

        document.querySelectorAll('.input-falta').forEach(input => {
            input.addEventListener('keydown', handleNavigationKeys); 
            
            input.addEventListener('change', (event) => {
                console.log(`Falta alterada para o aluno ID: ${event.target.closest('.linha-aluno').dataset.alunoId}, dia ${event.target.dataset.day}. Novo valor: ${event.target.value}`);
            });
        });
    }
}

// [FUNÇÃO DE FILTRAGEM DE OCORRÊNCIAS] - REVISADA PARA BUSCA COMPLETA
function applyFilters() {
    const searchInput = document.querySelector('.filter-bar .search-input');
    const filterSelect = document.querySelector('.filter-bar .filter-select');
    const occurrenceList = document.getElementById('occurrence-list'); 

    if (!searchInput || !filterSelect || !occurrenceList) {
        return; 
    }

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedType = filterSelect.value; 

    // Itera sobre todas as linhas (tr) dentro do tbody
    Array.from(occurrenceList.querySelectorAll('tr')).forEach(row => {
        // --- 1. CONFIGURAÇÃO DAS COLUNAS ---
        // A tabela de Ocorrências tem as seguintes colunas (índice começa em 0):
        // 0: ID | 1: Data/Hora | 2: Aluno | 3: Tipo | 4: Gravidade | 5: Status | 6: Ação
        
        // Colunas verificadas na busca por texto (0 a 6)
        const searchableCells = [0, 1, 2, 3, 4, 5, 6]; 
        
        // Coluna usada para o filtro de SELETOR (Tipo é o índice 3)
        const typeCellIndex = 3; 

        // ------------------------------------

        // Condição 1: Filtragem por Tipo (o <select>)
        const tipoContent = row.cells[typeCellIndex] ? row.cells[typeCellIndex].textContent : '';
        const matchesType = (selectedType === '' || tipoContent === selectedType);

        // Condição 2: Filtragem por Texto de Busca
        let matchesSearch = (searchText === ''); // Se a busca estiver vazia, sempre mostra

        if (!matchesSearch) {
            // Se houver texto, verifica se ele está em alguma das células pesquisáveis
            matchesSearch = searchableCells.some(index => {
                const cellContent = row.cells[index];
                if (cellContent) {
                    // Verifica se o texto de busca está contido no conteúdo da célula (em minúsculas)
                    return cellContent.textContent.toLowerCase().includes(searchText);
                }
                return false;
            });
        }

        // Mostra ou Esconde a Linha
        if (matchesType && matchesSearch) {
            row.style.display = ''; // Mostra a linha
        } else {
            row.style.display = 'none'; // Esconde a linha
        }
    });
}

// [FUNÇÃO] Gera o conteúdo de resumo das ocorrências
function generateOcorrenciasSummary() {
    const targetDiv = document.getElementById('ocorrencias');
    // ... (o restante do seu código de generateOcorrenciasSummary, mantido igual) ...
    // Note: Esta função apenas injeta HTML, não precisa ser alterada.
}

// FUNÇÃO DE REDIRECIONAMENTO
function verDetalhes(matricula) {
    const nomeDoArquivoPerfil = 'telaTest.html'; 
    const urlPerfil = `${nomeDoArquivoPerfil}?matricula=${matricula}`;
    window.location.href = urlPerfil;
}


// ==========================================================
// EXECUÇÃO (DOM CONTENT LOADED)
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CHAMA A ORDENAÇÃO DE ALUNOS LOGO AO CARREGAR A PÁGINA
    ordenarAlunosPorNome(); 

    // 2. FUNÇÃO PARA INICIALIZAR AS ABAS (TABS)
    const tabs = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove a classe 'active' de todas as abas e painéis
            tabs.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Adiciona a classe 'active' à aba clicada
            tab.classList.add('active');

            // Encontra e mostra o painel correspondente
            const targetId = tab.getAttribute('data-tab');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
            
            // Se for a aba de Frequência, aciona a função de geração da tabela
            if (targetId === 'frequencia') {
                gerarCelulasDeFalta();
            }
            
            // Se for a aba de Ocorrências, gera o resumo
            if (targetId === 'ocorrencias') {
                // Se a aba Ocorrências contiver a tabela principal, também chamamos os filtros
                initializeOccurrenceFilters();
                // A sua função original que injeta o resumo, se necessário:
                // generateOcorrenciasSummary();
            }
        });
    });

    // Garante que a primeira aba esteja ativa ao carregar
    if (tabs.length > 0) {
        tabs[0].classList.add('active');
        tabPanes[0].classList.add('active');
    }
    
    // Se a aba 'frequencia' for a aba padrão ao carregar
    if (document.getElementById('frequencia') && document.getElementById('frequencia').classList.contains('active')) {
        gerarCelulasDeFalta();
    }
    
    // -------------------------------------------------------------
    // 3. INICIALIZAÇÃO DOS FILTROS DE OCORRÊNCIAS (NOVO BLOCO)
    // -------------------------------------------------------------
    function initializeOccurrenceFilters() {
        const searchInput = document.querySelector('.filter-bar .search-input');
        const filterSelect = document.querySelector('.filter-bar .filter-select');

        // Adiciona listeners APENAS SE os elementos existirem
        if (searchInput && filterSelect) {
            // Anexa os Event Listeners (aciona a função de filtro ao interagir)
            searchInput.addEventListener('keyup', applyFilters);
            filterSelect.addEventListener('change', applyFilters);
            
            // Aciona o filtro na inicialização para garantir que tudo esteja visível
            applyFilters(); 
        }
    }
    
    // Se a aba de Ocorrências estiver ativa por padrão (ou se o conteúdo estiver sempre visível)
    // Chamamos a inicialização aqui também, caso a aba seja a primeira a carregar.
    if (document.getElementById('ocorrencias') && document.getElementById('ocorrencias').classList.contains('active')) {
        initializeOccurrenceFilters();
    }
});


// ... (CÓDIGO DE GERAÇÃO DE PDF INALTERADO) ...

document.addEventListener('DOMContentLoaded', (event) => {
    // 1. IMPORTAÇÃO GARANTIDA
    const { jsPDF } = window.jspdf; 

    const btnGerarPdf = document.getElementById('gerar-pdf-btn');
    const conteudoRelatorio = document.getElementById('conteudo-relatorio');
    
    if (!btnGerarPdf || !conteudoRelatorio || typeof html2canvas === 'undefined') {
        // console.error("Elementos de PDF ou bibliotecas faltando.");
        return; 
    }

    btnGerarPdf.addEventListener('click', function() {
        console.log("Iniciando a conversão..."); 
        
        // CÓDIGO COMPLETO DE CONVERSÃO
        html2canvas(conteudoRelatorio, { 
            scale: 2,
            logging: true,
            useCORS: true
        }).then(canvas => {
            console.log("Canvas gerado com sucesso.");
            
            const imgData = canvas.toDataURL('image/png');
            
            const pdf = new jsPDF('p', 'mm', 'a4'); 
            const imgWidth = 210; 
            const pageHeight = 297; 
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;
            let position = 0; 

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft > 0) {
                position = heightLeft - imgHeight; 
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save('Relatorio_Faltas_1_Ano_A.pdf');
            console.log("PDF salvo. Download iniciado.");
        }).catch(error => {
            console.error("Erro ao gerar canvas para PDF:", error);
        });
    });
});