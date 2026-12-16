CREATE TABLE actividad (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    valence DOUBLE PRECISION NOT NULL,
    bpm INTEGER NOT NULL
);

CREATE TABLE hora (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    valence_mod DOUBLE PRECISION NOT NULL,
    bpm_mod INTEGER NOT NULL,
    hora_fin INTEGER,
    hora_inicio INTEGER
);

CREATE TABLE cancion (
    id SERIAL PRIMARY KEY,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL,
    bpm INTEGER NOT NULL,
    duracion_seg INTEGER NOT NULL,
    valence DOUBLE PRECISION NOT NULL,
    genero VARCHAR(80) NOT NULL,
    deezer_id BIGINT,
    portada_url TEXT,
    preview_url TEXT,
    deezer_sync_at TIMESTAMPTZ
);

CREATE TABLE playlist (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    actividad_id INTEGER NOT NULL REFERENCES actividad(id),
    hora_dia_id INTEGER NOT NULL REFERENCES hora(id),
    valence_calc DOUBLE PRECISION NOT NULL,
    bpm_cal INTEGER NOT NULL,
    fecha_creacion DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE playlist_cancion (
    playlist_id INTEGER NOT NULL REFERENCES playlist(id),
    cancion_id INTEGER NOT NULL REFERENCES cancion(id),
    PRIMARY KEY (playlist_id, cancion_id)
);
