import pool from "../db/pool.js";
import QUERIES from "../db/queries/playlistsQueries.js"

export const getPlaylistById = async (id) => {
  const { rows } = await pool.query(QUERIES.GET_BY_ID, [id]);

  if (rows.length === 0) {
    return res.status(404).json({ error: "Playlist no encontrada" });
  };
  const nombre = rows[0].nombre;
  const canciones = rows.map(({ nombre, ...cancion }) => cancion);

  return { nombre, canciones }
}
export const getGeneratedPlaylists = async () => {
  const results = await pool.query(QUERIES.GET_GENERATED);
  return results.rows;
};

export const createPlaylist = async (actividad, hora, nombre) => {
  const results = await pool.query(QUERIES.INSERT_PLAYLIST, [actividad, hora, nombre]);
  return results.rows[0]?.playlist_id;
}

export const rerollPlaylist = async (actividad, hora, id) => {
  const results = await pool.query(QUERIES.REROLL_PLAYLIST, [id, actividad, hora])
  return results.rows[0]?.playlist_id;
};

export const deletePlaylist = async (id) => {
  const results = await pool.query(QUERIES.DELETE_BY_ID, [id]);
  return results.rows;
}
