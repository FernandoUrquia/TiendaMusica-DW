const { conectarSqlServer, conectarOracle } = require('./src/conexiones');

async function probar() {
    try {
        const pool = await conectarSqlServer();
        const res = await pool.request().query('SELECT COUNT(*) AS total FROM Cliente');
        console.log('SQL Server conectado. Clientes en TiendaMusica: ' + res.recordset[0].total);
        await pool.close();
    } catch (err) {
        console.log('No se pudo conectar a SQL Server: ' + err.message);
    }

    try {
        const con = await conectarOracle();
        const res = await con.execute('SELECT COUNT(*) FROM user_tables');
        console.log('Oracle conectado. Tablas en dw_musica: ' + res.rows[0][0]);
        await con.close();
    } catch (err) {
        console.log('No se pudo conectar a Oracle: ' + err.message);
    }
}

probar();
