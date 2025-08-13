# database_phpmyadmin_sql_dump.md
-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3306
-- Tiempo de generación: 09-08-2025 a las 10:34:25
-- Versión del servidor: 10.11.10-MariaDB
-- Versión de PHP: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `u295538400_cursos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `alembic_version`
--

CREATE TABLE `alembic_version` (
  `version_num` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_db_cursos`
--

CREATE TABLE `els_db_cursos` (
  `id` int(11) NOT NULL COMMENT 'Identificador único del curso',
  `titulo` varchar(255) NOT NULL COMMENT 'Título principal del curso',
  `leccion` varchar(255) DEFAULT NULL COMMENT 'Campo heredado, posiblemente obsoleto',
  `meta_titulo` varchar(500) DEFAULT NULL COMMENT 'Título para SEO, aparece en la etiqueta <title>',
  `meta_description` varchar(500) DEFAULT NULL COMMENT 'Descripción para SEO, aparece en los resultados de búsqueda',
  `descripcion_corta` longtext DEFAULT NULL COMMENT 'Resumen o entradilla del curso',
  `descripcion_larga` longtext DEFAULT NULL COMMENT 'Descripción completa y detallada del curso',
  `fecha_creacion` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `fecha_actualizacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Fecha de la última actualización del registro - Forzar migración',
  `contenido` longtext DEFAULT NULL COMMENT 'Contenido principal del curso en formato HTML o texto',
  `contenido_privado` longtext DEFAULT NULL COMMENT 'Contenido visible solo para usuarios autenticados',
  `contenido_publico` longtext DEFAULT NULL COMMENT 'Contenido visible para todos los usuarios',
  `ruta_url_fotos` varchar(255) DEFAULT NULL COMMENT 'Ruta a la carpeta de imágenes del curso',
  `slug` varchar(255) DEFAULT NULL COMMENT 'URL amigable para el curso',
  `estado` enum('borrador','activo','inactivo','archivado') DEFAULT NULL COMMENT 'Estado de publicación del curso',
  `notas_privadas` longtext DEFAULT NULL COMMENT 'Anotaciones internas para administradores',
  `imagen` varchar(255) DEFAULT NULL COMMENT 'Nombre del archivo de la imagen principal del curso',
  `hash_imagen` varchar(64) DEFAULT NULL COMMENT 'Hash SHA-256 del archivo de imagen para control de cambios',
  `en_local` tinyint(1) DEFAULT NULL COMMENT 'Indica si la imagen está presente en el servidor local',
  `en_remoto` tinyint(1) DEFAULT NULL COMMENT 'Indica si la imagen ha sido subida al servidor remoto',
  `fecha_subida_remota` datetime DEFAULT NULL COMMENT 'Fecha y hora de la última subida al servidor remoto',
  `url_remota` text DEFAULT NULL COMMENT 'URL completa de la imagen en el servidor remoto'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_db_diapositivas`
--

CREATE TABLE `els_db_diapositivas` (
  `id` int(11) NOT NULL COMMENT 'Identificador único de la diapositiva',
  `slug` varchar(255) DEFAULT NULL COMMENT 'URL amigable para la diapositiva',
  `imagen` varchar(255) DEFAULT NULL COMMENT 'Nombre del archivo de la imagen de la diapositiva',
  `contenido` longtext DEFAULT NULL COMMENT 'Contenido principal de la diapositiva en formato HTML o texto',
  `fecha_creacion` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `fecha_actualizacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Fecha de la última actualización del registro - Forzar migración',
  `hash_imagen` varchar(64) DEFAULT NULL COMMENT 'Hash SHA-256 del archivo de imagen para control de cambios',
  `titulo` varchar(255) NOT NULL COMMENT 'Título principal de la diapositiva',
  `en_local` tinyint(1) DEFAULT 1 COMMENT 'Indica si la imagen está presente en el servidor local',
  `en_remoto` tinyint(1) DEFAULT 0 COMMENT 'Indica si la imagen ha sido subida al servidor remoto',
  `fecha_subida_remota` datetime DEFAULT NULL COMMENT 'Fecha y hora de la última subida al servidor remoto',
  `url_remota` varchar(255) DEFAULT NULL COMMENT 'URL completa de la imagen en el servidor remoto',
  `meta_titulo` varchar(500) DEFAULT NULL COMMENT 'Título para SEO, aparece en la etiqueta <title>',
  `meta_description` varchar(500) DEFAULT NULL COMMENT 'Descripción para SEO, aparece en los resultados de búsqueda',
  `estado` enum('borrador','activo','inactivo','archivado') DEFAULT NULL COMMENT 'Estado de publicación de la diapositiva',
  `system_prompt_text_dp` text DEFAULT NULL COMMENT 'Prompt que define el comportamiento del sistema o la IA sobre esta Diapositiva',
  `user_prompt_text_dp` text DEFAULT NULL COMMENT 'Prompt que el usuario envía sobre esta Diapositiva',
  `text_to_audio_dp` text DEFAULT NULL COMMENT 'Texto a convertir en audio (≤5,000 caracteres)',
  `contenido_ai_text_dp` longtext DEFAULT NULL COMMENT 'Contenido mejorado y generado con la AI para la diapositiva',
  `ruta_url_audio_local_dp` varchar(1000) DEFAULT NULL COMMENT 'Ruta al audio de la Diapositiva en local',
  `ruta_url_audio_remoto_dp` varchar(1000) DEFAULT NULL COMMENT 'Ruta al audio de la Diapositiva en remoto',
  `fecha_actualizacion_audio_remoto_dp` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Fecha de la última actualización del audio en remoto',
  `ruta_url_video_local_dp` varchar(1000) DEFAULT NULL COMMENT 'Ruta al video de la Diapositiva en local',
  `ruta_url_video_remoto_dp` varchar(1000) DEFAULT NULL COMMENT 'Ruta al video de la Diapositiva en remoto',
  `fecha_actualizacion_video_remoto_dp` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Fecha de la última actualización del video en remoto'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_db_lecciones`
--

CREATE TABLE `els_db_lecciones` (
  `id` int(11) NOT NULL COMMENT 'Identificador único de la lección',
  `titulo` varchar(255) NOT NULL COMMENT 'Título principal de la lección',
  `leccion` varchar(255) DEFAULT NULL COMMENT 'Campo heredado, posiblemente obsoleto',
  `meta_titulo` varchar(500) DEFAULT NULL COMMENT 'Título para SEO, aparece en la etiqueta <title>',
  `meta_description` varchar(500) DEFAULT NULL COMMENT 'Descripción para SEO, aparece en los resultados de búsqueda',
  `descripcion_corta` longtext DEFAULT NULL COMMENT 'Resumen o entradilla de la lección',
  `descripcion_larga` longtext DEFAULT NULL COMMENT 'Descripción completa y detallada de la lección',
  `fecha_creacion` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `fecha_actualizacion` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Fecha de la última actualización del registro - Forzar migración',
  `contenido` longtext DEFAULT NULL COMMENT 'Contenido principal de la lección en formato HTML o texto',
  `contenido_privado` longtext DEFAULT NULL COMMENT 'Contenido visible solo para usuarios autenticados',
  `contenido_publico` longtext DEFAULT NULL COMMENT 'Contenido visible para todos los usuarios',
  `ruta_url_fotos` varchar(255) DEFAULT NULL COMMENT 'Ruta a la carpeta de imágenes de la lección',
  `slug` varchar(255) DEFAULT NULL COMMENT 'URL amigable para la lección',
  `estado` enum('borrador','activo','inactivo','archivado') DEFAULT 'borrador' COMMENT 'Estado de publicación de la lección',
  `notas_privadas` longtext DEFAULT NULL COMMENT 'Anotaciones internas para administradores',
  `imagen` varchar(255) DEFAULT NULL COMMENT 'Nombre del archivo de la imagen principal de la lección',
  `hash_imagen` varchar(64) DEFAULT NULL COMMENT 'Hash SHA-256 del archivo de imagen para control de cambios',
  `en_local` tinyint(1) DEFAULT NULL COMMENT 'Indica si la imagen está presente en el servidor local',
  `en_remoto` tinyint(1) DEFAULT NULL COMMENT 'Indica si la imagen ha sido subida al servidor remoto',
  `fecha_subida_remota` datetime DEFAULT NULL COMMENT 'Fecha y hora de la última subida al servidor remoto',
  `url_remota` varchar(255) DEFAULT NULL COMMENT 'URL completa de la imagen en el servidor remoto'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_llm_fields`
--

CREATE TABLE `els_llm_fields` (
  `field_name` varchar(100) NOT NULL COMMENT 'Nombre técnico del campo del formulario',
  `form_id` varchar(100) DEFAULT NULL COMMENT 'Identificador del formulario (curso, leccion, diapositiva, etc.)',
  `field_label` varchar(200) DEFAULT NULL COMMENT 'Etiqueta visible del campo en el frontend',
  `field_type` varchar(50) DEFAULT NULL COMMENT 'Tipo de campo: text, textarea, select, etc.',
  `description` text DEFAULT NULL COMMENT 'Descripción del propósito del campo',
  `enabled` tinyint(1) DEFAULT NULL COMMENT 'Si el campo está habilitado para usar IA',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Última modificación del registro',
  `id` int(11) NOT NULL COMMENT 'Identificador único del campo',
  `field_title` varchar(500) DEFAULT NULL COMMENT 'Nombre humano del campo del campo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_llm_field_prompts`
--

CREATE TABLE `els_llm_field_prompts` (
  `id` int(11) NOT NULL COMMENT 'Relación entre un campo y un prompt AI',
  `form_id` varchar(100) DEFAULT NULL COMMENT 'ID opcional del formulario',
  `prompt_template_id` int(11) NOT NULL COMMENT 'ID del prompt base asociado a este campo',
  `temperature` float DEFAULT NULL COMMENT 'Sobrescribe la temperatura si se desea',
  `top_p` float DEFAULT NULL COMMENT 'Sobrescribe top_p si aplica',
  `max_tokens` int(11) DEFAULT NULL COMMENT 'Límite específico de tokens para este campo',
  `prepend_input` text DEFAULT NULL COMMENT 'Texto que se antepone al input del usuario (ej: instrucciones)',
  `append_input` text DEFAULT NULL COMMENT 'Texto que se añade al final del input',
  `user_visible` tinyint(1) DEFAULT NULL COMMENT 'Indica si el botón AI es visible en el frontend',
  `order_index` int(11) DEFAULT NULL COMMENT 'Orden de aparición del botón AI en el formulario',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación',
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Última modificación',
  `field_id` int(11) NOT NULL COMMENT 'ID del campo del formulario'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_llm_logs`
--

CREATE TABLE `els_llm_logs` (
  `id` int(11) NOT NULL COMMENT 'Log de ejecución de llamada AI',
  `user_id` int(11) DEFAULT NULL COMMENT 'ID del usuario que ejecutó la acción (si aplica)',
  `session_id` varchar(64) DEFAULT NULL COMMENT 'Identificador de sesión para agrupar múltiples eventos',
  `form_id` varchar(100) DEFAULT NULL COMMENT 'Formulario al que pertenece el campo (curso, lección...)',
  `prompt_template_id` int(11) DEFAULT NULL COMMENT 'Referencia al prompt usado',
  `model_name` varchar(100) DEFAULT NULL COMMENT 'Modelo usado en esta ejecución',
  `provider` varchar(50) DEFAULT NULL COMMENT 'Proveedor del modelo (OpenAI, Ollama...)',
  `prompt_text` longtext DEFAULT NULL COMMENT 'Prompt final interpolado con datos reales',
  `input_variables` longtext DEFAULT NULL COMMENT 'Valores usados en el prompt (diccionario serializado)' CHECK (json_valid(`input_variables`)),
  `response_text` longtext DEFAULT NULL COMMENT 'Texto devuelto por el modelo LLM',
  `tokens_input` int(11) DEFAULT NULL COMMENT 'Tokens usados en la entrada',
  `tokens_output` int(11) DEFAULT NULL COMMENT 'Tokens generados como salida',
  `total_tokens` int(11) GENERATED ALWAYS AS (`tokens_input` + `tokens_output`) VIRTUAL COMMENT 'Suma total de tokens consumidos',
  `cost_usd` decimal(10,6) DEFAULT NULL COMMENT 'Costo estimado de la ejecución en dólares',
  `elapsed_ms` int(11) DEFAULT NULL COMMENT 'Duración de la ejecución en milisegundos',
  `success` tinyint(1) DEFAULT NULL COMMENT 'Si la ejecución fue exitosa',
  `error_message` text DEFAULT NULL COMMENT 'Mensaje de error en caso de fallo',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Fecha de la llamada AI',
  `field_id` int(11) DEFAULT NULL COMMENT 'ID del campo del formulario donde se aplicó la IA'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_llm_models`
--

CREATE TABLE `els_llm_models` (
  `id` int(11) NOT NULL COMMENT 'Identificador único del modelo LLM',
  `provider` varchar(50) NOT NULL COMMENT 'Nombre del proveedor (openai, azure, mistral, ollama, etc.)',
  `model_name` varchar(100) NOT NULL COMMENT 'Nombre exacto del modelo (ej: gpt-4-0613)',
  `endpoint_url` varchar(500) DEFAULT NULL COMMENT 'URL del endpoint si se usa uno personalizado o proxy',
  `api_key` varchar(500) DEFAULT NULL COMMENT 'Clave API usada para conectarse al proveedor',
  `cost_prompt` decimal(10,6) DEFAULT NULL COMMENT 'Costo por 1000 tokens de entrada',
  `cost_completion` decimal(10,6) DEFAULT NULL COMMENT 'Costo por 1000 tokens de salida',
  `context_window` int(11) DEFAULT NULL COMMENT 'Tamaño máximo del contexto permitido por el modelo',
  `enabled` tinyint(1) DEFAULT NULL COMMENT 'Indica si el modelo está activo para ser usado',
  `notes` text DEFAULT NULL COMMENT 'Comentarios adicionales o advertencias sobre el modelo',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Última modificación del registro',
  `fecha_produccion` datetime DEFAULT NULL COMMENT 'Es la fecha en la que se puso en producción el modelo de LLM',
  `comercial_name` varchar(500) DEFAULT NULL COMMENT 'Nombre Comercial del Modelo',
  `tipo_uso_modelo_llm` enum('text','multimodal','razonamiento','traducción','imagen','video','audio','análisis_sentimientos') DEFAULT 'text' COMMENT 'Tipo de uso dominante del modelo LLM (generación de texto, síntesis/edición de video, TTS-STT en audio, procesamiento de imágenes, multimodal con texto e imágenes/video/audio, razonamiento lógico, traducción de idiomas)'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_llm_prompt_templates`
--

CREATE TABLE `els_llm_prompt_templates` (
  `id` int(11) NOT NULL COMMENT 'Identificador único del prompt',
  `name` varchar(100) NOT NULL COMMENT 'Nombre identificador interno del prompt',
  `description` text DEFAULT NULL COMMENT 'Descripción funcional o propósito del prompt',
  `input_variables` text DEFAULT NULL COMMENT 'Lista de variables que se interpolan (ej: nombre,email,texto)',
  `system_prompt` text DEFAULT NULL COMMENT 'Prompt de sistema que define el comportamiento de la IA',
  `user_prompt` text DEFAULT NULL COMMENT 'Prompt del usuario con placeholders {{}} que se interpolan',
  `output_parser` varchar(100) DEFAULT NULL COMMENT 'Clase de parser que procesa la salida generada (si aplica)',
  `temperature` float DEFAULT NULL COMMENT 'Controla la creatividad de la respuesta. Más alto = más variación',
  `top_p` float DEFAULT NULL COMMENT 'Muestreo nucleus: controla la diversidad en tokens posibles',
  `top_k` int(11) DEFAULT NULL COMMENT 'Número de tokens candidatos más probables a considerar',
  `presence_penalty` float DEFAULT NULL COMMENT 'Penaliza repetir conceptos ya mencionados',
  `frequency_penalty` float DEFAULT NULL COMMENT 'Penaliza repetir palabras frecuentemente',
  `max_tokens` int(11) DEFAULT NULL COMMENT 'Límite máximo de tokens de salida permitidos',
  `stop_sequences` text DEFAULT NULL COMMENT 'Secuencias que forzarán la detención de generación (separadas por ||)',
  `tools_enabled` tinyint(1) DEFAULT NULL COMMENT 'Indica si este prompt puede usarse junto a herramientas',
  `memory_enabled` tinyint(1) DEFAULT NULL COMMENT 'Indica si este prompt requiere memoria de conversación previa',
  `tags` varchar(500) DEFAULT NULL COMMENT 'Etiquetas libres separadas por coma: clasificación, resumen, seo',
  `language` varchar(10) DEFAULT NULL COMMENT 'Idioma base esperado en la entrada/salida',
  `version` varchar(20) DEFAULT NULL COMMENT 'Versión semántica o funcional del prompt',
  `enabled` tinyint(1) DEFAULT NULL COMMENT 'Si está disponible para uso en generación',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Fecha de creación del registro',
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Última modificación del registro',
  `model_id` int(11) DEFAULT NULL COMMENT 'Modelo LLM recomendado (FK a els_llm_models)',
  `model_id_eleven_lab` varchar(128) DEFAULT 'eleven_multilingual_v2' COMMENT 'Eleven Lab (model_id) - Motor TTS a emplear',
  `voice_id_eleven_lab` varchar(128) DEFAULT NULL COMMENT 'Eleven Lab (voice_id) - ID del clon o voz prehecha',
  `normalize_text_eleven_lab` enum('auto','on','off') DEFAULT 'auto' COMMENT 'Eleven Lab (normalize_text) - Normaliza números y abreviaturas',
  `text_format_eleven_lab` enum('plain','ssml') DEFAULT 'plain' COMMENT 'Eleven Lab (text_format) - Permite SSML para pausas y prosodia',
  `num_speakers_eleven_lab` tinyint(3) UNSIGNED DEFAULT 1 COMMENT 'Eleven Lab (num_speakers) - Generar diálogos multivoz (v3)',
  `speaker_map_eleven_lab` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Eleven Lab (speaker_map) - Bloques de texto a speaker (JSON)' CHECK (json_valid(`speaker_map_eleven_lab`)),
  `style_eleven_lab` tinyint(3) UNSIGNED DEFAULT 0 COMMENT 'Eleven Lab (style) - Intensidad de estilo global 0-100',
  `use_speaker_boost_eleven_lab` tinyint(1) DEFAULT 0 COMMENT 'Eleven Lab (use_speaker_boost) - Refuerza presencia vocal (boolean)',
  `voice_stability_eleven_lab` decimal(3,2) DEFAULT 0.50 COMMENT 'Eleven Lab (voice_stability) - Variación emotiva 0-1',
  `voice_similarity_eleven_lab` decimal(3,2) DEFAULT 0.75 COMMENT 'Eleven Lab (voice_similarity) - Fidelidad al timbre original 0-1',
  `voice_style_eleven_lab` tinyint(3) UNSIGNED DEFAULT 0 COMMENT 'Eleven Lab (voice_style) - Estilo específico de la voz 0-100',
  `voice_speaker_boost_eleven_lab` tinyint(1) DEFAULT 0 COMMENT 'Eleven Lab (voice_speaker) - Boost dentro de voice_settings (boolean)',
  `output_format_eleven_lab` varchar(32) DEFAULT 'pcm_44100' COMMENT 'Eleven Lab (output_format) - Formato y bitrate de salida',
  `channels_eleven_lab` tinyint(3) UNSIGNED DEFAULT 1 COMMENT 'Eleven Lab (channels) - 1=mono, 2=stereo (sólo WAV/PCM)',
  `sample_rate_eleven_lab` smallint(5) UNSIGNED DEFAULT 44100 COMMENT 'Eleven Lab (sample_rate) - Frecuencia (solo en formato raw)',
  `stream_eleven_lab` tinyint(1) DEFAULT 0 COMMENT 'Eleven Lab (stream) - Streaming en tiempo real (boolean)',
  `latency_mode_eleven_lab` enum('standard','low') DEFAULT 'standard' COMMENT 'Eleven Lab (latency_mode) - Optimiza latencia',
  `chunk_length_ms_eleven_lab` smallint(5) UNSIGNED DEFAULT 500 COMMENT 'Eleven Lab (chunk_length) - Tamaño de chunk al hacer streaming',
  `optimize_streaming_latency_eleven_lab` tinyint(1) DEFAULT 0 COMMENT 'Eleven Lab (optimize_streaming) - Reduce caracteres fantasma (beta)',
  `character_count_override_eleven_lab` int(10) UNSIGNED DEFAULT NULL COMMENT 'Eleven Lab (character_count) - Override de conteo (Enterprise)'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_rel_curso_leccion`
--

CREATE TABLE `els_rel_curso_leccion` (
  `id` int(11) NOT NULL COMMENT 'Identificador único de la relación',
  `curso_id` int(11) NOT NULL COMMENT 'id del curso asociado',
  `leccion_id` int(11) NOT NULL COMMENT 'id de la lección asociada',
  `indice` int(11) NOT NULL COMMENT 'Índice de ordenación de la lección dentro del curso'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `els_rel_leccion_diapositiva`
--

CREATE TABLE `els_rel_leccion_diapositiva` (
  `id` int(11) NOT NULL COMMENT 'Identificador único de la relación',
  `leccion_id` int(11) NOT NULL COMMENT 'id de la lección asociada',
  `diapositiva_id` int(11) NOT NULL COMMENT 'id de la diapositiva asociada',
  `indice` int(11) NOT NULL COMMENT 'Índice de ordenación de la diapositiva dentro de la lección'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `alembic_version`
--
ALTER TABLE `alembic_version`
  ADD PRIMARY KEY (`version_num`);

--
-- Indices de la tabla `els_db_cursos`
--
ALTER TABLE `els_db_cursos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indices de la tabla `els_db_diapositivas`
--
ALTER TABLE `els_db_diapositivas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indices de la tabla `els_db_lecciones`
--
ALTER TABLE `els_db_lecciones`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indices de la tabla `els_llm_fields`
--
ALTER TABLE `els_llm_fields`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_field_name_form_id` (`field_name`,`form_id`);

--
-- Indices de la tabla `els_llm_field_prompts`
--
ALTER TABLE `els_llm_field_prompts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `prompt_template_id` (`prompt_template_id`),
  ADD KEY `fk_els_llm_field_prompts_field_id` (`field_id`);

--
-- Indices de la tabla `els_llm_logs`
--
ALTER TABLE `els_llm_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `prompt_template_id` (`prompt_template_id`),
  ADD KEY `fk_els_llm_logs_field_id` (`field_id`);

--
-- Indices de la tabla `els_llm_models`
--
ALTER TABLE `els_llm_models`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `els_llm_prompt_templates`
--
ALTER TABLE `els_llm_prompt_templates`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_model_prompt` (`model_id`);

--
-- Indices de la tabla `els_rel_curso_leccion`
--
ALTER TABLE `els_rel_curso_leccion`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_curso_leccion` (`curso_id`,`leccion_id`),
  ADD KEY `leccion_id` (`leccion_id`);

--
-- Indices de la tabla `els_rel_leccion_diapositiva`
--
ALTER TABLE `els_rel_leccion_diapositiva`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_leccion_diapositiva` (`leccion_id`,`diapositiva_id`),
  ADD KEY `diapositiva_id` (`diapositiva_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `els_db_cursos`
--
ALTER TABLE `els_db_cursos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del curso';

--
-- AUTO_INCREMENT de la tabla `els_db_diapositivas`
--
ALTER TABLE `els_db_diapositivas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la diapositiva';

--
-- AUTO_INCREMENT de la tabla `els_db_lecciones`
--
ALTER TABLE `els_db_lecciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la lección';

--
-- AUTO_INCREMENT de la tabla `els_llm_fields`
--
ALTER TABLE `els_llm_fields`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del campo';

--
-- AUTO_INCREMENT de la tabla `els_llm_field_prompts`
--
ALTER TABLE `els_llm_field_prompts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Relación entre un campo y un prompt AI';

--
-- AUTO_INCREMENT de la tabla `els_llm_logs`
--
ALTER TABLE `els_llm_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Log de ejecución de llamada AI';

--
-- AUTO_INCREMENT de la tabla `els_llm_models`
--
ALTER TABLE `els_llm_models`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del modelo LLM';

--
-- AUTO_INCREMENT de la tabla `els_llm_prompt_templates`
--
ALTER TABLE `els_llm_prompt_templates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del prompt';

--
-- AUTO_INCREMENT de la tabla `els_rel_curso_leccion`
--
ALTER TABLE `els_rel_curso_leccion`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la relación';

--
-- AUTO_INCREMENT de la tabla `els_rel_leccion_diapositiva`
--
ALTER TABLE `els_rel_leccion_diapositiva`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la relación';

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `els_llm_field_prompts`
--
ALTER TABLE `els_llm_field_prompts`
  ADD CONSTRAINT `els_llm_field_prompts_ibfk_2` FOREIGN KEY (`prompt_template_id`) REFERENCES `els_llm_prompt_templates` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_els_llm_field_prompts_field_id` FOREIGN KEY (`field_id`) REFERENCES `els_llm_fields` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `els_llm_logs`
--
ALTER TABLE `els_llm_logs`
  ADD CONSTRAINT `els_llm_logs_ibfk_2` FOREIGN KEY (`prompt_template_id`) REFERENCES `els_llm_prompt_templates` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_els_llm_logs_field_id` FOREIGN KEY (`field_id`) REFERENCES `els_llm_fields` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Filtros para la tabla `els_llm_prompt_templates`
--
ALTER TABLE `els_llm_prompt_templates`
  ADD CONSTRAINT `fk_model_prompt` FOREIGN KEY (`model_id`) REFERENCES `els_llm_models` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Filtros para la tabla `els_rel_curso_leccion`
--
ALTER TABLE `els_rel_curso_leccion`
  ADD CONSTRAINT `fk_curso_leccion_curso_id` FOREIGN KEY (`curso_id`) REFERENCES `els_db_cursos` (`id`),
  ADD CONSTRAINT `fk_curso_leccion_leccion_id` FOREIGN KEY (`leccion_id`) REFERENCES `els_db_lecciones` (`id`);

--
-- Filtros para la tabla `els_rel_leccion_diapositiva`
--
ALTER TABLE `els_rel_leccion_diapositiva`
  ADD CONSTRAINT `els_rel_leccion_diapositiva_ibfk_2` FOREIGN KEY (`diapositiva_id`) REFERENCES `els_db_diapositivas` (`id`),
  ADD CONSTRAINT `fk_leccion_diapositiva_leccion_id` FOREIGN KEY (`leccion_id`) REFERENCES `els_db_lecciones` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
