const u = require('../src/utilidades');

let tiempos = {};

module.exports = {
    nombre: 'fact_reproducciones',
    destino: 'Fact_Reproducciones',
    llave: 'id_reproduccion',
    consulta: 'fact_reproducciones',

    // busca el id_tiempo de cada fecha en Dim_Tiempo
    cargarLookup: async function (con) {
        tiempos = await u.cargarTiempos(con);
    },

    transformar: function (fila) {
        // completa si escucho la cancion entera (segundos sin decimales)
        const duracion = Math.floor(fila.DuracionMs / 1000);
        return {
            id_reproduccion: fila.ReproduccionID,
            id_cliente: fila.ClienteID,
            id_hora: u.sacarHora(fila.FechaHora),
            id_tiempo: tiempos[u.formatoFecha(fila.FechaHora)],
            id_cancion: fila.CancionID,
            id_plan: fila.PlanID,
            segundos_escuchados: fila.SegundosEscuchados,
            reproduccion_completa: fila.SegundosEscuchados >= duracion ? 1 : 0
        };
    }
};
