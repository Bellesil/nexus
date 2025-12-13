/* 
   - Adicione  neste arquivo o select para criar o seu banco de dados. 
   - Este arquivo serve apenas para documentação. 
   - As tabelas do banco de dados serão criadas a partir da execução do script criarTabelas.js

   Exemplo de comando de criação:

    
 
 */ 

 CREATE DATABASE nexus_db
    CHARACTER SET utf8mb4;


INSERT INTO `cadastro`(`email`, `senha`,`role`) VALUES ('aluno@nexus.com','123456','normal');
INSERT INTO `cadastro`(`email`, `senha`,`role`) VALUES ('admin@nexus.com','123456','admin');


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
('2025-11-01', '08:10:00', 'Atraso', 'Motivo Pessoal', 'Atenção!', 1);
('2025-12-11', '08:43:00', 'Atraso', 'Acordou atrasado', 'Atenção!', 1);