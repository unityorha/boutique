const zone = document.getElementById("zone-catalogue");

// On utilise la variable "produits" définie dans data.js
produits.forEach(p => {
    zone.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card h-100 shadow-sm text-center">
                <img src="${p.image}" class="card-img-top" alt="${p.nom}">
                <div class="card-body">
                    <h5>${p.nom}</h5>
                    <p class="badge bg-primary">${p.categorie}</p>
                    <p class="fw-bold fs-4">${p.prix}€</p>
                    <a href="produit.html?id=${p.id}" class="btn btn-dark w-100">Détails</a>
                </div>
            </div>
        </div>`;
});