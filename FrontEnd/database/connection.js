// Conexão do banco feita pela Sofia de Sousa 

//Possibilita trabalhar com função async com o mysql

import mysql from 'mysql2/promise';

// Conexão Banco de Dados
  // Primeira coisa a se fazer é abaixar no terminal a dependencia npm install mysql2


  const pool = mysql.createPool({
    host: 'localhost',  // Padrão não mudar
    port: 3306,         // Porta padrão do mySql
    user: 'BD240925423',   // Aqui mudamos para o usuário do banco de dados mySql
    password: 'Ctbsw1',   // Aqui inserimos a senha
    database: 'BD240925423' // Por ser da faculdade, o database é o nome de usuario
  });

  async function testarConexao() {
    try {
      // Testa uma query simples
      const [rows] = await pool.query('SELECT NOW() AS data_atual');
      console.log('✅ Conexão bem-sucedida!');
      console.log('Data e hora no MySQL:', rows[0].data_atual);
    } catch (erro) {
      console.error('❌ Erro ao conectar no banco:', erro.message);
    } finally {
      // Fecha todas as conexões do pool
      await pool.end();
    }
  }

  module.exports = pool;