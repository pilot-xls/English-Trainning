-- Esquema inicial do progresso. Todas as tabelas são separadas por utilizador (user_id).
-- "seq" é o número de ordem da alteração no servidor: permite enviar só o que mudou.
-- Totais, sequência de dias e progresso por categoria são calculados a partir de "sessions",
-- para não existirem valores duplicados que possam ficar incoerentes.

-- Contas. A identidade vem do Cloudflare Access (email verificado).
CREATE TABLE users (
  id           TEXT PRIMARY KEY,
  email        TEXT NOT NULL UNIQUE,
  created_at   INTEGER NOT NULL,
  seq          INTEGER NOT NULL DEFAULT 0,
  reset_at     INTEGER NOT NULL DEFAULT 0,  -- instante da última reposição de progresso
  last_sync_at INTEGER
);

-- Perfil e definições: nome, áudio, traduções, data de início e exercício interrompido ("draft").
CREATE TABLE settings (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key     TEXT NOT NULL,
  value   TEXT NOT NULL,  -- JSON
  ts      INTEGER NOT NULL,
  seq     INTEGER NOT NULL,
  PRIMARY KEY (user_id, key)
);

-- Histórico completo de treinos.
CREATE TABLE sessions (
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id         TEXT NOT NULL,
  lesson     INTEGER NOT NULL,
  mode       TEXT NOT NULL,
  date       TEXT NOT NULL,     -- dia local do aluno (AAAA-MM-DD)
  score      REAL NOT NULL CHECK (score BETWEEN 0 AND 100),
  minutes    REAL NOT NULL CHECK (minutes BETWEEN 0 AND 1440),
  created_at INTEGER NOT NULL,
  at         INTEGER NOT NULL,  -- comparado com users.reset_at
  seq        INTEGER NOT NULL,
  PRIMARY KEY (user_id, id)
);
CREATE INDEX sessions_por_alteracao ON sessions (user_id, seq);
CREATE INDEX sessions_por_dia ON sessions (user_id, date);

-- Resultado de cada interação de um treino (inclui os erros: correct = 0).
CREATE TABLE exercise_results (
  user_id    TEXT NOT NULL,
  session_id TEXT NOT NULL,
  round      INTEGER NOT NULL,
  score      REAL NOT NULL,
  correct    INTEGER NOT NULL CHECK (correct IN (0, 1)),
  PRIMARY KEY (user_id, session_id, round),
  FOREIGN KEY (user_id, session_id) REFERENCES sessions (user_id, id) ON DELETE CASCADE
);

-- Dias do plano de 56 dias já concluídos.
CREATE TABLE completed_days (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     INTEGER NOT NULL CHECK (day BETWEEN 0 AND 55),
  legacy  INTEGER NOT NULL DEFAULT 0,
  at      INTEGER NOT NULL,
  seq     INTEGER NOT NULL,
  PRIMARY KEY (user_id, day)
);
CREATE INDEX days_por_alteracao ON completed_days (user_id, seq);

-- Vocabulário: favoritos ("saved") e dominado ("mastered").
CREATE TABLE words (
  user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  word        TEXT NOT NULL,
  saved       INTEGER NOT NULL DEFAULT 0,
  saved_at    INTEGER NOT NULL DEFAULT 0,
  mastered    INTEGER NOT NULL DEFAULT 0,
  mastered_at INTEGER NOT NULL DEFAULT 0,
  seq         INTEGER NOT NULL,
  PRIMARY KEY (user_id, word)
);
CREATE INDEX words_por_alteracao ON words (user_id, seq);
