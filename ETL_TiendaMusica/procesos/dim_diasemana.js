const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_diasemana',
    destino: 'Dim_DiaSemana',
    llave: 'id_dia_semana',
    consulta: 'dim_diasemana',

    transformar: function (fila) {
        const dia = u.sacarDiaSemana(fila.Fecha);
        return {
            id_dia_semana: dia,
            nombre_dia: u.nombreDia(dia),
            fin_de_semana: dia >= 6 ? 'S' : 'N'
        };
    }
};
