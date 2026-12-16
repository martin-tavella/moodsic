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
        c.id AS cancion_id,
        c.titulo,
        c.artista,
        c.duracion_seg,
        c.genero,
        c.deezer_id,
        c.portada_url,
        c.preview_url,
        c.deezer_sync_at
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
          WHERE c.valence BETWEEN p.valence_calc - $4::double precision AND
          p.valence_calc + $4::double precision
            AND c.bpm BETWEEN p.bpm_cal - 10 AND p.bpm_cal + 10
            AND c.genero NOT IN ('kids', 'children', 'sleep')
          ORDER BY RANDOM()
          LIMIT 15
        ) c
      )
      SELECT id AS playlist_id FROM nueva_playlist;
        `,
  REROLL_PLAYLIST: `
    WITH params AS (
          SELECT
            a.id AS actividad_id,
            h.id AS hora_dia_id,
      	(a.valence + h.valence_mod) AS valence_calc,
            (a.bpm + h.bpm_mod) AS bpm_cal
          FROM actividad a
          JOIN hora h ON h.nombre = $3
          WHERE a.nombre = $2
        ),
        playlist_actualizada AS (
          UPDATE playlist p
          SET
      	actividad_id = params.actividad_id,
      	hora_dia_id = params.hora_dia_id,
            valence_calc = params.valence_calc,
            bpm_cal = params.bpm_cal
          FROM params
          WHERE p.id = $1
          RETURNING p.id
        ),
        borrar_canciones AS (
          DELETE FROM playlist_cancion
          WHERE playlist_id IN (SELECT id FROM playlist_actualizada)
          RETURNING cancion_id
        ),
        insert_canciones AS (
          INSERT INTO playlist_cancion (playlist_id, cancion_id)
          SELECT pa.id, c.id
          FROM playlist_actualizada pa
          CROSS JOIN (
            SELECT c.id
            FROM cancion c
      	CROSS JOIN params p
      	WHERE c.valence BETWEEN p.valence_calc - $4::double precision AND
            p.valence_calc + $4::double precision
      	  AND c.bpm BETWEEN p.bpm_cal - 10 AND p.bpm_cal + 10
              AND c.genero NOT IN ('kids', 'children', 'sleep')
            ORDER BY RANDOM()
            LIMIT 15
          ) c
          WHERE (SELECT COUNT(*) FROM borrar_canciones) >= 0
        )
        SELECT id AS playlist_id FROM playlist_actualizada;
    `,
  GET_BY_ID: `
  SELECT c.id AS cancion_id, c.titulo, c.artista, c.genero, c.duracion_seg,
         c.deezer_id, c.portada_url, c.preview_url, c.deezer_sync_at,
         p.nombre
  FROM cancion c
  JOIN playlist_cancion pc on pc.cancion_id = c.id
  JOIN playlist p on p.id = pc.playlist_id
  WHERE p.id = $1;
    `,
  DELETE_BY_ID: `
  WITH borrar_canciones AS (
        DELETE FROM playlist_cancion
        WHERE playlist_id = $1
        RETURNING playlist_id
      )
      DELETE FROM playlist
      WHERE id = $1
        AND (SELECT COUNT(*) FROM borrar_canciones) >= 0
      RETURNING id;
  `,
  UPDATE_DEEZER: `
  UPDATE cancion
  SET deezer_id = $2, portada_url = $3, preview_url = $4, deezer_sync_at = NOW()
  WHERE id = $1;
  `
};

export default PLAYLISTS_QUERIES;
