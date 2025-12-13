const dbExemplo = require('../db/dbConnect.js')

// CRUD PARA CADA CLASSE DA TABELA
class Ocorrencia {

    //READ
    //==============================================================================

    static async findOcorrencias(){
        
        // debug da função
        console.log('ocorrenciaModel.js','findOcorrencias()');
        console.log(arguments);

        return await dbExemplo.executarQuery('SELECT * FROM ocorrencias');
    }

    static async findOcorrencia(id_ocorrencia){
        
        // debug da função
        console.log('ocorrenciaModel.js','findOcorrencia()');
        console.log(arguments);

        return await dbExemplo.executarQuery('SELECT * FROM ocorrencias WHERE id_ocorrencias = ?',[id_ocorrencia]);
    }

}


module.exports =  Ocorrencia;