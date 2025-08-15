const form = document.getElementById('registerForm')

form.addEventListener('submit', async (e) => {
    e.preventDefault()
    form.action = ''

    const username = document.getElementById('username').value
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const cpassword = document.getElementById('cpassword').value

    if (!username || !email || !password || !cpassword) {
        alert("Please fill all the required fields")
        return
    }

    if (password !== cpassword) {
        alert('Passwords don\'t match')
        return
    }

    await fetch('/api/register', {
        method: "POST",
        headers: {
            "Content-Type": 'application/json'
        },
        body: JSON.stringify({
            username, email, password, cpassword
        })
    })
    .then(response => response.json())
    .then((data) => {
        if (data.error) {
            alert(data.error)
        } else {
            alert(data.message)
        }
    })
    .catch(err => alert(err))
})
