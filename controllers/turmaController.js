// controllers/turmaController.js
const turmaModel = require('../models/Turma');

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
    const dadosTurma = req.body;

    // Validação básica
    if (!dadosTurma.nomeTurma || !dadosTurma.nivelEnsino || !dadosTurma.turno || !dadosTurma.professor) {
        return res.status(400).json({
            erro: 'Todos os campos obrigatórios devem ser preenchidos.'
        });
    }

    try {
        // Chama o Model para salvar os dados
        const resultado = await turmaModel.criar(dadosTurma);

        // Resposta de sucesso
        res.status(201).json({
            alert: 'Turma cadastrada com sucesso!',
            turmaId: resultado.insertId
        });
    } catch (error) {
        console.error("Erro no Controller ao cadastrar turma:", error);
        res.status(500).json({ erro: 'Erro interno ao tentar cadastrar a turma.' });
    }
};