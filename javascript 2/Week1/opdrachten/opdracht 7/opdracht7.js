let images = ['images/1686827558566.jpeg', 'images/64ef6b50ea7876649a7db2e2_648ca4297e54e6dcfd8ce92b_iStock-1311598658.jpeg', 'images/Futuro del Desarrollo de Software.webp', 'images/Software-development-digital-transformation_comp-scaled-1.jpeg', 'images/Software-Development-Models.avif', 'images/software-development-process-models.png', 'images/software-development-specialist.jpg', 'images/Stages-of-Software-Development-Process.webp', 'images/Top-6-Software-Development-Methodologies.jpg', 'images/Top-8-Software-Development-Models.webp']

for (let i = 0; i < images.length; i++) {
    let foto = document.createElement("img");
    foto.setAttribute('src', images[i]);
    foto.setAttribute('height', '200px');
    document.body.appendChild(foto);
    let naam = document.createElement("p");
    naam.innerText = images[i];
    document.body.appendChild(naam);
}