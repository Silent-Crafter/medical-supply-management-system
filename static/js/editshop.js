window.addEventListener('load', async () => {
    var cookies = document.cookie.split(';');
    var jwtToken;

    for (let i = 0; i < cookies.length ; i++) {
        if (cookies[i].trim().startsWith('jwt='))
            jwtToken = cookies[i].replace('jwt=', '').trim();
    }

    var params = window.location.search;
    if (!params || params == '' || !params.trim().startsWith('?shop=')) {
        window.location = '/dashboard';
        return
    }

    var sid = params.trim().replace('?shop=', '');
    
    const data = await fetch(`/api/shops/${sid}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authentication": `Bearer ${jwtToken}`
        }
    }).then(response => response.json())
    .then(data => data.data)
    .catch((err) => {
        console.log(err)
    }) 

    console.log(data)

    if (!data) {
        document.getElementById('errorText').style.display = 'block';
        return
    } else {
        document.getElementById('formDiv').style.display = 'flex';
        for (let key in data) {
            let elem = document.getElementById(key);
            if (!elem)
                continue;
            elem.value = data[key];
        }
    }

    shopForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        shopForm.action = '';

        const shopid = sid;
        const shopowner = document.getElementById('shopowner').value;
        const shopname = document.getElementById('shopname').value;
        const phone = document.getElementById('phoneno').value;
        const address = document.getElementById('address').value;

        const result = await fetch('/api/shops', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                shopid,
                shopowner,
                shopname,
                address,
                phone
            })
        }).then(response => response.json());

        if (result.message) {
            alert(result.message)
            window.location = '/dashboard'
        } else if (result.error) {
            alert(result.error)
        }
    });
});