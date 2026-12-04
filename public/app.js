const productsBody = document.getElementById("productsBody");
const totalProducts = document.getElementById("totalProducts");
const serviceStatus = document.getElementById("serviceStatus");
const message = document.getElementById("message");
const showingText = document.getElementById("showingText");
const searchInput = document.getElementById("searchInput");
const refreshBtn = document.getElementById("refreshBtn");

let allProducts = [];

function formatPrice(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return value ?? "—";
  return new Intl.NumberFormat("es-CO", {
    style: "currency", currency: "COP", maximumFractionDigits: 0
  }).format(number);
}

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message visible ${type}`;
}

function renderProducts(products) {
  productsBody.replaceChildren();

  if (!products.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = "No se encontraron productos.";
    cell.style.textAlign = "center";
    cell.style.padding = "28px";
    row.appendChild(cell);
    productsBody.appendChild(row);
  } else {
    products.forEach((product) => {
      const row = document.createElement("tr");
      const values = [
        product._id,
        product.nombre,
        product.categoria,
        formatPrice(product.precio),
        product.stock,
        product.proveedor
      ];

      values.forEach((value, index) => {
        const cell = document.createElement("td");
        // textContent evita interpretar los datos de MongoDB como HTML.
        cell.textContent = value ?? "—";
        if (index === 3) cell.className = "price";
        if (index === 4) {
          const stock = document.createElement("span");
          stock.className = "stock";
          stock.textContent = value ?? "—";
          cell.replaceChildren(stock);
        }
        row.appendChild(cell);
      });
      productsBody.appendChild(row);
    });
  }

  showingText.textContent = `Mostrando ${products.length} de ${allProducts.length} productos`;
}

function filterProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase("es");
  const filtered = allProducts.filter((product) =>
    [product._id, product.nombre, product.categoria, product.proveedor]
      .some((value) => String(value ?? "").toLocaleLowerCase("es").includes(term))
  );
  renderProducts(filtered);
}

async function loadProducts() {
  refreshBtn.disabled = true;
  refreshBtn.textContent = "Cargando...";
  showMessage("Consultando la colección productos...");

  try {
    const response = await fetch("/api/productos");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detalle || data.error || "Error en la consulta.");
    }

    allProducts = data.productos || [];
    totalProducts.textContent = data.total ?? allProducts.length;
    serviceStatus.textContent = "Conectado";
    document.querySelector(".service-value .status-dot").style.background = "#2d9b69";
    message.className = "message";
    filterProducts();
  } catch (error) {
    allProducts = [];
    totalProducts.textContent = "—";
    serviceStatus.textContent = "Error";
    document.querySelector(".service-value .status-dot").style.background = "#d34e45";
    renderProducts([]);
    showMessage(`No se pudieron cargar los productos. ${error.message}`, "error");
    showingText.textContent = "No hay datos disponibles";
  } finally {
    refreshBtn.disabled = false;
    refreshBtn.innerHTML = '<span aria-hidden="true">↻</span> Actualizar';
  }
}

searchInput.addEventListener("input", filterProducts);
refreshBtn.addEventListener("click", loadProducts);
loadProducts();
