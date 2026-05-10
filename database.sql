CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'cliente',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE colectivos (
    id SERIAL PRIMARY KEY,
    patente VARCHAR(20) UNIQUE NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    capacidad INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'activo'
);

CREATE TABLE rutas (
    id SERIAL PRIMARY KEY,
    origen VARCHAR(100) NOT NULL,
    destino VARCHAR(100) NOT NULL,
    distancia_km INT NOT NULL,
    duracion_estimada VARCHAR(50)
);

CREATE TABLE viajes (
    id SERIAL PRIMARY KEY,
    id_ruta INT REFERENCES rutas(id),
    id_colectivo INT REFERENCES colectivos(id),
    fecha_salida TIMESTAMP NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    asientos_disponibles INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'disponible'
);

CREATE TABLE reservas (
    id SERIAL PRIMARY KEY,
    id_usuario INT REFERENCES usuarios(id),
    id_viaje INT REFERENCES viajes(id),
    cantidad_asientos INT NOT NULL,
    fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(20) DEFAULT 'confirmada'
);