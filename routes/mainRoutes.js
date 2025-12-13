const express = require('express');
const mainController = require('../controllers/mainController.js');
const alunoController = require('../controllers/alunoController');
const turmaController = require('../controllers/turmaController');
const router = express.Router();


//Rota Raiz
router.get('/', mainController.mostrainicio);



// Rotas de login
// Descrição: Usadas quando o usuário se loga no sistema (botão acesso aluno/admin)
//===============================================================================================================================================
router.get('/index', mainController.mostraPaginaIndex);
router.post('/index',mainController.index);



// Telas de acesso de aluno
// Paginas de aluno após login
//===============================================================================================================================================
router.get('/aluno', alunoController.mostraPaginaAluno);


// Gerenciamento de Cursos e turmas
// Paginas mostradas no item de menu cursos e turmas
//===============================================================================================================================================
router.get('/cursosTurmas', turmaController.mostraPaginacursosTurmas);
router.get('/cadnovaTurma', turmaController.mostraPaginacadnovaTurma);
router.post('/cadTurma', turmaController.cadastrarTurma);

router.get('/gerenciamentoTurmas', turmaController.mostraPaginagerenciamentoTurmas); //botao gerenciar

router.get('/telaTest', turmaController.mostraPaginatelaTest);






// Cadastro de usuarios
// Paginas mostradas no item de menu cursos e turmas
//===============================================================================================================================================
router.get('/cadUsuario', alunoController.mostraPaginacadUsuario);
router.post('/cadUsuario', alunoController.cadastrarUsuario)
router.get('/alubusca',alunoController.mostraPaginaalubusca);


// Tela de Dashboard
//===============================================================================================================================================

router.get('/telaPrincAdm', mainController.mostraPaginatelaPrincAdm);




module.exports = router;



