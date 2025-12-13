// models/Turma.js
const pool = require('../db/dbConnect');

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

        console.log('turmaModel','class Turma','criar()')
        console.log('dadosTurma',dadosTurma)
       
        const { nomeTurma, nivelEnsino, turno, professorNome, vagasTotais, vagasDisponiveis, anoLetivo, status } = dadosTurma;
        
        const sql = `
                INSERT INTO turmas (
                    nomeTurma, nivelEnsino, turno, vagasTotais, vagasDisponiveis, anoLetivo, status, professorNome
                ) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const valores = [
            nomeTurma, 
            nivelEnsino, 
            turno, 
            10,
            20,
            // parseInt(vagasTotais),
            // parseInt(vagasDisponiveis),
            anoLetivo, 
            status || 'ativa',
            professorNome,
        ];
          
        return await pool.executarQuery(sql,valores);

    }

    static async todasTurmas(){
        
        // debug da função
        console.log('turmaModel.js','class Turma','todasTurmas()');

        return await pool.executarQuery('SELECT * FROM turmas');
    }

}


module.exports = Turma;