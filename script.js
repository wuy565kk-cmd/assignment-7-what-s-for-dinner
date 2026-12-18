// 1) DATA: array of meal objects.
// `image` is optional: paste a photo URL there to replace the emoji.
const meals = [
    {
        name: "Pad Thai", emoji: "🍜", image: "images/pad-thai.jpg",
        description: "Popular Thai stir-fried noodles with shrimp and peanuts",
        rating: 4.8, reviews: 445, prepTime: 20, cookTime: 15, servings: 2,
        difficulty: "Intermediate", cuisine: "Asian",
        ingredients: ["200g rice noodles", "200g shrimp, peeled", "2 eggs", "3 tablespoons tamarind paste", "2 tablespoons fish sauce", "1 tablespoon palm sugar", "Bean sprouts", "Crushed peanuts", "Lime wedges and cilantro"],
        instructions: ["Soak rice noodles in warm water for 30 minutes. Drain and set aside.", "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.", "Heat wok over high heat. Scramble eggs and set aside.", "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.", "Add scrambled eggs and bean sprouts. Toss everything together."],
        nutrition: { Calories: "540 kcal", Protein: "32g", Carbohydrates: "62g", Fat: "16g", Fiber: "4g", Sodium: "1120mg" },
        tips: ["Don't oversoak noodles or they'll be mushy", "Cook on high heat for authentic wok flavor", "Balance sweet, sour, and salty flavors", "Prepare all ingredients before starting to cook"]
    },
    {
        name: "Classic Beef Burger", emoji: "🍔", image: "images/beef-burger.jpg",
        description: "Juicy homemade burger with all the fixings",
        rating: 4.6, reviews: 421, prepTime: 15, cookTime: 20, servings: 4,
        difficulty: "Easy", cuisine: "American",
        ingredients: ["500g ground beef", "4 burger buns", "4 slices cheddar", "Lettuce and tomato", "Pickles", "Burger sauce"],
        instructions: ["Shape the beef into 4 patties and season with salt and pepper.", "Grill or pan-fry for 4-5 minutes per side.", "Melt the cheese on top in the last minute.", "Toast the buns and assemble with toppings."],
        nutrition: { Calories: "650 kcal", Protein: "36g", Carbohydrates: "40g", Fat: "38g", Fiber: "3g", Sodium: "980mg" },
        tips: ["Don't press down on burgers while cooking - keeps them juicy", "Make indent in center to prevent burger from puffing up", "Let patties rest for 2-3 minutes before serving", "Toast buns for better texture and flavor"]
    },
    {
        name: "Caesar Salad", emoji: "🥗", image: "images/caesar-salad.jpg",
        description: "Classic salad with crispy romaine and creamy dressing",
        rating: 4.4, reviews: 198, prepTime: 15, cookTime: 0, servings: 2,
        difficulty: "Easy", cuisine: "Mediterranean",
        ingredients: ["1 head romaine lettuce", "Caesar dressing", "Parmesan shavings", "Croutons"],
        instructions: ["Wash and chop the lettuce.", "Toss with dressing.", "Top with parmesan and croutons."],
        nutrition: { Calories: "320 kcal", Protein: "10g", Carbohydrates: "18g", Fat: "24g", Fiber: "3g", Sodium: "700mg" },
        tips: ["Use cold, crisp lettuce for best texture", "Make homemade croutons for better flavor", "Add grilled chicken for a complete meal", "Don't dress salad until ready to serve"]
    },
    {
        name: "BBQ Pulled Pork", emoji: "🍖", image: "images/bbq-pulled-pork.jpg",
        description: "Slow-cooked tender pork in smoky barbecue sauce",
        rating: 4.7, reviews: 412, prepTime: 15, cookTime: 240, servings: 4,
        difficulty: "Easy", cuisine: "American",
        ingredients: ["1.5kg pork shoulder", "2 tablespoons smoked paprika", "1 tablespoon brown sugar", "1 cup BBQ sauce", "Burger buns"],
        instructions: ["Rub the pork with paprika, sugar, salt and pepper.", "Slow cook for 4 hours until tender.", "Shred the meat and mix with BBQ sauce.", "Serve on buns."],
        nutrition: { Calories: "480 kcal", Protein: "38g", Carbohydrates: "30g", Fat: "22g", Fiber: "1g", Sodium: "900mg" },
        tips: ["Use pork shoulder for best results - it stays moist", "Let pork rest before shredding for juicier meat", "Make your own BBQ sauce for better flavor", "Leftovers freeze well for up to 3 months"]
    },
    {
        name: "Teriyaki Chicken Bowl", emoji: "🍗", image: "images/teriyaki-chicken-bowl.jpg",
        description: "Sweet and savory chicken over rice with vegetables",
        rating: 4.7, reviews: 367, prepTime: 15, cookTime: 20, servings: 2,
        difficulty: "Easy", cuisine: "Asian",
        ingredients: ["400g chicken thighs", "1 cup rice", "1/3 cup teriyaki sauce", "Broccoli", "Sesame seeds"],
        instructions: ["Cook the rice.", "Sear the chicken until golden.", "Add teriyaki sauce and simmer until glossy.", "Serve over rice with steamed broccoli."],
        nutrition: { Calories: "560 kcal", Protein: "38g", Carbohydrates: "65g", Fat: "14g", Fiber: "4g", Sodium: "1050mg" },
        tips: ["Use chicken thighs for juicier meat", "Make homemade teriyaki sauce for better flavor control", "Add edamame for extra protein", "Meal prep by cooking rice and chicken ahead"]
    },
    {
        name: "Quinoa Power Bowl", emoji: "🥙", image: "images/quinoa-bowl.jpg",
        description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        rating: 4.5, reviews: 256, prepTime: 20, cookTime: 35, servings: 2,
        difficulty: "Easy", cuisine: "Healthy",
        ingredients: ["1 cup quinoa", "200g tofu", "Corn", "Cucumber", "Red cabbage", "Tahini dressing"],
        instructions: ["Rinse and cook the quinoa.", "Bake the tofu until crispy.", "Chop the vegetables.", "Assemble the bowl and drizzle with tahini."],
        nutrition: { Calories: "480 kcal", Protein: "22g", Carbohydrates: "58g", Fat: "18g", Fiber: "9g", Sodium: "420mg" },
        tips: ["Rinse quinoa well to remove bitter coating", "Let quinoa cool before adding fresh ingredients", "Make extra tahini dressing - it keeps well in the fridge", "Add grilled chicken or chickpeas for extra protein"]
    },
    {
        name: "Beef Tacos", emoji: "🌮", image: "images/beef-tacos.jpg",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        rating: 4.6, reviews: 278, prepTime: 15, cookTime: 15, servings: 4,
        difficulty: "Easy", cuisine: "American",
        ingredients: ["500g ground beef", "8 taco shells", "1 tablespoon taco seasoning", "Shredded lettuce", "Diced tomatoes", "Shredded cheese"],
        instructions: ["Brown the beef in a pan and drain the excess fat.", "Add the taco seasoning and a splash of water, simmer for 5 minutes.", "Warm the taco shells in the oven.", "Fill the shells with beef and top with lettuce, tomatoes and cheese."],
        nutrition: { Calories: "430 kcal", Protein: "27g", Carbohydrates: "32g", Fat: "21g", Fiber: "4g", Sodium: "760mg" },
        tips: ["Drain excess fat from beef for healthier tacos", "Warm shells in oven for better texture", "Prepare all toppings before cooking beef", "Use ground turkey for a lighter option"]
    }
];

