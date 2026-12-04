-- cuantas filas tiene cada tabla del data warehouse
-- correr conectado como dw_musica
SELECT 'Dim_Semestre' AS tabla, COUNT(*) AS filas FROM Dim_Semestre UNION ALL
SELECT 'Dim_Trimestre', COUNT(*) FROM Dim_Trimestre UNION ALL
SELECT 'Dim_Cuatrimestre', COUNT(*) FROM Dim_Cuatrimestre UNION ALL
SELECT 'Dim_Mes', COUNT(*) FROM Dim_Mes UNION ALL
SELECT 'Dim_DiaSemana', COUNT(*) FROM Dim_DiaSemana UNION ALL
SELECT 'Dim_Tiempo', COUNT(*) FROM Dim_Tiempo UNION ALL
SELECT 'Dim_Hora', COUNT(*) FROM Dim_Hora UNION ALL
SELECT 'Dim_Pais', COUNT(*) FROM Dim_Pais UNION ALL
SELECT 'Dim_Departamento', COUNT(*) FROM Dim_Departamento UNION ALL
SELECT 'Dim_Ciudad', COUNT(*) FROM Dim_Ciudad UNION ALL
SELECT 'Dim_Empleado', COUNT(*) FROM Dim_Empleado UNION ALL
SELECT 'Dim_Cliente', COUNT(*) FROM Dim_Cliente UNION ALL
SELECT 'Dim_Artista', COUNT(*) FROM Dim_Artista UNION ALL
SELECT 'Dim_Album', COUNT(*) FROM Dim_Album UNION ALL
SELECT 'Dim_Genero', COUNT(*) FROM Dim_Genero UNION ALL
SELECT 'Dim_TipoMedio', COUNT(*) FROM Dim_TipoMedio UNION ALL
SELECT 'Dim_Cancion', COUNT(*) FROM Dim_Cancion UNION ALL
SELECT 'Dim_Plan', COUNT(*) FROM Dim_Plan UNION ALL
SELECT 'Dim_MetodoPago', COUNT(*) FROM Dim_MetodoPago UNION ALL
SELECT 'Fact_Ventas', COUNT(*) FROM Fact_Ventas UNION ALL
SELECT 'Fact_Pagos', COUNT(*) FROM Fact_Pagos UNION ALL
SELECT 'Fact_Reproducciones', COUNT(*) FROM Fact_Reproducciones;
