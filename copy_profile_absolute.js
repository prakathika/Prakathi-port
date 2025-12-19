import fs from 'fs';
import path from 'path';

const src = 'c:/Users/Gowshika/Desktop/port/PROFILE.jpeg';
const dest = 'c:/Users/Gowshika/Desktop/port/src/assets/PROFILE.jpeg';

try {
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log('Successfully copied PROFILE.jpeg to src/assets/');
    } else {
        console.error('Source file does not exist:', src);
    }
} catch (err) {
    console.error('Error copying file:', err);
}
