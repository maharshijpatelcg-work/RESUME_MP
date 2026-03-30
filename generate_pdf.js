const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    try {
        console.log('Launching browser...');
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();

        const filePath = path.join(__dirname, 'index.html');
        console.log(`Loading ${filePath}...`);

        // Load the HTML file, wait until all resources (CSS, images, etc.) are loaded
        await page.goto(`file://${filePath}`, { waitUntil: 'networkidle0' });

        console.log('Generating PDF...');
        
        // Export to PDF
        await page.pdf({
            path: 'Maharshi_Patel_Resume.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0.4in',
                bottom: '0.4in',
                left: '0.4in',
                right: '0.4in'
            }
        });

        console.log('Success! Maharshi_Patel_Resume.pdf has been updated.');
        await browser.close();
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
})();
