
/**
 * Splits large text into smaller chunks.
 * Useful for processing PDFs and sending content to Gemini AI.
 */

export const chunkText = (
    text,
    chunkSize = 1000,
    overlap = 200
) => {
    if (!text || typeof text !== "string") {
        return [];
    }

    if (chunkSize <= 0 || overlap < 0 || overlap >= chunkSize) {
        throw new Error("Invalid chunkSize or overlap value.");
    }

    const cleanedText = text
        .replace(/\s+/g, " ")
        .trim();

    if (!cleanedText) {
        return [];
    }

    const chunks = [];
    let start = 0;

    while (start < cleanedText.length) {
        const end = Math.min(
            start + chunkSize,
            cleanedText.length
        );

        chunks.push(cleanedText.slice(start, end));

        if (end === cleanedText.length) {
            break;
        }

        start = end - overlap;
    }

    return chunks;
};

export default chunkText;
