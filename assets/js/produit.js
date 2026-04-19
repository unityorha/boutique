const params = new URLSearchParams(window.location.search);
const idUrl = params.get("id");
const p = produits.find(item => item.id == idUrl);

if (p) {
    document.getElementById("zone-detail").innerHTML = `
        <div class="row">
            <div class="col-md-5"><img src="${p.image}" class="img-fluid border"></div>
            <div class="col-md-7">
                <h2>${p.nom}</h2>
                <p class="text-muted">${p.categorie} | Stock: ${p.stock}</p>
                <p>${p.description}</p>
                <h3 class="text-success">${p.prix}€</h3>
                <div class="d-flex align-items-center mb-3">
                    <input type="number" id="qte" value="1" min="1" max="${p.stock}" class="form-control w-25 me-2">
                    <button onclick="ajouter()" class="btn btn-primary">Ajouter au panier</button>
                </div>
                <a href="index.html" class="btn btn-outline-secondary">Retour</a>
            </div>
        </div>`;
}

function ajouter() {
    let panier = JSON.parse(localStorage.getItem("panier_smayou")) || [];
    let qte = parseInt(document.getElementById("qte").value);
    let existant = panier.find(i => i.id === p.id);
    
    if (existant) existant.qte += qte;
    else panier.push({ id: p.id, qte: qte });
    
    localStorage.setItem("panier_smayou", JSON.stringify(panier));
    alert("Produit ajouté !");
}