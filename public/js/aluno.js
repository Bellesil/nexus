// A variável 'dadosHistorico' deve ser populada com os dados que vêm do seu backend,
// onde o campo 'data' está no formato ISO 8601 (ex: "2025-05-01T03:00:00.000Z")

const tbody = document.querySelector('#tabelaHistorico tbody');
const selectMesAno = document.getElementById('selectMesAno');
const mensagemVazio = document.getElementById('mensagemVazio');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');


// 1. Lógica das Tabs

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        button.classList.add('active');

        const targetId = button.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});


// 2. Lógica do Histórico (Renderização e Filtro)

function popularFiltro() {
    const meses = Array.from(new Set(
        dadosHistorico.map(item => {
            const dataObj = new Date(item.data); 
            // CORRIGIDO: Extração do mês e ano do formato ISO
            const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
            const ano = dataObj.getFullYear();
            return `${mes}/${ano}`; 
        })
    ));
    
    let options = '<option value="todos">Todos os Períodos</option>';

    meses.sort((a, b) => {
        const [mA, aA] = a.split('/');
        const [mB, aB] = b.split('/');
        if (parseInt(aB) !== parseInt(aA)) return parseInt(aB) - parseInt(aA);
        return parseInt(mB) - parseInt(mA);
    });

    meses.forEach(mes => {
        options += `<option value="${mes}">${mes}</option>`;
    });

    selectMesAno.innerHTML = options;
}

function renderizarHistorico(historico) {
    tbody.innerHTML = '';
    
    if (historico.length === 0) {
        mensagemVazio.style.display = 'block';
        return;
    }

    mensagemVazio.style.display = 'none';

    historico.forEach(item => {
        const row = tbody.insertRow();
        
        // CORRIGIDO: Formatação da Data e Hora para exibição
        let [hora, minuto, segundo] = item.hora.split(':');
        const dataObj = new Date(item.data);
        dataObj.setHours(hora,minuto,segundo)

        const dataFormatada = dataObj.toLocaleDateString('pt-BR');
        const horaFormatada = dataObj.toLocaleTimeString('pt-BR', {
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit'
        });

        // Lógica de status
        let statusText = item.status;
        let statusClass = 'status-regular';

        if (item.tipo.includes('Atraso') && item.status === 'Registrado') {
            statusClass = 'status-alerta';
            statusText = 'Atenção! ';
        } else if (item.status === 'Aprovado') {
             statusText = 'OK ';
        } else if (item.status === 'Registrado') {
             statusText = 'Em Análise ';
        }


        row.innerHTML = `
            <td>${dataFormatada}</td>  
            <td>${horaFormatada}</td>  
            <td>${item.tipo}</td>
            <td>${item.motivo_observacao}</td>
            <td class="${statusClass}">${statusText}</td>
        `;
    });
}

function filtrarHistorico() {
    const filtro = selectMesAno.value;
    const historicoFiltrado = dadosHistorico.filter(item => {
        if (filtro === 'todos') return true;
        
        // CORRIGIDO: Criação do MM/AAAA para comparação com o valor do filtro
        const dataObj = new Date(item.data);
        const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
        const ano = dataObj.getFullYear();
        const mesAno = `${mes}/${ano}`;

        return mesAno === filtro;
    });

    renderizarHistorico(historicoFiltrado);
}


// 3. Inicialização e Interação

document.addEventListener('DOMContentLoaded', () => {
    popularFiltro();
    filtrarHistorico(); 

    selectMesAno.addEventListener('change', filtrarHistorico);
    
    document.querySelectorAll('.btn-alterar-senha, .btn-editar-perfil').forEach(button => {
        button.addEventListener('click', (e) => {
             const text = e.target.textContent.trim().replace('🔑', '').replace('✍️', '');
             alert(`Iniciando fluxo para: ${text.trim()}...`);
        });
    });
});