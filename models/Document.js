
import { pool } from "../config/db.js";

const Document = {
    async create(data) {
        const query = `
            INSERT INTO documents (
                user_id,
                title,
                file_name,
                file_path,
                file_size,
                extracted_text,
                chunks,
                status
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *
        `;

        const values = [
            data.userId,
            data.title,
            data.fileName,
            data.filePath,
            data.fileSize,
            data.extractedText || "",
            JSON.stringify(data.chunks || []),
            data.status || "processing",
        ];

        const result = await pool.query(query, values);
        return result.rows[0];
    },

    async findById(id) {
        const result = await pool.query(
            "SELECT * FROM documents WHERE id = $1",
            [id]
        );

        return result.rows[0] || null;
    },

    async findByUserId(userId) {
        const result = await pool.query(
            `SELECT * FROM documents
             WHERE user_id = $1
             ORDER BY uploaded_date DESC`,
            [userId]
        );

        return result.rows;
    },

    async update(id, data) {
        const result = await pool.query(
            `UPDATE documents
             SET extracted_text = $1,
                 chunks = $2,
                 status = $3,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $4
             RETURNING *`,
            [
                data.extractedText,
                JSON.stringify(data.chunks || []),
                data.status,
                id,
            ]
        );

        return result.rows[0] || null;
    },

    async delete(id, userId) {
        const result = await pool.query(
            `DELETE FROM documents
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [id, userId]
        );

        return result.rows[0] || null;
    },
};

export default Document;
