const u = require('../src/utilidades');

let tiempos = {};

module.exports = {
    nombre: 'fact_ventas',
    destino: 'Fact_Ventas',
    llave: 'id_detalle',
    consulta: 'fact_ventas',

    // busca el id_tiempo de cada fecha en Dim_Tiempo
    cargarLookup: async function (con) {
        tiempos = await u.cargarTiempos(con);
    },

    transformar: function (fila) {
        return {
            id_detalle: fila.DetalleFacturaID,
            id_factura: fila.FacturaID,
            id_cliente: fila.ClienteID,
            id_hora: u.sacarHora(fila.FechaFactura),
            id_tiempo: tiempos[u.formatoFecha(fila.FechaFactura)],
            id_cancion: fila.CancionID,
            cantidad: fila.Cantidad,
            precio_unitario: fila.PrecioUnitario,
            monto_total: Math.round(fila.Cantidad * fila.PrecioUnitario * 100) / 100
        };
    }
};
