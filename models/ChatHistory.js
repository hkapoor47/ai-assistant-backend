
import { pool } from "../config/db.js";

const ChatHistory = {
    async findByUserAndDocument(userId, documentId) {
        const result = await pool.query(
            `SELECT * FROM chat_history
             WHERE user_id = $1 AND document_id = $2
             LIMIT 1`,
            [userId, documentId]
        );

        return result.rows[0] || null;
    },

    async create(userId, documentId) {
        const result = await pool.query(
            `INSERT INTO chat_history (user_id, document_id, messages)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [userId, documentId, JSON.stringify([])]
        );

        return result.rows[0];
    },

    async addMessage(chatId, message) {
        const result = await pool.query(
            `UPDATE chat_history
             SET messages = messages || $1::jsonb,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2
             RETURNING *`,
            [
                JSON.stringify([{
                    role: message.role,
                    content: message.content,
                    timestamp: new Date().toISOString(),
                    relevantChunks: message.relevantChunks || [],
                }]),
                chatId,
            ]
        );

        return result.rows[0] || null;
    },

    async deleteByUserAndDocument(userId, documentId) {
        const result = await pool.query(
            `DELETE FROM chat_history
             WHERE user_id = $1 AND document_id = $2
             RETURNING *`,
            [userId, documentId]
        );

        return result.rows[0] || null;
    },
};

export default ChatHistory;
