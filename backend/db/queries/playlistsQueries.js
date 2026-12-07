const PLAYLISTS_QUERIES = {
  GET_GENERATED: `
  WITH random_playlists AS (
        SELECT id, nombre, fecha_creacion
        FROM playlist
        ORDER BY RANDOM()
        LIMIT 10
      )
      SELECT
        p.id AS playlist_id,
        p.nombre AS playlist_nombre,
        p.fecha_creacion,
        c.titulo,
        c.artista,
        c.duracion_seg,
        c.genero
      FROM random_playlists p
      JOIN playlist_cancion pc ON pc.playlist_id = p.id
      JOIN cancion c ON c.id = pc.cancion_id;
  `,
  INSERT_PLAYLIST: `
  WITH params AS (
        SELECT
          a.id AS actividad_id,
          h.id AS hora_dia_id,
          (a.valence + h.valence_mod) AS valence_calc,
          (a.bpm + h.bpm_mod) AS bpm_cal
        FROM actividad a
        JOIN hora h ON h.nombre = $2
        WHERE a.nombre = $1
      ),
      nueva_playlist AS (
        INSERT INTO playlist (nombre, actividad_id, hora_dia_id,
        valence_calc, bpm_cal)
        SELECT $3, actividad_id, hora_dia_id, valence_calc, bpm_cal
        FROM params
        RETURNING id
      ),
      insert_canciones AS (
        INSERT INTO playlist_cancion (playlist_id, cancion_id)
        SELECT np.id, c.id
        FROM nueva_playlist np
        CROSS JOIN (
          SELECT c.id
          FROM cancion c
          CROSS JOIN params p
          WHERE c.valence BETWEEN p.valence_calc - 0.15 AND
          p.valence_calc + 0.15
            AND c.bpm BETWEEN p.bpm_cal - 10 AND p.bpm_cal + 10
            AND c.genero NOT IN ('kids', 'children', 'sleep')
          ORDER BY RANDOM()
          LIMIT 15
        ) c
      )
      SELECT id AS playlist_id FROM nueva_playlist;
        `,
  GET_BY_ID: `
  SELECT c.titulo, c.artista, c.genero, c.duracion_seg, p.nombre from cancion c
  JOIN playlist_cancion pc on pc.cancion_id = c.id
  JOIN playlist p on p.id = pc.playlist_id
  WHERE p.id = $1;
    `,
  DELETE_BY_ID: `
  DELETE FROM playlist
  WHERE id = $1;
  `
};

export default PLAYLISTS_QUERIES;
