const u = require('../src/utilidades');

module.exports = {
    nombre: 'dim_artista',
    destino: 'Dim_Artista',
    llave: 'id_artista',
    consulta: 'dim_artista',

    transformar: function (fila) {
        return {
            id_artista: fila.ArtistaID,
            nombre_artista: u.mayusculas(fila.Nombre)
        };
    }
};
