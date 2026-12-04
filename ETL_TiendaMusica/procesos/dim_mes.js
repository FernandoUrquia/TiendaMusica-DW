const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_mes',
    destino: 'Dim_Mes',
    llave: 'id_mes',
    consulta: 'dim_mes',

    transformar: function (fila) {
        const mes = u.sacarMes(fila.Fecha);
        return {
            id_mes: mes,
            nombre_mes: u.nombreMes(mes),
            id_trimestre: u.sacarTrimestre(mes),
            id_cuatrimestre: u.sacarCuatrimestre(mes),
            id_semestre: u.sacarSemestre(mes)
        };
    }
};
