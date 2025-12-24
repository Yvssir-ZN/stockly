// Gestion CRUD des produits

let currentProductId = null;
let productModal = null;

// Initialisation
document.addEventListener('DOMContentLoaded', async () => {
    productModal = new bootstrap.Modal(document.getElementById('productModal'));
    await loadProducts();
});

// Charger tous les produits
async function loadProducts() {
    try {
        const products = await API.getAllProducts();
        displayProducts(products);
    } catch (error) {
        console.error('Erreur chargement produits:', error);
    }
}

// Afficher les produits dans le tableau
function displayProducts(products) {
    const tbody = document.getElementById('productsTable');

    if (!products || products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Aucun produit</td></tr>';
        return;
    }

    let html = '';
    products.forEach(product => {
        html += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td><span class="badge bg-primary">${product.category}</span></td>
                <td>${product.brand}</td>
                <td>${product.price.toFixed(2)}€</td>
                <td>
                    ${product.stock > 0 ? 
                        `<span class="badge bg-success">${product.stock}</span>` : 
                        '<span class="badge bg-danger">0</span>'}
                </td>
                <td>⭐ ${product.rating}/5</td>
                <td>
                    <button class="btn btn-sm btn-info" onclick="viewProduct('${product.id}')">
                        👁️
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="editProduct('${product.id}')">
                        ✏️
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProductConfirm('${product.id}')">
                        🗑️
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Ouvrir modal création
function openCreateModal() {
    currentProductId = null;
    document.getElementById('modalTitle').textContent = 'Nouveau Produit';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
}

// Voir un produit
async function viewProduct(id) {
    try {
        const product = await API.getProductById(id);
        alert(JSON.stringify(product, null, 2));
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// Éditer un produit
async function editProduct(id) {
    try {
        const product = await API.getProductById(id);
        currentProductId = id;

        document.getElementById('modalTitle').textContent = 'Modifier Produit';
        document.getElementById('productId').value = id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productBrand').value = product.brand;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productRating').value = product.rating;
        document.getElementById('productReviews').value = product.reviews;

        productModal.show();
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// Sauvegarder un produit (création ou modification)
async function saveProduct() {
    const product = {
        name: document.getElementById('productName').value,
        brand: document.getElementById('productBrand').value,
        description: document.getElementById('productDescription').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        rating: parseFloat(document.getElementById('productRating').value),
        reviews: parseInt(document.getElementById('productReviews').value),
        isAvailable: parseInt(document.getElementById('productStock').value) > 0
    };

    try {
        if (currentProductId) {
            // Modification
            await API.updateProduct(currentProductId, product);
            showSuccess('Produit modifié avec succès!');
        } else {
            // Création
            await API.createProduct(product);
            showSuccess('Produit créé avec succès!');
        }

        productModal.hide();
        await loadProducts();
    } catch (error) {
        console.error('Erreur sauvegarde:', error);
        showError('Erreur lors de la sauvegarde');
    }
}

// Confirmer suppression
function deleteProductConfirm(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        deleteProductAction(id);
    }
}

// Supprimer un produit
async function deleteProductAction(id) {
    try {
        await API.deleteProduct(id);
        showSuccess('Produit supprimé avec succès!');
        await loadProducts();
    } catch (error) {
        console.error('Erreur suppression:', error);
        showError('Erreur lors de la suppression');
    }
}
