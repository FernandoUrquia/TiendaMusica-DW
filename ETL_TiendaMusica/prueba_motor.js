const { ejecutarProceso } = require('./src/motor');
const dimGenero = require('./procesos/dim_genero');

async function probar() {
    await ejecutarProceso(dimGenero);
    await ejecutarProceso(dimGenero);
}

probar();
