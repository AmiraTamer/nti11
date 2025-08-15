let tasks_arr = [
    { id: 1, title: "complete project", propirty: "High", status: "x" },
    { id: 2, title: "team meetings", propirty: "mediam", status: "y" },
    { id: 3, title: "team preparation", propirty: "low", status: "Pending" },
];


function showTasks() {
    let message = "Tasks:\n\n";

    tasks_arr.forEach((task, index) => {
        message += `id ${index + 1}:\n`;
        message += `Title: ${task.title}\n`;
        message += `Priority: ${task.propirty}\n`;
        message += `Status: ${task.status}\n\n`;
    });

    alert(message);
}

function addTask() {
    var newTask = {
        id: tasks_arr.length + 1,
        title: prompt("Enter Task title"),
        propirty: prompt("Enter Priority (high/mediam/low):"),
        status: prompt("Enter Status")
    };

    tasks_arr.push(newTask);

    alert("Task \"" + newTask.title + "\" is added successfully!");
}

function taskcompleted() {
    showTasks();
    let taskIdToComplete = prompt("Enter the ID of the task you want to mark as completed:");
    taskIdToComplete = parseInt(taskIdToComplete);

    // 4. نبحث عنها ونعدّلها
    let taskToUpdate = tasks_arr.find(task => task.id === taskIdToComplete);

    if (taskToUpdate) {
        taskToUpdate.status = "completed";
        alert(`Task "${taskToUpdate.title}" is now marked as completed.`);
    } else {
        alert(" Task not found!");
    }
    showTasks();
}

function taskdeleted() {
    showTasks();
    let taskIdToDelete = prompt("Enter the ID of the task you want to Delete :");
    taskIdToDelete = parseInt(taskIdToDelete);


    let taskToDelete = tasks_arr.find(task => task.id === taskIdToDelete);

    if (taskToDelete) {
        tasks_arr = tasks_arr.filter(task => task.id !== taskIdToDelete);
        alert(`Task "${taskToDelete.title}" is now Deleted`);
    } else {
        alert(" Task not found!");
    }
    showTasks();
}

let recipe_arr = [{
        recipe: "spaggetti",
        cusuine: "italian",
        Time: "20 minutes",
        ingrediants: "spageti , eggs , unions , tomato",
        instructins: "1-boil water" + "\n" + "2-cook pasta" + "\n" + "mix ingrediants"
    },
    {
        recipe: "chicken curry",
        cusuine: "indian",
        Time: "30 minutes",
        ingrediants: "chicken , carry , unions , tomato , rice",
        instructins: "1-boil water" + "\n" + "2-cook chicken" + "\n" + "mix curry with chicken"
    },
];

function function5(){
    const total = tasks_arr.length;
    const completed = tasks_arr.filter(t => t.status === "Completed").length;
    const highPriority = tasks_arr.filter(t => t.priority === "HIGH").length;
    const pending = tasks_arr.filter(t => t.status === "Pending").length;

    const message = `
=== TASK STATISTICS ===

Total Tasks: ${total}
Completed Tasks: ${completed}
High Priority Tasks: ${highPriority}
Pending Tasks: ${pending}`;
    alert(message.trim());
};

function showRecipes() {
    let message = "Recipes :\n\n";

    recipe_arr.forEach((recipe, index) => {
        message += `recipe: ${recipe.recipe}\n`;
        message += `cusuin: ${recipe.cusuine}\n`;
        message += `Time: ${recipe.Time}\n`;
        message += `ingrediants: ${recipe.ingrediants}\n`;
        message += `instructios: ${recipe.instructins}\n\n`;
    });

    alert(message);
}

function addRecipe() {
    var newRecipe = {
        recipe: prompt("Enter Recipe name :"),
        cusuine: prompt("Enter Recipe cuisine :"),
        Time: prompt("Enter recipe time :"),
        ingrediants: prompt("Enter Recipe ingrediants :"),
        instructins: prompt("Enter recipe instructions")
    };

    recipe_arr.push(newRecipe);

    alert("Recipe\"" + newRecipe.recipe + "\" is added successfully!");
}



function searchRecipe() {
    let searchName = prompt("Enter recipe name :");

    let foundRecipe = recipe_arr.find(recipe => recipe.recipe === searchName);

    if (foundRecipe) {
        let message = `Recipe Found:\n\n`;
        message += `Recipe: ${foundRecipe.recipe}\n`;
        message += `Cuisine: ${foundRecipe.cusuine}\n`;
        message += `Time: ${foundRecipe.Time}\n`;
        message += `Ingredients: ${foundRecipe.ingrediants}\n`;
        message += `Instructions: ${foundRecipe.instructins}\n`;

        alert(message);
    } else {
        alert("Recipe not found!");
    }
}


function showRandomRecipe() {
    if (recipe_arr.length === 0) {
        alert("No Recipe Founded");
        return;
    }

    // نجيب رقم عشوائي من 0 لحد طول الـ array - 1
    let randomIndex = Math.floor(Math.random() * recipe_arr.length);

    // نختار الوصفة من الـ array
    let randomRecipe = recipe_arr[randomIndex];

    let message = ` Random Recipe:\n\n`;
    message += `Recipe: ${randomRecipe.recipe}\n`;
    message += `Cuisine: ${randomRecipe.cusuine}\n`;
    message += `Time: ${randomRecipe.Time}\n`;
    message += `Ingredients: ${randomRecipe.ingrediants}\n`;
    message += `Instructions: ${randomRecipe.instructins}\n`;

    alert(message);
}


