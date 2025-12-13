const USUARIO_TIPO = {
    ALUNO: { email: 'aluno@nexus.com', senha: '123456'},
    ADMIN: { email: 'admin@nexus.com', senha: '654321' }
};

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    // 1. DEDUZIR O PERFIL BASEADO NO EMAIL
    let perfilDesejado = '';
    
    // Verifica se o email digitado corresponde ao email do ADMIN ou do ALUNO
    if (email === USUARIO_TIPO.ADMIN.email) {
        perfilDesejado = 'ADMINISTRADOR';
    }
     else if (email === USUARIO_TIPO.ALUNO.email) {
        perfilDesejado = 'ALUNO';
    } else {
        alert('Email não encontrado no sistema.');
        return; 
    }

    // 2. PEGAR AS CREDENCIAIS CORRESPONDENTES
    const credenciais = USUARIO_TIPO[perfilDesejado];

    // 3. VERIFICAR A SENHA
    if (senha === credenciais.senha) {
        
        // Limpeza dos campos ANTES do redirecionamento
        document.getElementById('email').value = '';
        document.getElementById('senha').value = '';
        
        // Redireciona para a ROTA correta, usando apenas as ROTAS do Express.
        if (perfilDesejado === 'ALUNO') {
            // CORREÇÃO LÓGICA: Se é ALUNO, deve ir para a rota /aluno
            window.location.href = '/aluno'; 
        }
         else if (perfilDesejado === 'ADMINISTRADOR') { // ADMIN
            // CORREÇÃO DO 404: Deve ser uma rota do Express, e não um arquivo .html que não existe
            window.location.href = '/telaPrincAdm';
        }
    } else {
        alert(`Senha incorreta para o perfil de ${perfilDesejado}.`);
    }
}); 

document.addEventListener('DOMContentLoaded', function() {
    // Estas linhas são úteis para garantir que o formulário está limpo ao carregar
    document.getElementById('email').value = '';
    document.getElementById('senha').value = '';
});