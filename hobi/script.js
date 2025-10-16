document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('exchange-form');
    const offersList = document.getElementById('offers-list');
    const requestsList = document.getElementById('requests-list');

    // Form gönderimini dinle
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

        const postType = document.getElementById('post-type').value;
        const name = document.getElementById('name').value;
        const skill = document.getElementById('skill').value;

        // Yeni bir liste öğesi oluştur
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <div class="post-info">
                <p><strong>${postType === 'offer' ? 'TEKLİF' : 'TALEP'}:</strong> ${skill}</p>
                <p><strong>Sahibi:</strong> ${name}</p>
            </div>
            <button class="delete-btn">Sil</button>
        `;

        // İlana göre doğru listeye ekle
        if (postType === 'offer') {
            offersList.appendChild(listItem);
        } else {
            requestsList.appendChild(listItem);
        }

        // Formu sıfırla
        form.reset();
    });

    // Silme düğmelerini dinle
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            e.target.closest('li').remove();
        }
    });
});