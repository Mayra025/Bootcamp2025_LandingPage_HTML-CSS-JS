const NASA_API_KEY = "CCFe3uimbBcipfloXCooXVxEDfgT5WDwdHZT67oN";

const apodImage = document.getElementById("apodImage");
const apodTitle = document.getElementById("apodTitle");
const apodDescription = document.getElementById("apodDescription");
const marsPhotosDiv = document.getElementById("marsPhotos");
const asteroidList = document.getElementById("asteroidList");
const fechaHoy = document.getElementById("fechaHoy");

const hoy = new Date();
fechaHoy.textContent = hoy.toLocaleDateString("es-ES", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
});

async function getApod() {
    try {
        const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
        const data = await res.json();

        apodImage.src = data.url;
        apodTitle.textContent = data.title;
        apodDescription.textContent = data.explanation;
    } catch (error) {
        apodTitle.textContent = "Error al cargar los datos de la NASA 😢";
        console.error(error);
    }

}

async function getMarsPhotos() {
    try {
        const res = await fetch(`https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=${NASA_API_KEY}`);
        const data = await res.json();

        marsPhotosDiv.innerHTML = "";
        data.photos.slice(0, 3).forEach(photo => {
            const img = document.createElement("img");
            img.src = photo.img_src;
            img.alt = "Foto desde Marte";
            img.style.width = "250px";
            img.style.margin = "10px";
            marsPhotosDiv.appendChild(img);
        });
    } catch (error) {
        marsPhotosDiv.textContent = "Error al cargar fotos de Marte 😢";
        console.error(error);
    }
}

async function getAsteroids() {
    try {
        const today = new Date().toISOString().split("T")[0];
        const res = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_API_KEY}`);
        const data = await res.json();

        asteroidList.innerHTML = "";
        const asteroids = data.near_earth_objects[today];

        asteroids.slice(0, 5).forEach(asteroid => {
            const li = document.createElement("li");
            li.textContent = `${asteroid.name} - Tamaño aprox: ${asteroid.estimated_diameter.meters.estimated_diameter_max.toFixed(2)} m`;
            asteroidList.appendChild(li);
        });
    } catch (error) {
        asteroidList.innerHTML = "<li>Error al cargar los asteroides 😢</li>";
        console.error(error);
    }
}

getApod();
getMarsPhotos();
getAsteroids();
