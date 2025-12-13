# Nexus

Projeto de conclusão do curso de Desenvolvimento de Sistema do SENAI Zerbini

# Pré-requisitos

1. O ambiente node deve estar instalado. Se ainda não está instalado baixe o ambiente e instale em https://nodejs.org/pt

2. MariaDB: Para este projeto é necessário acesso a um SGBD MariaDB instalado localmente ou configurado na nuvem. Configure o acesso no arquivo .env

# Instalação do projeto


1. Baixe este projeto usando

`git clone https://github.com/Bellesil/nexus`


2. Instale todas as dependencias rodando o comando ```npm i```

3. Configure o arquivo .env

  Para configurar Faça uma copia do arquivo .env.example e renomeie para .env

  obs: Guarde o arquivo .env em local seguro. Este arquivo não será enviado ao github e precisa ser recriado ou substituido todas as vezes em que o projeto for baixado do gihub

 - Altere as configurações do arquivo .env

| VARIAVEL | DESCRIÇÃO |
|----------|----------|
|PORTA |Porta em que a aplicação vai rodar|
|DBHOST | Local onde seu banco está roando. defina como localhost quando estiver rodando local |
|DBUSER | Usuário do Banco |
|DBNAME | nome do banco |
|DBPASS | Senha para acesso ao banco |


5. Crie o banco de dados

- O arquivo Docs\Banco Dados\createdatabase.sql contém o comando para criar o banco de dados

6. Crie as tabelas e popule com os dados iniciais

- Rode o comando ```npm run setup-db``  para criar as tabelas
- Rode o comando ```npm run setup-db-dados``  para popular os dados iniciais

5. Rode o projeto usando o comando ```npm run dev```

## Tecnologias utilizadas/configuradas neste projeto

* node
* Javascript
* HTML/CSS
* Express
* MariaDB
* ejs