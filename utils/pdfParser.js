
import fs from "fs";
import pdf from "pdf-parse";

/**
 * Extracts text from an uploaded PDF file.
 * @param {string} filePath - Path of the uploaded PDF.
 * @returns {Promise<string>} Extracted PDF text.
 */
export const extractTextFromPDF = async (filePath) => {
    try {
        if (!filePath || !fs.existsSync(filePath)) {
            throw new Error("PDF file not found.");
        }

        const fileBuffer = fs.readFileSync(filePath);

        const data = await pdf(fileBuffer);

        const extractedText = data.text?.trim();

        if (!extractedText) {
            throw new Error("No readable text found in the PDF.");
        }

        return extractedText;
    } catch (error) {
        console.error("PDF parsing error:", error.message);
        throw new Error(`Failed to extract PDF text: ${error.message}`);
    }
};

export default extractTextFromPDF;
