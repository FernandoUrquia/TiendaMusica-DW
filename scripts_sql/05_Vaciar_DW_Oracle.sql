-- vacia el data warehouse para volver a cargarlo desde cero con el ETL
-- correr conectado como dw_musica
-- las tablas se borran de abajo hacia arriba por las llaves foraneas:
-- primero los hechos y al final Dim_Pais

-- hechos
DELETE FROM Fact_Ventas;
DELETE FROM Fact_Pagos;
DELETE FROM Fact_Reproducciones;
DELETE FROM Dim_Plan;
DELETE FROM Dim_MetodoPago;
COMMIT;
-- (si solo se corre hasta aqui quedan las demas dimensiones cargadas)

-- dimensiones que usaban los hechos
DELETE FROM Dim_Cliente;
DELETE FROM Dim_Cancion;
DELETE FROM Dim_Tiempo;
DELETE FROM Dim_Hora;

-- nivel medio
DELETE FROM Dim_Ciudad;
DELETE FROM Dim_Empleado;
DELETE FROM Dim_Album;
DELETE FROM Dim_Genero;
DELETE FROM Dim_TipoMedio;
DELETE FROM Dim_Mes;
DELETE FROM Dim_DiaSemana;

-- casi arriba
DELETE FROM Dim_Departamento;
DELETE FROM Dim_Artista;
DELETE FROM Dim_Trimestre;
DELETE FROM Dim_Cuatrimestre;
DELETE FROM Dim_Semestre;

-- al final
DELETE FROM Dim_Pais;
COMMIT;

-- revisar que todo quede en 0
SELECT 'Fact_Ventas' AS tabla, COUNT(*) AS filas FROM Fact_Ventas UNION ALL
SELECT 'Fact_Pagos', COUNT(*) FROM Fact_Pagos UNION ALL
SELECT 'Fact_Reproducciones', COUNT(*) FROM Fact_Reproducciones UNION ALL
SELECT 'Dim_Tiempo', COUNT(*) FROM Dim_Tiempo UNION ALL
SELECT 'Dim_Cliente', COUNT(*) FROM Dim_Cliente UNION ALL
SELECT 'Dim_Cancion', COUNT(*) FROM Dim_Cancion UNION ALL
SELECT 'Dim_Pais', COUNT(*) FROM Dim_Pais;
