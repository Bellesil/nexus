const express = require('express');
const session = require('express-session');
const app = express();

// variáveis de ambiente
require('dotenv').config();

//configuração do express-session
app.use(session({
    secret: process.env.SESSION_SECRET, // troque por uma chave forte
    resave: false,                      // não salva se nada mudou
    saveUninitialized: false,           // não cria sessão sem dados
    cookie: { 
        maxAge: 1000 * 60 * 60 // 1 hora
    }
}));

// importação de rotas
const mainRoutes = require('./routes/mainRoutes'); 

// configurações iniciais (Middlewares)
// 1. Configuração da View Engine
app.set('views', './views');
app.set('view engine', 'ejs');

// 2. Mantenha APENAS UMA linha para arquivos estáticos
app.use(express.static('public')); 

// 3. Middlewares de Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const porta = Number(process.env.PORTA) || 3000

//rotas principais da aplicação
app.use('/', mainRoutes);

// Rota de erro 404 (Deve ser o ÚLTIMO middleware)
// CORREÇÃO APLICADA AQUI: O objeto 'dados' está sendo passado.
app.use((req, res) => {
    res.status(404).render('erro404', { 
        // Passando o objeto 'dados' que o head.ejs espera
        dados: { 
            titulo: 'Erro 404 - Rota não encontrada' 
        }
    });
});

app.listen(porta, () => {
    console.log('Servidor rodando');
    console.log('Endereco: http://localhost:' + porta);
});