// EXAMPLE CODE FOR FUTURE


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
