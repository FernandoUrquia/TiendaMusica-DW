# ETL TiendaMusica - Grupo 4

ETL en NodeJS que pasa los datos de la base TiendaMusica (SQL Server) al data warehouse dw_musica (Oracle).

## Antes de correrlo

1. Tener prendidos los contenedores de SQL Server y Oracle en Docker.
2. Copiar `.env.ejemplo`, renombrar la copia a `.env` y poner la contraseña de `sa`.
3. En la terminal, dentro de esta carpeta:

```
npm install
npm run prueba
```

Si sale "SQL Server conectado" y "Oracle conectado" ya se puede usar.

## Como se usa

```
npm start
```

Se elige el proceso (la tabla destino del DW) y despues el origen de los datos:

1. La consulta guardada en `consultas/consultas_etl.sql`
2. Una tabla de SQL Server, y despues se eligen los campos (Enter = todos)
3. Una consulta escrita en la consola

Con la opcion `T` se cargan todas las tablas en orden (dimensiones primero y hechos al final).

El ETL solo inserta los registros que no estan en el DW, no borra nada. Si algo falla dice en que etapa fue (Conexion, Extraccion, Transformacion o Carga).

## Como hacer un proceso

Cada tabla del DW tiene su archivo en la carpeta `procesos/`.

1. Copiar `procesos/_plantilla.js` y ponerle el nombre de la tabla, por ejemplo `dim_pais.js`.
2. Llenar los datos:
   - `nombre`: igual al nombre del archivo, por ejemplo `dim_pais`
   - `destino`: tabla del DW, por ejemplo `Dim_Pais`
   - `llave`: columna que identifica cada fila en el DW, por ejemplo `id_pais`
   - `consulta`: etiqueta de la consulta en `consultas_etl.sql` (ya estan las 22)
   - `transformar`: recibe una fila con las columnas del OLTP y devuelve la fila con las columnas del DW
3. Correr `npm start`. El proceso aparece solo en el menu.

Ejemplo terminado: `procesos/dim_genero.js`.

Para ver que columnas trae cada consulta: `npm run prueba-consultas`.

### Funciones que se pueden usar en transformar

Estan en `src/utilidades.js` y se usan con `u.`:

| Funcion | Que hace |
|---|---|
| `u.mayusculas(texto)` / `u.minusculas(texto)` | cambia a mayusculas o minusculas |
| `u.concatenar(a, b)` | une dos textos con un espacio (nombre + apellido) |
| `u.msASegundos(ms)` | milisegundos a segundos |
| `u.sacarDia(fecha)`, `u.sacarMes(fecha)`, `u.sacarAnio(fecha)`, `u.sacarHora(fecha)` | saca una parte de la fecha |
| `u.formatoFecha(fecha)` | fecha como texto yyyy-mm-dd |
| `u.sacarDiaSemana(fecha)` | dia de la semana, 1 = lunes y 7 = domingo |
| `u.sacarTrimestre(mes)`, `u.sacarCuatrimestre(mes)`, `u.sacarSemestre(mes)` | numero de trimestre, cuatrimestre o semestre |
| `u.nombreMes(mes)`, `u.nombreDia(dia)` | nombre del mes o del dia |
| `u.cargarTiempos(con)` | trae fecha e id_tiempo de Dim_Tiempo para los hechos |

### Tablas de tiempo

Las consultas de tiempo traen todas las fechas de facturas, pagos y reproducciones. Cada proceso saca lo que necesita de la fecha. Si varias fechas dan la misma llave (por ejemplo el mismo mes), el motor solo inserta una.

### Hechos y el id_tiempo

`id_tiempo` no existe en SQL Server, se busca en `Dim_Tiempo` de Oracle con `cargarLookup`, que corre antes de transformar. Por eso los hechos se cargan despues de `dim_tiempo`. Si `Dim_Tiempo` esta vacia el proceso falla en Transformacion diciendo que `id_tiempo` quedo vacia.

### Reproduccion completa

`reproduccion_completa` es 1 si los segundos escuchados llegan a la duracion de la cancion (en segundos enteros) y 0 si no.

## Reparto

Los 22 procesos estan terminados.

| Integrante | Procesos |
|---|---|
| Natalia | dim_plan, dim_metodopago, fact_ventas, fact_pagos, fact_reproducciones |
| Jacob | dim_semestre, dim_trimestre, dim_cuatrimestre, dim_mes, dim_diasemana, dim_tiempo, dim_hora |
| Edwar | dim_pais, dim_departamento, dim_ciudad, dim_empleado, dim_cliente |
| Hugo | dim_artista, dim_album, dim_genero, dim_tipomedio, dim_cancion |

## Para pruebas

Para volver a cargar todo desde cero se corre `scripts_sql/05_Vaciar_DW_Oracle.sql` en SQL Developer (usuario dw_musica). No se puede vaciar una tabla suelta con `DELETE FROM tabla` porque las llaves foraneas no lo dejan: hay que borrar de abajo hacia arriba (hechos primero y Dim_Pais al final), que es lo que hace el script. Esto es solo para pruebas, el ETL nunca borra.

- `06_Conteo_DW_Oracle.sql`: cuantas filas tiene cada tabla del DW.
- `07_Venta_Nueva_OLTP.sql`: agrega una venta nueva en SQL Server para ver que el ETL solo carga lo nuevo.

No compartir el archivo `.env` ni la carpeta `node_modules`.
