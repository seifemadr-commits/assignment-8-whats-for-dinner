var meals = [
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg",
    rating: 4.7,
    reviews: 367,
    level: "Easy",
    cuisine: "Asian",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    nutrition: { calories: 540, protein: 42, carbs: 58, fat: 14, fiber: 4, sodium: 1240 },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "https://www.themealdb.com/images/media/meals/xvrrux1511783685.jpg",
    rating: 4.7,
    reviews: 267,
    level: "Intermediate",
    cuisine: "Mediterranean",
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition: { calories: 420, protein: 18, carbs: 38, fat: 22, fiber: 3, sodium: 1350 },
    tips: [
      "Be patient with the onions, slow cooking gives the best flavor",
      "Use a mix of yellow and sweet onions",
      "Day-old bread works best for the topping",
      "The soup tastes even better the next day"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg",
    rating: 4.6,
    reviews: 421,
    level: "Easy",
    cuisine: "American",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide beef into 4 equal portions and shape into patties.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: { calories: 650, protein: 38, carbs: 35, fat: 40, fiber: 2, sodium: 980 },
    tips: [
      "Don't press the patties while cooking",
      "Make a small dent in the center so they stay flat",
      "Keep the meat cold until you cook it",
      "Let the patties rest for 2 minutes before serving"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg",
    rating: 4.9,
    reviews: 512,
    level: "Intermediate",
    cuisine: "Italian",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "500g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Let pizza dough rest at room temperature for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    nutrition: { calories: 580, protein: 24, carbs: 68, fat: 22, fiber: 4, sodium: 920 },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },
  {
    name: "Beef Lasagna",
    description: "Layered Italian pasta with rich meat sauce and bechamel",
    image: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg",
    rating: 4.9,
    reviews: 478,
    level: "Hard",
    cuisine: "Italian",
    prepTime: 30,
    cookTime: 90,
    servings: 6,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "1 onion, diced",
      "700g tomato sauce",
      "500ml bechamel sauce",
      "250g mozzarella, shredded",
      "100g parmesan, grated",
      "Salt, pepper and oregano"
    ],
    instructions: [
      "Brown the beef with onion, then add tomato sauce and oregano. Simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, bechamel sauce. Repeat 3-4 times.",
      "Top final layer with bechamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    nutrition: { calories: 720, protein: 40, carbs: 55, fat: 36, fiber: 4, sodium: 1100 },
    tips: [
      "Let the lasagna rest so the layers hold together",
      "Make the meat sauce a day ahead for deeper flavor",
      "Cover with foil for the first 25 minutes of baking",
      "Freeze leftovers in single portions"
    ]
  },
  {
    name: "Chicken Shawarma",
    description: "Juicy spiced chicken wrapped with garlic sauce and pickles",
    image: "https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg",
    rating: 4.8,
    reviews: 356,
    level: "Easy",
    cuisine: "Middle Eastern",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "600g chicken thighs, sliced",
      "1 cup plain yogurt",
      "2 teaspoons shawarma spice mix",
      "3 cloves garlic, minced",
      "Juice of 1 lemon",
      "4 pita breads",
      "Garlic sauce (toum)",
      "Pickles and tomatoes"
    ],
    instructions: [
      "Mix yogurt, shawarma spices, garlic, lemon juice and salt in a bowl.",
      "Add the chicken and coat it well. Leave it for at least 15 minutes.",
      "Heat a large pan over high heat with a little oil.",
      "Cook the chicken for 10-12 minutes until golden and slightly crispy.",
      "Warm the pita bread in a dry pan.",
      "Spread garlic sauce on the bread, add chicken, pickles and tomatoes, then roll it up."
    ],
    nutrition: { calories: 510, protein: 38, carbs: 42, fat: 20, fiber: 3, sodium: 980 },
    tips: [
      "Marinate overnight for the best flavor",
      "Use chicken thighs so it stays juicy",
      "Toast the wrap in the pan after rolling it",
      "Serve with fries and extra garlic sauce"
    ]
  },
  {
    name: "Koshari",
    description: "Egypt's favorite mix of rice, lentils and pasta with spicy tomato sauce",
    image: "https://www.themealdb.com/images/media/meals/4er7mj1598733193.jpg",
    rating: 4.9,
    reviews: 612,
    level: "Intermediate",
    cuisine: "Egyptian",
    prepTime: 20,
    cookTime: 45,
    servings: 4,
    ingredients: [
      "1 cup rice",
      "1 cup brown lentils",
      "1 cup small macaroni",
      "1 can chickpeas",
      "3 onions, thinly sliced",
      "2 cups tomato sauce",
      "4 cloves garlic, minced",
      "2 tablespoons vinegar",
      "1 teaspoon cumin and chili flakes"
    ],
    instructions: [
      "Fry the sliced onions in oil until dark golden and crispy. Set aside.",
      "Boil the lentils for 20 minutes until almost soft.",
      "Add rice to the lentils with water and salt. Cook for 20 minutes.",
      "Boil the macaroni until al dente and drain.",
      "Cook garlic in a little oil, add tomato sauce, vinegar, cumin and chili. Simmer for 10 minutes.",
      "Layer rice and lentils, pasta, chickpeas, tomato sauce and crispy onions on top."
    ],
    nutrition: { calories: 620, protein: 22, carbs: 110, fat: 12, fiber: 14, sodium: 760 },
    tips: [
      "Use the onion oil to cook the rice for more flavor",
      "Make the onions crispy, they are the star",
      "Add extra garlic vinegar (dakka) on top",
      "Keep the sauce spicy for the real Egyptian taste"
    ]
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg",
    rating: 4.9,
    reviews: 187,
    level: "Easy",
    cuisine: "Seafood",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry and season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed rice."
    ],
    nutrition: { calories: 460, protein: 36, carbs: 28, fat: 22, fiber: 1, sodium: 890 },
    tips: [
      "Dry the salmon well for a golden crust",
      "Don't move the fillets while searing",
      "Spoon the glaze over the fish while it cooks",
      "Salmon is done when it flakes easily with a fork"
    ]
  },
  {
    name: "Greek Chicken Salad",
    description: "Fresh salad with grilled chicken, quinoa, feta and olives",
    image: "https://www.themealdb.com/images/media/meals/k29viq1585565980.jpg",
    rating: 4.4,
    reviews: 198,
    level: "Easy",
    cuisine: "Mediterranean",
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "1 chicken breast",
      "1/2 cup quinoa",
      "1 cucumber, diced",
      "10 cherry tomatoes, halved",
      "1/2 red onion, sliced",
      "Kalamata olives",
      "100g feta cheese",
      "Olive oil and lemon juice",
      "1 teaspoon dried oregano"
    ],
    instructions: [
      "Cook the quinoa in salted water for 15 minutes, then let it cool.",
      "Season the chicken with salt, pepper and oregano.",
      "Grill the chicken for 6 minutes per side, then slice it.",
      "Mix cucumber, tomatoes, onion and olives in a big bowl.",
      "Add the quinoa and toss with olive oil and lemon juice.",
      "Top with sliced chicken and crumbled feta. Serve right away."
    ],
    nutrition: { calories: 430, protein: 34, carbs: 30, fat: 18, fiber: 5, sodium: 720 },
    tips: [
      "Let the quinoa cool so the salad stays fresh",
      "Rest the chicken 5 minutes before slicing",
      "Add the dressing just before serving",
      "Swap chicken for chickpeas for a veggie version"
    ]
  },
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "https://www.themealdb.com/images/media/meals/rg9ze01763479093.jpg",
    rating: 4.8,
    reviews: 445,
    level: "Intermediate",
    cuisine: "Asian",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes until soft. Drain.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition: { calories: 560, protein: 30, carbs: 72, fat: 16, fiber: 3, sodium: 1180 },
    tips: [
      "Don't over-soak the noodles or they get mushy",
      "Have everything ready before you start the wok",
      "Use chicken or tofu instead of shrimp",
      "Squeeze fresh lime right before eating"
    ]
  },
  {
    name: "Chicken Fried Rice",
    description: "Quick and tasty fried rice with chicken and vegetables",
    image: "https://www.themealdb.com/images/media/meals/wuyd2h1765655837.jpg",
    rating: 4.5,
    reviews: 324,
    level: "Easy",
    cuisine: "Asian",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "3 cups cooked rice (cold)",
      "300g chicken breast, diced",
      "2 eggs, beaten",
      "1 cup peas and carrots",
      "3 green onions, sliced",
      "3 tablespoons soy sauce",
      "2 cloves garlic, minced",
      "2 tablespoons vegetable oil"
    ],
    instructions: [
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Scramble the eggs in the same wok, then push them to the side.",
      "Add garlic, peas and carrots. Stir-fry for 2 minutes.",
      "Add the cold rice and break up any clumps.",
      "Return chicken to wok, add soy sauce and toss for 3 minutes.",
      "Top with green onions and serve hot."
    ],
    nutrition: { calories: 490, protein: 32, carbs: 60, fat: 13, fiber: 3, sodium: 1020 },
    tips: [
      "Day-old rice gives the best texture",
      "Keep the heat high the whole time",
      "Don't crowd the wok, cook in batches",
      "Add a little sesame oil at the end for aroma"
    ]
  },
  {
    name: "Chicken Tacos",
    description: "Crispy baked tacos filled with seasoned chicken and cheese",
    image: "https://www.themealdb.com/images/media/meals/ypxvwv1505333929.jpg",
    rating: 4.6,
    reviews: 278,
    level: "Easy",
    cuisine: "Mexican",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g chicken breast, diced",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa"
    ],
    instructions: [
      "Cook the chicken in a large skillet over medium-high heat until no longer pink.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Fill the taco shells with chicken and top with cheese.",
      "Bake at 200°C for 5 minutes until the cheese melts.",
      "Top with lettuce, tomatoes, sour cream and salsa. Serve immediately."
    ],
    nutrition: { calories: 490, protein: 34, carbs: 32, fat: 24, fiber: 4, sodium: 860 },
    tips: [
      "Warm the shells so they don't crack",
      "Add a squeeze of lime to the chicken",
      "Set up a taco bar and let everyone build their own",
      "Try soft tortillas for a change"
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "https://www.themealdb.com/images/media/meals/sstssx1487349585.jpg",
    rating: 4.7,
    reviews: 312,
    level: "Intermediate",
    cuisine: "Asian",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a little coconut milk in a pot and fry the curry paste for 2 minutes.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
    ],
    nutrition: { calories: 510, protein: 32, carbs: 22, fat: 34, fiber: 5, sodium: 1050 },
    tips: [
      "Fry the curry paste first to wake up the flavor",
      "Use full-fat coconut milk for a creamy sauce",
      "Add more paste if you like it spicy",
      "Add the basil at the very end"
    ]
  },
  {
    name: "Beef Sunday Roast",
    description: "Tender roast beef with crispy potatoes and rich gravy",
    image: "https://www.themealdb.com/images/media/meals/ssrrrs1503664277.jpg",
    rating: 4.7,
    reviews: 412,
    level: "Intermediate",
    cuisine: "British",
    prepTime: 20,
    cookTime: 90,
    servings: 6,
    ingredients: [
      "1.5kg beef roasting joint",
      "1kg potatoes, peeled and halved",
      "4 carrots, cut in chunks",
      "2 onions, quartered",
      "4 tablespoons olive oil",
      "2 tablespoons flour",
      "500ml beef stock",
      "Fresh rosemary and thyme"
    ],
    instructions: [
      "Take the beef out of the fridge 1 hour before and preheat oven to 220°C.",
      "Rub the beef with oil, salt, pepper and herbs.",
      "Put onions and carrots in a roasting tin and place the beef on top.",
      "Roast for 20 minutes, then lower to 180°C and cook for 1 hour.",
      "Roast the potatoes in hot oil on another tray until crispy.",
      "Rest the beef, make gravy from the pan juices, flour and stock, then slice and serve."
    ],
    nutrition: { calories: 710, protein: 52, carbs: 45, fat: 34, fiber: 5, sodium: 890 },
    tips: [
      "Let the beef rest 20 minutes before slicing",
      "Boil the potatoes for 10 minutes first for extra crispiness",
      "Use a meat thermometer for perfect doneness",
      "Leftovers make amazing sandwiches"
    ]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
    rating: 4.8,
    reviews: 234,
    level: "Easy",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente. Save 1 cup of pasta water.",
      "Cook pancetta in a large pan until crispy.",
      "Whisk eggs with Pecorino, Parmesan and lots of black pepper.",
      "Turn off the heat and add the drained spaghetti to the pancetta.",
      "Pour in the egg mixture and toss quickly, adding pasta water until creamy.",
      "Serve right away with extra cheese and pepper."
    ],
    nutrition: { calories: 520, protein: 28, carbs: 62, fat: 18, fiber: 3, sodium: 680 },
    tips: [
      "Use room temperature eggs for a smoother sauce",
      "Take the pan off the heat so the eggs don't scramble",
      "Never add cream - the eggs make it creamy",
      "Use the starchy pasta water to adjust the sauce"
    ]
  }
];

