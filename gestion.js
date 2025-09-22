  // Données de démonstration
        let invoices = JSON.parse(localStorage.getItem('invoices')) || [
            {
                id: 1,
                number: 'FAC-2023-001',
                clientId: 1,
                date: '2024-06-15',
                dueDate: '2024-07-15',
                status: 'pending',
                items: [
                    { description: 'Consultation stratégique', quantity: 2, price: 150 },
                    { description: 'Développement web', quantity: 10, price: 75 }
                ],
                notes: 'Merci pour votre confiance.'
            },
            {
                id: 2,
                number: 'FAC-2023-002',
                clientId: 2,
                date: '2025-06-20',
                dueDate: '2025-07-20',
                status: 'paid',
                items: [
                    { description: 'Formation React', quantity: 1, price: 500 },
                    { description: 'Support technique', quantity: 5, price: 60 }
                ],
                notes: ''
            },
            {
                id: 3,
                number: 'FAC-2023-003',
                clientId: 3,
                date: '2023-05-10',
                dueDate: '2023-06-10',
                status: 'overdue',
                items: [
                    { description: 'Audit SEO', quantity: 1, price: 800 }
                ],
                notes: 'Relance envoyée le 15/06/2023.'
            }
        ];

        let clients = JSON.parse(localStorage.getItem('clients')) || [
            { id: 1, name: 'Les brasseries cameroun', email: 'contact@brasserieCameroun.com', phone: '+237 677 45 67 89', address: '127  Rue soppo-priso, Douala', invoices: 5 },
            { id: 2, name: 'Societe XYZ', email: 'info@xyz.com', phone: '+237 34 56 78 90', address: '456 Rue de la joie, Akwa', invoices: 3 },
            { id: 3, name: 'Startup Innovation', email: 'startup@gmailinnov.com', phone: '+237 45 67 89 01', address: '789 Rue Innovation, Yaounde', invoices: 2 },
            { id: 4, name: 'Corporation Global', email: 'corporation@global.com', phone: '+237 56 78 90 12', address: '100 Avenue du Monde, Sangmelima', invoices: 7 }
        ];

        let products = JSON.parse(localStorage.getItem('products')) || [
            { id: 1, reference: 'PROD-001', name: 'Consultation stratégique', description: 'Session de consultation d\'une heure', price: 150, stock: 0 },
            { id: 2, reference: 'PROD-002', name: 'Développement web', description: 'Développement frontend et backend', price: 75, stock: 0 },
            { id: 3, reference: 'PROD-003', name: 'Formation React', description: 'Formation de 2 jours sur React.js', price: 500, stock: 10 },
            { id: 4, reference: 'PROD-004', name: 'Support technique', description: 'Heure de support technique', price: 60, stock: 50 },
            { id: 5, reference: 'PROD-005', name: 'Audit SEO', description: 'Audit complet de référencement', price: 800, stock: 5 }
        ];

        let nextInvoiceId = invoices.length > 0 ? Math.max(...invoices.map(i => i.id)) + 1 : 1;
        let nextClientId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
        let nextProductId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        // Éléments DOM
        const menuItems = document.querySelectorAll('.menu-item');
        const tabContents = document.querySelectorAll('.tab-content');
        const pageTitle = document.getElementById('page-title');

        // Modals
        const invoiceModal = document.getElementById('invoice-modal');
        const clientModal = document.getElementById('client-modal');
        const productModal = document.getElementById('product-modal');
        const invoicePreviewModal = document.getElementById('invoice-preview-modal');

        // Boutons d'ouverture de modals
        const addInvoiceBtn = document.getElementById('add-invoice-btn');
        const addInvoiceBtn2 = document.getElementById('add-invoice-btn-2');
        const addClientBtn = document.getElementById('add-client-btn');
        const addProductBtn = document.getElementById('add-product-btn');

        // Boutons de fermeture de modals
        const closeButtons = document.querySelectorAll('.close');
        const cancelInvoiceBtn = document.getElementById('cancel-invoice-btn');
        const cancelClientBtn = document.getElementById('cancel-client-btn');
        const cancelProductBtn = document.getElementById('cancel-product-btn');
        const closePreviewBtn = document.getElementById('close-preview-btn');

        // Boutons de sauvegarde
        const saveInvoiceBtn = document.getElementById('save-invoice-btn');
        const saveClientBtn = document.getElementById('save-client-btn');
        const saveProductBtn = document.getElementById('save-product-btn');

        // Formulaires
        const invoiceForm = document.getElementById('invoice-form');
        const clientForm = document.getElementById('client-form');
        const productForm = document.getElementById('product-form');

        // Éléments de facturation
        const clientSelect = document.getElementById('client-select');
        const addItemBtn = document.getElementById('add-item-btn');
        const invoiceItemsContainer = document.getElementById('invoice-items');

        // Initialisation
        document.addEventListener('DOMContentLoaded', function() {
            // Charger les données
            loadInvoices();
            loadClients();
            loadProducts();
            
            // Remplir le sélecteur de clients
            populateClientSelect();
            
            // Configurer les écouteurs d'événements
            setupEventListeners();
        });

        function setupEventListeners() {
            // Navigation du menu
            menuItems.forEach(item => {
                item.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    
                    // Mettre à jour le menu actif
                    menuItems.forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Afficher le contenu de l'onglet
                    tabContents.forEach(content => content.classList.remove('active'));
                    document.getElementById(tabId).classList.add('active');
                    
                    // Mettre à jour le titre de la page
                    pageTitle.textContent = this.querySelector('span').textContent;
                });
            });

            // Onglets des factures
            const invoiceTabs = document.querySelectorAll('[data-invoice-tab]');
            invoiceTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    invoiceTabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filtrer les factures selon l'onglet sélectionné
                    const tabType = this.getAttribute('data-invoice-tab');
                    filterInvoices(tabType);
                });
            });

            // Ouverture des modals
            addInvoiceBtn.addEventListener('click', () => openInvoiceModal());
            addInvoiceBtn2.addEventListener('click', () => openInvoiceModal());
            addClientBtn.addEventListener('click', () => openClientModal());
            addProductBtn.addEventListener('click', () => openProductModal());

            // Fermeture des modals
            closeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const modal = this.closest('.modal');
                    modal.style.display = 'none';
                });
            });

            cancelInvoiceBtn.addEventListener('click', () => invoiceModal.style.display = 'none');
            cancelClientBtn.addEventListener('click', () => clientModal.style.display = 'none');
            cancelProductBtn.addEventListener('click', () => productModal.style.display = 'none');
            closePreviewBtn.addEventListener('click', () => invoicePreviewModal.style.display = 'none');

            // Sauvegarde des données
            saveInvoiceBtn.addEventListener('click', saveInvoice);
            saveClientBtn.addEventListener('click', saveClient);
            saveProductBtn.addEventListener('click', saveProduct);

            // Ajout d'articles à la facture
            addItemBtn.addEventListener('click', addInvoiceItem);

            // Impression de facture
            document.getElementById('print-invoice-btn').addEventListener('click', function() {
                window.print();
            });

            // Fermeture des modals en cliquant à l'extérieur
            window.addEventListener('click', function(event) {
                if (event.target.classList.contains('modal')) {
                    event.target.style.display = 'none';
                }
            });
        }

        function loadInvoices() {
            const invoicesTableBody = document.getElementById('invoices-table-body');
            const allInvoicesTableBody = document.getElementById('all-invoices-table-body');
            
            invoicesTableBody.innerHTML = '';
            allInvoicesTableBody.innerHTML = '';
            
            invoices.forEach(invoice => {
                const client = clients.find(c => c.id === invoice.clientId);
                const total = calculateInvoiceTotal(invoice);
                const statusText = getStatusText(invoice.status);
                const statusClass = invoice.status;
                
                const row = `
                    <tr>
                        <td>${invoice.number}</td>
                        <td>${client ? client.name : 'Client inconnu'}</td>
                        <td>${formatDate(invoice.date)}</td>
                        <td>${formatDate(invoice.dueDate)}</td>
                        <td>${total.toFixed(2)} €</td>
                        <td><span class="status ${statusClass}">${statusText}</span></td>
                        <td class="action-buttons">
                            <button class="btn btn-outline btn-sm view-invoice" data-id="${invoice.id}">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-outline btn-sm edit-invoice" data-id="${invoice.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-outline btn-sm delete-invoice" data-id="${invoice.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
                
                invoicesTableBody.innerHTML += row;
                allInvoicesTableBody.innerHTML += row;
            });
            
            // Ajouter les écouteurs d'événements pour les boutons d'action
            document.querySelectorAll('.view-invoice').forEach(button => {
                button.addEventListener('click', function() {
                    const invoiceId = parseInt(this.getAttribute('data-id'));
                    previewInvoice(invoiceId);
                });
            });
            
            document.querySelectorAll('.edit-invoice').forEach(button => {
                button.addEventListener('click', function() {
                    const invoiceId = parseInt(this.getAttribute('data-id'));
                    editInvoice(invoiceId);
                });
            });
            
            document.querySelectorAll('.delete-invoice').forEach(button => {
                button.addEventListener('click', function() {
                    const invoiceId = parseInt(this.getAttribute('data-id'));
                    deleteInvoice(invoiceId);
                });
            });
        }

        function loadClients() {
            const clientsTableBody = document.getElementById('clients-table-body');
            clientsTableBody.innerHTML = '';
            
            clients.forEach(client => {
                const row = `
                    <tr>
                        <td>${client.name}</td>
                        <td>${client.email}</td>
                        <td>${client.phone}</td>
                        <td>${client.address}</td>
                        <td>${client.invoices || 0}</td>
                        <td class="action-buttons">
                            <button class="btn btn-outline btn-sm edit-client" data-id="${client.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-outline btn-sm delete-client" data-id="${client.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
                
                clientsTableBody.innerHTML += row;
            });
            
            // Ajouter les écouteurs d'événements pour les boutons d'action
            document.querySelectorAll('.edit-client').forEach(button => {
                button.addEventListener('click', function() {
                    const clientId = parseInt(this.getAttribute('data-id'));
                    editClient(clientId);
                });
            });
            
            document.querySelectorAll('.delete-client').forEach(button => {
                button.addEventListener('click', function() {
                    const clientId = parseInt(this.getAttribute('data-id'));
                    deleteClient(clientId);
                });
            });
        }

        function loadProducts() {
            const productsTableBody = document.getElementById('products-table-body');
            productsTableBody.innerHTML = '';
            
            products.forEach(product => {
                const row = `
                    <tr>
                        <td>${product.reference}</td>
                        <td>${product.name}</td>
                        <td>${product.description}</td>
                        <td>${product.price.toFixed(2)} €</td>
                        <td>${product.stock}</td>
                        <td class="action-buttons">
                            <button class="btn btn-outline btn-sm edit-product" data-id="${product.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-outline btn-sm delete-product" data-id="${product.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
                
                productsTableBody.innerHTML += row;
            });
            
            // Ajouter les écouteurs d'événements pour les boutons d'action
            document.querySelectorAll('.edit-product').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = parseInt(this.getAttribute('data-id'));
                    editProduct(productId);
                });
            });
            
            document.querySelectorAll('.delete-product').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = parseInt(this.getAttribute('data-id'));
                    deleteProduct(productId);
                });
            });
        }

        function populateClientSelect() {
            clientSelect.innerHTML = '<option value="">Sélectionner un client</option>';
            
            clients.forEach(client => {
                const option = document.createElement('option');
                option.value = client.id;
                option.textContent = client.name;
                clientSelect.appendChild(option);
            });
        }

        function openInvoiceModal() {
            document.getElementById('invoice-modal-title').textContent = 'Nouvelle facture';
            invoiceForm.reset();
            invoiceItemsContainer.innerHTML = '';
            addInvoiceItem(); // Ajouter un article par défaut
            
            // Définir la date d'aujourd'hui comme date de facturation
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('invoice-date').value = today;
            
            // Définir la date d'échéance à 30 jours
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 30);
            document.getElementById('due-date').value = dueDate.toISOString().split('T')[0];
            
            invoiceModal.style.display = 'flex';
        }

        function openClientModal() {
            document.getElementById('client-modal-title').textContent = 'Nouveau client';
            clientForm.reset();
            clientModal.style.display = 'flex';
        }

        function openProductModal() {
            document.getElementById('product-modal-title').textContent = 'Nouveau produit';
            productForm.reset();
            productModal.style.display = 'flex';
        }

        function addInvoiceItem() {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'invoice-item form-row';
            itemDiv.innerHTML = `
                <div class="form-group" style="flex: 2;">
                    <label>Description</label>
                    <input type="text" class="form-control item-description" placeholder="Description de l'article" required>
                </div>
                <div class="form-group">
                    <label>Quantité</label>
                    <input type="number" class="form-control item-quantity" min="1" value="1" required>
                </div>
                <div class="form-group">
                    <label>Prix unitaire (€)</label>
                    <input type="number" class="form-control item-price" min="0" step="0.01" required>
                </div>
                <div class="form-group" style="flex: 0.5; align-self: flex-end;">
                    <button type="button" class="btn btn-danger btn-sm remove-item" style="margin-top: 24px;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            invoiceItemsContainer.appendChild(itemDiv);
            
            // Ajouter un écouteur d'événement pour le bouton de suppression
            itemDiv.querySelector('.remove-item').addEventListener('click', function() {
                if (invoiceItemsContainer.children.length > 1) {
                    itemDiv.remove();
                } else {
                    alert('Une facture doit avoir au moins un article.');
                }
            });
        }

        function saveInvoice() {
            // Validation du formulaire
            if (!invoiceForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const clientId = parseInt(clientSelect.value);
            const date = document.getElementById('invoice-date').value;
            const dueDate = document.getElementById('due-date').value;
            const status = document.getElementById('invoice-status').value;
            const notes = document.getElementById('notes').value;
            
            // Récupérer les articles
            const items = [];
            const itemElements = invoiceItemsContainer.querySelectorAll('.invoice-item');
            
            itemElements.forEach(itemElement => {
                const description = itemElement.querySelector('.item-description').value;
                const quantity = parseInt(itemElement.querySelector('.item-quantity').value);
                const price = parseFloat(itemElement.querySelector('.item-price').value);
                
                items.push({ description, quantity, price });
            });
            
            // Créer un nouvel ID de facture
            const invoiceId = nextInvoiceId++;
            
            // Générer un numéro de facture
            const invoiceNumber = `FAC-${new Date().getFullYear()}-${invoiceId.toString().padStart(3, '0')}`;
            
            // Créer l'objet facture
            const invoice = {
                id: invoiceId,
                number: invoiceNumber,
                clientId,
                date,
                dueDate,
                status,
                items,
                notes
            };
            
            // Ajouter la facture à la liste
            invoices.push(invoice);
            
            // Sauvegarder dans le localStorage
            localStorage.setItem('invoices', JSON.stringify(invoices));
            
            // Recharger l'affichage des factures
            loadInvoices();
            
            // Fermer le modal
            invoiceModal.style.display = 'none';
            
            // Afficher un message de confirmation
            alert('Facture enregistrée avec succès!');
        }

        function saveClient() {
            // Validation du formulaire
            if (!clientForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const name = document.getElementById('client-name').value;
            const email = document.getElementById('client-email').value;
            const phone = document.getElementById('client-phone').value;
            const company = document.getElementById('client-company').value;
            const address = document.getElementById('client-address').value;
            const city = document.getElementById('client-city').value;
            const postalCode = document.getElementById('client-postal-code').value;
            const country = document.getElementById('client-country').value;
            
            // Créer un nouvel ID de client
            const clientId = nextClientId++;
            
            // Créer l'objet client
            const client = {
                id: clientId,
                name,
                email,
                phone,
                company,
                address: `${address}, ${postalCode} ${city}, ${country}`,
                invoices: 0
            };
            
            // Ajouter le client à la liste
            clients.push(client);
            
            // Sauvegarder dans le localStorage
            localStorage.setItem('clients', JSON.stringify(clients));
            
            // Recharger l'affichage des clients
            loadClients();
            
            // Mettre à jour le sélecteur de clients
            populateClientSelect();
            
            // Fermer le modal
            clientModal.style.display = 'none';
            
            // Afficher un message de confirmation
            alert('Client enregistré avec succès!');
        }

        function saveProduct() {
            // Validation du formulaire
            if (!productForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const reference = document.getElementById('product-reference').value;
            const name = document.getElementById('product-name').value;
            const description = document.getElementById('product-description').value;
            const price = parseFloat(document.getElementById('product-price').value);
            const stock = parseInt(document.getElementById('product-stock').value);
            
            // Créer un nouvel ID de produit
            const productId = nextProductId++;
            
            // Créer l'objet produit
            const product = {
                id: productId,
                reference,
                name,
                description,
                price,
                stock
            };
            
            // Ajouter le produit à la liste
            products.push(product);
            
            // Sauvegarder dans le localStorage
            localStorage.setItem('products', JSON.stringify(products));
            
            // Recharger l'affichage des produits
            loadProducts();
            
            // Fermer le modal
            productModal.style.display = 'none';
            
            // Afficher un message de confirmation
            alert('Produit enregistré avec succès!');
        }

        function previewInvoice(invoiceId) {
            const invoice = invoices.find(i => i.id === invoiceId);
            if (!invoice) return;
            
            const client = clients.find(c => c.id === invoice.clientId);
            const total = calculateInvoiceTotal(invoice);
            const subtotal = calculateInvoiceSubtotal(invoice);
            const tax = total - subtotal;
            
            // Mettre à jour l'aperçu
            document.getElementById('preview-invoice-number').textContent = invoice.number;
            document.getElementById('preview-invoice-date').textContent = formatDate(invoice.date);
            document.getElementById('preview-due-date').textContent = formatDate(invoice.dueDate);
            document.getElementById('preview-status').textContent = getStatusText(invoice.status);
            document.getElementById('preview-client-details').textContent = client ? `${client.name}\n${client.address}` : 'Client inconnu';
            
            // Mettre à jour les articles
            const itemsBody = document.getElementById('preview-items-body');
            itemsBody.innerHTML = '';
            
            invoice.items.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.description}</td>
                    <td>${item.quantity}</td>
                    <td>${item.price.toFixed(2)} €</td>
                    <td>${(item.quantity * item.price).toFixed(2)} €</td>
                `;
                itemsBody.appendChild(row);
            });
            
            // Mettre à jour les totaux
            document.getElementById('preview-subtotal').textContent = subtotal.toFixed(2) + ' €';
            document.getElementById('preview-tax').textContent = tax.toFixed(2) + ' €';
            document.getElementById('preview-total').textContent = total.toFixed(2) + ' €';
            
            // Mettre à jour les notes
            document.getElementById('preview-notes').textContent = invoice.notes ? `Notes: ${invoice.notes}` : 'Notes: Aucune note.';
            
            // Afficher le modal
            invoicePreviewModal.style.display = 'flex';
        }

        function editInvoice(invoiceId) {
            const invoice = invoices.find(i => i.id === invoiceId);
            if (!invoice) return;
            
            document.getElementById('invoice-modal-title').textContent = 'Modifier la facture';
            
            // Remplir le formulaire avec les données de la facture
            clientSelect.value = invoice.clientId;
            document.getElementById('invoice-date').value = invoice.date;
            document.getElementById('due-date').value = invoice.dueDate;
            document.getElementById('invoice-status').value = invoice.status;
            document.getElementById('notes').value = invoice.notes;
            
            // Vider les articles existants
            invoiceItemsContainer.innerHTML = '';
            
            // Ajouter les articles de la facture
            invoice.items.forEach(item => {
                addInvoiceItem();
                const lastItem = invoiceItemsContainer.lastElementChild;
                lastItem.querySelector('.item-description').value = item.description;
                lastItem.querySelector('.item-quantity').value = item.quantity;
                lastItem.querySelector('.item-price').value = item.price;
            });
            
            // Afficher le modal
            invoiceModal.style.display = 'flex';
            
            // Modifier le comportement du bouton de sauvegarde pour mettre à jour au lieu de créer
            saveInvoiceBtn.onclick = function() {
                updateInvoice(invoiceId);
            };
        }

        function updateInvoice(invoiceId) {
            // Validation du formulaire
            if (!invoiceForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const clientId = parseInt(clientSelect.value);
            const date = document.getElementById('invoice-date').value;
            const dueDate = document.getElementById('due-date').value;
            const status = document.getElementById('invoice-status').value;
            const notes = document.getElementById('notes').value;
            
            // Récupérer les articles
            const items = [];
            const itemElements = invoiceItemsContainer.querySelectorAll('.invoice-item');
            
            itemElements.forEach(itemElement => {
                const description = itemElement.querySelector('.item-description').value;
                const quantity = parseInt(itemElement.querySelector('.item-quantity').value);
                const price = parseFloat(itemElement.querySelector('.item-price').value);
                
                items.push({ description, quantity, price });
            });
            
            // Trouver l'index de la facture
            const invoiceIndex = invoices.findIndex(i => i.id === invoiceId);
            
            if (invoiceIndex !== -1) {
                // Mettre à jour la facture
                invoices[invoiceIndex] = {
                    ...invoices[invoiceIndex],
                    clientId,
                    date,
                    dueDate,
                    status,
                    items,
                    notes
                };
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('invoices', JSON.stringify(invoices));
                
                // Recharger l'affichage des factures
                loadInvoices();
                
                // Fermer le modal
                invoiceModal.style.display = 'none';
                
                // Restaurer le comportement normal du bouton de sauvegarde
                saveInvoiceBtn.onclick = saveInvoice;
                
                // Afficher un message de confirmation
                alert('Facture mise à jour avec succès!');
            }
        }

        function deleteInvoice(invoiceId) {
            if (confirm('Êtes-vous sûr de vouloir supprimer cette facture ?')) {
                // Filtrer la facture à supprimer
                invoices = invoices.filter(i => i.id !== invoiceId);
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('invoices', JSON.stringify(invoices));
                
                // Recharger l'affichage des factures
                loadInvoices();
                
                // Afficher un message de confirmation
                alert('Facture supprimée avec succès!');
            }
        }

        function editClient(clientId) {
            const client = clients.find(c => c.id === clientId);
            if (!client) return;
            
            document.getElementById('client-modal-title').textContent = 'Modifier le client';
            
            // Remplir le formulaire avec les données du client
            document.getElementById('client-name').value = client.name;
            document.getElementById('client-email').value = client.email;
            document.getElementById('client-phone').value = client.phone;
            document.getElementById('client-company').value = client.company || '';
            
            // Extraire l'adresse (simplifié)
            const addressParts = client.address.split(', ');
            document.getElementById('client-address').value = addressParts[0] || '';
            
            if (addressParts.length > 1) {
                const cityParts = addressParts[1].split(' ');
                document.getElementById('client-postal-code').value = cityParts[0] || '';
                document.getElementById('client-city').value = cityParts.slice(1).join(' ') || '';
            }
            
            document.getElementById('client-country').value = addressParts[2] || 'France';
            
            // Afficher le modal
            clientModal.style.display = 'flex';
            
            // Modifier le comportement du bouton de sauvegarde pour mettre à jour au lieu de créer
            saveClientBtn.onclick = function() {
                updateClient(clientId);
            };
        }

        function updateClient(clientId) {
            // Validation du formulaire
            if (!clientForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const name = document.getElementById('client-name').value;
            const email = document.getElementById('client-email').value;
            const phone = document.getElementById('client-phone').value;
            const company = document.getElementById('client-company').value;
            const address = document.getElementById('client-address').value;
            const city = document.getElementById('client-city').value;
            const postalCode = document.getElementById('client-postal-code').value;
            const country = document.getElementById('client-country').value;
            
            // Trouver l'index du client
            const clientIndex = clients.findIndex(c => c.id === clientId);
            
            if (clientIndex !== -1) {
                // Mettre à jour le client
                clients[clientIndex] = {
                    ...clients[clientIndex],
                    name,
                    email,
                    phone,
                    company,
                    address: `${address}, ${postalCode} ${city}, ${country}`
                };
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('clients', JSON.stringify(clients));
                
                // Recharger l'affichage des clients
                loadClients();
                
                // Mettre à jour le sélecteur de clients
                populateClientSelect();
                
                // Fermer le modal
                clientModal.style.display = 'none';
                
                // Restaurer le comportement normal du bouton de sauvegarde
                saveClientBtn.onclick = saveClient;
                
                // Afficher un message de confirmation
                alert('Client mis à jour avec succès!');
            }
        }

        function deleteClient(clientId) {
            // Vérifier si le client a des factures
            const clientInvoices = invoices.filter(i => i.clientId === clientId);
            
            if (clientInvoices.length > 0) {
                alert('Impossible de supprimer ce client car il a des factures associées.');
                return;
            }
            
            if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
                // Filtrer le client à supprimer
                clients = clients.filter(c => c.id !== clientId);
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('clients', JSON.stringify(clients));
                
                // Recharger l'affichage des clients
                loadClients();
                
                // Mettre à jour le sélecteur de clients
                populateClientSelect();
                
                // Afficher un message de confirmation
                alert('Client supprimé avec succès!');
            }
        }

        function editProduct(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            document.getElementById('product-modal-title').textContent = 'Modifier le produit';
            
            // Remplir le formulaire avec les données du produit
            document.getElementById('product-reference').value = product.reference;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-description').value = product.description;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-stock').value = product.stock;
            
            // Afficher le modal
            productModal.style.display = 'flex';
            
            // Modifier le comportement du bouton de sauvegarde pour mettre à jour au lieu de créer
            saveProductBtn.onclick = function() {
                updateProduct(productId);
            };
        }

        function updateProduct(productId) {
            // Validation du formulaire
            if (!productForm.checkValidity()) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Récupérer les données du formulaire
            const reference = document.getElementById('product-reference').value;
            const name = document.getElementById('product-name').value;
            const description = document.getElementById('product-description').value;
            const price = parseFloat(document.getElementById('product-price').value);
            const stock = parseInt(document.getElementById('product-stock').value);
            
            // Trouver l'index du produit
            const productIndex = products.findIndex(p => p.id === productId);
            
            if (productIndex !== -1) {
                // Mettre à jour le produit
                products[productIndex] = {
                    ...products[productIndex],
                    reference,
                    name,
                    description,
                    price,
                    stock
                };
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('products', JSON.stringify(products));
                
                // Recharger l'affichage des produits
                loadProducts();
                
                // Fermer le modal
                productModal.style.display = 'none';
                
                // Restaurer le comportement normal du bouton de sauvegarde
                saveProductBtn.onclick = saveProduct;
                
                // Afficher un message de confirmation
                alert('Produit mis à jour avec succès!');
            }
        }

        function deleteProduct(productId) {
            if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
                // Filtrer le produit à supprimer
                products = products.filter(p => p.id !== productId);
                
                // Sauvegarder dans le localStorage
                localStorage.setItem('products', JSON.stringify(products));
                
                // Recharger l'affichage des produits
                loadProducts();
                
                // Afficher un message de confirmation
                alert('Produit supprimé avec succès!');
            }
        }

        function filterInvoices(tabType) {
            const tableBody = document.getElementById('all-invoices-table-body');
            const rows = tableBody.querySelectorAll('tr');
            
            rows.forEach(row => {
                const statusCell = row.querySelector('.status');
                if (!statusCell) return;
                
                const status = statusCell.className.includes('pending') ? 'pending' : 
                              statusCell.className.includes('paid') ? 'paid' : 'overdue';
                
                if (tabType === 'all' || tabType === status) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        }

        function calculateInvoiceTotal(invoice) {
            let subtotal = 0;
            invoice.items.forEach(item => {
                subtotal += item.quantity * item.price;
            });
            
            // Appliquer la TVA (20%)
            const taxRate = 0.20;
            const tax = subtotal * taxRate;
            
            return subtotal + tax;
        }

        function calculateInvoiceSubtotal(invoice) {
            let subtotal = 0;
            invoice.items.forEach(item => {
                subtotal += item.quantity * item.price;
            });
            
            return subtotal;
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('fr-FR');
        }

        function getStatusText(status) {
            switch(status) {
                case 'pending': return 'En attente';
                case 'paid': return 'Payée';
                case 'overdue': return 'En retard';
                default: return 'Inconnu';
            }
        }

        // Fonction pour générer un graphique simple (simulé)
        function generateInvoiceChart() {
            const pending = invoices.filter(i => i.status === 'pending').length;
            const paid = invoices.filter(i => i.status === 'paid').length;
            const overdue = invoices.filter(i => i.status === 'overdue').length;
            
            // Dans une application réelle, on utiliserait une bibliothèque comme Chart.js
            const canvas = document.getElementById('invoice-chart');
            const ctx = canvas.getContext('2d');
            
            // Effacer le canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Dessiner un graphique à barres simple
            const maxCount = Math.max(pending, paid, overdue);
            const barWidth = 80;
            const spacing = 40;
            const startX = 50;
            const chartHeight = 150;
            
            // Barre pour les factures en attente
            const pendingHeight = (pending / maxCount) * chartHeight;
            ctx.fillStyle = '#f8961e';
            ctx.fillRect(startX, canvas.height - pendingHeight - 30, barWidth, pendingHeight);
            ctx.fillText('En attente', startX, canvas.height - 10);
            ctx.fillText(pending.toString(), startX + barWidth/2 - 5, canvas.height - pendingHeight - 35);
            
            // Barre pour les factures payées
            const paidHeight = (paid / maxCount) * chartHeight;
            ctx.fillStyle = '#4cc9f0';
            ctx.fillRect(startX + barWidth + spacing, canvas.height - paidHeight - 30, barWidth, paidHeight);
            ctx.fillText('Payées', startX + barWidth + spacing, canvas.height - 10);
            ctx.fillText(paid.toString(), startX + barWidth + spacing + barWidth/2 - 5, canvas.height - paidHeight - 35);
            
            // Barre pour les factures en retard
            const overdueHeight = (overdue / maxCount) * chartHeight;
            ctx.fillStyle = '#f72585';
            ctx.fillRect(startX + 2*(barWidth + spacing), canvas.height - overdueHeight - 30, barWidth, overdueHeight);
            ctx.fillText('En retard', startX + 2*(barWidth + spacing), canvas.height - 10);
            ctx.fillText(overdue.toString(), startX + 2*(barWidth + spacing) + barWidth/2 - 5, canvas.height - overdueHeight - 35);
        }

        // Générer le graphique lorsque l'onglet Rapports est affiché
        document.querySelector('[data-tab="reports"]').addEventListener('click', generateInvoiceChart);