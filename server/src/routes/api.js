const express = require('express');
const router = express.Router();
const multer = require('multer');
const crypto = require('crypto');
const fs = require('fs');

const { extractText } = require('../services/pdfService');
const { createChunks, filterChunks } = require('../services/chunkingService');
const { compressText, generateMCQs } = require('../services/geminiService');
const McqCache = require('../models/McqCache');

// Configure Multer for temp storage
const upload = multer({ dest: 'uploads/' });

router.post('/generate', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No PDF file uploaded' });
        }

        const { topic, difficulty } = req.body;
        const filePath = req.file.path;

        // 1. Calculate PDF Hash for Caching
        const fileBuffer = fs.readFileSync(filePath);
        const hashSum = crypto.createHash('sha256');
        hashSum.update(fileBuffer);
        const pdfHash = hashSum.digest('hex');

        // 2. Check Cache
        let cachedResult = null;
        try {
            cachedResult = await McqCache.findOne({
                pdfHash,
                topic: topic || "",
                difficulty
            });
        } catch (dbError) {
            console.warn("Cache lookup failed (MongoDB might be down), proceeding without cache:", dbError.message);
        }

        if (cachedResult) {
            console.log("Returning cached results");
            // cleanup temp file
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            return res.json(cachedResult.mcqs);
        }

        // 3. Process PDF
        console.log("Analyzing PDF...");
        const pages = await extractText(filePath);
        console.log(`Extracted ${pages.length} pages.`);

        // 4. Chunking
        const chunks = createChunks(pages);
        console.log(`Created ${chunks.length} chunks.`);

        // 5. Filtering
        const relevantTexts = filterChunks(chunks, topic);
        const joinedText = relevantTexts.join("\n\n");
        console.log(`Relevant text length: ${joinedText.length} chars.`);

        if (!joinedText.trim()) {
            console.error("No relevant text found!");
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            return res.status(400).json({ error: 'Could not extract relevant content from PDF.' });
        }

        // 6. Compress
        const compressedText = compressText(joinedText);
        console.log(`Compressed text length: ${compressedText.length} chars. Sending to Gemini...`);

        // 7. Generate
        const mcqs = await generateMCQs(compressedText, difficulty);
        console.log("Gemini returned MCQs:", mcqs.length);

        // 8. Save to Cache (Fail-safe)
        try {
            await McqCache.create({
                pdfHash,
                topic: topic || "",
                difficulty,
                mcqs
            });
        } catch (dbError) {
            console.warn("Failed to cache results:", dbError.message);
        }

        // Cleanup
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        res.json(mcqs);

    } catch (error) {
        console.error("Error in /generate:", error);
        // Attempt cleanup
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
