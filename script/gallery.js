async function loadGallery() {
    try {
        const response = await fetch('gallery.json')
        const data = await response.json()
        const gallery = document.getElementById('gallery_section')

        data.filenames.forEach(name => {
            let item = document.createElement('img')
            item.src = data.path+name
            gallery.appendChild(item)
        });
    } catch(error) {
        console.log('error loading gallery: ' + error)
    }
}