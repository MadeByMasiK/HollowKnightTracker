// GET DATA FROM JSON
async function getData() {
    const url = "/api/data";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }
}


// UPDATE THE STATE OF OBJECTIVE
async function updateObjective(id, player, completed) {

    const response = await fetch("/api/complete", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            id: id,
            player: player,
            completed: completed
        })
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Update failed");
    }

    return result;
}


// CREATE TABLE FROM THE DATA OF JSON
function createTable() {

}

// UPDATE TABLE BASED ON SPECIFIC FILTERS (112% OR JUST DREAM NO MORE ENDING)
async function updateTable() {
    
}