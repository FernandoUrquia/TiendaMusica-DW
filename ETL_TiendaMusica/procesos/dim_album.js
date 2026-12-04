const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_album',
    destino: 'Dim_Album',
    llave: 'id_album',
    consulta: 'dim_album',

    transformar: function (fila) {
        return {
            id_album: fila.AlbumID,
            titulo_album: u.minusculas(fila.Titulo),
            id_artista: fila.ArtistaID
        };
    }
};
