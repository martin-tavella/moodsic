import pool from "../db/pool.js";
import QUERIES from "../db/queries/playlistsQueries.js"

export const getDeezerDetail = async ({ deezer_id, artista, titulo }) => {
  try {

    const artistaPrincipal = artista.split(";")[0];
    const url = deezer_id
      ? `https://api.deezer.com/track/${deezer_id}`
      : `https://api.deezer.com/search?q=${encodeURIComponent(`${artistaPrincipal} ${titulo}`)}&limit=1`;

    const response = await fetch(url);
    if (!response.ok) return null;

    const data = await response.json();

    if (data.error) {
      if (data.error.code !== 800) return null;
      return { deezer_id: null, portada_url: null, preview_url: null };
    }

    const track = deezer_id ? data : data?.data?.[0];

    return {
      deezer_id: track?.id ?? null,
      portada_url: track?.album?.cover_medium ?? null,
      preview_url: track?.preview || null,
    };
  } catch (error) {
    console.error("Error al consultar Deezer:", error);
    return null;
  }
};

const previewVencido = (url) => {
  const exp = url?.match(/exp=(\d+)/)?.[1];
  return exp ? Number(exp) * 1000 < Date.now() : false;
};

const necesitaDeezer = (c) =>
  !c.deezer_sync_at || (c.preview_url && previewVencido(c.preview_url));

const completarDeezer = async (canciones) => {
  const pendientes = {};
  for (const c of canciones) {
    if (necesitaDeezer(c)) pendientes[c.cancion_id] = c;
  }

  await Promise.all(Object.values(pendientes).map(async (c) => {
    const d = await getDeezerDetail(c);
    if (!d) return;

    await pool.query(QUERIES.UPDATE_DEEZER, [c.cancion_id, d.deezer_id, d.portada_url, d.preview_url]);

    for (const x of canciones) {
      if (x.cancion_id === c.cancion_id) Object.assign(x, d);
    }
  }));

  // deezer_sync_at es interno, no se devuelve
  return canciones.map(({ deezer_sync_at, ...c }) => c);
};

export const getPlaylistById = async (id) => {
  const { rows } = await pool.query(QUERIES.GET_BY_ID, [id]);
  if (rows.length === 0) return null;

  const nombre = rows[0].nombre;
  const canciones = (await completarDeezer(rows)).map(({ nombre, ...c }) => c);

  return { id, nombre, canciones };
};

export const getGeneratedPlaylists = async () => {
  const { rows } = await pool.query(QUERIES.GET_GENERATED);
  const filas = await completarDeezer(rows);
  const playlists = {};

  for (const { playlist_id, playlist_nombre, fecha_creacion, ...cancion } of filas) {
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

const clampValence = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? Math.min(0.15, Math.max(0.05, n)) : 0.05;
};

export const createPlaylist = async (actividad, hora, nombre, valenceRange) => {
  const results = await pool.query(QUERIES.INSERT_PLAYLIST, [actividad, hora, nombre, clampValence(valenceRange)]);
  return results.rows[0]?.playlist_id;
}

export const rerollPlaylist = async (actividad, hora, id, valenceRange) => {
  const results = await pool.query(QUERIES.REROLL_PLAYLIST, [id, actividad, hora, clampValence(valenceRange)])
  return results.rows[0]?.playlist_id;
};

export const deletePlaylist = async (id) => {
  const results = await pool.query(QUERIES.DELETE_BY_ID, [id]);
  return results.rows;
}
