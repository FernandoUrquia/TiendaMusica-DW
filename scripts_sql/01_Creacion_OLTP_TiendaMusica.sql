CREATE DATABASE TiendaMusica;
GO

USE TiendaMusica;
GO

CREATE TABLE Pais (
    PaisID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(60) NOT NULL,
    CONSTRAINT UQ_Pais_Nombre UNIQUE (Nombre)
);

-- los paises que no traen estado llevan un departamento 'No definido'
CREATE TABLE Departamento (
    DepartamentoID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(60) NOT NULL,
    PaisID INT NOT NULL,
    CONSTRAINT FK_Departamento_Pais FOREIGN KEY (PaisID) REFERENCES Pais(PaisID),
    CONSTRAINT UQ_Departamento UNIQUE (PaisID, Nombre)
);

CREATE TABLE Ciudad (
    CiudadID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(60) NOT NULL,
    DepartamentoID INT NOT NULL,
    CONSTRAINT FK_Ciudad_Departamento FOREIGN KEY (DepartamentoID) REFERENCES Departamento(DepartamentoID),
    CONSTRAINT UQ_Ciudad UNIQUE (DepartamentoID, Nombre)
);

CREATE TABLE Empleado (
    EmpleadoID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(40) NOT NULL,
    Apellido NVARCHAR(40) NOT NULL,
    Puesto NVARCHAR(40) NOT NULL,
    JefeID INT NULL,
    FechaNacimiento DATE NOT NULL,
    FechaContratacion DATE NOT NULL,
    Direccion NVARCHAR(100) NULL,
    CiudadID INT NOT NULL,
    Telefono NVARCHAR(20) NULL,
    Correo NVARCHAR(60) NOT NULL,
    CONSTRAINT FK_Empleado_Jefe FOREIGN KEY (JefeID) REFERENCES Empleado(EmpleadoID),
    CONSTRAINT FK_Empleado_Ciudad FOREIGN KEY (CiudadID) REFERENCES Ciudad(CiudadID),
    CONSTRAINT CK_Empleado_Fechas CHECK (FechaContratacion > FechaNacimiento)
);

CREATE TABLE Cliente (
    ClienteID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(40) NOT NULL,
    Apellido NVARCHAR(40) NOT NULL,
    Empresa NVARCHAR(80) NULL,
    Direccion NVARCHAR(100) NULL,
    CiudadID INT NOT NULL,
    CodigoPostal NVARCHAR(10) NULL,
    Telefono NVARCHAR(20) NULL,
    Correo NVARCHAR(60) NOT NULL,
    EmpleadoSoporteID INT NULL,
    CONSTRAINT FK_Cliente_Ciudad FOREIGN KEY (CiudadID) REFERENCES Ciudad(CiudadID),
    CONSTRAINT FK_Cliente_Empleado FOREIGN KEY (EmpleadoSoporteID) REFERENCES Empleado(EmpleadoID)
);

CREATE TABLE Artista (
    ArtistaID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(120) NOT NULL
);

CREATE TABLE Album (
    AlbumID INT IDENTITY(1,1) PRIMARY KEY,
    Titulo NVARCHAR(160) NOT NULL,
    ArtistaID INT NOT NULL,
    CONSTRAINT FK_Album_Artista FOREIGN KEY (ArtistaID) REFERENCES Artista(ArtistaID)
);

CREATE TABLE Genero (
    GeneroID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(60) NOT NULL,
    CONSTRAINT UQ_Genero_Nombre UNIQUE (Nombre)
);

CREATE TABLE TipoMedio (
    TipoMedioID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(60) NOT NULL,
    CONSTRAINT UQ_TipoMedio_Nombre UNIQUE (Nombre)
);

CREATE TABLE Cancion (
    CancionID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(200) NOT NULL,
    AlbumID INT NOT NULL,
    TipoMedioID INT NOT NULL,
    GeneroID INT NOT NULL,
    Compositor NVARCHAR(200) NULL,
    DuracionMs INT NOT NULL,
    TamanoBytes INT NULL,
    PrecioUnitario NUMERIC(10,2) NOT NULL,
    CONSTRAINT FK_Cancion_Album FOREIGN KEY (AlbumID) REFERENCES Album(AlbumID),
    CONSTRAINT FK_Cancion_TipoMedio FOREIGN KEY (TipoMedioID) REFERENCES TipoMedio(TipoMedioID),
    CONSTRAINT FK_Cancion_Genero FOREIGN KEY (GeneroID) REFERENCES Genero(GeneroID),
    CONSTRAINT CK_Cancion_Duracion CHECK (DuracionMs > 0),
    CONSTRAINT CK_Cancion_Precio CHECK (PrecioUnitario >= 0)
);

CREATE TABLE ListaReproduccion (
    ListaID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(120) NOT NULL
);

