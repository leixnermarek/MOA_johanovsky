 try {
    //inicializace
    await initDB();
        
    catch(error) {
        console.log("Chyba pri inicializaci DB: ", error);
    }
}

async function reset() {
    //ulozime do localStorage
    localStorage.setItem("", );

    location.reload();
}