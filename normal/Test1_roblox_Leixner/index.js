if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js")
        .then (registration => {
            console.log("Service Worker registered with scope: ", registration.scope);
        })
        .catch(error => {
            console.log("Service Worker registration failed: ", error);
        });
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    await initDB();

    const vyber = document.getElementById("vyber");
    const skin = document.getElementById("skin");
    const wrap = document.getElementById("wrap");
    const Img = document.getElementById("obrazek");
    const Btn = document.getElementById("play_btn");

    

    function updateImage() {
        const vbr = vyber.value;
        const sk = skin.checked;
        const wr = wrap.checked;

        if (vbr === "Empty") {
            Img.src = "Empty.png";
            return;
        }

        let imgName = vbr;
        if (sk && wr) {
            imgName += "+Skin+Wrap";
        } else if (sk) {
            imgName += "+Skin";
        } else if (wr) {
            imgName += "+Wrap";
        }

        Img.src = `${imgName}.png`;
        
    }
    vyber.addEventListener("change", updateImage);
    skin.addEventListener("change", updateImage);
    wrap.addEventListener("change", updateImage);

    play_btn.addEventListener("click", async () => {
        await addLoadout(vyber.value, skin.checked, wrap.checked);
        alert("Uloženo");
    });

    updateImage();
});
