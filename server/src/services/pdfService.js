const fs = require('fs');
const pdf = require('pdf-parse');

const extractText = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);

        // pdf-parse returns all text. To get page-wise, we might need a custom render or just split by page break if pdf-parse supports it easier.
        // Standard pdf-parse returns one big string.
        // For stricter page-wise, we might need 'pdfjs-dist' but 'pdf-parse' is simpler.
        // The spec mentions "Extract text page-wise".
        // pdf-parse provides 'numpages' and 'text'.
        // To get separate pages, we can use the pagerender option of pdf-parse.

        const options = {
            pagerender: function (pageData) {
                // Return text with valid page delimiters if needed, or structured data
                // For simplicity in this implementation we will return the text content of the page
                return pageData.getTextContent()
                    .then(function (textContent) {
                        let lastY, text = '';
                        for (let item of textContent.items) {
                            if (lastY == item.transform[5] || !lastY) {
                                text += item.str;
                            }
                            else {
                                text += '\n' + item.str;
                            }
                            lastY = item.transform[5];
                        }
                        return text + "\n\n---PAGE_BREAK---\n\n";
                    })
                    .catch(err => {
                        console.error("Page render error:", err);
                        return "";
                    });
            }
        }

        const dataWithPages = await pdf(dataBuffer, options);

        // Now split by the page break delimiter
        // Note: pdf-parse's default `text` property joins everything.
        // We used a custom renderer to inject a delimiter.

        const rawText = dataWithPages.text;
        const pages = rawText.split("\n\n---PAGE_BREAK---\n\n")
            .filter(p => p.trim().length > 0)
            .map((text, index) => ({
                pageNumber: index + 1,
                text: text.trim()
            }));

        return pages;
    } catch (error) {
        throw new Error('PDF Extraction Failed: ' + error.message);
    }
};

module.exports = { extractText };
