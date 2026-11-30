
const searchform = document.body.querySelector(`#searchform`)

const inputmovie = document.body.querySelector(`#inputmovie`)
const movihub=document.querySelector(`#movieHub`)

const myapii=`3bd05517`
searchform.addEventListener(`submit`,(e)=>{
  e.preventDefault()

  // console.log(`hello`)
 const  movie = inputmovie.value.trim()

  if(!movie){
return
  }
  console.log(movie);
  searchmovi(movie)
})





 
async function searchmovi(film){
  movihub.innerHTML=`<p>serching movies....</p>`
let response= await fetch(`https://www.omdbapi.com/?apikey=${myapii}&s=${(film)}`)
let data= await response.json();
console.log(data);
if(data.Response=== "True"){
  displaymovie(data.Search)
}else{
  movihub.innerHTML=`<p>${data.Error}</p>`
  
}

}


function displaymovie(datas){
movihub.innerHTML=``
datas.forEach((films) => {
  const div =document.createElement(`div`)
div.dataset.id=films.imdbID
div.setAttribute(`class`,`movie-cart`)
  div.innerHTML=` <div class="rounded-lg border-2 border-red-700">

  <div class=" overflow-hidden  "><img src=${films.Poster} alt=""></div>

  <div class=""> 
<p class="bg-gradient-to-r from-slate-800 to-slate-500 bg-clip-text text-transparent font-bold text-xl">${films.Title} </p>
   
    <p class="text-gray-400 text-sm mt-1 font-medium">${films.Year} </p>
    
</div> 


  </div>
`
    movihub.append(div)
});


}

 movihub.addEventListener(`click`,(e)=>{
e.stopPropagation();
 const movicart= e.target.closest(`.movie-cart`)
if(!movicart){
  return
}
const imdbID= movicart.dataset.id
console.log(imdbID);
location.href=`moviditels.html?id=${imdbID}`
})
