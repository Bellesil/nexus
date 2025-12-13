// models/Turma.js
const pool = require('../db/dbConnect');

class Aluno {
  // Método principal para cadastrar a turma no MySQL
    static async criar(dadosAluno) {
        const { nomeAluno, emailAluno, foneAluno,  data_nasc } = dadosAluno;
        
        const sql = `
            INSERT INTO tb_alunos (nome_aluno, email_aluno, fone_aluno, data_nasc)
            VALUES (?, ?, ?, ?)
        `;
        const valores = [
            nomeAluno, 
            emailAluno, 
            foneAluno, 
            data_nasc
        ];

        try {
            const [resultado] = await pool.execute(sql, valores);
            return resultado;
        } catch (error) {
            console.error("Erro no Model ao criar turma:", error);
            throw new Error('Falha na inserção no banco de dados.');
        }
    }
}

module.exports = Aluno;