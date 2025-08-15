var jwtToken;
var cookies = document.cookie.split(';');

for (let i = 0; i < cookies.length ; i++) {
    if (cookies[i].trim().startsWith('jwt='))
        jwtToken = cookies[i].replace('jwt=', '').trim();
}
async function getOrders(jwtToken) {
    let data = await fetch('/api/orders', {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jwtToken}`
        }
    })
    .then((response) => (response.json()))
    .catch((err) => {console.log(err)});

    console.log({data: data.rows});

    return data.rows
}

window.addEventListener('load', async () => {
    var orders = await getOrders(jwtToken);
    var mainContent = document.getElementById('mainContent');
    var dataDiv = document.createElement('div');
    dataDiv.classList = 'd-flex flex-column justify-content-center align-items-center my-5';

    if (!orders || orders.length == 0) {
        dataDiv.innerHTML = '<div style="font: 21px Open Sans;">You didn\'t order anything yet </div>'
        mainContent.innerHTML = '';
        mainContent.appendChild(dataDiv);
        return
    }

    var p = document.createElement('p');
    p.textContent = 'Your Orders:'

    var shopTable = document.createElement('table')
    shopTable.id = 'shopTable';
    shopTable.classList = 'table table-hover';
    shopTable.style.width = '70%';

    var shopHead = shopTable.createTHead();
    shopHead.classList = 'table-dark';

    var row = shopHead.insertRow(-1);
    row.style.textAlign = 'center';

    ['Medicine ID', 'Medicine', 'Quantity'].forEach(col => {
        insertCell(row, col);
    });
    var shopBody = shopTable.createTBody();


    function insertCell(row, data) {
        let cell = row.insertCell(-1);
        cell.style.textTransform = 'capitalize';
        cell.style.padding = '12px';
        cell.innerHTML = data;
        cell.scope = 'row';
    }

    orders.forEach(order => {
        let row = shopBody.insertRow(-1);
        insertCell(row, order.mid);
        insertCell(row, order.medicine);
        insertCell(row, order.amount);
        row.style.textAlign = 'center';
    });

    dataDiv.appendChild(p);
    dataDiv.appendChild(shopTable);
    mainContent.appendChild(dataDiv);
})


// window.addEventListener('load', async () => {
//     var shops = await getShops(jwtToken);
//     var mainContent = document.getElementById('mainContent');
//     var dataDiv = document.createElement('div');
//     dataDiv.classList = 'd-flex flex-column justify-content-center align-items-center my-5';

//     if (!shops || shops.length == 0) {
//         dataDiv.innerHTML = '<div style="font: 21px Open Sans;">You don\'t have any stores registered yet </div>'
//         mainContent.innerHTML = '';
//         mainContent.appendChild(dataDiv);
//         return
//     }

//     var tableWrapper = document.createElement('div');
    
//     var p = document.createElement('p');
//     p.textContent = 'Your Shops:'

//     var shopTable = document.createElement('table')
//     shopTable.id = 'shopTable';
//     shopTable.classList = 'table table-hover';
//     shopTable.style.width = '70%';

//     var shopHead = shopTable.createTHead();
//     shopHead.classList = 'table-dark';

//     var row = shopHead.insertRow(-1);
//     row.style.textAlign = 'center';

//     ['uid', 'shopname', 'shopowner', 'phoneno', 'address'].forEach(col => {
//         insertCell(row, col);
//     });
//     insertCell(row, 'Edit')
//     insertCell(row, 'Delete')
//     var shopBody = shopTable.createTBody();


//     function insertCell(row, data) {
//         let cell = row.insertCell(-1);
//         cell.style.textTransform = 'capitalize';
//         cell.style.padding = '12px';
//         cell.innerHTML = data;
//         cell.scope = 'row';
//     }

//     shops.forEach(shop => {
//         let row = shopBody.insertRow(-1);
//         insertCell(row, shop.shopid);
//         insertCell(row, shop.shopname);
//         insertCell(row, shop.shopowner);
//         insertCell(row, shop.phoneno);
//         insertCell(row, shop.address);
//         insertCell(row, `<a href="/editshop?shop=${shop.shopid}" class="edit-button"><span><i class="fas fa-edit"></i></span></a>`);
//         insertCell(row, `<a href="" onclick="return deleteShop(${shop.shopid})" id="delete-button">Delete</a>`);
//         row.style.textAlign = 'center';
//     });

//     dataDiv.appendChild(p);
//     dataDiv.appendChild(shopTable);
//     mainContent.appendChild(dataDiv);
// });


// async function deleteShop(id) {
//     let res = confirm("Are you sure you want to delete this shop?");
//     console.log(res)
//     if (!res) {
//         return res;
//     }

//     debugger;

//     var resp = await fetch('/api/shops', {
//         method: 'DELETE',
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${jwtToken}`
//         },
//         body: JSON.stringify({ shopid: id })
//     })
//     .then(response => response.json());

//     if (resp.error) {
//         alert(resp.error);
//     } else if (resp.messsage) {
//         alert(resp.messsage);
//     }
// }

