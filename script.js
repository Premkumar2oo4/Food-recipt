let recipesData = [];
let currentStep = 0;

const recipeSelect = document.getElementById("recipeSelect");
const dishImage = document.getElementById("dishImage");
const info = document.querySelector(".info");
const buttons = document.querySelector(".buttons");
const ingredientsDiv = document.getElementById("ingredients");
const stepsDiv = document.getElementById("steps");
const progressBar = document.getElementById("progressBar");

const toggleIngredients = document.getElementById("toggleIngredients");
const toggleSteps = document.getElementById("toggleSteps");
const startCooking = document.getElementById("startCooking");

const loadRecipes = async () => {
  const response = await fetch("recipes.json");
  const data = await response.json();
  recipesData = data.recipes;

  // Populate dropdown
  recipesData.forEach((r, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = r.title;
    recipeSelect.appendChild(option);
  });
};

recipeSelect.addEventListener("change", () => {
  const selected = recipeSelect.value;
  if (selected === "") return;

  const recipe = recipesData[selected];
  displayRecipe(recipe);
});

function displayRecipe(recipe) {
  // Fill content
  dishImage.src = recipe.image;
  dishImage.classList.remove("hidden");
  info.classList.remove("hidden");
  buttons.classList.remove("hidden");

  document.getElementById("prepTime").textContent = recipe.prepTime;
  document.getElementById("servings").textContent = recipe.servings;

  // Ingredients
  ingredientsDiv.innerHTML = `<h2>Ingredients</h2><ul>${recipe.ingredients
    .map(i => `<li>${i}</li>`)
    .join("")}</ul>`;

  // Steps
  stepsDiv.innerHTML = `<h2>Steps</h2><ol>${recipe.steps
    .map(s => `<li>${s}</li>`)
    .join("")}</ol><button id="nextStep" class="hidden">Next Step ➡️</button>`;

  currentStep = 0;
  progressBar.style.width = "0%";

  // Attach event listeners again
  attachStepHandlers(recipe.steps.length);
}

function attachStepHandlers(totalSteps) {
  const nextStep = document.getElementById("nextStep");

  toggleIngredients.onclick = () => {
    ingredientsDiv.classList.toggle("hidden");
    toggleIngredients.textContent = ingredientsDiv.classList.contains("hidden")
      ? "Show Ingredients"
      : "Hide Ingredients";
  };

  toggleSteps.onclick = () => {
    stepsDiv.classList.toggle("hidden");
    toggleSteps.textContent = stepsDiv.classList.contains("hidden")
      ? "Show Steps"
      : "Hide Steps";
  };

  startCooking.onclick = () => {
    stepsDiv.classList.remove("hidden");
    nextStep.classList.remove("hidden");
    highlightStep(0);
  };

  nextStep.onclick = () => {
    if (currentStep < totalSteps - 1) {
      currentStep++;
      highlightStep(currentStep, totalSteps);
    } else {
      alert("🎉 Cooking completed!");
      progressBar.style.width = "100%";
      nextStep.classList.add("hidden");
    }
  };
}

function highlightStep(stepIndex, totalSteps) {
  const allSteps = stepsDiv.querySelectorAll("li");
  allSteps.forEach((step, index) => {
    step.style.fontWeight = index === stepIndex ? "bold" : "normal";
    step.style.color = index === stepIndex ? "#d2691e" : "black";
  });
  progressBar.style.width = `${((stepIndex + 1) / totalSteps) * 100}%`;
}

// Initialize
loadRecipes();
