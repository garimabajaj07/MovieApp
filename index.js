
const baseURL = "https://api.themoviedb.org/3";

export const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmODU0ZTllN2QyYzUwZDk3YzJhMDk4ZDY3YmY0M2MwMyIsIm5iZiI6MTc1OTgzMjQwNC40MzIsInN1YiI6IjY4ZTRlOTU0YjlhNGMwMzAyOWJkYTAyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.dZQaztwva6CWZWAlx7vGivanE5QtN1hccvEehPfZyO4'
  }
};
export const config = {
  endpoints: {
    trendingMoviesDay: `${baseURL}/trending/movie/day?language=en-US`,
    trendingMoviesWeek: `${baseURL}/trending/movie/week?language=en-US`,
    popularMovies: `${baseURL}/movie/popular?language=en-US&page=1`,
    popularTvshows: `${baseURL}/tv/popular?language=en-US&page=1`,
    topRatedMovies: `${baseURL}/movie/top_rated?language=en-US&page=1`,
    topRatedTvshows: `${baseURL}/tv/top_rated?language=en-US&page=1`,
    upcomingMovies: `${baseURL}/movie/upcoming?language=en-US&page=1`,
  },
  fetchedData: {
    trendingMoviesDay: null, //x:fetcheddata[x]
    trendingMoviesWeek: null,
    popularMovies: null,
    popularTvshows: null,
    topRatedMovies: null,
    topRatedTvshows: null,
    upcomingMovies: null,
  },
};

