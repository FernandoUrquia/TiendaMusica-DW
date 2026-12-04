const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_ejemplo',
    destino: 'Dim_Ejemplo',
    llave: 'id_ejemplo',
    consulta: 'dim_ejemplo',

    transformar: function (fila) {
        return {
            id_ejemplo: fila.EjemploID,
            nombre: u.mayusculas(fila.Nombre)
        };
    }
};
