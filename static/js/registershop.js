const shopForm = document.getElementById('shopForm')

shopForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    shopForm.action = '';

    const shopowner = document.getElementById('shopOwnerName').value;
    const shopname = document.getElementById('shopName').value;
    const address = document.getElementById('address').value;
    const phone = document.getElementById('phoneNo').value;

    const result = await fetch('/api/shops', {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            shopowner,
            shopname,
            address,
            phone
        })
    }).then(response => response.json());

    alert(result.message);
})