const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_pais',
    destino: 'Dim_Pais',
    llave: 'id_pais',
    consulta: 'dim_pais',

    transformar: function (fila) {
        return {
            id_pais: fila.PaisID,
            nombre_pais: u.mayusculas(fila.Nombre)
        };
    }
};
