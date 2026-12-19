
const $ = (id) => document.getElementById(id);
const productForm = $("productForm"),
    table = $("productTableBody"),
    badge = $("productCountBadge"),
    productName = $("productName"),
    productPrice = $("productPrice"),
    productStock = $("productStock"),
    productCategory = $("productCategory"),
    editingId = $("editingProductId"),
    formTitle = $("formTitle"),
    submitBtn = $("submitBtn"),
    clearBtn = $("clearBtn");

let products = [
    { name: "Wireless Mouse", price: 24.99, stock: 20, category: "Electronics" },
    { name: "Mechanical Keyboard", price: 79.5, stock: 15, category: "Electronics" },
    { name: "Cotton T-Shirt", price: 18.0, stock: 32, category: "Clothing" },
    { name: "Denim Jacket", price: 54.0, stock: 12, category: "Clothing" },
    { name: "USB-C Hub", price: 32.5, stock: 25, category: "Accessories" },
    { name: "Leather Wallet", price: 29.0, stock: 18, category: "Accessories" },
    { name: "Smart Watch", price: 129.0, stock: 9, category: "Electronics" },
    { name: "Cotton T-Shirt", price: 18, stock: 32, category: "Clothing" },
    { name: "Ceramic Mug", price: 12.5, stock: 40, category: "Home" },
    { name: "Canvas Backpack", price: 45.0, stock: 14, category: "Accessories" },
    { name: "Desk Lamp", price: 36.0, stock: 11, category: "Home" },
];

let displayProducts = () => {
    let table = document.getElementById("productTableBody");

    table.innerHTML = "";

    if (products.length === 0) {
        table.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted py-5">
          No products yet. Add one to get started.
        </td>
      </tr>
    `;
    } else {
        products.forEach((product, index) => {
            const initials = product.name
                .trim()
                .split(/\s+/)
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

            table.innerHTML += `
        <tr>
          <td class="text-center fw-medium">${index + 1}</td>
          <td>
            <div class="d-flex align-items-center gap-2">
              <span class="avatar-badge">${initials}</span>
              <span class="fw-medium text-dark">${product.name}</span>
            </div>
          </td>
          <td class="text-center">$${Number(product.price).toFixed(2)}</td>
          <td class="text-center">${product.stock}</td>
          <td class="text-center">${product.category}</td>
          <td class="text-center text-nowrap">
            <button type="button" class="btn btn-edit-action me-1" onclick="editProduct(${index})">Edit</button>
            <button type="button" class="btn btn-delete-action" onclick="deleteProduct(${index})">Delete</button>
          </td>
        </tr>
      `;
        });
    }

    const pill = document.getElementById("productCountBadge");
    if (pill) {
        pill.textContent =
            products.length + (products.length === 1 ? " product" : " products");
    }
    const displayProducts = () => {
        table.innerHTML = products.length
            ? products.map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>$${Number(p.price).toFixed(2)}</td><td>${p.stock}</td><td>${p.category}</td><td><div class="row-actions"><button type="button" class="btn btn-edit" onclick="editProduct(${i})">Edit</button><button type="button" class="btn btn-del" onclick="deleteProduct(${i})">Delete</button></div></td></tr>`).join("")
            : `<tr><td colspan="6" class="empty">No products yet. Add one to get started.</td></tr>`;
        badge.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;
    };

    // Add and Update Product
    let saveProduct = () => {
        let name = document.getElementById("productName").value.trim();
        let price = document.getElementById("productPrice").value;
        let stock = document.getElementById("productStock").value;
        let category = document.getElementById("productCategory").value;

        if (name === "" || price === "" || stock === "" || category === "") {
            alert("Please fill all fields!");
        } else if (Number(price) < 0) {
            alert("Price must be 0 or greater!");
        } else if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
            alert("Stock must be a whole number 0 or greater!");
            const saveProduct = () => {
                let name = productName.value.trim();
                let price = productPrice.value;
                let stock = productStock.value;
                let category = productCategory.value;
                if (!name || price === "" || stock === "" || !category) return alert("Please fill all fields!");
                if (Number(price) < 0) return alert("Price must be 0 or greater!");
                if (!Number.isInteger(Number(stock)) || Number(stock) < 0) return alert("Stock must be a whole number 0 or greater!");
                const product = { name, price: Number(price), stock: Number(stock), category };
                if (editingId.value === "") {
                    products.push(product);
                    alert("Product added successfully!");
                } else {
                    let product = {
                        name,
                        price: Number(price),
                        stock: Number(stock),
                        category,
                    };

                    let index = document.getElementById("editingProductId").value;

                    if (index === "") {
                        products.push(product);

                        alert("Product added successfully!");
                    } else {
                        products[index] = product;

                        alert("Product updated successfully!");
                    }

                    clearForm();
                    displayProducts();
                    products[editingId.value] = product;
                    alert("Product updated successfully!");
                }
                clearForm();
                displayProducts();
            };

            // Edit Product
            let editProduct = (index) => {
                let product = products[index];

                document.getElementById("productName").value = product.name;
                document.getElementById("productPrice").value = product.price;
                document.getElementById("productStock").value = product.stock;
                document.getElementById("productCategory").value = product.category;

                document.getElementById("editingProductId").value = index;

                document.getElementById("formTitle").innerText = `Edit Product #${index + 1}`;
                document.getElementById("submitBtn").innerText = "Update Product";
                const editProduct = (i) => {
                    const p = products[i];
                    productName.value = p.name;
                    productPrice.value = p.price;
                    productStock.value = p.stock;
                    productCategory.value = p.category;
                    editingId.value = i;
                    formTitle.innerText = `Edit Product #${i + 1}`;
                    submitBtn.innerText = "Update Product";
                };

                // Delete Product
                let deleteProduct = (index) => {
                    let confirmDelete = confirm("Are you sure you want to delete?");

                    if (confirmDelete) {
                        products.splice(index, 1);

                        alert("Product deleted successfully!");

                        displayProducts();
                        clearForm();
                    }
                    const deleteProduct = (i) => {
                        if (!confirm("Are you sure you want to delete?")) return;
                        products.splice(i, 1);
                        alert("Product deleted successfully!");
                        displayProducts();
                        clearForm();
                    };

                    // Clear Form
                    let clearForm = () => {
                        document.getElementById("productName").value = "";
                        document.getElementById("productPrice").value = "";
                        document.getElementById("productStock").value = "";
                        document.getElementById("productCategory").value = "";

                        document.getElementById("editingProductId").value = "";

                        document.getElementById("formTitle").innerText = "Product Details";
                        document.getElementById("submitBtn").innerText = "Add Product";
                        const clearForm = () => {
                            productForm.reset();
                            editingId.value = "";
                            formTitle.innerText = "Product Details";
                            submitBtn.innerText = "Add Product";
                        };

                        // Form & Button Events
                        document.getElementById("productForm").addEventListener("submit", (event) => {
                            event.preventDefault();
                            saveProduct();
                        });
                        document.getElementById("clearBtn").addEventListener("click", clearForm);

                        // Initial Display
                        productForm.addEventListener("submit", (e) => { e.preventDefault(); saveProduct(); });
                        clearBtn.addEventListener("click", clearForm);
                        displayProducts();