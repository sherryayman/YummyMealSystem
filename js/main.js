const closeIcon = document.getElementById('close');
const barsIcon = document.getElementById('bars');
const linksDiv = document.getElementById('links');
const header = document.querySelector('header'); 
const searchLink=document.getElementById('search');  
const searchSection=document.querySelector('.search-section');
const searchByName=document.getElementById('searchByName');
const searchByLetter=document.getElementById('searchByLetter');
const categories=document.getElementById('categories');
const categoriesSection=document.querySelector('.categories-section');
const content=document.querySelector('.content');
const areaLink=document.getElementById('area');
const areaSection=document.querySelector('.area-section');
const ingredLink=document.getElementById('ingredients');
const ingredSection=document.querySelector('.Ingredients-section');
const contactLink=document.getElementById('contact');
const contactSection=document.querySelector('.contact-section');


barsIcon.addEventListener('click', function(){
    barsIcon.classList.add('d-none');
    closeIcon.classList.remove('d-none');
    linksDiv.classList.add('show-sidebar'); 
    header.classList.add('move-right');    
});
closeIcon.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right');  
});
searchLink.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right'); 
    searchSection.classList.remove('d-none');
    content.classList.add('d-none'); 
    categoriesSection.classList.add('d-none');
    areaSection.classList.add('d-none');
    ingredSection.classList.add('d-none');
    contactSection.classList.add('d-none');
});
categories.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right'); 
    categoriesSection.classList.remove('d-none');
    content.classList.add('d-none'); 
    searchSection.classList.add('d-none');
    areaSection.classList.add('d-none');
    ingredSection.classList.add('d-none');
    contactSection.classList.add('d-none');
});
areaLink.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right'); 
    categoriesSection.classList.add('d-none');
    content.classList.add('d-none'); 
    searchSection.classList.add('d-none');
    areaSection.classList.remove('d-none');
    ingredSection.classList.add('d-none');
    contactSection.classList.add('d-none');
});
ingredLink.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right'); 
    categoriesSection.classList.add('d-none');
    content.classList.add('d-none'); 
    searchSection.classList.add('d-none');
    areaSection.classList.add('d-none');
    ingredSection.classList.remove('d-none');
    contactSection.classList.add('d-none');
});
contactLink.addEventListener('click', function(){
    closeIcon.classList.add('d-none');
    barsIcon.classList.remove('d-none');
    linksDiv.classList.remove('show-sidebar'); 
    header.classList.remove('move-right'); 
    categoriesSection.classList.add('d-none');
    content.classList.add('d-none'); 
    searchSection.classList.add('d-none');
    areaSection.classList.add('d-none');
    ingredSection.classList.add('d-none');
    contactSection.classList.remove('d-none');
});


