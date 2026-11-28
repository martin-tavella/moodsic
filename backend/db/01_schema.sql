--
-- PostgreSQL database dump
--

\restrict bfibKm5ln8Jsiboyl8fnwspkxQ2rHiMMOaw0QEGu9YrqnNJAxDETm0sdDY7FbZp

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: actividad; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.actividad (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    valence double precision NOT NULL,
    bpm integer NOT NULL
);


ALTER TABLE public.actividad OWNER TO poebase;

--
-- Name: actividad_id_seq; Type: SEQUENCE; Schema: public; Owner: poebase
--

CREATE SEQUENCE public.actividad_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actividad_id_seq OWNER TO poebase;

--
-- Name: actividad_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: poebase
--

ALTER SEQUENCE public.actividad_id_seq OWNED BY public.actividad.id;


--
-- Name: cancion; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.cancion (
    id integer NOT NULL,
    titulo text NOT NULL,
    artista text NOT NULL,
    bpm integer NOT NULL,
    duracion_seg integer NOT NULL,
    preview_url character varying(1000),
    valence double precision NOT NULL,
    genero character varying(80) NOT NULL
);


ALTER TABLE public.cancion OWNER TO poebase;

--
-- Name: cancion_id_seq; Type: SEQUENCE; Schema: public; Owner: poebase
--

CREATE SEQUENCE public.cancion_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cancion_id_seq OWNER TO poebase;

--
-- Name: cancion_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: poebase
--

ALTER SEQUENCE public.cancion_id_seq OWNED BY public.cancion.id;


--
-- Name: genero; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.genero (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    valence_genero double precision NOT NULL,
    bpm_promedio double precision NOT NULL
);


ALTER TABLE public.genero OWNER TO poebase;

--
-- Name: genero_id_seq; Type: SEQUENCE; Schema: public; Owner: poebase
--

CREATE SEQUENCE public.genero_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.genero_id_seq OWNER TO poebase;

--
-- Name: genero_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: poebase
--

ALTER SEQUENCE public.genero_id_seq OWNED BY public.genero.id;


--
-- Name: hora; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.hora (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    valence_mod double precision NOT NULL,
    bpm_mod integer NOT NULL,
    hora_fin integer,
    hora_inicio integer
);


ALTER TABLE public.hora OWNER TO poebase;

--
-- Name: hora_id_seq; Type: SEQUENCE; Schema: public; Owner: poebase
--

CREATE SEQUENCE public.hora_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hora_id_seq OWNER TO poebase;

--
-- Name: hora_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: poebase
--

ALTER SEQUENCE public.hora_id_seq OWNED BY public.hora.id;


--
-- Name: playlist; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.playlist (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    actividad_id integer NOT NULL,
    hora_dia_id integer NOT NULL,
    valence_calc double precision NOT NULL,
    bpm_cal integer NOT NULL,
    fecha_creacion date DEFAULT CURRENT_DATE NOT NULL
);


ALTER TABLE public.playlist OWNER TO poebase;

--
-- Name: playlist_cancion; Type: TABLE; Schema: public; Owner: poebase
--

CREATE TABLE public.playlist_cancion (
    playlist_id integer NOT NULL,
    cancion_id integer NOT NULL
);


ALTER TABLE public.playlist_cancion OWNER TO poebase;

--
-- Name: playlist_id_seq; Type: SEQUENCE; Schema: public; Owner: poebase
--

CREATE SEQUENCE public.playlist_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.playlist_id_seq OWNER TO poebase;

--
-- Name: playlist_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: poebase
--

ALTER SEQUENCE public.playlist_id_seq OWNED BY public.playlist.id;


--
-- Name: actividad id; Type: DEFAULT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.actividad ALTER COLUMN id SET DEFAULT nextval('public.actividad_id_seq'::regclass);


--
-- Name: cancion id; Type: DEFAULT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.cancion ALTER COLUMN id SET DEFAULT nextval('public.cancion_id_seq'::regclass);


--
-- Name: genero id; Type: DEFAULT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.genero ALTER COLUMN id SET DEFAULT nextval('public.genero_id_seq'::regclass);


--
-- Name: hora id; Type: DEFAULT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.hora ALTER COLUMN id SET DEFAULT nextval('public.hora_id_seq'::regclass);


--
-- Name: playlist id; Type: DEFAULT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist ALTER COLUMN id SET DEFAULT nextval('public.playlist_id_seq'::regclass);


--
-- Name: actividad actividad_nombre_key; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.actividad
    ADD CONSTRAINT actividad_nombre_key UNIQUE (nombre);


--
-- Name: actividad actividad_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.actividad
    ADD CONSTRAINT actividad_pkey PRIMARY KEY (id);


--
-- Name: cancion cancion_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.cancion
    ADD CONSTRAINT cancion_pkey PRIMARY KEY (id);


--
-- Name: genero genero_nombre_key; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.genero
    ADD CONSTRAINT genero_nombre_key UNIQUE (nombre);


--
-- Name: genero genero_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.genero
    ADD CONSTRAINT genero_pkey PRIMARY KEY (id);


--
-- Name: hora hora_nombre_key; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.hora
    ADD CONSTRAINT hora_nombre_key UNIQUE (nombre);


--
-- Name: hora hora_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.hora
    ADD CONSTRAINT hora_pkey PRIMARY KEY (id);


--
-- Name: playlist_cancion playlist_cancion_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist_cancion
    ADD CONSTRAINT playlist_cancion_pkey PRIMARY KEY (playlist_id, cancion_id);


--
-- Name: playlist playlist_pkey; Type: CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist
    ADD CONSTRAINT playlist_pkey PRIMARY KEY (id);


--
-- Name: playlist playlist_actividad_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist
    ADD CONSTRAINT playlist_actividad_id_fkey FOREIGN KEY (actividad_id) REFERENCES public.actividad(id);


--
-- Name: playlist_cancion playlist_cancion_cancion_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist_cancion
    ADD CONSTRAINT playlist_cancion_cancion_id_fkey FOREIGN KEY (cancion_id) REFERENCES public.cancion(id);


--
-- Name: playlist_cancion playlist_cancion_playlist_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist_cancion
    ADD CONSTRAINT playlist_cancion_playlist_id_fkey FOREIGN KEY (playlist_id) REFERENCES public.playlist(id);


--
-- Name: playlist playlist_hora_dia_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: poebase
--

ALTER TABLE ONLY public.playlist
    ADD CONSTRAINT playlist_hora_dia_id_fkey FOREIGN KEY (hora_dia_id) REFERENCES public.hora(id);


--
-- PostgreSQL database dump complete
--

\unrestrict bfibKm5ln8Jsiboyl8fnwspkxQ2rHiMMOaw0QEGu9YrqnNJAxDETm0sdDY7FbZp

