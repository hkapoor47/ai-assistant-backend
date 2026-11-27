
import { pool } from "../config/db.js";

const Quiz = {
    async create(data) {
        const result = await pool.query(
            `INSERT INTO quizzes (
                user_id,
                document_id,
                title,
                questions,
                difficulty,
                total_questions,
                score,
                user_answers
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`,
            [
                data.userId,
                data.documentId,
                data.title,
                JSON.stringify(data.questions || []),
                data.difficulty || "medium",
                data.totalQuestions,
                data.score || 0,
                JSON.stringify(data.userAnswers || []),
            ]
        );

        return result.rows[0];
    },

    async findByUserId(userId) {
        const result = await pool.query(
            `SELECT * FROM quizzes
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        return result.rows;
    },

    async findById(id, userId) {
        const result = await pool.query(
            `SELECT * FROM quizzes
             WHERE id = $1 AND user_id = $2`,
            [id, userId]
        );

        return result.rows[0] || null;
    },

    async submitAnswers(id, userId, userAnswers, score) {
        const result = await pool.query(
            `UPDATE quizzes
             SET user_answers = $1,
                 score = $2,
                 completed_at = CURRENT_TIMESTAMP,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3 AND user_id = $4
             RETURNING *`,
            [
                JSON.stringify(userAnswers),
                score,
                id,
                userId,
            ]
        );

        return result.rows[0] || null;
    },

    async delete(id, userId) {
        const result = await pool.query(
            `DELETE FROM quizzes
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [id, userId]
        );

        return result.rows[0] || null;
    },
};

export default Quiz;
