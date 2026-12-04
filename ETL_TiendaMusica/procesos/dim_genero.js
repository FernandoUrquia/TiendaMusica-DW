const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_genero',
    destino: 'Dim_Genero',
    llave: 'id_genero',
    consulta: 'dim_genero',

    transformar: function (fila) {
        return {
            id_genero: fila.GeneroID,
            nombre_genero: u.mayusculas(fila.Nombre)
        };
    }
};
