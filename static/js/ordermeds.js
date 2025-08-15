const shopForm = document.getElementById('shopForm')
var selector = document.getElementById('medSelect');

window.addEventListener('load', async () => {
    var meds = await fetch('/api/medicines').then(response => response.json());
    
    meds.medicines.forEach(med => {
        let option = document.createElement('option');
        option.value = med.sno;
        option.textContent = med.medicine;
        selector.appendChild(option);
    });
});

selector.addEventListener('change', () => {
    const mid = parseInt(selector.value);
    if (mid === -1) {
        document.getElementById('quantityInput').style.display = 'none';
    } else {
        document.getElementById('quantityInput').style.display = 'block';
    }
});

shopForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    shopForm.action = '';

    const mid = parseInt(selector.value);
    if (!mid) return false
    const quantity = document.getElementById('quantity').value;

    const result = await fetch('/api/orders', {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            quantity,
            mid
        })
    }).then(response => response.json());

    if (result.err) {
        alert(result.err);
    } else {
        alert(result.message);
        window.location = '/vieworders'
    }
})