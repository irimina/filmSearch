const tmdbKey = "";
const tmdbBaseUrl = " ";
const playBtn = document.getElementById("playBtn");

const getGenres = () => {};

const getMovies = () => {};

const getMovieInfo = () => {};

const showRandomMovie = async () => {
  const movieInfo = document.getElementById("movieInfo");
  if (movieInfo.childNodes.length > 0) {
    clearCurrentMovie();
  }
};
getGenres().then(populateGenreDropdown);
playBtn.onclick = showRandomMovie;
