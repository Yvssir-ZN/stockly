// Client API REST pour Elasticsearch Demo
const API_BASE_URL = 'http://localhost:8080/api/products';

// Configuration Axios
axios.defaults.baseURL = API_BASE_URL;
axios.defaults.headers.post['Content-Type'] = 'application/json';

// API Client
const API = {
    // Récupérer tous les produits
    getAllProducts: async () => {
        try {
            const response = await axios.get('');
            return response.data;
        } catch (error) {
            console.error('Erreur getAllProducts:', error);
            throw error;
        }
    },

    // Récupérer un produit par ID
    getProductById: async (id) => {
        try {
            const response = await axios.get(`/${id}`);
            return response.data;
        } catch (error) {
            console.error('Erreur getProductById:', error);
            throw error;
        }
    },

    // Créer un produit
    createProduct: async (product) => {
        try {
            const response = await axios.post('', product);
            return response.data;
        } catch (error) {
            console.error('Erreur createProduct:', error);
            throw error;
        }
    },

    // Mettre à jour un produit
    updateProduct: async (id, product) => {
        try {
            const response = await axios.put(`/${id}`, product);
            return response.data;
        } catch (error) {
            console.error('Erreur updateProduct:', error);
            throw error;
        }
    },

    // Supprimer un produit
    deleteProduct: async (id) => {
        try {
            await axios.delete(`/${id}`);
            return true;
        } catch (error) {
            console.error('Erreur deleteProduct:', error);
            throw error;
        }
    },

    // Recherche avancée
    search: async (searchRequest) => {
        try {
            const response = await axios.post('/search', searchRequest);
            return response.data;
        } catch (error) {
            console.error('Erreur search:', error);
            throw error;
        }
    },

    // Obtenir les statistiques
    getStats: async () => {
        try {
            const response = await axios.get('/stats');
            return response.data;
        } catch (error) {
            console.error('Erreur getStats:', error);
            throw error;
        }
    },

    // Charger les données depuis JSON
    loadData: async (filePath) => {
        try {
            const response = await axios.post(`/load?filePath=${filePath}`);
            return response.data;
        } catch (error) {
            console.error('Erreur loadData:', error);
            throw error;
        }
    }
};

// Gestion des erreurs globales
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response) {
            console.error('Erreur API:', error.response.status, error.response.data);
            showError(`Erreur ${error.response.status}: ${error.response.data.message || 'Erreur serveur'}`);
        } else if (error.request) {
            console.error('Pas de réponse du serveur');
            showError('Impossible de contacter le serveur');
        } else {
            console.error('Erreur:', error.message);
            showError('Erreur: ' + error.message);
        }
        return Promise.reject(error);
    }
);

// Afficher une erreur
function showError(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alertDiv, document.body.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Afficher un succès
function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alertDiv, document.body.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
