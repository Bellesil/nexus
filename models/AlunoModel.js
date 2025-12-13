// models/Aluno.js
const pool = require('../db/dbConnect'); // Conexão com o banco de dados

class Aluno {
    // Método principal para cadastrar o aluno no MySQL
    static async criarAluno(dadosAluno) {
        console.log('alunoModel','class Aluno','criarAluno()')
        console.log('dadosAluno',dadosAluno)

        const {  //26 campos
            matricula, 
            curso, 
            turma, 
            turno, 
            periodo, 
            nomeCompleto, 
            nascimento, 
            cpf, 
            rg, 
            orgaoEmissor, 
            nacionalidade, 
            certidaoNascimento, 
            nomeMae, 
            cpfMae, 
            telMae, 
            nomePai, 
            cpfPai, 
            telPai, 
            emailResponsavel, 
            cep, 
            logradouro, 
            numero, 
            complemento, 
            bairro, 
            cidade, 
            estado 
        } = dadosAluno;


                
        const sql = `
            INSERT INTO alunos (
                matricula, 
                curso, 
                turma, 
                turno, 
                periodo, 
                nomeCompleto, 
                nascimento, 
                cpf, 
                rg, 
                orgaoEmissor, 
                nacionalidade, 
                certidaoNascimento, 
                nomeMae, 
                cpfMae, 
                telMae, 
                nomePai, 
                cpfPai, 
                telPai, 
                emailResponsavel, 
                cep, 
                logradouro, 
                numero, 
                complemento, 
                bairro, 
                cidade, 
                estado
            ) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        const valores = [
            matricula, curso, turma, turno, periodo, nomeCompleto, nascimento, 
            cpf, rg, orgaoEmissor, nacionalidade, certidaoNascimento, 
            nomeMae, cpfMae, telMae, nomePai, cpfPai, telPai, emailResponsavel, 
            cep, logradouro, numero, complemento, bairro, cidade, estado
        ];

        try {

            return await pool.executarQuery(sql,valores)

            // Executa a query no banco de dados
            const [resultado] = await pool.execute(sql, valores);
            return resultado; // Retorna o resultado da operação
        } catch (error) {
            // Em caso de erro, faz o log e lança uma exceção
            console.error("Erro no Model ao criar aluno:", error);
            throw new Error('Falha na inserção do aluno no banco de dados.');
        }
    }
}

module.exports = Aluno;
