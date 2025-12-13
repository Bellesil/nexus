const dbExemplo = require('../db/dbConnect.js')

// CRUD PARA CADA CLASSE DA TABELA
class User {

    //READ
    //==============================================================================
    static async findByEmail(email){
        
        // debug da função
        console.log('userModel.js','findByEmail()');
        console.log(arguments);

        return await dbExemplo.executarQuery('SELECT * FROM cadastro WHERE email = ?',[email]);
    }

}


module.exports =  User;