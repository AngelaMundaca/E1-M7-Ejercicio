require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});

const verificarConexion = async () => {
  let client;

  try {
    client = await pool.connect();
    console.log('Conexión exitosa a PostgreSQL');
  } catch (err) {
    console.log('Error al conectar a PostgreSQL');
    console.log(err);
  } finally {
    if (client) {
      client.release();
    }
  }
};

verificarConexion();