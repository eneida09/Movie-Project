const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://www.omdbapi.com";


export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.Search || [];
};

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=Marvel`);
  const data = await response.json();
  return data.Search || [];
};

export const getMovieDetails = async (id) => {
  const response = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${id}`);
  const data = await response.json();

  return data;
};
