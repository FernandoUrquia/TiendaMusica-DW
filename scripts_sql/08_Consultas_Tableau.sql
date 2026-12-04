-- consultas personalizadas para Tableau (Nueva SQL personalizada)
-- cada una une una tabla de hechos con sus dimensiones
-- en Tableau se pegan sin el punto y coma del final

-- ventas
SELECT v.id_detalle, v.id_factura, v.cantidad, v.precio_unitario, v.monto_total,
       t.fecha, t.anio, m.id_mes, m.nombre_mes, tr.nombre_trimestre, s.nombre_semestre,
       ds.id_dia_semana, ds.nombre_dia, h.id_hora, h.franja_horaria,
       cl.nombre_completo AS cliente, ci.nombre_ciudad, de.nombre_departamento, pa.nombre_pais,
       ca.nombre_cancion, al.titulo_album, ar.nombre_artista, g.nombre_genero, tm.nombre_tipo_medio
FROM Fact_Ventas v
JOIN Dim_Tiempo t ON t.id_tiempo = v.id_tiempo
JOIN Dim_Mes m ON m.id_mes = t.id_mes
JOIN Dim_Trimestre tr ON tr.id_trimestre = m.id_trimestre
JOIN Dim_Semestre s ON s.id_semestre = m.id_semestre
JOIN Dim_DiaSemana ds ON ds.id_dia_semana = t.id_dia_semana
JOIN Dim_Hora h ON h.id_hora = v.id_hora
JOIN Dim_Cliente cl ON cl.id_cliente = v.id_cliente
JOIN Dim_Ciudad ci ON ci.id_ciudad = cl.id_ciudad
JOIN Dim_Departamento de ON de.id_departamento = ci.id_departamento
JOIN Dim_Pais pa ON pa.id_pais = de.id_pais
JOIN Dim_Cancion ca ON ca.id_cancion = v.id_cancion
JOIN Dim_Album al ON al.id_album = ca.id_album
JOIN Dim_Artista ar ON ar.id_artista = al.id_artista
JOIN Dim_Genero g ON g.id_genero = ca.id_genero
JOIN Dim_TipoMedio tm ON tm.id_tipo_medio = ca.id_tipo_medio;

-- pagos
SELECT p.id_pago, p.id_suscripcion, p.monto,
       t.fecha, t.anio, m.id_mes, m.nombre_mes, tr.nombre_trimestre, s.nombre_semestre,
       pl.nombre_plan, pl.precio_mensual, mp.nombre_metodo,
       cl.nombre_completo AS cliente, pa.nombre_pais
FROM Fact_Pagos p
JOIN Dim_Tiempo t ON t.id_tiempo = p.id_tiempo
JOIN Dim_Mes m ON m.id_mes = t.id_mes
JOIN Dim_Trimestre tr ON tr.id_trimestre = m.id_trimestre
JOIN Dim_Semestre s ON s.id_semestre = m.id_semestre
JOIN Dim_Plan pl ON pl.id_plan = p.id_plan
JOIN Dim_MetodoPago mp ON mp.id_metodo_pago = p.id_metodo_pago
JOIN Dim_Cliente cl ON cl.id_cliente = p.id_cliente
JOIN Dim_Ciudad ci ON ci.id_ciudad = cl.id_ciudad
JOIN Dim_Departamento de ON de.id_departamento = ci.id_departamento
JOIN Dim_Pais pa ON pa.id_pais = de.id_pais;

-- reproducciones
SELECT r.id_reproduccion, r.segundos_escuchados, r.reproduccion_completa,
       t.fecha, t.anio, m.id_mes, m.nombre_mes,
       ds.id_dia_semana, ds.nombre_dia, h.id_hora, h.franja_horaria,
       pl.nombre_plan, ca.nombre_cancion, ar.nombre_artista, g.nombre_genero,
       cl.nombre_completo AS cliente, pa.nombre_pais
FROM Fact_Reproducciones r
JOIN Dim_Tiempo t ON t.id_tiempo = r.id_tiempo
JOIN Dim_Mes m ON m.id_mes = t.id_mes
JOIN Dim_DiaSemana ds ON ds.id_dia_semana = t.id_dia_semana
JOIN Dim_Hora h ON h.id_hora = r.id_hora
JOIN Dim_Plan pl ON pl.id_plan = r.id_plan
JOIN Dim_Cancion ca ON ca.id_cancion = r.id_cancion
JOIN Dim_Album al ON al.id_album = ca.id_album
JOIN Dim_Artista ar ON ar.id_artista = al.id_artista
JOIN Dim_Genero g ON g.id_genero = ca.id_genero
JOIN Dim_Cliente cl ON cl.id_cliente = r.id_cliente
JOIN Dim_Ciudad ci ON ci.id_ciudad = cl.id_ciudad
JOIN Dim_Departamento de ON de.id_departamento = ci.id_departamento
JOIN Dim_Pais pa ON pa.id_pais = de.id_pais;
