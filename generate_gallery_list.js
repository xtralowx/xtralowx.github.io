const fs = require('fs')
const gallery_path = "./assets/gallery/"

const files = fs.readdirSync(gallery_path).filter(file => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
fs.writeFileSync('gallery.json', JSON.stringify({ path: './assets/gallery/', filenames: files}, null, 2))