//most popular movies
const APIURL =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH = "https://image.tmdb.org/t/p/w1280";
//searched movies
const SEARCHAPI =
  "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

const movieBox = document.querySelector("#movie-box");

//init function meaning it will load on page load
const getMovies = async (api) => {
  //api will be fetched
  const response = await fetch(api);
  const data = await response.json(); //that response is converted to json
  showMovies(data);
};

const showMovies = (data) => {
  movieBox.innerHTML = "";
  data.forEach((item) => {
    const box = document.createElement("div");
    box.classList.add("box");
    box.innerHTML = `
            <img src="${imagePath}" alt="" />
                <div class="overlay">
                    <div class="title"> 
                        <h2> ${result.original_title}  </h2>
                        <span> ${result.vote_average} <span>
                    </div>
                    <h3>Overview:</h3>
                    <p> 
                        ${result.overview}
                    </p>
                 </div>
            `;
    movieBox.appendChild(box);
  });
};

document.querySelector("#search").addEventListener("keyup", function (e) {
  if (e.target.value != "") {
    getMovies(SEARCHAPI + e.target.value);
  } else {
    getMovies(APIURL);
  }
});

getMovies(APIURL);
