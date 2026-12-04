const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_empleado',
    destino: 'Dim_Empleado',
    llave: 'id_empleado',
    consulta: 'dim_empleado',

    transformar: function (fila) {
        return {
            id_empleado: fila.EmpleadoID,
            nombre_completo: u.concatenar(fila.Nombre, fila.Apellido),
            puesto: u.mayusculas(fila.Puesto)
        };
    }
};
