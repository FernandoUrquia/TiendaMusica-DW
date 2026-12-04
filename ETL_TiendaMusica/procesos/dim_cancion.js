const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_cancion',
    destino: 'Dim_Cancion',
    llave: 'id_cancion',
    consulta: 'dim_cancion',

    transformar: function (fila) {
        return {
            id_cancion: fila.CancionID,
            nombre_cancion: fila.Nombre,
            duracion_seg: u.msASegundos(fila.DuracionMs),
            id_album: fila.AlbumID,
            id_genero: fila.GeneroID,
            id_tipo_medio: fila.TipoMedioID
        };
    }
};
