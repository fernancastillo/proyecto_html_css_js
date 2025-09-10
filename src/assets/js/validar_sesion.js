//Vamos a validar si existe un token
const token = localStorage.getItem("token")

if(!token){
    window.location.href ="../../login.html"
    alert("Debe iniciar sesión")
}else{
    const payload = JSON.parse(token) //Lo transforma a diccionario
    if(Date.now()>payload.exp){
        alert("Tu sesión ha expirado")
        window.location.href ="../../login.html"
    }
}