const fs = require('fs');
const path = require('path');

const archivo = path.join(__dirname, '..', 'consultas', 'consultas_etl.sql');

function leerConsultas() {
    const texto = fs.readFileSync(archivo, 'utf8');
    const lineas = texto.split(/\r?\n/);
    const consultas = {};
    let actual = null;

    for (const linea of lineas) {
        const l = linea.trim();
        const texto = l.substring(2).trim();
        if (l.startsWith('--') && texto != '' && !texto.includes(' ')) {
            actual = texto;
            consultas[actual] = '';
        } else if (actual != null) {
            consultas[actual] += linea + '\n';
        }
    }

    for (const nombre in consultas) {
        consultas[nombre] = consultas[nombre].trim().replace(/;$/, '');
    }
    return consultas;
}

function buscarConsulta(nombre) {
    const consultas = leerConsultas();
    if (!consultas[nombre]) {
        throw new Error('No existe la consulta ' + nombre + ' en consultas_etl.sql');
    }
    return consultas[nombre];
}

module.exports = { leerConsultas, buscarConsulta };
