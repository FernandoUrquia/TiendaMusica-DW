const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_metodopago',
    destino: 'Dim_MetodoPago',
    llave: 'id_metodo_pago',
    consulta: 'dim_metodopago',

    transformar: function (fila) {
        return {
            id_metodo_pago: fila.MetodoPagoID,
            nombre_metodo: u.mayusculas(fila.Nombre)
        };
    }
};
