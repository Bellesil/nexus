const express = require('express');
const mainController = require('../controllers/mainController.js');
const alunoController = require('../controllers/alunoController');
const turmaController = require('../controllers/turmaController');
const router = express.Router();

router.get('/', mainController.mostrainicio);

router.get('/index', mainController.mostraPaginaIndex);
router.post('/index',mainController.index);


router.get('/aluno', mainController.mostraPaginaAluno);

router.get('/cadastrar', mainController.mostraPaginaCadastro);
// router.post('/cadastrar', mainController.cadastrarExemplo);


router.get('/cadastro', (req, res) => {
    // Renderiza o template 'cadastro.ejs' que deve estar na pasta 'views'
    // Passa o título para o <title> do head_cadastro.ejs
    res.render('cadastro', { dados: { titulo: 'Cadastro' } }); 
});



router.get('/cursosTurmas', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Gestão de Cursos e Turmas', 
        }
    };
    res.render('cursosTurmas', dadosDaPagina);
});




router.get('/cadnovaTurma', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Adicionar nova turma', 
        }
    };
    res.render('cadnovaTurma', dadosDaPagina);
});


router.get('/gerenciamentoTurmas', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Gerenciar Turmas', 
        }
    };
    res.render('gerenciamentoTurmas', dadosDaPagina);
});



//telatest
// Certifique-se de que 'router' está definido no topo do seu arquivo de rotas.

router.get('/telaTest', (req, res) => {
    const matriculaDoAluno = req.query.matricula;
    const dadosParaTela = {
        dados: {
            titulo: 'Perfil Detalhado do Aluno',
            aluno: {
                matricula: matriculaDoAluno,
                nome: 'Nome do Aluno Simulado', // Substitua pelo resultado da busca no DB
                turma: '1º Ano A',
            }
        }
    };
res.render('telaTest', dadosParaTela);
});


//cadusuario
router.get('/cadUsuario', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Cadastrar Novo Usuário'
        }
    };
    res.render('cadUsuario', dadosDaPagina);
});


//telaPrincipal
router.get('/telaPrincAdm', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Tela Principal'
        }
    };
    res.render('telaPrincAdm', dadosDaPagina);
});

//buscar alunos
router.get('/alubusca', (req, res) => {
   
    const dadosDaPagina = {
        dados: { 
            titulo: 'Buscar Alunos'
        }
    };
    res.render('alubusca', dadosDaPagina);
});

//////posts
// POST /turmas - Recebe os dados e cadastra
router.post('/turmas', turmaController.cadastrarTurma);
router.post('/alunos', alunoController.cadastrarAluno);























//router.post('/alterarexemplo/', mainController.alterarExemplo);



router.get('/telaPrincAdm', mainController.mostraPaginatelaPrincAdm);

router.get('/cursosTurmas', mainController.mostraPaginacursosTurmas);





router.get('/gerenciamentoTurmas', mainController.mostraPaginagerenciamentoTurmas);

router.get('/cadnovaTurma', mainController.mostraPaginacadnovaTurma);

router.get('/cadUsuario', mainController.mostraPaginacadUsuario);

router.get('/alubusca', mainController.mostraPaginaalubusca);

router.get('/telaTest', mainController.mostraPaginatelaTest);

router.get('/ocorrencias', mainController.mostraPaginaocorrencias);

router.get('/inicio', mainController.mostrainicio )

router.get('/cadastrar', mainController.mostraPaginaCadastro )




module.exports = router;



