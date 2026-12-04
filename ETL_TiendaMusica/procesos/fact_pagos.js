const u = require('../src/utilidades');

let tiempos = {};

module.exports = {
    nombre: 'fact_pagos',
    destino: 'Fact_Pagos',
    llave: 'id_pago',
    consulta: 'fact_pagos',

    // busca el id_tiempo de cada fecha en Dim_Tiempo
    cargarLookup: async function (con) {
        tiempos = await u.cargarTiempos(con);
    },

    transformar: function (fila) {
        return {
            id_pago: fila.PagoID,
            id_suscripcion: fila.SuscripcionID,
            id_cliente: fila.ClienteID,
            id_hora: u.sacarHora(fila.FechaPago),
            id_tiempo: tiempos[u.formatoFecha(fila.FechaPago)],
            id_plan: fila.PlanID,
            id_metodo_pago: fila.MetodoPagoID,
            monto: fila.Monto
        };
    }
};
