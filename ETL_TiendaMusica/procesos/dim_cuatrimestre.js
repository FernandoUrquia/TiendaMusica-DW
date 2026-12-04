const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_cuatrimestre',
    destino: 'Dim_Cuatrimestre',
    llave: 'id_cuatrimestre',
    consulta: 'dim_cuatrimestre',

    transformar: function (fila) {
        const cuatrimestre = u.sacarCuatrimestre(u.sacarMes(fila.Fecha));
        return {
            id_cuatrimestre: cuatrimestre,
            nombre_cuatrimestre: 'Cuatrimestre ' + cuatrimestre
        };
    }
};
