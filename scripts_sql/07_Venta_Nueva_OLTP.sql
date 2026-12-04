-- agrega una venta nueva en TiendaMusica (SQL Server) para probar
-- que el ETL solo carga lo nuevo. Correr en SQL Server, despues
-- correr la opcion T del ETL: solo debe entrar 1 fecha en Dim_Tiempo
-- (si hoy no habia movimientos) y 1 fila en Fact_Ventas
USE TiendaMusica;

INSERT INTO Factura (ClienteID, FechaFactura) VALUES (1, GETDATE());

INSERT INTO DetalleFactura (FacturaID, CancionID, PrecioUnitario, Cantidad)
SELECT MAX(FacturaID), 10, 0.99, 2 FROM Factura;

SELECT TOP 1 f.FacturaID, f.FechaFactura, d.DetalleFacturaID, d.CancionID, d.Cantidad, d.PrecioUnitario
FROM Factura f
INNER JOIN DetalleFactura d ON d.FacturaID = f.FacturaID
ORDER BY f.FacturaID DESC;
