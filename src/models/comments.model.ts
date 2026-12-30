export const commentsModel = `
CREATE TABLE IF NOT EXISTS comments(id SERIAL PRIMARY KEY, post_id INT NOT NULL REFERENCES posts ON DELETE CASCADE, user_id INT NOT NULL REFERENCES users, body TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS comments_post ON comments(post_id);`;