var mealImage   = document.getElementById("mealImage");
var mealRating  = document.getElementById("mealRating");
var mealReviews = document.getElementById("mealReviews");
var prepTime    = document.getElementById("prepTime");
var cookTime    = document.getElementById("cookTime");
var servings    = document.getElementById("servings");
var mealLevel   = document.getElementById("mealLevel");
var mealCuisine = document.getElementById("mealCuisine");
var mealName    = document.getElementById("mealName");
var mealDesc    = document.getElementById("mealDesc");
var warning     = document.getElementById("warning");
var tabContent  = document.getElementById("tabContent");
var randomBtn   = document.getElementById("randomBtn");
var saveBtn     = document.getElementById("saveBtn");
var tabs        = document.querySelectorAll(".tab");

var currentMeal;
var currentIndex = -1;
var currentTab = "ingredients";

function getRandomMeal() {
  var index = Math.floor(Math.random() * meals.length);

  while (index === currentIndex) {
    index = Math.floor(Math.random() * meals.length);
  }

  currentIndex = index;
  return meals[index];
}

function displayMeal(meal) {
  currentMeal = meal;

  mealImage.src = meal.image;
  mealImage.alt = meal.name;
  mealRating.innerHTML  = meal.rating;
  mealReviews.innerHTML = "(" + meal.reviews + " reviews)";

  prepTime.innerHTML = meal.prepTime + " min";
  cookTime.innerHTML = meal.cookTime + " min";
  servings.innerHTML = meal.servings + " people";

  mealLevel.innerHTML   = meal.level;
  mealCuisine.innerHTML = meal.cuisine;
  mealName.innerHTML    = meal.name;
  mealDesc.innerHTML    = meal.description;

  var totalTime = meal.prepTime + meal.cookTime;
  if (totalTime > 45) {
    warning.classList.add("show");
  } else {
    warning.classList.remove("show");
  }

  saveBtn.classList.remove("saved");

  document.querySelector(".card").classList.remove("fade");
  void document.querySelector(".card").offsetWidth;
  document.querySelector(".card").classList.add("fade");

  showTab("ingredients");
}