let meals=[];
async function mealsContent(){
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let response = await req.json()
    // console.log(response.meals[0].strMeal);
    if(!response.meals){
        document.querySelector('.content').innerHTML = "<p class='mt-3 fs-3'>No results found</p>";
    }
    meals=response.meals.slice(0,25);
    let cartona ='';
    for (let i=0; i<meals.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-search-section position-relative rounded">
                    <img src="${meals[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 d-flex align-items-center rounded">
                        <h3 class="text-black">${meals[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
    }
    document.querySelector('.content').innerHTML=cartona;
}
mealsContent();

let searchMeal=[];
searchByName.addEventListener('keyup', async function(){
    let meal=searchByName.value;
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`);
    let response = await req.json()
    // console.log(response.meals[0].idMeal);
    if(!response.meals){
        document.querySelector('.searchresults').innerHTML = "<p class='mt-3 fs-3'>No results found</p>";
    }
    searchMeal=response.meals;
    let cartona ='';
    for (let i=0; i<searchMeal.length; i++){
        cartona+=`<div class="col-md-3 gy-3">
                <div class="inner-search-section position-relative rounded">
                    <img src="${searchMeal[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 d-flex align-items-center rounded">
                        <h3 class="text-black">${searchMeal[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
        document.querySelector('.searchresults').innerHTML=cartona;
    }
});
searchByLetter.addEventListener('keyup', async function(){
    let firstLetterOfMeal=searchByLetter.value[0];
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${firstLetterOfMeal}`);
    let response = await req.json()
    // console.log(response.meals);
    if(!response.meals){
        document.querySelector('.searchresults').innerHTML = "<p class='mt-3 fs-3'>No results found</p>";
    }
    searchMeal=response.meals;
    let cartona ='';
    for (let i=0; i<searchMeal.length; i++){
        cartona+=`<div class="col-md-3 gy-3">
                <div class="inner-search-section position-relative rounded">
                    <img src="${searchMeal[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 d-flex align-items-center rounded">
                        <h3 class="text-black">${searchMeal[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
        document.querySelector('.searchresults').innerHTML=cartona;
    }
});
let categoriesList=[];
categories.addEventListener('click', async function(){
    let req= await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
    let response = await req.json();
    // console.log(response.categories[0].strCategory);
    categoriesList=response.categories;
    // console.log(categoriesList);
    let cartona ='';
    for (let i=0; i<categoriesList.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-search-section catgs position-relative rounded">
                    <img src="${categoriesList[i].strCategoryThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 rounded p-3">
                        <h3 class="text-black text-center">${categoriesList[i].strCategory}</h3>
                        <p class='text-black text-center'>${categoriesList[i].strCategoryDescription.split(' ').slice(0,20).join(' ')}</p>
                    </div>
               </div>
            </div>`;
    }
    document.querySelector('.categories-content').innerHTML=cartona;
});
let categoriesMealsList=[];
document.querySelector('.categories-content').addEventListener('click', async function(e){
    const card = e.target.closest('.catgs');
    let categoryName = card.querySelector('h3').textContent;
    // console.log("You clicked:", categoryName);
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);
    let response = await req.json();
    categoriesMealsList=response.meals;
    let cartona ='';
    for (let i=0; i<categoriesMealsList.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-search-section catgs position-relative rounded">
                    <img src="${categoriesMealsList[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 rounded d-flex align-items-center">
                        <h3 class="text-black text-center">${categoriesMealsList[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
    }
    document.querySelector('.categories-content').innerHTML=cartona;
}
);

let areas=[];
areaLink.addEventListener('click',async function(){
    let req=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    let response=await req.json();
    console.log(response);
    areas=response.meals;
    let cartona ='';
    for (let i=0; i<areas.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-area text-center p-3">
                    <i class="fa-solid fa-house-laptop text-white"></i>
                    <h3 class="mt-2">${areas[i].strArea}</h3>
                </div>
            </div>`;
    }
    document.querySelector('.area-content').innerHTML=cartona;
});
let areaMeals=[];
document.querySelector('.area-content').addEventListener('click', async function(e){
    const card = e.target.closest('.inner-area');
    let areaName = card.querySelector('h3').textContent;
    // console.log("You clicked:", areaName);
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
    let response = await req.json();
    areaMeals=response.meals;
    let cartona ='';
    for (let i=0; i<areaMeals.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-search-section position-relative rounded">
                    <img src="${areaMeals[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 rounded d-flex align-items-center">
                        <h3 class="text-black text-center">${areaMeals[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
    }
    document.querySelector('.area-content').innerHTML=cartona;
}
);

let ingredients=[];
ingredLink.addEventListener('click',async function(){
    let req=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    let response=await req.json();
    console.log(response);
    ingredients=response.meals.slice(0,20);
    let cartona ='';
    for (let i=0; i<ingredients.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-ingred text-center p-3">
                    <i class="fa-solid fa-drumstick-bite"></i>
                    <h3 class="mt-2">${ingredients[i].strIngredient}</h3>
                    <p class="mt-2">${ingredients[i].strDescription.split(' ').slice(0,25).join(' ')}</p>
                </div>
            </div>`;
    }
    document.querySelector('.Ingredients-content').innerHTML=cartona;
});
let ingredientMeals=[];
document.querySelector('.Ingredients-content').addEventListener('click', async function(e){
    const card = e.target.closest('.inner-ingred');
    let ingredName = card.querySelector('h3').textContent;
    // console.log("You clicked:", ingredName);
    let req= await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredName}`);
    let response = await req.json();
    ingredientMeals=response.meals;
    let cartona ='';
    for (let i=0; i<ingredientMeals.length; i++){
        cartona+=`<div class="col-md-3 gy-3 mt-5">
                <div class="inner-search-section position-relative rounded">
                    <img src="${ingredientMeals[i].strMealThumb}" class="w-100" alt="">
                    <div class="layer position-absolute w-100 h-100 rounded d-flex align-items-center">
                        <h3 class="text-black text-center">${ingredientMeals[i].strMeal}</h3>
                    </div>
               </div>
            </div>`;
    }
    document.querySelector('.Ingredients-content').innerHTML=cartona;
}
);