// Page de recherche avancée

// Effectuer une recherche
async function performSearch() {
    const searchRequest = {
        query: document.getElementById('searchQuery').value || '',
        category: document.getElementById('searchCategory').value || null,
        brand: document.getElementById('searchBrand').value || null,
        minPrice: parseFloat(document.getElementById('minPrice').value) || null,
        maxPrice: parseFloat(document.getElementById('maxPrice').value) || null,
        available: document.getElementById('availableOnly').checked || null,
        from: 0,
        size: 50
    };

    try {
        showSearching();
        const response = await API.search(searchRequest);
        displaySearchResults(response);
    } catch (error) {
        console.error('Erreur recherche:', error);
        displayNoResults();
    }
}

// Afficher "Recherche en cours..."
function showSearching() {
    const container = document.getElementById('searchResults');
    container.innerHTML = `
        <div class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Recherche...</span>
            </div>
            <p class="mt-3">Recherche en cours...</p>
        </div>
    `;
}

// Afficher les résultats de recherche
function displaySearchResults(results) {
    const container = document.getElementById('searchResults');

    if (!results || results.length === 0) {
        container.innerHTML =
            '<div class="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400">Aucun résultat trouvé.</div>';
        return;
    }

    let html = '';
    results.forEach(result => {
        const p = result.product;
        html += `
        <article class="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex flex-col gap-2 text-xs">
            <div class="flex justify-between gap-3">
                <div>
                    <h3 class="text-slate-100 font-semibold text-sm mb-1">
                        ${p.name}
                    </h3>
                    <p class="text-slate-400 text-[11px]">
                        ${p.description}
                    </p>
                </div>
                <div class="text-right">
                    <div class="text-sm font-semibold text-slate-50">
                        ${p.price.toFixed(2)}€
                    </div>
                    <div class="text-[11px] text-slate-400">
                        Score : ${result.score.toFixed(2)}
                    </div>
                </div>
            </div>

            <div class="flex flex-wrap gap-2 mt-1">
                <span class="px-2 py-0.5 rounded-full bg-slate-800 text-slate-200">
                    ${p.category}
                </span>
                <span class="px-2 py-0.5 rounded-full bg-slate-800 text-slate-200">
                    ${p.brand}
                </span>
                ${
            p.isAvailable
                ? '<span class="px-2 py-0.5 rounded-full bg-emerald-600/80 text-white">Disponible</span>'
                : '<span class="px-2 py-0.5 rounded-full bg-rose-600/80 text-white">Rupture</span>'
        }
            </div>
        </article>
        `;
    });

    container.innerHTML = html;
}


// Afficher "Aucun résultat"
function displayNoResults() {
    const container = document.getElementById('searchResults');
    container.innerHTML = `
        <div class="alert alert-warning">
            <h5>Aucun résultat trouvé</h5>
            <p>Essayez de modifier vos critères de recherche.</p>
        </div>
    `;
}

// Écouter la touche Enter sur les champs de recherche
document.querySelectorAll('input, select').forEach(element => {
    element.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});
