const cookies = document.cookie.split(';')
var jwtToken
for (let i = 0; i < cookies.length; i++) {
    if (cookies[i].trim().startsWith('jwt=')) {
        jwtToken = cookies[i].trim().replace('jwt=', '')
    }
}

const medSearchInput = document.getElementById('medSearchInput');
const medSearchBtn = document.getElementById('medSearchBtn');
const prodSearchInput = document.getElementById('prodSearchInput');
const prodSearchBtn = document.getElementById('prodSearchBtn');

function showElem(id) {
    let element = document.getElementById(id)
    element.classList.replace('d-none', 'd-flex')
}

function hideElem(id) {
    let element = document.getElementById(id)
    element.classList.replace('d-flex', 'd-none')
}

function insertRecordsIntoTable(tableId, records) {
    const table = document.getElementById(tableId);
    var tBody = table.tBodies;
    console.log(tBody.length)
    if (tBody.length != 0) {
        table.tBodies[0].innerHTML = '';
        tBody = table.tBodies[0]
    } else {
        tBody = table.createTBody();
    }
    records.forEach(record => {
        let row = tBody.insertRow(-1);
        row.style.textAlign = 'center';

        let snoCol = row.insertCell(-1);
        snoCol.textContent = record.sno;

        let productCol = row.insertCell(-1);
        productCol.textContent = record.product || record.medicine;
    });
}

document.getElementById('medBtn').addEventListener('click', async () => {
    showElem('medList');
    hideElem('prodList');

    const meds = await searchMedicines('');
    insertRecordsIntoTable('medListTable', meds);
})

document.getElementById('prodBtn').addEventListener('click', async () => {
    showElem('prodList');
    hideElem('medList');

    const products = await searchProducts('');
    insertRecordsIntoTable('prodListTable', products);
})

async function searchMedicines(query) {
    var meds = await fetch(`/api/medicines?query=${query}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwtToken}`
        },
    }).then(response => response.json())

    return meds.medicines
}

async function searchProducts(query) {
    var prods = await fetch(`/api/products?query=${query}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwtToken}`
        },
    }).then(response => response.json())

    return prods.products
}

medSearchBtn.addEventListener('click', async () => {
    const query = medSearchInput.value.trim();
    if (query || query == '') {
        const meds = await searchMedicines(query);
        medSearchInput.value = '';
        insertRecordsIntoTable('medListTable', meds)
    }
});

prodSearchBtn.addEventListener('click', async () => {
    const query = prodSearchInput.value.trim();
    if (query || query == '') {
        const products = await searchProducts(query);
        prodSearchInput.value = ''
        insertRecordsIntoTable('prodListTable', products)
    }
});
