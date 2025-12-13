// Use este arquivo para criar as tabelas do seu banco.
// O banco deve ser criado manualmente, este script não cria o banco.
// Esse script depende da configuração do arquivo .env

require('dotenv').config();
const { executarQuery } = require('./dbConnect');

async function popularDados() {
  try {
    console.log('Populando Dados...');

    // Cria usuarios
    await executarQuery(`
        INSERT INTO cadastro(email, senha,role) VALUES ('aluno@nexus.com','123456','normal');
        
    `);

    await executarQuery(`
        INSERT INTO cadastro(email, senha,role) VALUES ('admin@nexus.com','123456','admin');
    `);


    // adiciona algumas ocorrencias
    await executarQuery(`
        INSERT INTO ocorrencias (data, hora, tipo, motivo_observacao, status, id_cadastro) VALUES
          ('2025-05-01', '08:15:00', 'Atraso', 'Trânsito inesperado', 'Atenção!', 1),
          ('2025-05-28', '15:00:00', 'Saída Antecipada', 'Consulta Médica', 'OK', 1),
          ('2025-06-05', '08:20:00', 'Atraso', 'Perda de Ônibus', 'Atenção!', 1),
          ('2025-06-15', '14:30:00', 'Saída Antecipada', 'Compromisso Familiar', 'Em Análise', 1),
          ('2025-08-01', '08:10:00', 'Atraso', 'Motivo Pessoal', 'Atenção!', 1),
          ('2025-08-22', '08:15:00', 'Atraso', 'Trânsito inesperado', 'Atenção!', 1),
          ('2025-09-03', '15:00:00', 'Saída Antecipada', 'Consulta Médica', 'OK', 1),
          ('2025-09-30', '08:20:00', 'Atraso', 'Perda de Ônibus', 'Atenção!', 1),
          ('2025-10-05', '14:30:00', 'Saída Antecipada', 'Compromisso Familiar', 'Em Análise', 1),
          ('2025-11-01', '08:10:00', 'Atraso', 'Motivo Pessoal', 'Atenção!', 1),
          ('2025-12-11', '08:43:00', 'Atraso', 'Acordou atrasado', 'Atenção!', 1);

    `);




   // Tenha cuidado porque a ordem de criação é importante
   // Se a tabela A possui uma foreing key para a tabela B
   // entao a tabela B deve ser criada antes da tabela A

    console.log('Dados populados com sucesso!');
  } catch (err) {
    console.error('Erro ao criar tabelas:', err);
  } finally {
    process.exit(); 
  }
}

popularDados();