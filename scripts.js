import { options, config } from "./index.js"
const buttons = document.querySelectorAll(".btns button")
const trending = document.querySelector('.trending section')
const popular = document.querySelector('.popular section')
const topRated = document.querySelector('.topRated section')


window.addEventListener('load', async () => {
    const result = await fetchDataFromURL({
        trendingMoviesDay: config.endpoints.trendingMoviesDay,
        popularMovies: config.endpoints.popularMovies,
        topRatedMovies: config.endpoints.topRatedMovies
    },
        options
    );
    console.log(result);
    for (let x in result) {
        config.fetchedData[x] = result[x]
    }
    console.log((config.fetchedData));
    showData("trendingMoviesDay", trending)
    showData("popularMovies", popular)
    showData("topRatedMovies", topRated)

})

async function fetchDataFromURL(url, options) {
    let result;
    if (typeof url === "object") {
        const promises = []
        for (let x in url) {
            let response = await fetch(url[x], options)
            promises.push(response.json())
        }
        let finalData = await Promise.all(promises)
        result = {};
        let keys = Object.keys(url)
        keys.forEach((key, index) => {
            result[key] = finalData[index].results
        })
    }
    else {
        const response = await fetch(url, options)
        result = await response.json()
    }

    return result
}

buttons.forEach((button) => {
    button.addEventListener('click', async (e) => {

        const id = e.target.id
        console.log(id);

        if (config.fetchedData[id] != null) {
            console.log('data is already fetched');
            displayOnClick(id)
            return
        }
        else {
            const url = config.endpoints[id]
            const result = await fetchDataFromURL(url, options)
            config.fetchedData[id] = result.results;
            displayOnClick(id)
            console.log(config.fetchedData);
        }
    })
})

function showData(whatToShow, whereToShow) {

    const data = config.fetchedData[whatToShow]
    whereToShow.innerHTML=""
    data.forEach((movie) => {
        let box = document.createElement('div')
        box.classList.add('box')
        let img = document.createElement('img')
        img.src = "https://image.tmdb.org/t/p/original" + movie.poster_path
        box.appendChild(img)
        whereToShow.appendChild(box)
    })
}


async function displayOnClick(id) {
    if (id === "trendingMoviesDay" || id === "trendingMoviesWeek") {
        showData(id, trending)
    }
    else if (id === "popularMovies" || id === "popularTvshows") {
        showData(id, popular)
    }
    else if (id === "topRatedMovies" || id === "topRatedTvshows") {
        showData(id, topRated)
    }
}