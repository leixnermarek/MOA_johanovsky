if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
        .then(registration => {
            console.log("SW registred with scope: ", registration.scope);
        })
        .catch(error => {
            console.log("SW registration failed: ", error);
        });
    });
}
document.addEventListener("DOMContentLoaded", async () => {
    await initDB();
    renderFavorites();
});
async function renderFavorites() {
    const list = document.getElementById("favorites_list");
    list.innerHTML = "";
    const loadouts = await getLoadouts();

    loadouts.forEach(loadout => {
        const row = document.createElement("div");
        row.className = "favorite-item";

        let displayName = loadout.weapon;
        if (loadout.skin) displayName += "+Skin";
        if (loadout.wrap) displayName += "+Wrap";

        const btnLoad = document.createElement("button");
        btnLoad.innerText = displayName;
        btnLoad.className = "load-btn";
        btnLoad.onclick = () => {
            window.location.href = `index.html?id=${loadout.id}`;
        };

        const btnDelete = document.createElement("button");
        btnDelete.innerText = "Smazat";
        btnDelete.className = "delete-btn";
        btnDelete.onclick = async () => {
            await deleteLoadout(loadout.id);
            renderFavorites(); 
        };

        row.appendChild(btnLoad);
        row.appendChild(btnDelete);
        list.appendChild(row);
    });
}