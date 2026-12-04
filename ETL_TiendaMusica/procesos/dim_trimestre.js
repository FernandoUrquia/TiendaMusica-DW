const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_trimestre',
    destino: 'Dim_Trimestre',
    llave: 'id_trimestre',
    consulta: 'dim_trimestre',

    transformar: function (fila) {
        const trimestre = u.sacarTrimestre(u.sacarMes(fila.Fecha));
        return {
            id_trimestre: trimestre,
            nombre_trimestre: 'Trimestre ' + trimestre
        };
    }
};
