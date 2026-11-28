--
-- PostgreSQL database dump
--

\restrict WxBj0MoV1HvvlJAPgKXZFcgCbTcviFeW7v8HHl89YptbiBgvAyfAvV3SD6MLxLV

-- Dumped from database version 16.15 (Debian 16.15-1.pgdg13+2)
-- Dumped by pg_dump version 16.15 (Debian 16.15-1.pgdg13+2)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: actividad; Type: TABLE DATA; Schema: public; Owner: poebase
--

INSERT INTO public.actividad VALUES (1, 'Viaje', 0.65, 110);
INSERT INTO public.actividad VALUES (2, 'Estudiar', 0.45, 85);
INSERT INTO public.actividad VALUES (3, 'Jugar', 0.6, 135);
INSERT INTO public.actividad VALUES (4, 'Cocinar', 0.75, 105);
INSERT INTO public.actividad VALUES (5, 'Pesas', 0.4, 125);
INSERT INTO public.actividad VALUES (6, 'Cardio', 0.75, 155);
INSERT INTO public.actividad VALUES (7, 'Fiesta', 0.9, 128);
INSERT INTO public.actividad VALUES (8, 'Coding', 0.4, 115);
INSERT INTO public.actividad VALUES (9, 'Leer', 0.5, 70);
INSERT INTO public.actividad VALUES (10, 'Relax', 0.7, 75);
INSERT INTO public.actividad VALUES (11, 'Limpieza', 0.85, 120);
INSERT INTO public.actividad VALUES (12, 'Melancolia', 0.2, 75);
INSERT INTO public.actividad VALUES (13, 'Desahogo', 0.2, 145);

INSERT INTO public.hora VALUES
(1, 'Mañana', 0.1, 5, 11, 6),
(2, 'Tarde', 0.05, 10, 18, 12),
(3, 'Noche', -0.05, -5, 23, 19),
(4, 'Madrugada', -0.15, -15, 5, 0);


--
-- Data for Name: genero; Type: TABLE DATA; Schema: public; Owner: poebase
--



--
-- Name: actividad_id_seq; Type: SEQUENCE SET; Schema: public; Owner: poebase
--

SELECT pg_catalog.setval('public.actividad_id_seq', 13, true);


--
-- Name: genero_id_seq; Type: SEQUENCE SET; Schema: public; Owner: poebase
--

SELECT pg_catalog.setval('public.genero_id_seq', 1, false);


--
-- PostgreSQL database dump complete
--

\unrestrict WxBj0MoV1HvvlJAPgKXZFcgCbTcviFeW7v8HHl89YptbiBgvAyfAvV3SD6MLxLV

COPY public.cancion (titulo, artista, genero, valence, duracion_seg, bpm) FROM '/docker-entrypoint-initdb.d/canciones.csv' WITH (FORMAT csv, HEADER true);
