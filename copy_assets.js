import fs from 'fs';
import path from 'path';

const files = [
    { src: 'C:/Users/Gowshika/.gemini/antigravity/brain/afecc96e-a93a-46cb-a7e9-1d199cc2eda1/hero_avatar_3d_1766140311694.png', dest: 'src/assets/hero_avatar_3d.png' },
    { src: 'C:/Users/Gowshika/.gemini/antigravity/brain/afecc96e-a93a-46cb-a7e9-1d199cc2eda1/about_avatar_3d_1766140331089.png', dest: 'src/assets/about_avatar_3d.png' },
    { src: 'C:/Users/Gowshika/.gemini/antigravity/brain/afecc96e-a93a-46cb-a7e9-1d199cc2eda1/project_1_thumbnail_1766140429930.png', dest: 'src/assets/project_1_thumbnail.png' },
    { src: 'C:/Users/Gowshika/.gemini/antigravity/brain/afecc96e-a93a-46cb-a7e9-1d199cc2eda1/project_2_thumbnail_1766140447356.png', dest: 'src/assets/project_2_thumbnail.png' },
    { src: 'C:/Users/Gowshika/.gemini/antigravity/brain/afecc96e-a93a-46cb-a7e9-1d199cc2eda1/project_3_thumbnail_1766140465951.png', dest: 'src/assets/project_3_thumbnail.png' }
];

files.forEach(file => {
    try {
        fs.copyFileSync(file.src, file.dest);
        console.log(`Copied ${file.src} to ${file.dest}`);
    } catch (err) {
        console.error(`Error copying ${file.src}:`, err);
    }
});
