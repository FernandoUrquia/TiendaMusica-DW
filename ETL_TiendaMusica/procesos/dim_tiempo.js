const u = require('../src/utilidades');

// id_tiempo lo genera Oracle, por eso la llave es la fecha
module.exports = {
    nombre: 'dim_tiempo',
    destino: 'Dim_Tiempo',
    llave: 'fecha',
    consulta: 'dim_tiempo',

    transformar: function (fila) {
        return {
            fecha: fila.Fecha,
            dia: u.sacarDia(fila.Fecha),
            anio: u.sacarAnio(fila.Fecha),
            id_mes: u.sacarMes(fila.Fecha),
            id_dia_semana: u.sacarDiaSemana(fila.Fecha)
        };
    }
};
