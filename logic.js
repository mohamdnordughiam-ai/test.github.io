const knapp = document.getElementById("laggTillKnapp");
const ruta = document.getElementById("inputRuta");
const lista = document.getElementById("minLista");

knapp.addEventListener("click", function() {
    
    const text = ruta.value;

    if (text == "") {
        alert("Du måste skriva något först!");
        return;
    }

    const nyPunkt = document.createElement("li");
    nyPunkt.innerText = text;

    lista.appendChild(nyPunkt);

    ruta.value = "";
});