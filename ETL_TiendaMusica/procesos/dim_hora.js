const u = require('../src/utilidades');

function franja(hora) {
    if (hora < 6) return 'Madrugada';
    if (hora < 12) return 'Mañana';
    if (hora < 18) return 'Tarde';
    return 'Noche';
}

module.exports = {
    nombre: 'dim_hora',
    destino: 'Dim_Hora',
    llave: 'id_hora',
    consulta: 'dim_hora',

    transformar: function (fila) {
        const hora = u.sacarHora(fila.FechaHora);
        return {
            id_hora: hora,
            franja_horaria: franja(hora)
        };
    }
};
