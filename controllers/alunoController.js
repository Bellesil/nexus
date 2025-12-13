// controllers/turmaController.js
const Aluno = require('../models/AlunoModel.js');
const Ocorrencias = require('../models/ocorrenciasModel.js')


// pagina com a relatório de ocorrencias do aluno
exports.mostraPaginaAluno = async (req, res) => {

    console.log('alunoController.js','mostraPaginaAluno()')
    console.log('req.session', req.session)
    
    const id = req.session.user.id 

    
    const ocorrencias = await Ocorrencias.findOcorrencias();

    let dados = {
        
        titulo:'Cadastrar exemplo',
        ocorrencias: ocorrencias
    }

    res.render('aluno', {dados:dados})
     
}


exports.mostraPaginaalubusca = (req, res) => {
    console.log('alunoController.js','mostraPaginaalubusca()');
    
    const  dados = { 
        titulo: 'Buscar Alunos'
    }

    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('alubusca',{dados:dados}); 
}



// pagina de cadastro de aluno
exports.mostraPaginacadUsuario = (req, res) => {
    console.log('alunoController.js','mostraPaginacadUsuario()');

    let dados = {
        titulo:'Cadastrar Usuario',
    }
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('cadUsuario', {dados:dados}); 
}


// matricula um aluno
exports.cadastrarUsuario = (req, res) => {
    console.log('alunoController.js','cadastrarUsuario()')
    console.log('req.session',req.session)
    console.log('req.body',req.body)

    try {
        Aluno.criarAluno(req.body)
    } catch (error) {
        console.log('Erro ao cadastrar usuario')
        console.log("Erro:", error);
        process.exit()
    }

    

}


// ROTA GET: Mostra o formulário de cadastro (Renderiza a View)
exports.mostrarAlunoCadastro = async (req, res) => {
    try {
          
        // Renderiza o arquivo EJS Alunos 
        res.render('cad_novoAluno', {   });
    } catch (error) {
        console.error("Erro ao carregar formulário:", error);
        res.status(500).send("Não foi possível carregar a página de cadastro.");
    }
};

// ROTA POST: Processa o envio do formulário (Salva no Banco)
exports.cadastrarAluno = async (req, res) => {
    const dadosAluno = req.body; 

    // Validação básica
    if (!dadosAluno.nomeAluno || !dadosAluno.emailAluno || !dadosAluno.foneAluno || !dadosAluno.data_nasc ) {
        return res.status(400).json({ 
            erro: 'Todos os campos obrigatórios devem ser preenchidos.'
        });
    }

    try {
        // Chama o Model para salvar os dados
        const resultado = await alunoModel.criar(dadosAluno); 

        // Resposta de sucesso
        res.status(201).json({ 
           
            turmaId: resultado.insertId 
        });
    } catch (error) {
        console.error("Erro no Controller ao cadastrar aluno:", error);
        res.status(500).json({ erro: 'Erro interno ao tentar cadastrar alunos.' });
    }
};