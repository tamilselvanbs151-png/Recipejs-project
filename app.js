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
