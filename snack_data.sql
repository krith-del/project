--
-- PostgreSQL database dump
--

\restrict eYrMkXiLJI45O4fsboKQGMrdo6pQQsN9ve33rhrkh2l0HrSZfRFk0jC9ZUang1s

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: Admins; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Admins" VALUES (1, 'admin@test.com', '$2b$10$F0BQIQgp//PZFWr40sSE6ukXM1.gO8urtbppvtayPALl4kA7r/02y', 'Admin User', '2026-05-22 11:04:13.947+05:30', '2026-05-29 17:54:10.604+05:30');


--
-- Data for Name: Employees; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Employees" VALUES (7, 'Anurag Kumar', '1', 'Software', true, '2026-05-28 16:07:05.314+05:30', '2026-05-28 16:07:05.314+05:30', NULL);
INSERT INTO public."Employees" VALUES (9, 'Kavinraj Selvan', '3', 'Software', true, '2026-05-28 16:08:07.552+05:30', '2026-05-28 16:08:07.552+05:30', NULL);
INSERT INTO public."Employees" VALUES (11, 'Rishvanth Raj', '5', 'Software', true, '2026-05-28 16:08:51.813+05:30', '2026-05-28 16:08:51.813+05:30', NULL);
INSERT INTO public."Employees" VALUES (12, 'Prajwal', '6', 'Software', true, '2026-05-28 16:09:22.547+05:30', '2026-05-28 16:09:22.547+05:30', NULL);
INSERT INTO public."Employees" VALUES (14, 'Krithikha N', '7', 'Software', true, '2026-05-29 14:42:11.495+05:30', '2026-06-03 11:14:16.392+05:30', 'krithikha2005@gmail.com');
INSERT INTO public."Employees" VALUES (8, 'Chandru V', '2', 'Software', true, '2026-05-28 16:07:23.093+05:30', '2026-06-03 15:26:37.972+05:30', '');
INSERT INTO public."Employees" VALUES (10, 'Mithra C', '4', 'Software', true, '2026-05-28 16:08:24.108+05:30', '2026-06-03 15:26:50.264+05:30', '');


--
-- Data for Name: InventoryEntries; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: LateEntries; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."LateEntries" VALUES (21, '2026-05-28', 50, '2026-05-28 18:21:46.017+05:30', '2026-05-28 18:21:46.017+05:30', 11);
INSERT INTO public."LateEntries" VALUES (23, '2026-05-28', 50, '2026-05-29 14:41:22.461+05:30', '2026-05-29 14:41:22.461+05:30', 8);
INSERT INTO public."LateEntries" VALUES (45, '2026-06-03', 50, '2026-06-03 11:14:24.66+05:30', '2026-06-03 11:14:24.66+05:30', 11);


--
-- Data for Name: SequelizeMeta; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."SequelizeMeta" VALUES ('20240101000001-create-admins.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000002-create-employees.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000003-create-late-entries.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000004-create-settings.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000005-create-setting-logs.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000006-create-inventory-entries.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000007-create-settlements.js');
INSERT INTO public."SequelizeMeta" VALUES ('20240101000008-create-weekly-settlements.js');


--
-- Data for Name: SettingLogs; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Settings; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Settings" VALUES (1, 'late_amount', '50', '2026-05-22 11:30:28.645+05:30', '2026-06-01 16:35:43.31+05:30');


--
-- Data for Name: Settlements; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: WeeklySettlements; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Name: Admins_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Admins_id_seq"', 1, true);


--
-- Name: Employees_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Employees_id_seq"', 14, true);


--
-- Name: InventoryEntries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."InventoryEntries_id_seq"', 1, false);


--
-- Name: LateEntries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."LateEntries_id_seq"', 46, true);


--
-- Name: SettingLogs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."SettingLogs_id_seq"', 4, true);


--
-- Name: Settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Settings_id_seq"', 1, true);


--
-- Name: Settlements_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."Settlements_id_seq"', 1, false);


--
-- Name: WeeklySettlements_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public."WeeklySettlements_id_seq"', 7, true);


--
-- PostgreSQL database dump complete
--

\unrestrict eYrMkXiLJI45O4fsboKQGMrdo6pQQsN9ve33rhrkh2l0HrSZfRFk0jC9ZUang1s

