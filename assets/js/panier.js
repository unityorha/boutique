const zone = document.getElementById("corps-panier");

function afficher() {
    let panier = JSON.parse(localStorage.getItem("panier_smayou")) || [];
    let totalFacture = 0;

    if (panier.length === 0) {
        document.getElementById("msg-vide").style.display = "block";
        document.getElementById("table-panier").style.display = "none";
        document.getElementById("section-commande").style.display = "none";
        document.getElementById("total").innerText = "Total : 0€";
        return;
    }

    zone.innerHTML = "";
    panier.forEach((item, index) => {
        let p = produits.find(prod => prod.id === item.id);
        let st = p.prix * item.qte;
        totalFacture += st;
        zone.innerHTML += `
            <tr>
                <td>${p.nom}</td><td>${p.prix}€</td>
                <td><input type="number" value="${item.qte}" min="1" onchange="MAJ(${index}, this.value)" class="form-control w-50"></td>
                <td>${st}€</td>
                <td><button onclick="suppr(${index})" class="btn btn-danger btn-sm">X</button></td>
            </tr>`;
    });
    document.getElementById("total").innerText = "Total : " + totalFacture + "€";
}

window.MAJ = (idx, val) => {
    let p = JSON.parse(localStorage.getItem("panier_smayou"));
    p[idx].qte = parseInt(val);
    localStorage.setItem("panier_smayou", JSON.stringify(p));
    afficher();
};

window.suppr = (idx) => {
    let p = JSON.parse(localStorage.getItem("panier_smayou"));
    p.splice(idx, 1);
    localStorage.setItem("panier_smayou", JSON.stringify(p));
    afficher();
};

document.getElementById("form-com").onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    if (email.includes("@")) {
        alert("Commande n°" + Math.floor(Math.random() * 100000) + " validée !");
        localStorage.removeItem("panier_smayou");
        window.location.href = "index.html";
    }
};
afficher();