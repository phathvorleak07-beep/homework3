const $ = (id) => document.getElementById(id);

const productForm = $("productForm");
const table = $("productTableBody");
const badge = $("productCountBadge");
const productName = $("productName");
const productPrice = $("productPrice");
const productStock = $("productStock");
const productCategory = $("productCategory");
const editingId = $("editingProductId");
const formTitle = $("formTitle");
const submitBtn = $("submitBtn");
const clearBtn = $("clearBtn");

let products = [
    { name: "Wireless Mouse", price: 24.99, stock: 20, category: "Electronics" },
    { name: "Mechanical Keyboard", price: 79.5, stock: 15, category: "Electronics" },
    { name: "Cotton T-Shirt", price: 18.0, stock: 32, category: "Clothing" },
    { name: "Denim Jacket", price: 54.0, stock: 12, category: "Clothing" },
    { name: "USB-C Hub", price: 32.5, stock: 25, category: "Accessories" },
    { name: "Leather Wallet", price: 29.0, stock: 18, category: "Accessories" },
    { name: "Smart Watch", price: 129.0, stock: 9, category: "Electronics" },
    { name: "Ceramic Mug", price: 12.5, stock: 40, category: "Home" },
    { name: "Canvas Backpack", price: 45.0, stock: 14, category: "Accessories" },
    { name: "Desk Lamp", price: 36.0, stock: 11, category: "Home" },
];

const getInitials = (name) =>
    name
        .trim()
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const displayProducts = () => {
    if (!products.length) {
        table.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted py-5">
          No products yet. Add one to get started.
        </td>
      </tr>
    `;
    } else {
        table.innerHTML = products
            .map(
                (product, index) => `
          <tr>
            <td class="text-center fw-medium">${index + 1}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <span class="avatar-badge">${getInitials(product.name)}</span>
                <span class="fw-medium text-dark">${product.name}</span>
              </div>
            </td>
            <td class="text-center">$${Number(product.price).toFixed(2)}</td>
            <td class="text-center">${product.stock}</td>
            <td class="text-center">${product.category}</td>
            <td class="text-center text-nowrap">
              <button type="button" class="btn btn-sm btn-outline-primary me-1" onclick="editProduct(${index})">Edit</button>
              <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${index})">Delete</button>
            </td>
          </tr>
        `
            )
            .join("");
    }

    badge.textContent = `${products.length} ${products.length === 1 ? "product" : "products"}`;
};

const saveProduct = () => {
    const name = productName.value.trim();
    const price = productPrice.value;
    const stock = productStock.value;
    const category = productCategory.value;

    if (!name || price === "" || stock === "" || !category) {
        return alert("Please fill all fields!");
    }
    if (Number(price) < 0) {
        return alert("Price must be 0 or greater!");
    }
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
        return alert("Stock must be a whole number 0 or greater!");
    }

    const product = {
        name,
        price: Number(price),
        stock: Number(stock),
        category,
    };

    if (editingId.value === "") {
        products.push(product);
        alert("Product added successfully!");
    } else {
        products[Number(editingId.value)] = product;
        alert("Product updated successfully!");
    }

    clearForm();
    displayProducts();
};

const editProduct = (index) => {
    const product = products[index];
    if (!product) return;

    productName.value = product.name;
    productPrice.value = product.price;
    productStock.value = product.stock;
    productCategory.value = product.category;
    editingId.value = index;

    formTitle.innerText = `Edit Product #${index + 1}`;
    submitBtn.innerText = "Update Product";
};

const deleteProduct = (index) => {
    if (!confirm("Are you sure you want to delete?")) return;

    products.splice(index, 1);
    alert("Product deleted successfully!");
    displayProducts();
    clearForm();
};

const clearForm = () => {
    productForm.reset();
    editingId.value = "";
    formTitle.innerText = "Product Details";
    submitBtn.innerText = "Add Product";
};

productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveProduct();
});

clearBtn.addEventListener("click", clearForm);

displayProducts();