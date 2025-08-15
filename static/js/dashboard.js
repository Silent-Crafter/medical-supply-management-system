var jwtToken;
async function getShops(token) {
    var resp = await fetch('/api/shops' , {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    .then(response => response.json());

    return resp.shops
}

window.addEventListener('load', async () => {
    var cookies = document.cookie.split(';');

    for (let i = 0; i < cookies.length ; i++) {
        if (cookies[i].trim().startsWith('jwt='))
            jwtToken = cookies[i].replace('jwt=', '').trim();
    }

    var shops = await getShops(jwtToken);
    var mainContent = document.getElementById('mainContent');
    var dataDiv = document.createElement('div');
    dataDiv.classList = 'd-flex flex-column justify-content-center align-items-center my-5';

    if (!shops || shops.length == 0) {
        dataDiv.innerHTML = '<div style="font: 21px Open Sans;">You don\'t have any stores registered yet </div>'
        mainContent.innerHTML = '';
        mainContent.appendChild(dataDiv);
        return
    }

    var tableWrapper = document.createElement('div');
    
    var p = document.createElement('p');
    p.textContent = 'Your Shops:'

    var shopTable = document.createElement('table')
    shopTable.id = 'shopTable';
    shopTable.classList = 'table table-hover';
    shopTable.style.width = '70%';

    var shopHead = shopTable.createTHead();
    shopHead.classList = 'table-dark';

    var row = shopHead.insertRow(-1);
    row.style.textAlign = 'center';

    ['uid', 'shopname', 'shopowner', 'phoneno', 'address'].forEach(col => {
        insertCell(row, col);
    });
    insertCell(row, 'Edit')
    insertCell(row, 'Delete')
    var shopBody = shopTable.createTBody();


    function insertCell(row, data) {
        let cell = row.insertCell(-1);
        cell.style.textTransform = 'capitalize';
        cell.style.padding = '12px';
        cell.innerHTML = data;
        cell.scope = 'row';
    }

    shops.forEach(shop => {
        let row = shopBody.insertRow(-1);
        insertCell(row, shop.shopid);
        insertCell(row, shop.shopname);
        insertCell(row, shop.shopowner);
        insertCell(row, shop.phoneno);
        insertCell(row, shop.address);
        insertCell(row, `<a href="/editshop?shop=${shop.shopid}" class="edit-button"><span><i class="fas fa-edit"></i></span></a>`);
        insertCell(row, `<a href="" onclick="return deleteShop(${shop.shopid})" id="delete-button">Delete</a>`);
        row.style.textAlign = 'center';
    });

    dataDiv.appendChild(p);
    dataDiv.appendChild(shopTable);
    mainContent.appendChild(dataDiv);
});


async function deleteShop(id) {
    let res = confirm("Are you sure you want to delete this shop?");
    console.log(res)
    if (!res) {
        return res;
    }

    debugger;

    var resp = await fetch('/api/shops', {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jwtToken}`
        },
        body: JSON.stringify({ shopid: id })
    })
    .then(response => response.json());

    if (resp.error) {
        alert(resp.error);
    } else if (resp.messsage) {
        alert(resp.messsage);
    }
}
