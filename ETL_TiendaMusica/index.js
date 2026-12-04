const readline = require('readline/promises');
const fs = require('fs');
const path = require('path');
const { conectarSqlServer } = require('./src/conexiones');
const { buscarConsulta } = require('./src/consultas');
const { ejecutarProceso } = require('./src/motor');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

//primero se cargan las dimensiones y al final los hechos por las llaves foraneas
const orden = [
    'dim_semestre', 'dim_trimestre', 'dim_cuatrimestre', 'dim_mes', 'dim_diasemana', 'dim_tiempo', 'dim_hora',
    'dim_pais', 'dim_departamento', 'dim_ciudad', 'dim_empleado', 'dim_cliente',
    'dim_artista', 'dim_album', 'dim_genero', 'dim_tipomedio', 'dim_cancion',
    'dim_plan', 'dim_metodopago',
    'fact_ventas', 'fact_pagos', 'fact_reproducciones'
];

function cargarProcesos() {
    const carpeta = path.join(__dirname, 'procesos');
    const archivos = fs.readdirSync(carpeta).filter(a => a.endsWith('.js') && !a.startsWith('_'));
    const procesos = archivos.map(a => require(path.join(carpeta, a))).filter(p => p.transformar);

    procesos.sort((a, b) => {
        let pa = orden.indexOf(a.nombre);
        let pb = orden.indexOf(b.nombre);
        if (pa == -1) pa = 100;
        if (pb == -1) pb = 100;
        return pa - pb;
    });
    return procesos;
}

async function cargarTodo(procesos) {
    let correctos = 0;
    for (const p of procesos) {
        let ok = false;
        try {
            ok = await ejecutarProceso(p);
        } catch (err) {
            console.log('Error en el proceso ' + p.nombre + ': ' + err.message);
        }
        if (!ok) {
            console.log('\nSe detuvo la carga porque fallo el proceso ' + p.nombre);
            return;
        }
        correctos++;
    }
    console.log('\nCarga completa: ' + correctos + ' procesos terminados con exito');
}

async function elegirTablaOrigen() {
    const pool = await conectarSqlServer();
    const res = await pool.request().query("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE' ORDER BY TABLE_NAME");

    const tablas = res.recordset.map(t => t.TABLE_NAME);
    console.log('\nTablas de TiendaMusica:');
    tablas.forEach((t, i) => console.log((i + 1) + '. ' + t));

    const op = parseInt(await rl.question('Seleccione la tabla de origen: '));
    const tabla = tablas[op - 1];
    if (!tabla) {
        await pool.close();
        return null;
    }

    const resCol = await pool.request()
        .input('tabla', tabla)
        .query('SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = @tabla ORDER BY ORDINAL_POSITION');
    await pool.close();

    const columnas = resCol.recordset.map(c => c.COLUMN_NAME);
    console.log('\nCampos de ' + tabla + ':');
    columnas.forEach((c, i) => console.log((i + 1) + '. ' + c));

    const texto = await rl.question('Seleccione los campos separados por coma (Enter = todos): ');
    let elegidos = columnas;
    if (texto.trim() != '') {
        elegidos = texto.split(',').map(n => columnas[parseInt(n) - 1]);
        if (elegidos.some(c => !c)) {
            console.log('Hay un campo que no existe');
            return null;
        }
    }

    const consulta = 'SELECT ' + elegidos.map(c => '[' + c + ']').join(', ') + ' FROM [' + tabla + ']';
    console.log('Consulta: ' + consulta);
    return consulta;
}

async function elegirOrigen(proceso) {
    console.log('\nOrigen de los datos:');
    console.log('1. Usar la consulta del archivo (' + proceso.consulta + ')');
    console.log('2. Elegir una tabla de SQL Server y sus campos');
    console.log('3. Escribir una consulta');
    const op = await rl.question('Opcion: ');

    if (op == '1') return buscarConsulta(proceso.consulta);
    if (op == '2') return await elegirTablaOrigen();
    if (op == '3') return await rl.question('Escriba la consulta en una sola linea:\n');
    return null;
}

async function main() {
    const procesos = cargarProcesos();
    let salir = false;

    while (!salir) {
        console.log('\nETL TiendaMusica');
        procesos.forEach((p, i) => console.log((i + 1) + '. ' + p.nombre + ' -> ' + p.destino));
        console.log('T. Cargar todas las tablas en orden');
        console.log('0. Salir');
        const texto = await rl.question('Seleccione el proceso: ');
        const op = parseInt(texto);

        if (texto.trim().toUpperCase() == 'T') {
            await cargarTodo(procesos);
        } else if (op === 0) {
            salir = true;
        } else if (!procesos[op - 1]) {
            console.log('Opcion no valida');
        } else {
            const proceso = procesos[op - 1];
            try {
                const consulta = await elegirOrigen(proceso);
                if (!consulta || consulta.trim() == '') {
                    console.log('Opcion no valida');
                } else {
                    await ejecutarProceso(proceso, consulta);
                }
            } catch (err) {
                console.log('Error: ' + err.message);
            }
        }
    }
    rl.close();
}

main();
