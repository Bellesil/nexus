// controllers/turmaController.js
const alunoModel = require('../models/Aluno');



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