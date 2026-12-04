const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_semestre',
    destino: 'Dim_Semestre',
    llave: 'id_semestre',
    consulta: 'dim_semestre',

    transformar: function (fila) {
        const semestre = u.sacarSemestre(u.sacarMes(fila.Fecha));
        return {
            id_semestre: semestre,
            nombre_semestre: semestre == 1 ? 'Primer semestre' : 'Segundo semestre'
        };
    }
};
