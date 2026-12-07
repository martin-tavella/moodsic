import pool from "../db/pool.js";
import { PLAYLISTS_QUERIES } from "../db/queries/playlistsQueries.js";

export const getRandomPlaylists = async () => {
  const results = await pool.query(PLAYLISTS_QUERIES.GET_RANDOM);
  return results;
};

export const rerollPlaylist = async () => {

};