// 2) STATE
let currentMeal = null;
let currentTab = "ingredients";

// 3) FUNCTIONS
function getRandomMeal(list) {
    let meal;
    do {
        meal = list[Math.floor(Math.random() * list.length)];
    } while (meal === currentMeal && list.length > 1); // never the same meal twice in a row
    return meal;
}

function listHTML(tag, items) {
    return `<${tag}>` + items.map(i => `<li>${i}</li>`).join("") + `</${tag}>`;
}

function renderPanel() {
    const m = currentMeal, panel = document.getElementById("panel");
    if (currentTab === "ingredients") panel.innerHTML = listHTML("ol", m.ingredients);
    else if (currentTab === "instructions") panel.innerHTML = listHTML("ol", m.instructions);
    else if (currentTab === "tips") panel.innerHTML = listHTML("ul", m.tips);
    else panel.innerHTML = '<div class="nutri">' + Object.entries(m.nutrition)
        .map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join("") + "</div>";
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === currentTab));
}

function showMeal(m) {
    currentMeal = m;
    currentTab = "ingredients";
    const photo = document.getElementById("photo");
    photo.style.backgroundImage = m.image ? `url(${m.image})` : "";
    document.getElementById("emoji").textContent = m.image ? "" : m.emoji;
    document.getElementById("rating").textContent = `⭐ ${m.rating} (${m.reviews} reviews)`;
    document.getElementById("prep").textContent = `${m.prepTime} min`;
    document.getElementById("cook").textContent = `${m.cookTime} min`;
    document.getElementById("servings").textContent = `${m.servings} people`;
    document.getElementById("difficulty").textContent = m.difficulty;
    document.getElementById("cuisine").textContent = m.cuisine;
    document.getElementById("name").textContent = m.name;
    document.getElementById("description").textContent = m.description;
    document.getElementById("warning").hidden = m.prepTime + m.cookTime <= 45;
    renderPanel();
}

// 4) EVENTS
document.getElementById("tabs").addEventListener("click", e => {
    if (e.target.dataset.tab) { currentTab = e.target.dataset.tab; renderPanel(); }
});
document.getElementById("again").addEventListener("click", () => showMeal(getRandomMeal(meals)));

showMeal(getRandomMeal(meals));