// GET DATA FROM JSON
async function getData() {
    const url = "/api/data";
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`)
        }

        return  await response.json()
    } catch (error) {
        console.error(error.message)
    }
}

async function getSpecificItem(id) {
    const data = await getData()

    return data.objectives.filter(function(value, index, array) {return value.id == id;})[0]
}


// UPDATE THE STATE OF OBJECTIVE
async function updateObjective(id, player) {
    const item = await getSpecificItem(id)

    const response = await fetch("/api/complete", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            id: id,
            player: player,
            completed: !item.player1
        })
    })

    const result = await response.json()

    await updateObjectiveStyle(item.id, item.player1)

    if (!response.ok) {
        throw new Error(result.error || "Update failed")
    }

    return result;
}


// CREATE TABLE FROM THE DATA OF JSON
async function createTable() {
    const data = await getData()
    data.objectives.forEach(addElement)
}


function addElement(item) {
    const newDiv = document.createElement("div")
    newDiv.setAttribute("id", item.id)
    if (item.player1 == true) {
        newDiv.setAttribute("class", "grid-true")
    } else {
        newDiv.setAttribute("class", "grid-false")
    }
    newDiv.setAttribute("onclick", `updateObjective("${item.id}", "player1")`)
    const paragraph = document.createElement("p")
    const text = document.createTextNode(item.name)
    paragraph.appendChild(text);
    const img = document.createElement("img")
    img.setAttribute("src", item.imgUrl)
    const lineSwitch = document.createElement("br")
    newDiv.appendChild(img)
    newDiv.appendChild(lineSwitch)
    newDiv.appendChild(paragraph)
    document.getElementById(item.neededForCompletion ? "completion" : item.valueFor112 > 0 ? "fullCompletion" : "radianceDiv").appendChild(newDiv)
}

async function updateObjectiveStyle(id, status) {
    if (status == false) {
        const item = document.getElementById(id)
        item.classList.toggle("grid-true")
        item.classList.toggle("grid-false")
    } else if (status != false) {
        const item = document.getElementById(id)
        item.classList.toggle("grid-false")
        item.classList.toggle("grid-true")
    }
}

createTable();