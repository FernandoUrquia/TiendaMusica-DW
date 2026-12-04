--dim_semestre
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_trimestre
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_cuatrimestre
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_mes
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_diasemana
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_tiempo
SELECT CAST(FechaFactura AS DATE) AS Fecha FROM Factura
UNION
SELECT CAST(FechaPago AS DATE) FROM Pago
UNION
SELECT CAST(FechaHora AS DATE) FROM Reproduccion;

--dim_hora
-- dejo la fecha con hora porque se necesita la hora
SELECT FechaFactura AS FechaHora FROM Factura
UNION
SELECT FechaPago FROM Pago
UNION
SELECT FechaHora FROM Reproduccion;


--dim_pais
SELECT PaisID, Nombre
FROM Pais;

--dim_departamento
SELECT DepartamentoID, Nombre, PaisID
FROM Departamento;

--dim_ciudad
SELECT CiudadID, Nombre, DepartamentoID
FROM Ciudad;

--dim_empleado
SELECT EmpleadoID, Nombre, Apellido, Puesto
FROM Empleado;

--dim_cliente
SELECT ClienteID, Nombre, Apellido, Correo, Empresa, EmpleadoSoporteID, CiudadID
FROM Cliente;


--dim_artista
SELECT ArtistaID, Nombre
FROM Artista;

--dim_album
SELECT AlbumID, Titulo, ArtistaID
FROM Album;

--dim_genero
SELECT GeneroID, Nombre
FROM Genero;

--dim_tipomedio
SELECT TipoMedioID, Nombre
FROM TipoMedio;

--dim_cancion
SELECT CancionID, Nombre, DuracionMs, AlbumID, GeneroID, TipoMedioID
FROM Cancion;


--dim_plan
SELECT PlanID, Nombre, PrecioMensual
FROM [Plan];

--dim_metodopago
SELECT MetodoPagoID, Nombre
FROM MetodoPago;


--fact_ventas
SELECT d.DetalleFacturaID, d.FacturaID, f.ClienteID, f.FechaFactura,
       d.CancionID, d.Cantidad, d.PrecioUnitario
FROM DetalleFactura d
INNER JOIN Factura f ON f.FacturaID = d.FacturaID;

--fact_pagos
SELECT p.PagoID, p.SuscripcionID, s.ClienteID, p.FechaPago,
       s.PlanID, p.MetodoPagoID, p.Monto
FROM Pago p
INNER JOIN Suscripcion s ON s.SuscripcionID = p.SuscripcionID;

--fact_reproducciones
-- plan que tenia activo ese dia
SELECT r.ReproduccionID, r.ClienteID, r.FechaHora, r.CancionID, s.PlanID,
       r.SegundosEscuchados, c.DuracionMs
FROM Reproduccion r
INNER JOIN Cancion c ON c.CancionID = r.CancionID
INNER JOIN Suscripcion s ON s.ClienteID = r.ClienteID
    AND CAST(r.FechaHora AS DATE) >= s.FechaInicio
    AND (s.FechaFin IS NULL OR CAST(r.FechaHora AS DATE) <= s.FechaFin);
