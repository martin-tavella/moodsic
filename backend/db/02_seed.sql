INSERT INTO actividad (nombre, valence, bpm) VALUES
    ('Viaje', 0.65, 110),
    ('Estudiar', 0.45, 85),
    ('Jugar', 0.6, 135),
    ('Cocinar', 0.75, 105),
    ('Pesas', 0.4, 125),
    ('Cardio', 0.75, 155),
    ('Fiesta', 0.9, 128),
    ('Coding', 0.4, 115),
    ('Leer', 0.5, 70),
    ('Relax', 0.7, 75),
    ('Limpieza', 0.85, 120),
    ('Melancolia', 0.2, 75),
    ('Desahogo', 0.2, 145);

INSERT INTO hora (nombre, valence_mod, bpm_mod, hora_fin, hora_inicio) VALUES
    ('Mañana', 0.1, 5, 11, 6),
    ('Tarde', 0.05, 10, 18, 12),
    ('Noche', -0.05, -5, 23, 19),
    ('Madrugada', -0.15, -15, 5, 0);

COPY cancion (titulo, artista, genero, valence, duracion_seg, bpm)
FROM '/docker-entrypoint-initdb.d/canciones.csv'
WITH (FORMAT csv, HEADER true);
