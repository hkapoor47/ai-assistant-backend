
import { pool } from "../config/db.js";

const Flashcard = {
    async create(data) {
        const result = await pool.query(
            `INSERT INTO flashcards (
                user_id,
                document_id,
                cards
            )
            VALUES ($1, $2, $3)
            RETURNING *`,
            [
                data.userId,
                data.documentId || null,
                JSON.stringify(data.cards || []),
            ]
        );

        return result.rows[0];
    },

    async findByUserId(userId) {
        const result = await pool.query(
            `SELECT * FROM flashcards
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        return result.rows;
    },

    async findByDocumentId(userId, documentId) {
        const result = await pool.query(
            `SELECT * FROM flashcards
             WHERE user_id = $1 AND document_id = $2
             ORDER BY created_at DESC`,
            [userId, documentId]
        );

        return result.rows;
    },

    async updateCards(id, userId, cards) {
        const result = await pool.query(
            `UPDATE flashcards
             SET cards = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2 AND user_id = $3
             RETURNING *`,
            [JSON.stringify(cards), id, userId]
        );

        return result.rows[0] || null;
    },

    async delete(id, userId) {
        const result = await pool.query(
            `DELETE FROM flashcards
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [id, userId]
        );

        return result.rows[0] || null;
    },
};

export default Flashcard;
