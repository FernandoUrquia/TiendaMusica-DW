const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_tipomedio',
    destino: 'Dim_TipoMedio',
    llave: 'id_tipo_medio',
    consulta: 'dim_tipomedio',

    transformar: function (fila) {
        return {
            id_tipo_medio: fila.TipoMedioID,
            nombre_tipo_medio: u.mayusculas(fila.Nombre)
        };
    }
};
