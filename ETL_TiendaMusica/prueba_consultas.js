const { conectarSqlServer } = require('./src/conexiones');
const { leerConsultas } = require('./src/consultas');

async function probar() {
    const consultas = leerConsultas();
    const pool = await conectarSqlServer();
    let errores = 0;

    for (const nombre in consultas) {
        try {
            const res = await pool.request().query(consultas[nombre]);
            const columnas = Object.keys(res.recordset[0] || {});
            console.log(nombre + ': ' + res.recordset.length + ' filas | ' + columnas.join(', '));
        } catch (err) {
            errores++;
            console.log(nombre + ': ERROR ' + err.message);
        }
    }

    console.log('\nConsultas probadas: ' + Object.keys(consultas).length + ', con error: ' + errores);
    await pool.close();
}

probar();
