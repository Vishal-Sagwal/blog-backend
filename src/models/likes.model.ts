export const likesModel = `
CREATE TABLE IF NOT EXISTS likes(post_id INT REFERENCES posts ON DELETE CASCADE, user_id INT REFERENCES users, PRIMARY KEY(post_id,user_id));`;