function showIngredients(meal) {
  var html = '<ul class="ingredients">';
  for (var i = 0; i < meal.ingredients.length; i++) {
    html += "<li><span>" + (i + 1) + "</span>" + meal.ingredients[i] + "</li>";
  }
  html += "</ul>";
  return html;
}

function showInstructions(meal) {
  var html = '<ol class="steps">';
  for (var i = 0; i < meal.instructions.length; i++) {
    html += "<li><span>" + (i + 1) + "</span><p>" + meal.instructions[i] + "</p></li>";
  }
  html += "</ol>";
  return html;
}

function showNutrition(meal) {
  var n = meal.nutrition;
  var items = [
    { label: "Calories",      value: n.calories + " kcal", icon: "fa-fire",     color: "bg-orange" },
    { label: "Protein",       value: n.protein + "g",      icon: "fa-dumbbell", color: "bg-blue" },
    { label: "Carbohydrates", value: n.carbs + "g",        icon: "fa-wheat-awn", color: "bg-yellow" },
    { label: "Fat",           value: n.fat + "g",          icon: "fa-droplet",  color: "bg-red" },
    { label: "Fiber",         value: n.fiber + "g",        icon: "fa-seedling", color: "bg-green" },
    { label: "Sodium",        value: n.sodium + "mg",      icon: "fa-cube",     color: "bg-pink" }
  ];

  var html = '<div class="nutrition">';
  for (var i = 0; i < items.length; i++) {
    html += '<div class="nutrient">' +
              '<div class="icon ' + items[i].color + '"><i class="fa-solid ' + items[i].icon + '"></i></div>' +
              "<span>" + items[i].label + "</span>" +
              "<strong>" + items[i].value + "</strong>" +
            "</div>";
  }
  html += "</div>";
  return html;
}

function showTips(meal) {
  var html = "";
  for (var i = 0; i < meal.tips.length; i++) {
    html += '<div class="tip"><i class="fa-solid fa-circle-check"></i>' + meal.tips[i] + "</div>";
  }
  return html;
}

function showTab(tabName) {
  currentTab = tabName;

  for (var i = 0; i < tabs.length; i++) {
    if (tabs[i].dataset.tab === tabName) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }

  if (tabName === "ingredients") {
    tabContent.innerHTML = showIngredients(currentMeal);
  } else if (tabName === "instructions") {
    tabContent.innerHTML = showInstructions(currentMeal);
  } else if (tabName === "nutrition") {
    tabContent.innerHTML = showNutrition(currentMeal);
  } else {
    tabContent.innerHTML = showTips(currentMeal);
  }

  tabContent.scrollTop = 0;
}

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    showTab(this.dataset.tab);
  });
}

randomBtn.addEventListener("click", function () {
  displayMeal(getRandomMeal());
});

saveBtn.addEventListener("click", function () {
  saveBtn.classList.toggle("saved");
});

displayMeal(getRandomMeal());
