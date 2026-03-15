// global variables
let choiceCount = 0;
let winners = [];
let currRound = 1;
// recipeNames is imported as a global variable
// In a perfect world, w = k * 2^n, 
// In practice this is almost never true. But we can approximate n as, n = log2(w/k)
// if we round this to the nearest whole number we get something useable
// this works becasue each round we half the number of availible choices.
const k = 5 // number of recpies I want to end up with
const w = recipeNames.length // total recipes availible
const nRounds = Math.round(getBaseLog(2, w/k)) // number of rounds we need
let baseBracketSize = k*2**(nRounds-1)

/* ####################################
Bug with Brackets can end up with uneven round 1 sizes
###################################### */

//event listeners
document.getElementById("food1").addEventListener("click", () => {
    updateFood('food1');
})
document.getElementById("food2").addEventListener("click", () => {
    updateFood('food2');
})

// helpers
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getBaseLog(x, y) {
  return Math.log(y) / Math.log(x);
}

function dropRecipe(recipeNames, recipe){
	const index = recipeNames.indexOf(recipe);
	if (index > -1) { 
		recipeNames.splice(index, 1); 
	}
	return(recipeNames)
}

// Initialise Brackets
function initRound(round, bracketSize, recipeNames){
	for (let i = 0; i < bracketSize; i++) {
		const food = recipeNames[getRandomInt(0,recipeNames.length-1)]
		round.push(food)
		recipeNames = dropRecipe(recipeNames, food)
	}
}

function BracketConstructor(nRounds, baseBracketSize, recipeNames){
	for (let i = 0; i < nRounds; i++) {
		this[`round${i+1}`] = []
	}
	initRound(this.round1, baseBracketSize, recipeNames)
}

let brackets = {
		"food1": new BracketConstructor(nRounds, baseBracketSize, recipeNames),
		"food2": new BracketConstructor(nRounds, baseBracketSize, recipeNames)
	}

//for debugging
// console.log(recipeNames)
// console.log(brackets)

/* initialise buttons */
function updateRecipe(id, food) {
	document.getElementById(id).innerHTML = `${food}`
}

updateRecipe('food1', brackets.food1.round1[choiceCount])
updateRecipe('food2', brackets.food2.round1[choiceCount])

// bracket logic
function updateFood(choice) {
	round = `round${currRound}`
	console.log(round)
	winners.push(brackets[choice][round][choiceCount])
	choiceCount += 1

	if(winners.length == baseBracketSize){
		currRound += 1
		if (currRound > nRounds){
			const listItems = winners.map(meal => `<li>${meal}</li>`).join('');
				
			document.getElementById('main').innerHTML = `
				<h1 id="app-name">Brackets</h1>
				<h2>You did it! You chose the following meals:</h2>
				<ol>${listItems}</ol>
			`;
			return; // Stop the function here so it doesn't try to update buttons
		}
		else{
			let nextRound = `round${currRound}`;
			const half = Math.ceil(winners.length / 2);
			const pool1 = winners.slice(0, half);
			const pool2 = winners.slice(half);

			initRound(brackets.food1[nextRound], pool1.length, pool1);
			initRound(brackets.food2[nextRound], pool2.length, pool2);

			winners = [];
			choiceCount = 0;
			baseBracketSize = baseBracketSize / 2;
			round = nextRound;
		}
	}
	updateRecipe('food1', brackets.food1[round][choiceCount])
	updateRecipe('food2', brackets.food2[round][choiceCount])
	console.log('winners = ', winners)
}
