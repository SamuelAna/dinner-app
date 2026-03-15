
document.getElementById("yes").addEventListener("click", updateYes)
document.getElementById("no").addEventListener("click", updateNo)

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function dropRecipe(recipe){
	const index = recipeNames.indexOf(recipe);
	if (index > -1) { // only splice array when item is found
		recipeNames.splice(index, 1); // 2nd parameter means remove one item only
	}
	console.log(recipeNames.length)
}

let yes = {
	"count": 0,
	"recipes": []
	}

function updateYes() {
  
  if(recipeNames.length>0 || yes.count == 20){
	yes.count = yes.count + 1
	document.getElementById("yesCounter").innerHTML = `${yes.count} items chosen`
	yes.recipes.push(food)
	dropRecipe(food)
	food = recipeNames[getRandomInt(0,recipeNames.length-1)]
  }
  else{
	food = 'You have run out of Foods'
	genBrackets()
	return;
  }  
  updateRecipe(food)
}

function updateNo() {
  if(recipeNames.length>0 || yes.count == 20){
	dropRecipe(food)
	food = recipeNames[getRandomInt(0,recipeNames.length-1)]
  }
  else{
	food = 'You have run out of Foods'
	genBrackets()
	return;
  }  
  updateRecipe(food)
}
function updateRecipe(food) {
	/* TODO: Update recipe on screen */
	collection = document.getElementsByClassName("food-name")
	for (let i = 0; i < collection.length; i++) {
	  collection[i].innerHTML = `${food}`
	}
	console.log(yes.recipes)
}

/* // Example: Get a number between 1 and 10
const roll = getRandomInt(1, 10); */

food = recipeNames[getRandomInt(0,recipeNames.length-1)]	
updateRecipe(food)
function genBrackets(){
	recipeNames = yes.recipes
	document.getElementById('main').innerHTML =`
		<h1 id="app-name">Brackets</h1>
		<p class="container recipe"><span id="food1">{placeholder1}</span></p>
		<p class="container recipe"><span id="food2">{placeholder2}</span></p>
	`
	const script = document.createElement('script');
    script.src = 'brackets.js';
    script.onload = () => {
        console.log("Results functionality loaded!");
    };
    document.body.appendChild(script);
	return
}