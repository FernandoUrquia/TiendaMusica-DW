function mayusculas(texto) {
    if (texto == null) return texto;
    return texto.toUpperCase();
}

function minusculas(texto) {
    if (texto == null) return texto;
    return texto.toLowerCase();
}

function concatenar(texto1, texto2) {
    if (texto1 === undefined || texto2 === undefined) return undefined;
    return texto1 + ' ' + texto2;
}

function msASegundos(ms) {
    return Math.round(ms / 1000);
}

function sacarDia(fecha) {
    return fecha.getDate();
}

function sacarMes(fecha) {
    return fecha.getMonth() + 1;
}

function sacarAnio(fecha) {
    return fecha.getFullYear();
}

function sacarHora(fecha) {
    return fecha.getHours();
}

// devolver la fecha como texto yyyy-mm-dd
function formatoFecha(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return fecha.getFullYear() + '-' + mes + '-' + dia;
}

// 1 = lunes ... 7 = domingo, igual que en el DW
function sacarDiaSemana(fecha) {
    const d = fecha.getDay();
    return d == 0 ? 7 : d;
}

function sacarTrimestre(mes) {
    return Math.ceil(mes / 3);
}

function sacarCuatrimestre(mes) {
    return Math.ceil(mes / 4);
}

function sacarSemestre(mes) {
    return mes <= 6 ? 1 : 2;
}

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio',
    'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

function nombreMes(mes) {
    return meses[mes - 1];
}

function nombreDia(dia) {
    return dias[dia - 1];
}

// fecha yyyy-mm-dd -> id_tiempo, para los hechos
async function cargarTiempos(con) {
    const res = await con.execute('SELECT fecha, id_tiempo FROM Dim_Tiempo');
    const tiempos = {};
    res.rows.forEach(r => tiempos[formatoFecha(r[0])] = r[1]);
    return tiempos;
}

module.exports = {
    mayusculas, minusculas, concatenar, msASegundos,
    sacarDia, sacarMes, sacarAnio, sacarHora, formatoFecha,
    sacarDiaSemana, sacarTrimestre, sacarCuatrimestre, sacarSemestre,
    nombreMes, nombreDia, cargarTiempos
};
