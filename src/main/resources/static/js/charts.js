// Génération des graphiques avec Chart.js

let charts = {};

// Générer tous les graphiques
function generateCharts(stats) {
    generateCategoryChart(stats.categoryDistribution);
    generatePriceRangeChart(stats.priceRanges);
    generateBrandChart(stats.brandDistribution);
    generatePriceStatsChart(stats);
}

// Graphique distribution par catégorie
function generateCategoryChart(categoryData) {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    const labels = Object.keys(categoryData || {});
    const data = Object.values(categoryData || {});

    if (charts.category) {
        charts.category.destroy();
    }

    charts.category = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: false
                }
            }
        }
    });
}

// Graphique répartition des prix
function generatePriceRangeChart(priceRanges) {
    const ctx = document.getElementById('priceRangeChart');
    if (!ctx) return;

    const labels = Object.keys(priceRanges || {});
    const data = Object.values(priceRanges || {});

    if (charts.priceRange) {
        charts.priceRange.destroy();
    }

    charts.priceRange = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de produits',
                data: data,
                backgroundColor: '#36A2EB',
                borderColor: '#2874A6',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Graphique top marques
function generateBrandChart(brandData) {
    const ctx = document.getElementById('brandChart');
    if (!ctx) return;

    const sorted = Object.entries(brandData || {})
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const labels = sorted.map(item => item[0]);
    const data = sorted.map(item => item[1]);

    if (charts.brand) {
        charts.brand.destroy();
    }

    charts.brand = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de produits',
                data: data,
                backgroundColor: '#9966FF',
                borderColor: '#7952B3',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y', // horizontal
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            scales: {
                x: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}


// Graphique statistiques de prix
function generatePriceStatsChart(stats) {
    const ctx = document.getElementById('priceStatsChart');
    if (!ctx) return;

    if (charts.priceStats) {
        charts.priceStats.destroy();
    }

    charts.priceStats = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Prix Min', 'Prix Moyen', 'Prix Max'],
            datasets: [{
                label: 'Prix (€)',
                data: [
                    stats.minPrice || 0,
                    stats.averagePrice || 0,
                    stats.maxPrice || 0
                ],
                backgroundColor: [
                    '#4BC0C0',
                    '#FFCE56',
                    '#FF6384'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(2) + '€';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}
