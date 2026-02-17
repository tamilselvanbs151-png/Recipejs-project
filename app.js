// ======================
// RECIPE DATA
// ======================
const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 45 },
  { title: "Beef Steak", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Biryani", difficulty: "hard", time: 90 },
  { title: "Omelette", difficulty: "easy", time: 5 },
  { title: "Fried Rice", difficulty: "medium", time: 30 },
  { title: "Soup", difficulty: "medium", time: 25 }
];

// ======================
// STATE
// ======================
let currentFilter = "all";
let currentSort = "none";

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ======================
// RENDER FUNCTION
// ======================
const renderRecipes = (recipesList) => {
  recipeContainer.innerHTML = "";

  recipesList.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;
    recipeContainer.appendChild(card);
  });
};

// ======================
// FILTER FUNCTIONS
// ======================
const applyFilter = (recipesList, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return recipesList.filter(r => r.difficulty === filterType);
    case "quick":
      return recipesList.filter(r => r.time < 30);
    default:
      return recipesList;
  }
};

// ======================
// SORT FUNCTIONS
// ======================
const applySort = (recipesList, sortType) => {
  switch (sortType) {
    case "name":
      return [...recipesList].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    case "time":
      return [...recipesList].sort((a, b) =>
        a.time - b.time
      );
    default:
      return recipesList;
  }
};

// ======================
// UPDATE DISPLAY
// ======================
const updateDisplay = () => {
  let result = recipes;
  result = applyFilter(result, currentFilter);
  result = applySort(result, currentSort);
  renderRecipes(result);
};

// ======================
// BUTTON ACTIVE STYLE
// ======================
const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sort === currentSort);
  });
};

// ======================
// EVENT LISTENERS
// ======================
filterButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    currentFilter = e.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    currentSort = e.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
  });
});

// ======================
// INITIAL LOAD
// ======================
updateDisplay();

const RecipeApp = (function () {

  // ======================
  // DATA
  // ======================
  const recipes = [
    {
      id: 1,
      title: "Pasta",
      difficulty: "easy",
      time: 20,
      ingredients: ["Pasta", "Salt", "Water", "Tomato Sauce"],
      steps: [
        "Boil water",
        {
          text: "Prepare sauce",
          substeps: [
            "Heat oil",
            "Add garlic",
            {
              text: "Add spices",
              substeps: ["Salt", "Chili flakes"]
            }
          ]
        },
        "Mix pasta with sauce"
      ]
    },
    {
      id: 2,
      title: "Chicken Curry",
      difficulty: "medium",
      time: 45,
      ingredients: ["Chicken", "Onion", "Tomato", "Spices"],
      steps: [
        "Cut chicken",
        "Heat oil",
        {
          text: "Cook masala",
          substeps: [
            "Add onions",
            "Add tomatoes",
            "Add spices"
          ]
        },
        "Add chicken and cook"
      ]
    },
    {
      id: 3,
      title: "Salad",
      difficulty: "easy",
      time: 10,
      ingredients: ["Lettuce", "Tomato", "Cucumber", "Salt"],
      steps: ["Chop vegetables", "Mix together", "Serve fresh"]
    }
  ];

  // ======================
  // STATE
  // ======================
  let currentFilter = "all";
  let currentSort = "none";

  const recipeContainer = document.getElementById("recipe-container");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortButtons = document.querySelectorAll(".sort-btn");

  // ======================
  // RECURSIVE STEP RENDER
  // ======================
  const renderSteps = (steps) => {
    let html = "<ul>";

    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li>${step}</li>`;
      } else {
        html += `<li>${step.text}`;
        if (step.substeps) {
          html += renderSteps(step.substeps); // recursion
        }
        html += `</li>`;
      }
    });

    html += "</ul>";
    return html;
  };

  // ======================
  // RENDER FUNCTION
  // ======================
  const renderRecipes = (recipesList) => {
    recipeContainer.innerHTML = "";

    recipesList.forEach(recipe => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${recipe.title}</h3>
        <p>Difficulty: ${recipe.difficulty}</p>
        <p>Time: ${recipe.time} mins</p>

        <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">
          Show Steps
        </button>

        <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">
          Show Ingredients
        </button>

        <div class="steps-container" data-id="${recipe.id}">
          ${renderSteps(recipe.steps)}
        </div>

        <div class="ingredients-container" data-id="${recipe.id}">
          <ul>
            ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
          </ul>
        </div>
      `;

      recipeContainer.appendChild(card);
    });
  };

  // ======================
  // FILTER
  // ======================
  const applyFilter = (list, filterType) => {
    switch (filterType) {
      case "easy":
      case "medium":
      case "hard":
        return list.filter(r => r.difficulty === filterType);
      case "quick":
        return list.filter(r => r.time < 30);
      default:
        return list;
    }
  };

  // ======================
  // SORT
  // ======================
  const applySort = (list, sortType) => {
    switch (sortType) {
      case "name":
        return [...list].sort((a, b) => a.title.localeCompare(b.title));
      case "time":
        return [...list].sort((a, b) => a.time - b.time);
      default:
        return list;
    }
  };

  const updateDisplay = () => {
    let result = recipes;
    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
  };

  // ======================
  // EVENT DELEGATION
  // ======================
  recipeContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("toggle-btn")) {
      const id = e.target.dataset.id;
      const type = e.target.dataset.type;

      const container = document.querySelector(
        `.${type}-container[data-id="${id}"]`
      );

      container.classList.toggle("visible");

      e.target.textContent =
        container.classList.contains("visible")
          ? `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`
          : `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    }
  });

  filterButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      currentFilter = e.target.dataset.filter;
      updateDisplay();
    });
  });

  sortButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      currentSort = e.target.dataset.sort;
      updateDisplay();
    });
  });

  // ======================
  // INIT
  // ======================
  const init = () => {
    updateDisplay();
  };

  return { init };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);

let searchQuery = "";
let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
let debounceTimer;
const applySearch = (recipes) => {
  if (!searchQuery) return recipes;

  const query = searchQuery.toLowerCase();

  return recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(query) ||
    recipe.ingredients.some(ingredient =>
      ingredient.toLowerCase().includes(query)
    )
  );
};
const toggleFavorite = (id) => {
  if (favorites.includes(id)) {
    favorites = favorites.filter(fav => fav !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
  updateDisplay();
};
let filtered = applySearch(recipes);
filtered = applyFilter(filtered);
filtered = applySort(filtered);

updateCounter(filtered.length, recipes.length);
renderRecipes(filtered);
const updateCounter = (visible, total) => {
  const counter = document.getElementById("recipe-counter");
  counter.textContent = `Showing ${visible} of ${total} recipes`;
};
searchInput.addEventListener("input", (e) => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    searchQuery = e.target.value.trim();
    updateDisplay();
  }, 300);
});


