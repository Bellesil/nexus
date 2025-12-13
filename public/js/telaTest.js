// =================================================================
// ARQUIVO: telaTest.js (CÓDIGO FINAL CORRIGIDO PARA RECEBER DADOS DO EJS)
// =================================================================

document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. DICIONÁRIO DE DADOS COMPLETOS (Incluindo caminho da foto) ---
    const dadosCompletosAlunos = {
        
        // Crie os arquivos de imagem correspondentes (ex: richard_carmona.png) na sua pasta 'img/'
        "M1001": { 
            nome: "Richard Carmona", 
            turma: "3º Ano A", 
            cpf: "123.456.789-00", 
            nascimento: "01/01/1990", 
            email: "RichardC.c@exemplo.com", 
            sexo: "Masculino", 
            telefone: "(11) 99999-0001",
            foto: "img/richardC.jpg" // O nome do arquivo DEVE ser EXATO!
        },
        "M1002": { 
            nome: "Isabelle Rocha", 
            turma: "1º Ano B", 
            cpf: "987.654.321-00", 
            nascimento: "15/05/1998", 
            email: "IsbelleR.b@exemplo.com", 
            sexo: "Feminino", 
            telefone: "(11) 99999-0002",
            foto: "img/isabelleRocha.jpg"
        },
        "M1003": { 
            nome: "Lais Gabriele", 
            turma: "4º Ano Técnico", 
            cpf: "111.222.333-44", 
            nascimento: "10/08/1995", 
            email: "LaisG.h@exemplo.com", 
            sexo: "Feminino", 
            telefone: "(11) 98888-0003",
            foto: "img/laisG.jpg"
        },
        "M1004": { 
            nome: "Richard Silvestre", 
            turma: "2º Ano C", 
            cpf: "444.555.666-77", 
            nascimento: "20/03/2000", 
            email: "RichardS.c@exemplo.com", 
            sexo: "Masculino", 
            telefone: "(11) 97777-0004",
            foto: "img/richardS.jpg"
        },
        "M1005": { 
            nome: "Matheus Vinicius", 
            turma: "3º Ano A", 
            cpf: "555.666.777-88", 
            nascimento: "05/12/1999", 
            email: "MtheusV.m@exemplo.com", 
            sexo: "Masculino", 
            telefone: "(11) 96666-0005",
            foto: "img/matheusV.jpg"
        },
        "M1006": { 
            nome: "Denis Henrique", 
            turma: "1º Ano B", 
            cpf: "666.777.888-99", 
            nascimento: "12/07/2001", 
            email: "DenisH.n@exemplo.com", 
            sexo: "Mascunino", 
            telefone: "(11) 95555-0006",
            foto: "img/sofia_nunes.jpg"
        },
        "M1007": { 
            nome: "Miguel Fusari", 
            turma: "1º Ano C", 
            cpf: "777.888.999-00", 
            nascimento: "25/09/1997", 
            email: "MiguelF.e@exemplo.com", 
            sexo: "Masculino", 
            telefone: "(11) 94444-0007",
            foto: "img/carlos_eduardo.jpg"
        },
        "M1008": { 
            nome: "Marcos Geovanne", 
            turma: "4º Ano Técnico", 
            cpf: "888.999.000-11", 
            nascimento: "08/04/2002", 
            email: "MarcosG.p@exemplo.com", 
            sexo: "Feminino", 
            telefone: "(11) 93333-0008",
            foto: "img/marcosG.jpg"
        },
        "M1009": { 
            nome: "Andressa Lucas", 
            turma: "2º Ano C", 
            cpf: "999.000.111-22", 
            nascimento: "17/11/1996", 
            email: "AndressaL.a@exemplo.com", 
            sexo: "Feminino", 
            telefone: "(11) 92222-0009",
            foto: "img/andressaL.jpg"
        },
        "M1010": { 
            nome: "Breno Nunes", 
            turma: "3º Ano B", 
            cpf: "000.111.222-33", 
            nascimento: "29/01/2003", 
            email: "BrenoN.s@exemplo.com", 
            sexo: "Masculino", 
            telefone: "(11) 91111-0010",
            foto: "img/lucas_melo.jpg"
        },
    };

    // --- 2. LEITURA E PROCESSAMENTO DA MATRÍCULA (AGORA INJETADA PELO EJS) ---
    // A variável global 'MATRICULA_ATUAL' deve ser definida no seu telaTest.ejs
    const matriculaRecebida = typeof MATRICULA_ATUAL !== 'undefined' ? MATRICULA_ATUAL : null; 
    
    // Garante que a matrícula seja MAIÚSCULA para buscar no dicionário
    const matricula = matriculaRecebida ? matriculaRecebida.toUpperCase() : null; 

    if (matricula) {
        const aluno = dadosCompletosAlunos[matricula]; 

        if (aluno) {
            // --- 3. PREENCHIMENTO DOS CAMPOS ---
            
            // Título Principal
            document.getElementById('aluno-nome-titulo').textContent = `Perfil do Aluno: ${aluno.nome}`;
            
            // CORREÇÃO DA FOTO: Busca o elemento com id="aluno-foto" e muda o src
            document.getElementById('aluno-foto').src = aluno.foto; 
            
            // Detalhes de Texto
            document.getElementById('aluno-matricula').textContent = matricula; 
            document.getElementById('aluno-cpf').textContent = aluno.cpf;
            document.getElementById('aluno-data-nasc').textContent = aluno.nascimento;
            document.getElementById('aluno-email').textContent = aluno.email;
            document.getElementById('aluno-sexo').textContent = aluno.sexo;
            document.getElementById('aluno-telefone').textContent = aluno.telefone;
            document.getElementById('aluno-turma').textContent = aluno.turma; 

        } else {
            document.getElementById('aluno-nome-titulo').textContent = "Aluno Não Encontrado na Base de Dados";
            document.getElementById('aluno-foto').src = "img/error.png"; // Mostra uma imagem de erro
        }
    } else {
        document.getElementById('aluno-nome-titulo').textContent = "Erro: Matrícula Ausente (Falha na Injeção EJS)";
        document.getElementById('aluno-foto').src = "img/error.png";
    }
});