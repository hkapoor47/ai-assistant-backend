
import { pool } from "../config/db.js";
import bcrypt from "bcrypt";

const User = {
    async findOne(condition) {
        let query;
        let values;

        if (condition.email) {
            query = "SELECT * FROM users WHERE email = $1";
            values = [condition.email.toLowerCase()];
        } else if (condition.$or) {
            const email = condition.$or[0].email.toLowerCase();
            const username = condition.$or[1].username;

            query = `
                SELECT * FROM users
                WHERE email = $1 OR username = $2
                LIMIT 1
            `;
            values = [email, username];
        } else {
            throw new Error("Invalid user search condition.");
        }

        const result = await pool.query(query, values);
        return result.rows[0] || null;
    },

    async create(data) {
        const hashedPassword = await bcrypt.hash(data.password, 10);

        const result = await pool.query(
            `INSERT INTO users (username, email, password, profile_image)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                data.username.trim(),
                data.email.toLowerCase(),
                hashedPassword,
                data.profileImage || null,
            ]
        );

        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            "SELECT * FROM users WHERE id = $1",
            [id]
        );

        return result.rows[0] || null;
    },

    async comparePassword(enteredPassword, hashedPassword) {
        return bcrypt.compare(enteredPassword, hashedPassword);
    },

    async update(id, data) {
        const result = await pool.query(
            `UPDATE users
             SET username = $1,
                 email = $2,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3
             RETURNING *`,
            [data.username, data.email, id]
        );

        return result.rows[0] || null;
    },

    async updatePassword(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const result = await pool.query(
            `UPDATE users
             SET password = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2
             RETURNING *`,
            [hashedPassword, id]
        );

        return result.rows[0] || null;
    },
};

export default User;
