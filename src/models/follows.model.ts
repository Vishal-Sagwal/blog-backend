export const followsModel = `
CREATE TABLE IF NOT EXISTS follows(follower_id INT REFERENCES users, followee_id INT REFERENCES users, PRIMARY KEY(follower_id,followee_id));`;
