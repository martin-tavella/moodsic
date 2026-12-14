import pool from "../db/pool.js";
import QUERIES from "../db/queries/playlistsQueries.js"

export const getDeezerDetail = async (artista, titulo) => {
  try {
    const query = encodeURIComponent(`artist:"${artista}" track:"${titulo}"`);
    const response = await fetch(`https://api.deezer.com/search?q=${query}&limit=1`);

    if (!response.ok) {
      return { sample: null, portada: null };
    }

    const data = await response.json();
    const track = data?.data?.[0];

    if (!track) {
      return { sample: null, portada: null };
    }

    return {
      sample: track.preview || null,
      portada: track.album?.cover_medium || track.album?.cover || null,
    };
  } catch (error) {
    console.error("Error al consultar Deezer:", error);
    return { sample: null, portada: null };
  }
};

export const getPlaylistById = async (id) => {
  const { rows } = await pool.query(QUERIES.GET_BY_ID, [id]);

  if (rows.length === 0) {
    return res.status(404).json({ error: "Playlist no encontrada" });
  };
  const nombre = rows[0].nombre;
  const canciones = await Promise.all(
    rows.map(async ({ nombre, ...cancion }) => {
      const deezer = await getDeezerDetail(cancion.artista, cancion.titulo);
      return { ...cancion, ...deezer };
    })
  );

  return { id, nombre, canciones }
}
export const getGeneratedPlaylists = async () => {
  const { rows } = await pool.query(QUERIES.GET_GENERATED);
  const playlists = {};

  for (const { playlist_id, playlist_nombre, fecha_creacion, ...cancion } of rows) {
    if (!playlists[playlist_id]) {
      playlists[playlist_id] = {
        playlist_id,
        playlist_nombre,
        fecha_creacion,
        canciones: [],
      };
    }
    playlists[playlist_id].canciones.push(cancion);
  }

  return Object.values(playlists);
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
