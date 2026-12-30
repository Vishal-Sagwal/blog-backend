export const postsModel = `
CREATE TABLE IF NOT EXISTS posts(id SERIAL PRIMARY KEY, author_id INT NOT NULL REFERENCES users, title TEXT NOT NULL, content TEXT NOT NULL, tag TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS posts_author ON posts(author_id);`;