CREATE TABLE ListaCancion (
    ListaID INT NOT NULL,
    CancionID INT NOT NULL,
    CONSTRAINT PK_ListaCancion PRIMARY KEY (ListaID, CancionID),
    CONSTRAINT FK_ListaCancion_Lista FOREIGN KEY (ListaID) REFERENCES ListaReproduccion(ListaID),
    CONSTRAINT FK_ListaCancion_Cancion FOREIGN KEY (CancionID) REFERENCES Cancion(CancionID)
);

CREATE TABLE Factura (
    FacturaID INT IDENTITY(1,1) PRIMARY KEY,
    ClienteID INT NOT NULL,
    FechaFactura DATETIME NOT NULL,
    CONSTRAINT FK_Factura_Cliente FOREIGN KEY (ClienteID) REFERENCES Cliente(ClienteID)
);

-- el precio se guarda aqui porque es el precio al momento de la venta
CREATE TABLE DetalleFactura (
    DetalleFacturaID INT IDENTITY(1,1) PRIMARY KEY,
    FacturaID INT NOT NULL,
    CancionID INT NOT NULL,
    PrecioUnitario NUMERIC(10,2) NOT NULL,
    Cantidad INT NOT NULL,
    CONSTRAINT FK_Detalle_Factura FOREIGN KEY (FacturaID) REFERENCES Factura(FacturaID),
    CONSTRAINT FK_Detalle_Cancion FOREIGN KEY (CancionID) REFERENCES Cancion(CancionID),
    CONSTRAINT UQ_Detalle_FacturaCancion UNIQUE (FacturaID, CancionID),
    CONSTRAINT CK_Detalle_Precio CHECK (PrecioUnitario >= 0),
    CONSTRAINT CK_Detalle_Cantidad CHECK (Cantidad > 0)
);

--plan va entre corchetes porque es palabra reservada
CREATE TABLE [Plan] (
    PlanID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(40) NOT NULL,
    PrecioMensual NUMERIC(10,2) NOT NULL,
    Descripcion NVARCHAR(200) NULL,
    CONSTRAINT UQ_Plan_Nombre UNIQUE (Nombre),
    CONSTRAINT CK_Plan_Precio CHECK (PrecioMensual >= 0)
);

CREATE TABLE MetodoPago (
    MetodoPagoID INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(40) NOT NULL,
    CONSTRAINT UQ_MetodoPago_Nombre UNIQUE (Nombre)
);

--FechaFin en null quiere decir que la suscripcion sigue activa
CREATE TABLE Suscripcion (
    SuscripcionID INT IDENTITY(1,1) PRIMARY KEY,
    ClienteID INT NOT NULL,
    PlanID INT NOT NULL,
    FechaInicio DATE NOT NULL,
    FechaFin DATE NULL,
    CONSTRAINT FK_Suscripcion_Cliente FOREIGN KEY (ClienteID) REFERENCES Cliente(ClienteID),
    CONSTRAINT FK_Suscripcion_Plan FOREIGN KEY (PlanID) REFERENCES [Plan](PlanID),
    CONSTRAINT CK_Suscripcion_Fechas CHECK (FechaFin IS NULL OR FechaFin >= FechaInicio)
);
GO

--un cliente solo puede tener una suscripcion activa
CREATE UNIQUE INDEX UX_Suscripcion_Activa ON Suscripcion(ClienteID) WHERE FechaFin IS NULL;
GO

CREATE TABLE Pago (
    PagoID INT IDENTITY(1,1) PRIMARY KEY,
    SuscripcionID INT NOT NULL,
    MetodoPagoID INT NOT NULL,
    FechaPago DATETIME NOT NULL,
    Monto NUMERIC(10,2) NOT NULL,
    CONSTRAINT FK_Pago_Suscripcion FOREIGN KEY (SuscripcionID) REFERENCES Suscripcion(SuscripcionID),
    CONSTRAINT FK_Pago_MetodoPago FOREIGN KEY (MetodoPagoID) REFERENCES MetodoPago(MetodoPagoID),
    CONSTRAINT CK_Pago_Monto CHECK (Monto > 0)
);

CREATE TABLE Reproduccion (
    ReproduccionID INT IDENTITY(1,1) PRIMARY KEY,
    ClienteID INT NOT NULL,
    CancionID INT NOT NULL,
    FechaHora DATETIME NOT NULL,
    SegundosEscuchados INT NOT NULL,
    CONSTRAINT FK_Reproduccion_Cliente FOREIGN KEY (ClienteID) REFERENCES Cliente(ClienteID),
    CONSTRAINT FK_Reproduccion_Cancion FOREIGN KEY (CancionID) REFERENCES Cancion(CancionID),
    CONSTRAINT CK_Reproduccion_Segundos CHECK (SegundosEscuchados >= 0)
);
GO
