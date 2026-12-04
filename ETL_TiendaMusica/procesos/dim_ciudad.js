const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_ciudad',
    destino: 'Dim_Ciudad',
    llave: 'id_ciudad',
    consulta: 'dim_ciudad',

    transformar: function (fila) {
        return {
            id_ciudad: fila.CiudadID,
            nombre_ciudad: u.mayusculas(fila.Nombre),
            id_departamento: fila.DepartamentoID
        };
    }
};
