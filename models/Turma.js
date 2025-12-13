// models/Turma.js
const pool = require('../db/db');

class Turma {
    
    // Simula a busca de professores para preencher o <select>
    // Em uma aplicação real, estes dados viriam de uma tabela 'professores'.
    static async buscarProfessores() {
        // IDs serão usados como valor (value) no formulário
        return [
            { id: 1, nome: 'Maria da Silva' },
            { id: 2, nome: 'Ana Lúcia' },
            { id: 3, nome: 'João Pedro' },
            { id: 4, nome: 'Oscar Jr' },
        ];
    }

    // Método principal para cadastrar a turma no MySQL
    static async criar(dadosTurma) {
       
        const { nomeTurma, nivelEnsino, turno, professor, vagas, anoLetivo, status } = dadosTurma;
        
        const sql = `
            INSERT INTO turmas (nome_turma, nivel_ensino, turno, professor_id, vagas_maximas, ano_letivo, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const valores = [
            nomeTurma, 
            nivelEnsino, 
            turno, 
            parseInt(professor), // Assumimos que 'professor' é o ID do professor
            parseInt(vagas) || 30, 
            parseInt(anoLetivo), 
            status || 'ativa'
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

module.exports = Turma;