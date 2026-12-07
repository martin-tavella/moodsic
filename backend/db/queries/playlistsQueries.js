export const PLAYLISTS_QUERIES = {
  GET_RANDOM: `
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
  GET_BY_ID: `
    WITH playlist AS (
          SELECT id, nombre, fecha_creacion
          FROM playlist
          WHERE id = $1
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
    `
  DELETE_BY_ID: `
  DELETE FROM playlist
  WHERE id = $1;
  `
};
