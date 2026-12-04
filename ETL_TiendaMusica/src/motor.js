const { conectarSqlServer, conectarOracle } = require('./conexiones');
const { buscarConsulta } = require('./consultas');
const { formatoFecha } = require('./utilidades');

async function extraer(pool, consulta) {
    const res = await pool.request().query(consulta);
    return res.recordset;
}

function textoLlave(valor) {
    if (valor instanceof Date) return formatoFecha(valor);
    return String(valor);
}

function revisarFilas(filas, llave) {
    for (let i = 0; i < filas.length; i++) {
        const f = filas[i];
        if (f[llave] == null) {
            throw new Error('la fila ' + (i + 1) + ' no trae la llave ' + llave);
        }
        for (const col in f) {
            if (f[col] === undefined || Number.isNaN(f[col])) {
                throw new Error('la columna ' + col + ' quedo vacia en la fila ' + (i + 1) + ', revise que la consulta traiga los campos que usa el proceso');
            }
        }
    }
}

async function cargar(con, destino, llave, filas) {
    const res = await con.execute('SELECT ' + llave + ' FROM ' + destino);
    const existentes = new Set(res.rows.map(r => textoLlave(r[0])));

    const nuevas = [];
    for (const f of filas) {
        const k = textoLlave(f[llave]);
        if (!existentes.has(k)) {
            existentes.add(k);
            nuevas.push(f);
        }
    }

    if (nuevas.length > 0) {
        const columnas = Object.keys(nuevas[0]);
        const valores = columnas.map(c => ':' + c);
        const insert = 'INSERT INTO ' + destino + ' (' + columnas.join(', ') + ') VALUES (' + valores.join(', ') + ')';
        await con.executeMany(insert, nuevas);
        await con.commit();
    }

    return { insertadas: nuevas.length, repetidas: filas.length - nuevas.length };
}

async function ejecutarProceso(proceso, consulta) {
    let etapa = 'Conexion';
    let pool = null;
    let con = null;
    const inicio = Date.now();

    console.log('\nProceso ' + proceso.nombre + ' -> ' + proceso.destino);

    try {
        pool = await conectarSqlServer();
        con = await conectarOracle();

        etapa = 'Extraccion';
        if (!consulta) consulta = buscarConsulta(proceso.consulta);
        const filas = await extraer(pool, consulta);
        console.log('Extraccion: ' + filas.length + ' filas leidas');

        etapa = 'Transformacion';
        if (proceso.cargarLookup) await proceso.cargarLookup(con);
        const transformadas = filas.map(f => proceso.transformar(f));
        revisarFilas(transformadas, proceso.llave);
        console.log('Transformacion: ' + transformadas.length + ' filas transformadas');

        etapa = 'Carga';
        const res = await cargar(con, proceso.destino, proceso.llave, transformadas);
        console.log('Carga: ' + res.insertadas + ' filas nuevas insertadas, ' + res.repetidas + ' omitidas (ya existian o venian repetidas)');

        const segundos = ((Date.now() - inicio) / 1000).toFixed(1);
        console.log('Proceso terminado con exito (' + segundos + ' s)');
        return true;
    } catch (err) {
        console.log('El proceso fallo en la etapa de ' + etapa + ': ' + err.message);
        if (con) {
            try { await con.rollback(); } catch (e) { }
        }
        return false;
    } finally {
        try { if (pool) await pool.close(); } catch (e) { }
        try { if (con) await con.close(); } catch (e) { }
    }
}

module.exports = { extraer, cargar, ejecutarProceso };
