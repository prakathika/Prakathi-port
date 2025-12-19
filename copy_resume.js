import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const source = path.join(__dirname, 'Prakathika Resume.pdf');
const dest = path.join(__dirname, 'src', 'assets', 'Prakathika Resume.pdf');

try {
    fs.copyFileSync(source, dest);
    console.log('Resume copied successfully!');
} catch (err) {
    console.error('Error copying resume:', err);
}
