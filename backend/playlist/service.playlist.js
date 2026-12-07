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

export const createPlaylist = async (act, time) => {
  const name = `${act} por la ${time}`
  const results = await pool.query(QUERIES.INSERT_PLAYLIST, [act, time, name]);
  return results.rows[0]?.playlist_id;
}

export const rerollPlaylist = async (id) => {
  return
};
