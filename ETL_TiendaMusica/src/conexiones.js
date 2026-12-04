require('dotenv').config();
const sql = require('mssql');
const oracledb = require('oracledb');

const configSql = {
    server: process.env.SQL_SERVER,
    port: parseInt(process.env.SQL_PORT),
    database: process.env.SQL_DATABASE,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    options: {
        encrypt: false,
        trustServerCertificate: true,
        useUTC: false
    }
};

const configOracle = {
    user: process.env.ORA_USER,
    password: process.env.ORA_PASSWORD,
    connectString: process.env.ORA_CONNECT
};

async function conectarSqlServer() {
    const pool = await sql.connect(configSql);
    return pool;
}

async function conectarOracle() {
    const con = await oracledb.getConnection(configOracle);

    // misma zona horaria que la compu para que las fechas no se corran
    const min = -new Date().getTimezoneOffset();
    const signo = min < 0 ? '-' : '+';
    const hh = String(Math.floor(Math.abs(min) / 60)).padStart(2, '0');
    const mm = String(Math.abs(min) % 60).padStart(2, '0');
    await con.execute("ALTER SESSION SET TIME_ZONE = '" + signo + hh + ':' + mm + "'");

    return con;
}

module.exports = { conectarSqlServer, conectarOracle };
