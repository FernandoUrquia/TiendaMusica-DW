# TiendaMusica DW - Grupo 4

Proyecto de la Unidad III de Administración de Bases de Datos (ISC-422, sección 1300), UNAH, III PAC 2026.
Catedrático: Ing. Emilson Omar Acosta Girón.

Data warehouse de TiendaMusica, una tienda de música digital que vende canciones por factura y tiene suscripciones de streaming. La base es un modelo propio del grupo y todos los datos fueron generados por nosotros.

## Integrantes

| Nombre | Cuenta |
|---|---|
| David Fernando López Urquía | 20231003223 |
| Jacob Andrés Marzuca Castro | 20233030035 |
| Natalia Abigail Izaguirre López | 20251003298 |
| Hugo Eduardo Mejía Zúniga | 20201005738 |
| Edwar Javier Valeriano Avilés | 20231003160 |

## Contenido

| Carpeta | Qué tiene |
|---|---|
| `scripts_sql/` | Scripts de la base OLTP (SQL Server) y del data warehouse (Oracle) |
| `ETL_TiendaMusica/` | ETL en Node.js (22 procesos, uno por tabla del DW) |
| `diagramas/` | Modelo relacional OLTP y modelo copo de nieve del DW |
| `reportes_tableau/` | Libro de Tableau con los 10 reportes y el dashboard |

### Scripts

| Script | Dónde se corre | Qué hace |
|---|---|---|
| `01_Creacion_OLTP_TiendaMusica.sql` | SQL Server | Crea la base TiendaMusica y sus 19 tablas |
| `02_Llenado_OLTP_TiendaMusica.sql` | SQL Server | Llena la base (5,000 facturas, 7,563 pagos, 54,839 reproducciones) |
| `04_Creacion_DW_Oracle.sql` | Oracle (como SYSTEM) | Crea el usuario dw_musica y las 22 tablas del DW |
| `05_Vaciar_DW_Oracle.sql` | Oracle (dw_musica) | Vacía el DW en orden, para volver a cargarlo |
| `06_Conteo_DW_Oracle.sql` | Oracle (dw_musica) | Cuenta las filas de cada tabla del DW |
| `07_Venta_Nueva_OLTP.sql` | SQL Server | Agrega una venta nueva para probar la carga incremental |
| `08_Consultas_Tableau.sql` | Tableau | Consultas personalizadas usadas en los reportes |

## Cómo correrlo

1. Correr `01` y `02` en SQL Server.
2. Correr `04` en Oracle con el usuario SYSTEM.
3. En `ETL_TiendaMusica`, copiar `.env.ejemplo` como `.env` y poner la contraseña de `sa`.
4. Dentro de `ETL_TiendaMusica`:

```
npm install
npm run prueba
npm start
```

5. En el menú, la opción `T` carga todas las tablas en orden. Si se corre otra vez, solo inserta los registros nuevos.

Más detalles del ETL en `ETL_TiendaMusica/README.md`.

## Tecnologías

SQL Server, Oracle Database Free (Docker), Node.js (mssql y oracledb) y Tableau Desktop.
