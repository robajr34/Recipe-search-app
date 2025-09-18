const searchInput = document.getElementById('input');
const searchBtn = document.getElementById('searchBtn');
const searchForm = document.getElementById('form');
const resultDiv = document.getElementById('resultDiv');
const detailDiv = document.getElementById('detailDiv');
const loading = document.getElementById('loading-spinner');
loading.className = 'loading';
const allContainer = document.getElementById('allContainer');

searchForm.addEventListener('submit', (e) => {
   e.preventDefault();
   const query = searchInput.value.trim();
   if (query) {
       getRecipe(query);
   }
});

searchBtn.addEventListener('click', () => {
   const query = searchInput.value.trim();
   if (query) getRecipe(query);
});

async function getRecipe(query) {
   loading.style.display = 'flex';
   resultDiv.appendChild(loading);
   const apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
   try{
      const response = await fetch(apiUrl);
      const data = await response.json();

      if(data.meals){
         recipeDetails(data.meals);
      }else{   
         resultDiv.innerHTML = `<label>Meal not Found</label>`;
         resultDiv.cssText = 'display:flex, align-items:center';
      }
      
   }
   catch(error){
      console.log(error)
   }
   loading.style.display = 'none';

}

function recipeDetails(recipes){
   resultDiv.innerHTML = '';
   const foundItemDiv = document.getElementById('foundItemDiv')
   const oldCount = document.querySelector('.foundItem');
   if (oldCount) oldCount.remove();

   // add new count
   const foundItem = document.createElement('p');
   foundItem.className = 'foundItem';
   foundItem.innerText = `Found ${recipes.length} meals`;
   foundItemDiv.appendChild(foundItem);

   
   recipes.forEach((recipe) => {
      const card = document.createElement('div');
      card.className = 'cards';
      card.innerHTML =`
         <img src="${recipe.strMealThumb}" class="imgs">
         <h3 class="h3">NAME: ${recipe.strMeal}</h3>
         <p class="p1">CATEGORY: ${recipe.strCategory}</p>
      `;

      card.addEventListener('click', ()=>{
         fetchRecipeDetails(recipe.idMeal);
      });

      resultDiv.appendChild(card);
      resultDiv.style.display = 'grid';
   })
   
}


async function fetchRecipeDetails(id) {
   loading.style.display = 'flex';
   const apiUrl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
   try{
      const response = await fetch(apiUrl);
      const data = await response.json();
      if(data.meals && data.meals.length > 0){
         getRecipeDetails(data.meals[0]);
      }
      else{
         console.log('recipe detail not found');
      }

   }catch(error){
      console.log(error);
   }
   loading.style.display = 'none';

}

function getRecipeDetails(recipe){
   let ingredientHtml = '';
   for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
         ingredientHtml += `<li class="lists">${measure} ${ingredient}</li>`;
      }
   }
   detailDiv.innerHTML = `
      <button id="backBtn" onclick = "goBack()">&larr; Back to Results</button>
      <div class="imgAndNameDisplay">
            <img src="${recipe.strMealThumb}" class="img2"/>
            <h2 class="recipeName">${recipe.strMeal}</h2>
         </div>
         <div class="twoColumns">
            <div class="firstColumn">
               <h3 class="Allingredient">Ingredients</h3>
               <ul>
                  ${ingredientHtml}
               </ul>
            </div>
            <div class="secondColumn">
               <h3 class="instructionHeader">Instruction</h3>
               <p class="instructionInfo">${recipe.strInstructions}</p>
            </div>
         </div>

   `;
   resultDiv.style.display = 'none';
   detailDiv.style.display = 'flex';

}

function goBack(){
   resultDiv.style.display = 'grid';
   detailDiv.style.display = 'none';
}



