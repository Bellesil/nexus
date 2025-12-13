const Ocorrencias = require('../models/ocorrenciasModel.js')
const User = require('../models/userModel.js')

const mostrainicio = (req, res) => {
    console.log('mainController.js','mostrainicio()')    
    const dados = {
        titulo: 'inicio'
    }
    res.render('inicio',{dados:dados})
    
}


const mostraPaginaCadastro = (req, res) => {

    console.log('mainController.js','mostraPaginaCadastro()')

    dados = {
        mensagem:'rota principal', 
        titulo:'Tela Inicial',
    }

    res.render('cadastrar', { dados:dados})

}

// chamado a partir da rota GET /cadastrar
const  mostraPaginaIndex = (req, res) => {

    console.log('mainController.js','mostraPaginaIndex()')

    const id = req.params.id;

    const dados = {    
        titulo:'Cadastrar exemplo',
    }

    res.render('index', {dados})
     
}


const  mostraPaginaAluno = async (req, res) => {

    console.log('mainController.js','mostraPaginaAluno()')
    console.log('req.session', req.session)
    
    const id = req.session.user.id 

    
    const ocorrencias = await Ocorrencias.findOcorrencias();

    let dados = {
        
        titulo:'Cadastrar exemplo',
        ocorrencias: ocorrencias
    }

    res.render('aluno', {dados:dados})
     
}



const mostraPaginatelaPrincAdm = (req, res) => {
    console.log('mainController.js','mostraPaginatelaPrincAdm()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('telaPrincAdm'); 
}



const mostraPaginacursosTurmas = (req, res) => {
    console.log('mainController.js','mostraPaginacursosTurmas()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('cursosTurmas'); 
}


const mostraPaginagerenciamentoTurmas = (req, res) => {
    console.log('mainController.js','mostraPaginagerenciamentoTurmas()');


    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('gerenciamentoTurmas'); 
}


const mostraPaginacadnovaTurma = (req, res) => {
    console.log('mainController.js','mostraPaginacadnovaTurma()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('cadnovaTurma'); 
}

const mostraPaginacadUsuario = (req, res) => {
    console.log('mainController.js','mostraPaginacadUsuario()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('cadUsuario'); 
}

const mostraPaginaalubusca = (req, res) => {
    console.log('mainController.js','mostraPaginaalubusca()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('alubusca'); 
}

const mostraPaginatelaTest = (req, res) => {
    console.log('mainController.js','mostraPaginatelaTest()');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('telaTest'); 
}

const mostraPaginaocorrencias = (req, res) => {
    console.log('mainController.js','mostraPaginaocorrencias)');
    
    // Renderiza a view (arquivo EJS) da tela principal de administrador
    return res.render('ocorrencias'); 
}



const mostrarIndex = (req, res) => {

    console.log('authController', 'mostrarIndex()')

    dados = {
        mensagem: 'rota raiz',
        titulo: 'index',
    }
    res.render('index', { dados })

}

const index = async (req, res) => {

    console.log('==>','mainController','index()')
    const { email, senha } = req.body;

    console.log('Tentando fazer login com o e-mail:', email);
    console.log('Senha fornecida:', senha);  // Log da senha fornecida no login

    try {
        // 1. Buscar usuário pelo email
        
        const user = await User.findByEmail(email);

        console.log('user:',user)


        if (!user) {
            console.log('Usuário não encontrado:', email);
            return res.render('index', {
                dados: { erro: "E-mail não encontrado." }
            });
        }

        // 2. Log da senha que está no banco
        console.log('Senha armazenada no banco para esse usuário:', user[0].senha);

        // Comparar senha diretamente (sem bcrypt)
        if (senha !== user[0].senha) {
            console.log('Senha incorreta para o e-mail:', email);
            return res.render('index', {
                dados: { erro: "Senha incorreta." }
            });
        }

        // // Atualizar último login
        // await User.updateLastIndex(user.id);
        // console.log('Último login atualizado para o usuário:', email);


        // Criar sessão
        req.session.user = {
           id: user[0].id_cadastro,
           role: user[0].role,
        };

        console.log('req.session.user:',req.session.user)



        //console.log('Sessão criada para o usuário:', req.session.user);

        
        // Redirecionam de acordo com o tipo de usuário

      if (req.session.user.role === "admin") {
    console.log('Redirecionando para o painel de admin');
    // CORREÇÃO: Usar o nome da view ('telaPrincAdm') E passar o objeto 'dados'
    return res.render('telaPrincAdm', { 
        dados: { 
            titulo: "Painel Administrativo" // Adicione o que o seu EJS espera aqui
        } 
    });
}
        
        console.log('Redirecionando para o catálogo');
        return res.redirect('/aluno');



    } catch (error) {
        console.log("Erro no login:", error);
        return res.render('index', {
            dados: { erro: "Erro interno ao fazer login." }
        });
    }
};













const  excluirExemplo = (req, res) => {

    console.log('mainController.js','alterarExemplo()')
    const id = req.params.id;

    Exemplo.deleteExemplo(id)
    
    return res.send('dados excluidos com sucesso')

}

module.exports =  {
    mostrainicio,
    mostraPaginaCadastro,
    mostraPaginaIndex,
    mostraPaginaAluno,
    mostraPaginatelaPrincAdm,
    mostraPaginacursosTurmas,
    mostraPaginagerenciamentoTurmas,
    mostraPaginacadnovaTurma,
    mostraPaginacadUsuario,
    mostraPaginaalubusca,
    mostraPaginatelaTest,
    mostraPaginaocorrencias,
mostrarIndex,
index,

};