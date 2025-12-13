// Este código seria um exemplo em um script .js na página cursos_turmas.html
const turmas = [
    { nome: "1º Ano A", professor: "Maria da Silva", alunos: 10, turno: "Matutino", nivel: "Fundamental I", tagClass: "fundamental-i" },
    { nome: "2ª Série B", professor: "Lúcia Mendes", alunos: 14, turno: "Vespertino", nivel: "Ensino Médio", tagClass: "ensino-medio" },
    // A nova turma cadastrada deve ser adicionada a esta lista
    { nome: "9º Ano C", professor: "João Pereira", alunos: 25, turno: "Noturno", nivel: "Fundamental II", tagClass: "fundamental-ii" }, 
];

const container = document.querySelector('.turmas-grid-container');

turmas.forEach(turma => {
    const cardHTML = `
        <div class="turma-card" onclick="window.location.href='gerenciar_turma.html?id=${turma.nome.replace(/\s/g, '')}'">
            <div class="card-header-turma">
                <h3>${turma.nome}</h3>
                <span class="tag ${turma.tagClass}">${turma.nivel}</span>
            </div>
            <div class="card-body-turma">
                <p><i class="fas fa-chalkboard-teacher card-icon"></i> Prof.: ${turma.professor}</p>
                <p><i class="fas fa-users card-icon"></i> Alunos: ${turma.alunos}</p>
                <p><i class="fas fa-clock card-icon"></i> Turno: ${turma.turno}</p>
            </div>
            <div class="card-footer-turma">
                <button class="btn-gerenciar">Gerenciar</button>
            </div>
        </div>
    `;
    container.innerHTML += cardHTML;
});