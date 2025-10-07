const wrapper = document.querySelector('.wrapper')
const container = document.querySelector('.container')
let topRatedMovies = 'https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1&api_key=f854e9e7d2c50d97c2a098d67bf43c03'
let popularMovies = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1&api_key=f854e9e7d2c50d97c2a098d67bf43c03'
let trendingMovies = 'https://api.themoviedb.org/3/trending/movie/day?language=en-US&api_key=f854e9e7d2c50d97c2a098d67bf43c03'

window.addEventListener('load', async () => {
    const top_Movies = fetchData(topRatedMovies)
    const popular_Movies = fetchData(popularMovies)
    const trending_Movies = fetchData(trendingMovies)

    let promises = [top_Movies, popular_Movies, trending_Movies]
    let result = await Promise.all(promises)

    for (let i = 0; i < result.length; i++) {

        showData(result[i].results);
        console.log(result[i].results);
    }
})

async function fetchData(url) {
    try {
        const response = await fetch(url)
        const result = await response.json()
        return result
    }
    catch (error) {
        console.log(error);
    }
}

function showData(data) {
    for (let i = 0; i < data.length; i++) {
        let box = document.createElement('div')
        box.classList.add('box')
        let img = document.createElement("img");
        img.src = "https://image.tmdb.org/t/p/w500" + data[i].poster_path

        box.append(img)
        container.append(box)

    }
}
