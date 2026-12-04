const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_departamento',
    destino: 'Dim_Departamento',
    llave: 'id_departamento',
    consulta: 'dim_departamento',

    transformar: function (fila) {
        return {
            id_departamento: fila.DepartamentoID,
            nombre_departamento: u.mayusculas(fila.Nombre),
            id_pais: fila.PaisID
        };
    }
};
