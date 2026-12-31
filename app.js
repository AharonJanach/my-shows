let shows = [];
let message ="";
let selectGenre = "all";
let searchText = "";
async function loadShows() {
    message ="Loading...";
    render();
    try{
        const res = await fetch("https://api.tvmaze.com/shows");
        if (!res.ok){
            throw new Error("The server returned an error");
        }
        shows = await res.json();
        message = "";
    } catch (error) {
        message = "Could not load the shows. Please try again later.";
    }
        render();
}
function render(){
    const statusE1 = document.querySelector("#status");
    statusE1.textContent = message;
    const showsE1 = document.querySelector("#shows");
    const visibleShows =shows.filter(show =>
        (selectGenre === "all" || show.genres.includes(selectGenre)) &&
        show.name.toLowerCase().includes(searchText.trim().toLocaleLowerCase())
    );
    if (shows.length > 0 && visibleShows.length === 0){
        statusE1.textContent = "No shows found"
    }
    const rated = visibleShows.filter(show => show.rating.average !== null);
    const sum = rated.reduce((total, show) => total + show.rating.average, 0);
    const averageE1 = document.querySelector("#average");
    averageE1.textContent = "";
    if (rated.length){
        averageE1.textContent = `Average rating: ${(sum / rated.length).toFixed(1)}`;
    }
    const cards = visibleShows.map(show => `
        <div class="card">
        <img src="${show.image?.medium ?? ""}" alt="${show.name}">
        <h2>${show.name}</h2>
        <p>Rating: ${show.rating.average ?? "No rating"}</p>
        <p>${show.genres.join(", ")}</p>
        </div>
        `);
    showsE1.innerHTML = cards.join("");
    const allGenres = shows.flatMap(show => show.genres);
    const genres = [...new Set(allGenres)].sort();
    const options = genres.map(genre => `<option value="${genre}">${genre}</option>`);
    const genreE1 = document.querySelector("#genre-select");
    genreE1.innerHTML = `<option value="all">All genres</option>` + options.join("");
    genreE1.value = selectGenre;
}
const genreSelect = document.querySelector("#genre-select");
genreSelect.addEventListener("change", () =>{
    selectGenre = genreSelect.value;
    render();
});
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
searchForm.addEventListener("submit", (event) =>{
    event.preventDefault();
    searchText = searchInput.value;
    render();
});




loadShows();