import fs from 'fs';
import path from 'path';

const src = 'PROFILE.jpeg';
const dest = 'src/assets/PROFILE.jpeg';

try {
    fs.copyFileSync(src, dest);
    console.log('Successfully copied PROFILE.jpeg to src/assets/');
} catch (err) {
    console.error('Error copying file:', err);
}
