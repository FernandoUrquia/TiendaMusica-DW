const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_cliente',
    destino: 'Dim_Cliente',
    llave: 'id_cliente',
    consulta: 'dim_cliente',

    transformar: function (fila) {
        return {
            id_cliente: fila.ClienteID,
            nombre_completo: u.concatenar(fila.Nombre, fila.Apellido),
            correo: u.minusculas(fila.Correo),
            empresa: u.mayusculas(fila.Empresa),
            id_empleado: fila.EmpleadoSoporteID,
            id_ciudad: fila.CiudadID
        };
    }
};
