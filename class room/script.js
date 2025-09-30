 const exercises = [
    { name: "Push Ups", description: "Strengthens chest, shoulders, and triceps." },
    { name: "Squats", description: "Strengthens legs and glutes." },
    { name: "Plank", description: "Strengthens core muscles." },
    { name: "Bicep Curls", description: "Strengthens arm muscles." }
];

const diets = [
    { name: "Breakfast", description: "Oats with fruits and nuts." },
    { name: "Lunch", description: "Grilled chicken with vegetables." },
    { name: "Snack", description: "Protein shake or fruit." },
    { name: "Dinner", description: "Salmon with quinoa and salad." }
];

function displayList(list, elementId) {
    const container = document.getElementById(elementId);
    list.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${item.name}</h3><p>${item.description}</p>`;
        container.appendChild(card);
    });
}

displayList(exercises, "exercise-list");
displayList(diets, "diet-list");

