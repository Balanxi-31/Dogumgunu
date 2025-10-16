document.addEventListener('DOMContentLoaded', () => {
    const invoiceForm = document.getElementById('invoice-form');
    const invoiceTableBody = document.querySelector('#invoice-table tbody');
    const totalAmountSpan = document.getElementById('total-amount');

    let totalAmount = 0;

    // Fatura ekleme işlemini dinle
    invoiceForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

        const client = document.getElementById('client').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const date = document.getElementById('date').value;

        if (client && !isNaN(amount) && amount > 0 && date) {
            addInvoice(client, amount, date);
            updateTotal(amount);
            invoiceForm.reset(); // Formu temizle
        } else {
            alert('Lütfen tüm alanları doğru şekilde doldurun.');
        }
    });

    // Fatura satırını ekleyen fonksiyon
    function addInvoice(client, amount, date) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client}</td>
            <td>${amount.toFixed(2)} ₺</td>
            <td>${date}</td>
            <td><button class="delete-btn">Sil</button></td>
        `;

        invoiceTableBody.appendChild(row);
    }

    // Toplam tutarı güncelleyen fonksiyon
    function updateTotal(amount) {
        totalAmount += amount;
        totalAmountSpan.textContent = totalAmount.toFixed(2);
    }

    // Fatura silme işlemini dinle
    invoiceTableBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const row = e.target.closest('tr');
            const amountCell = row.querySelector('td:nth-child(2)');
            const amount = parseFloat(amountCell.textContent.replace(' ₺', ''));

            row.remove();
            updateTotal(-amount); // Toplamdan tutarı çıkar
        }
    });
});