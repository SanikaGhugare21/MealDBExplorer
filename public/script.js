const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");
const searchInput = document.getElementById("searchInput");
const mealContainer = document.getElementById("mealContainer");
const categoryContainer = document.getElementById("categoryContainer");

// Fetch categories on load
fetch("/categories")
  .then(res => res.json())
  .then(data => displayCategories(data.categories));

function displayCategories(categories) {
  categoryContainer.innerHTML = categories.map(cat => `
    <div class="category" onclick="fetchMealsByCategory('${cat.strCategory}')">
      ${cat.strCategory}
    </div>
  `).join("");
}

// Search meal
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) fetchMeal(`/search/${query}`);
});

// Random meal
randomBtn.addEventListener("click", () => {
  fetchMeal("/random");
});

// Fetch meals by category
function fetchMealsByCategory(cat) {
  fetchMeal(`/category/${cat}`);
}

// Fetch meal helper
function fetchMeal(url) {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      displayMeals(data.meals);
    })
    .catch(err => {
      mealContainer.innerHTML = "<p>Error fetching meals.</p>";
    });
}

// Display meals as clickable cards
function displayMeals(meals) {
  if (!meals) {
    mealContainer.innerHTML = "<p>No meals found.</p>";
    return;
  }

  mealContainer.innerHTML = meals.map(meal => `
    <div class="meal" onclick="showMealDetails('${meal.idMeal}')">
      <h2>${meal.strMeal}</h2>
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <p><strong>Category:</strong> ${meal.strCategory || ''}</p>
    </div>
  `).join("");
}

// Show meal details popup
function showMealDetails(id) {
  fetch(`/meal/${id}`)
    .then(res => res.json())
    .then(data => {
      const meal = data.meals[0];
      // Collect ingredients
      let ingredients = '';
      for (let i=1; i<=20; i++) {
        if (meal[`strIngredient${i}`]) {
          ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
        }
      }

      mealContainer.innerHTML = `
        <div class="meal-detail">
          <h2>${meal.strMeal}</h2>
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
          <p><strong>Ingredients:</strong></p>
          <ul>${ingredients}</ul>
          ${meal.strYoutube ? `<p><a href="${meal.strYoutube}" target="_blank">Watch Video</a></p>` : ''}
          <button onclick="window.location.reload()">Back</button>
        </div>
      `;
    });
}
