# Instruções para API.
Criar o arquivo 'package.json'
```
npm init -y
```

Instalar programas necessários para API.
```
npm i express sequelize mysql2 cors 
```

Explicação:
- express [faz a API]
- sequelize [manipula o banco de dados]
- mysql2 [conecta e permite acesso ao banco de dados MySQL]
- cors [define quem pode ter acesso à API]

Executar o projeto: 
```
node index.js
```

Antes de iniciar a API, inicie o serviço do MySQL e crie o banco de dados:
```sql
CREATE DATABASE db_projeto;
```

Por padrão, a API usa `localhost:3306`, o usuário `root`, senha vazia e o banco
`db_projeto`. Se sua instalação usar outros dados, configure estas variáveis de
ambiente antes de executar `node index.js`: `DB_HOST`, `DB_PORT`, `DB_NAME`,
`DB_USER` e `DB_PASSWORD`.

