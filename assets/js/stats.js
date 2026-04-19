const zone = document.getElementById("zone-stats");
const select = document.getElementById("filtre");

// Générer les catégories dynamiquement
let cats = [...new Set(produits.map(p => p.categorie))];
cats.forEach(c => select.innerHTML += `<option value="${c}">${c}</option>`);

function calculer(f = "Toutes") {
    let liste = (f === "Toutes") ? produits : produits.filter(p => p.categorie === f);
    let prix = liste.map(p => p.prix);
    let stockTotal = liste.reduce((acc, p) => acc + (p.prix * p.stock), 0);

    zone.innerHTML = `
        <div class="col-md-6"><div class="card p-3 shadow-sm">Nombre total : ${liste.length}</div></div>
        <div class="col-md-6"><div class="card p-3 shadow-sm">Prix moyen : ${(prix.reduce((a,b)=>a+b,0)/liste.length).toFixed(2)}€</div></div>
        <div class="col-md-4"><div class="card p-3 shadow-sm bg-danger text-white">Prix max : ${Math.max(...prix)}€</div></div>
        <div class="col-md-4"><div class="card p-3 shadow-sm bg-success text-white">Prix min : ${Math.min(...prix)}€</div></div>
        <div class="col-md-4"><div class="card p-3 shadow-sm border-primary">Valeur Stock : ${stockTotal}€</div></div>`;
}

select.onchange = (e) => calculer(e.target.value);
calculer();