const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_plan',
    destino: 'Dim_Plan',
    llave: 'id_plan',
    consulta: 'dim_plan',

    transformar: function (fila) {
        return {
            id_plan: fila.PlanID,
            nombre_plan: u.mayusculas(fila.Nombre),
            precio_mensual: fila.PrecioMensual
        };
    }
};
