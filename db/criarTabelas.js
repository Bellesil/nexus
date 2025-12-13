// Use este arquivo para criar as tabelas do seu banco.
// O banco deve ser criado manualmente, este script não cria o banco.
// Esse script depende da configuração do arquivo .env

require('dotenv').config();
const { executarQuery } = require('./dbConnect');

async function criarTabelas() {
  try {
    console.log('Criando tabelas...');


    // Este codigo é responsavel por criar uma nova tabela
    // Se for criar uma nova tabela duplique este código e coloque sua tabela

    await executarQuery(`
      CREATE TABLE IF NOT EXISTS cadastro(
        id_cadastro INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(255),
        email VARCHAR(30),
        senha VARCHAR(96),
        role VARCHAR(10)
      );
    `);

    await executarQuery(`
      CREATE TABLE IF NOT EXISTS ocorrencias (
          id_ocorrencias INT AUTO_INCREMENT PRIMARY KEY,
          data DATE NOT NULL,                  
          hora TIME NOT NULL,                  
          tipo VARCHAR(50) NOT NULL,          
          motivo_observacao TEXT,             
          status VARCHAR(20) NOT NULL,
          id_cadastro INT,
          
          CONSTRAINT fk_ocorrencias_cadastro
              FOREIGN KEY (id_cadastro) REFERENCES cadastro(id_cadastro)
              ON DELETE CASCADE
              ON UPDATE CASCADE
      );
    `);

    await executarQuery(`
      CREATE TABLE  IF NOT EXISTS alunos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        matricula VARCHAR(10) NOT NULL,
        curso VARCHAR(50) NOT NULL,
        turma VARCHAR(20) NOT NULL,
        turno VARCHAR(10) NOT NULL,
        periodo VARCHAR(10) NOT NULL,
        nomeCompleto VARCHAR(100) NOT NULL,
        nascimento DATE NOT NULL,
        cpf VARCHAR(14) NOT NULL,
        rg VARCHAR(20) NOT NULL,
        orgaoEmissor VARCHAR(20) NOT NULL,
        nacionalidade VARCHAR(20) NOT NULL,
        certidaoNascimento VARCHAR(50) NOT NULL,
        nomeMae VARCHAR(100) NOT NULL,
        cpfMae VARCHAR(14) NOT NULL,
        telMae VARCHAR(15) NOT NULL,
        nomePai VARCHAR(100) NOT NULL,
        cpfPai VARCHAR(14) NOT NULL,
        telPai VARCHAR(15) NOT NULL,
        emailResponsavel VARCHAR(100) NOT NULL,
        cep VARCHAR(10) NOT NULL,
        logradouro VARCHAR(255) NOT NULL,
        numero VARCHAR(10) NOT NULL,
        complemento VARCHAR(100),
        bairro VARCHAR(50) NOT NULL,
        cidade VARCHAR(50) NOT NULL,
        estado VARCHAR(2) NOT NULL
      );
    `);

    await executarQuery(`
      CREATE TABLE IF NOT EXISTS turmas (
          id_turma INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
          nomeTurma VARCHAR(50) NOT NULL UNIQUE,
          nivelEnsino VARCHAR(50) NOT NULL,
          turno VARCHAR(20) NOT NULL,
          vagasTotais INT NOT NULL,
          vagasDisponiveis INT NOT NULL,
          anoLetivo YEAR NOT NULL,
          status ENUM('ativa', 'inativa', 'encerrada') NOT NULL DEFAULT 'ativa', 
          professorNome VARCHAR(100),
          dataCriacao DATETIME DEFAULT CURRENT_TIMESTAMP,
          dataAtualizacao DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `);


   // Tenha cuidado porque a ordem de criação é importante
   // Se a tabela A possui uma foreing key para a tabela B
   // entao a tabela B deve ser criada antes da tabela A

    console.log('Tabelas criadas/verificadas com sucesso!');
  } catch (err) {
    console.error('Erro ao criar tabelas:', err);
  } finally {
    process.exit(); 
  }
}

criarTabelas();