const form = document.getElementById("form")

form.addEventListener("submit", async (e)=>{
e.preventDefault()

const name = document.getElementById("name").value
const email = document.getElementById("email").value

const res = await fetch("/api/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email})
})

const data = await res.json()

document.getElementById("message").innerText = data.message
})
