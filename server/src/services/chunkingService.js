const createChunks = (pages) => {
    let chunks = [];
    let currentChunk = {
        text: "",
        pages: []
    };

    // Max words per chunk logic (300-500 words)
    const MAX_WORDS = 500;

    for (const page of pages) {
        const wordCount = page.text.split(/\s+/).length;
        const currentChunkWordCount = currentChunk.text.split(/\s+/).length;

        if (currentChunkWordCount + wordCount <= MAX_WORDS) {
            currentChunk.text += (currentChunk.text ? "\n" : "") + page.text;
            currentChunk.pages.push(page.pageNumber);
        } else {
            // Push valid chunk
            if (currentChunk.text.trim().length > 0) {
                chunks.push(currentChunk);
            }
            // Start new chunk
            currentChunk = {
                text: page.text,
                pages: [page.pageNumber]
            };
        }
    }

    // Push last chunk
    if (currentChunk.text.trim().length > 0) {
        chunks.push(currentChunk);
    }

    return chunks;
};

const filterChunks = (chunks, topic) => {
    let scoredChunks = [];

    if (topic) {
        // Case A: Student provides topic
        // Simple keyword matching.
        // We can split topic into sub-terms if needed, but spec says "Main topic word, Related sub-terms".
        // We'll normalize text and topic.
        const normalizedTopic = topic.toLowerCase();
        const keywords = normalizedTopic.split(' ').filter(k => k.length > 3); // simplistic keyword extraction
        keywords.push(normalizedTopic);

        chunks.forEach(chunk => {
            let score = 0;
            const textLower = chunk.text.toLowerCase();

            // Count occurrences
            keywords.forEach(kw => {
                const regex = new RegExp(`\\b${kw}\\b`, 'g');
                const matches = textLower.match(regex);
                if (matches) {
                    score += matches.length;
                }
            });

            scoredChunks.push({ chunk, score });
        });
    } else {
        // Case B: No topic
        // Use density of "Key terms" (Capitalized words? formatted headings?)
        // Or just length/content richness.
        // Implementation: Score by heading-like patterns or keyword density of common words
        // For simplicity: prefer chunks with more unique capitalized words (potential concepts)

        chunks.forEach(chunk => {
            const text = chunk.text;
            // Count Capitalized Words that are not start of sentence? Hard to detect without NLP.
            // Let's use word length > 5 as a proxy for complexity/concepts + definitions
            const complexWords = text.match(/\b[A-Za-z]{6,}\b/g);
            let score = complexWords ? complexWords.length : 0;

            scoredChunks.push({ chunk, score });
        });
    }

    // Sort by score desc
    scoredChunks.sort((a, b) => b.score - a.score);

    // Return top 2 chunks text
    return scoredChunks.slice(0, 2).map(item => item.chunk.text);
};

module.exports = { createChunks, filterChunks };
