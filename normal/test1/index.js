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

    const weaponSelect = document.getElementById("weapon_select");
    const skinToggle = document.getElementById("skin_toggle");
    const wrapToggle = document.getElementById("wrap_toggle");
    const weaponImg = document.getElementById("weapon_img");
    const saveBtn = document.getElementById("save_btn");

    const urlParams = new URLSearchParams(window.location.search);
    const loadoutId = urlParams.get('id');

    if (loadoutId) {
        const loadout = await getLoadoutById(loadoutId);
        if (loadout) {
            weaponSelect.value = loadout.weapon;
            skinToggle.checked = loadout.skin;
            wrapToggle.checked = loadout.wrap;
        }
    }

    function updateImage() {
        const w = weaponSelect.value;
        const s = skinToggle.checked;
        const wr = wrapToggle.checked;

        if (w === "Empty") {
            weaponImg.src = "imgD/Empty.png";
            return;
        }

        let imgName = w;
        if (s && wr) {
            imgName += "+Skin+Wrap";
        } else if (s) {
            imgName += "+Skin";
        } else if (wr) {
            imgName += "+Wrap";
        }

        weaponImg.src = `imgD/${imgName}.png`;
    }

    weaponSelect.addEventListener("change", updateImage);
    skinToggle.addEventListener("change", updateImage);
    wrapToggle.addEventListener("change", updateImage);

    saveBtn.addEventListener("click", async () => {
        await addLoadout(weaponSelect.value, skinToggle.checked, wrapToggle.checked);
        alert("Konfigurace uložena!");
    });

    updateImage();
});