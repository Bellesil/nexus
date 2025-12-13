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