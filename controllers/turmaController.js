// controllers/turmaController.js
const turmaModel = require('../models/turmaModel');


exports.mostraPaginacursosTurmas = (req, res) => {
    
    console.log('mainController.js','mostraPaginacursosTurmas()');

    turmaModel.todasTurmas().then((dadosdb)=>{
        console.log(dadosdb)

        const dados = { 
                titulo: 'Gestão de Cursos e Turmas', 
                turmas: dadosdb
        };
        
        res.render('cursosTurmas', {dados:dados});        


    })
    

}


exports.mostraPaginagerenciamentoTurmas = (req, res) => {
    console.log('mainController.js','mostraPaginagerenciamentoTurmas()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('gerenciamentoTurmas'); 
}


exports.mostraPaginacadnovaTurma =  (req, res) => {

     console.log('mainController.js','mostraPaginacadnovaTurma()');
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Adicionar nova turma', 
        }
    };
    res.render('cadnovaTurma', dadosDaPagina);
}


exports.mostraPaginagerenciamentoTurmas = (req, res) => {
   
    const dados =  { 
        titulo: 'Gerenciar Turmas', 
    }
    
    res.render('gerenciamentoTurmas', {dados:dados});
}


exports.mostraPaginatelaTest = (req, res) => {
    console.log('mainController.js','mostraPaginatelaTest()');

    const matriculaDoAluno = req.query.matricula;
    
    const dados =  { 
        titulo: 'Perfil Detalhado do Aluno', 
        aluno: {
            matricula: matriculaDoAluno,
            nome: 'Nome do Aluno Simulado', // Substitua pelo resultado da busca no DB
            turma: '1º Ano A',
        }        
    }


    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('telaTest',{dados:dados}); 
}



// ROTA GET: Mostra o formulário de cadastro (Renderiza a View)
exports.mostrarFormularioCadastro = async (req, res) => {
    try {
        // Busca a lista de professores do Model para preencher o <select>
        const professores = await turmaModel.buscarProfessores();

        // Renderiza o arquivo EJS e passa a lista de professores como variável
        res.render('cad_novaTurma', {
            professores: professores
        });
    } catch (error) {
        console.error("Erro ao carregar formulário:", error);
        res.status(500).send("Não foi possível carregar a página de cadastro.");
    }
};

// ROTA POST: Processa o envio do formulário (Salva no Banco)
exports.cadastrarTurma = async (req, res) => {

    console.log('turmaController','cadastrarTurma()')
    console.log('req.body',req.body)


    const dadosTurma = req.body;
    dadosTurma.vagasDisponiveis = '0';
    

    try {
        // Chama o Model para salvar os dados
        const resultado = await turmaModel.criar(dadosTurma);

        // // Resposta de sucesso
        // res.status(201).json({
        //     alert: 'Turma cadastrada com sucesso!',
        //     turmaId: resultado.insertId
        // });

        return res.redirect('/cursosTurmas')
    } catch (error) {
        console.error("Erro no Controller ao cadastrar turma:", error);
        res.status(500).json({ erro: 'Erro interno ao tentar cadastrar a turma.' });
    }
};