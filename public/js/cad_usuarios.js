document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('studentRegistrationForm');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        const nomeAluno = document.getElementById('nomeCompleto').value;
        const matricula = document.getElementById('matricula').value;
        const curso = document.getElementById('curso').value;
        const turno = document.getElementById('turno').value;
        const nomeMae = document.getElementById('nomeMae').value;
        const telMae = document.getElementById('telMae').value;
        const emailResponsavel = document.getElementById('emailResponsavel').value;
        
        // 1. Validação de Campos Escolares Essenciais
        if (matricula.length < 5) {
            alert('Erro: O Número de Matrícula parece muito curto. Por favor, verifique.');
            document.getElementById('matricula').focus();
            return;
        }

        if (curso === "") {
             alert('Erro: O Curso/Série é um campo obrigatório para a matrícula.');
             document.getElementById('curso').focus();
            return;
        }
        
        if (turno === "") {
             alert('Erro: O Turno é um campo obrigatório.');
             document.getElementById('turno').focus();
            return;
        }

        // 2. Validação de Responsáveis
        if (nomeMae === "" || telMae === "" || emailResponsavel === "") {
             alert('Erro: O Nome da Mãe, Telefone e E-mail do Responsável são obrigatórios.');
             // Foca no primeiro campo faltante
             if (nomeMae === "") document.getElementById('nomeMae').focus();
             else if (telMae === "") document.getElementById('telMae').focus();
             else document.getElementById('emailResponsavel').focus();
             return;
        }


        // Se todas as validações passarem
        
        // 3. Simulação de Envio
        console.log('Dados do Aluno prontos para envio:');
        console.log(`Aluno: ${nomeAluno} | Matrícula: ${matricula}`);
        console.log(`Matriculado em: ${curso} - Turno: ${turno}`);
        
        alert(`Matrícula Finalizada! O aluno "${nomeAluno}" foi cadastrado com sucesso sob a Matrícula: ${matricula} (Simulação).`);
        
        // Opcional: Limpar o formulário após o sucesso
        form.reset();
    });
});