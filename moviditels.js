const moviditels=document.querySelector(`#moviditels`)
const params=new URLSearchParams(location.search)
const imdbID=params.get(`id`)


if(imdbID){
searchmovi()

}
async function searchmovi(){

 const myapi=`fdce1ed7`;
let response= await fetch(`https://www.omdbapi.com/?apikey=${myapi}&i=${(imdbID)}`)
let data= await response.json();
console.log(data);
if(data.Response=== "True"){
displaymovie(data)
}else{
console.log(`eror`);

}

}

function displaymovie(data){
   moviditels.innerHTML = `
    <div class="max-w-5xl mx-auto mt-6 p-4 flex flex-col md:flex-row gap-8 bg-zinc-900/60 border border-zinc-800 rounded-xl">
        
        <!-- Poster Image -->
        <div class="w-full md:w-1/3 flex justify-center">
            <img src="${data.Poster}" alt="${data.Title}" 
                 class="w-72 md:w-full rounded-lg border-2 border-red-700 shadow-lg shadow-red-600/30 object-cover">
        </div>

        <!-- Movie Details -->
        <div class="w-full md:w-2/3 flex flex-col gap-4">
            <h2 class="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                ${data.Title}
            </h2>

            <section class="flex flex-wrap gap-3 text-sm text-zinc-300">
                <p class="bg-zinc-800 px-3 py-1 rounded">${data.Released}</p>
                <p class="bg-zinc-800 px-3 py-1 rounded">${data.Rated}</p>
                <p class="bg-zinc-800 px-3 py-1 rounded">${data.Runtime}</p>
                <p class="bg-zinc-800 px-3 py-1 rounded">${data.Genre}</p>
                <p class="bg-red-950 border border-red-700 text-orange-400 px-3 py-1 rounded font-semibold">
                    IMDb: ${data.imdbRating}
                </p>
            </section>

            <div class="border-t border-zinc-800 pt-3">
                <p class="text-red-500 font-semibold uppercase text-sm">Plot Overview</p>
                <p class="text-zinc-300 mt-1 leading-relaxed">${data.Plot}</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-zinc-800 pt-3 text-sm">
                <section>
                    <p class="text-red-500 font-semibold">Director</p>
                    <p class="text-zinc-200">${data.Director}</p>
                </section>

                <section>
                    <p class="text-red-500 font-semibold">Writer</p>
                    <p class="text-zinc-200">${data.Writer}</p>
                </section>

                <section>
                    <p class="text-red-500 font-semibold">Actors</p>
                    <p class="text-zinc-200">${data.Actors}</p>
                </section>

                <section>
                    <p class="text-red-500 font-semibold">Language & Country</p>
                    <p class="text-zinc-200">${data.Language} (${data.Country})</p>
                </section>
            </div>

            <!-- Working IMDb Button -->
            <div class="mt-2">
                <a href="https://www.imdb.com/title/${data.imdbID}" target="_blank"
                   class="inline-block bg-gradient-to-r from-red-600 to-orange-500 text-white font-semibold px-5 py-2 rounded-lg hover:scale-105 transition-all duration-300">
                   View on IMDb
                </a>
            </div>
        </div>

    </div>`;
}


// Actors
// "Ranvir Shorey, Kranti Prakash Jha, Vineet Kumar"
// Awards
// : 
// "N/A"
// Country
// : 
// "India"
// Director
// : 
// "N/A"
// Genre
// : 
// "Comedy, Drama"
// Language
// : 
// "Hindi"
// Metascore
// : 
// "N/A"
// Plot
// : 
// "A mafia don's arrest during his political campaign sparks a power struggle between his son, uncle, and rival gangs, while a determined police officer watches their every move."
// Poster
// : 
// "https://m.media-amazon.com/images/M/MV5BMjhmMzhmYzMtMjhjNC00NjllLWEyZDgtMjUzYzQxN2JmYjI1XkEyXkFqcGc@._V1_QL75_UY562_CR21,0,380,562_.jpg"
// Rated
// : 
// "N/A"
// Ratings
// : 
// [{…}]
// Released
// : 
// "08 Aug 2025"
// Response
// : 
// "True"
// Runtime
// : 
// "N/A"
// Title
// : 
// "Bindiya Ke Bahubali"
// Type
// : 
// "series"
// Writer
// : 
// "N/A"
// Year
// : 
// "2025–"
// imdbID
// : 
// "tt37787357"
// imdbRating
// : 
// "6.7"
// imdbVotes
// : 
// "678"