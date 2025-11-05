// app.js
// npm init 
// npm install express, body parse e cors
// node app.js

import express from 'express';
const app = express();

app.use(express.json());

// Importa a conexão
import pool from './database/connection.js';

app.get('/teste-banco', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT NOW() AS agora');
    res.json({ mensagem: "Conexão funcionando ✅", data: rows[0].agora });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// Inicia o servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});