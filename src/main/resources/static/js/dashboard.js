// Dashboard JavaScript

let statsData = null;

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', async () => {
    await loadDashboard();
});

// Charger le dashboard
async function loadDashboard() {
    try {
        // showLoading(); // tu peux le laisser ou le commenter pour tester

        statsData = await API.getStats();

        displayStatsCards(statsData);

        // Pour l’instant, on génère seulement le graphique catégories
        generateCategoryChart(statsData.categoryDistribution);

        // hideLoading();
    } catch (error) {
        // hideLoading();
        console.error('Erreur chargement dashboard:', error);
    }

    // Générer les graphiques
    generateCategoryChart(statsData.categoryDistribution);
    generatePriceRangeChart(statsData.priceRanges);
    generateBrandChart(statsData.brandDistribution);
    generatePriceStatsChart(statsData);

}


// Afficher les cartes de statistiques
function displayStatsCards(stats) {
    document.getElementById('totalProducts').textContent = stats.totalProducts || 0;
    document.getElementById('avgPrice').textContent = (stats.averagePrice || 0).toFixed(2) + '€';
    document.getElementById('totalCategories').textContent = 
        Object.keys(stats.categoryDistribution || {}).length;
    document.getElementById('totalBrands').textContent = 
        Object.keys(stats.brandDistribution || {}).length;
}

// Recherche rapide
async function performQuickSearch() {
    const query = document.getElementById('quickSearch').value;
    if (!query) {
        return;
    }

    try {
        const response = await API.search({ query, size: 5 });
        displayQuickSearchResults(response.results);
    } catch (error) {
        console.error('Erreur recherche rapide:', error);
    }
}

// Afficher les résultats de recherche rapide
function displayQuickSearchResults(results) {
    const container = document.getElementById('quickSearchResults');

    if (!results || results.length === 0) {
        container.innerHTML =
            '<div class="bg-slate-900/70 border border-slate-800 rounded-xl px-3 py-2 text-slate-400">Aucun résultat trouvé.</div>';
        return;
    }

    let html = '';
    results.forEach(result => {
        const product = result.product;
        html += `
        <article class="bg-slate-900/70 border border-slate-800 rounded-xl px-3 py-2 flex justify-between gap-3">
            <div class="space-y-1">
                <div class="text-slate-100 text-xs font-semibold">
                    ${product.name}
                </div>
                <div class="text-slate-400 text-[11px] line-clamp-2">
                    ${product.description}
                </div>
                <div class="flex flex-wrap gap-1 text-[11px] mt-1">
                    <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-800 text-slate-200">
                        ${product.category}
                    </span>
                    <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-800 text-slate-200">
                        ${product.brand}
                    </span>
                    ${
            product.isAvailable
                ? '<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-600/80 text-white">Disponible</span>'
                : '<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-600/80 text-white">Rupture</span>'
        }
                </div>
            </div>
            <div class="text-right text-[11px] flex flex-col justify-between">
                <div class="text-sm font-semibold text-slate-50">
                    ${product.price.toFixed(2)}€
                </div>
                <div class="text-slate-400">
                    Score : ${result.score.toFixed(2)}
                </div>
            </div>
        </article>
        `;
    });

    container.innerHTML = html;
}


// Écouter la touche Enter
document.getElementById('quickSearch')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performQuickSearch();
    }
});

// Loading
function showLoading() {
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = '<div class="spinner-border" role="status"></div>';
    document.body.appendChild(overlay);
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.remove();
    }
}
