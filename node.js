
const URLAPI = "https://dragonball-api.com/api/characters";

//Creo una función asíncrona (async). la uso pora pedir datos a internet
const consultarApi = async () => {
    try {
        //fetch hace la petición a la URL 'await' hace que el código espere a que la API responda antes de pasar a la otra linea
        const response = await fetch(URLAPI);

        //La respuesta llega en un crud  .json() la convierte en un objeto de JavaScript 
        const data = await response.json();

        // La API de Dragon Ball devuelve mucha información. aca entro a los items (donde están los personajes) y con .slice(0, 10) tomo solo los primeros 10
        const listaPersonajes = data.items.slice(0, 10);

        //Llamo la función renderData que le envio los 10 personajes
        renderData(listaPersonajes);

    } catch (error) {
        //Si algo sale mal el código salta aca y muestra el error en la consola del navegador
        console.error("Error al cargar personajes:", error);
    }
};

//Esta función recibe la lista de personajes y se encarga de crear el HTML
const renderData = (data) => {
    //pongo un 'DocumentFragment'. es como una caja virtual para guardar elementos antes de pegarlos
    const fragment = document.createDocumentFragment();

    //Recorre la lista de personajes uno por uno
    data.forEach((character) => {
        //Creo una etiqueta <article> vacía para cada personaje
        const articleCharacter = document.createElement("article");

        //Lleno el <article> con texto y la imagen del personaje usando 'Template Strings' (las comillas invertidas ``)
        articleCharacter.innerHTML = `
      <h1>${character.name}</h1>
      <p><strong>KI:</strong> ${character.ki}</p>
      <img src="${character.image}" alt="${character.name}">
      <hr>
    `;

        //Meto el <article> ya listo dentro de nuestro fragmento (la caja virtual)
        fragment.appendChild(articleCharacter);
    });

    //Borro todo el contenido que tenga el body del HTML

    const container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(fragment);
};

//Ejecuto la función principal para que el proceso empiece
consultarApi();