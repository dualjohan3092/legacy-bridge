const API_URL = "http://localhost:3001";

const tbody = document.getElementById("transactionsBody");
const categorySelect = document.getElementById("categoryFilter");

// Cargar transacciones
async function loadTransactions(category = "all") {
  const url =
    category === "all"
      ? `${API_URL}/transactions`
      : `${API_URL}/transactions?category=${encodeURIComponent(category)}`;

  const res = await fetch(url);
  const data = await res.json();

  tbody.innerHTML = "";

  data.forEach(tx => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${new Date(tx.transaction_date).toLocaleDateString()}</td>
      <td>${tx.merchant}</td>
      <td>${tx.description}</td>
      <td>${tx.amount}</td>
      <td>${tx.currency}</td>
      <td>${tx.category}</td>
    `;
    tbody.appendChild(tr);
  });
}
// Cargar categorías únicas
async function loadCategories() {
  const res = await fetch(`${API_URL}/transactions`);
  const data = await res.json();

  const categories = [...new Set(data.map(tx => tx.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

// Evento del filtro
categorySelect.addEventListener("change", () => {
  loadTransactions(categorySelect.value);
});

// Inicializar
loadCategories();
loadTransactions();
