const form = document.getElementById('loginForm')

form.addEventListener('submit', async (e) => {
    e.preventDefault()
    form.action = ' '

    const username = document.getElementById('username').value
    const password = document.getElementById('password').value

    const spinner = document.getElementById('overlay-spinner')

    spinner.style.display = 'flex'

    await fetch('/api/login', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    })
    .then((response => response.json()))
    .then((result) => {
        if (result.error) {
            alert(result.error)
        } else {
            alert(result.message)
            location.reload()
        }
    })
    .catch((err) => {
        alert(err)
        return
    })
    spinner.style.display = 'none'
})
