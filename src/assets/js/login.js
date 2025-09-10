const loginForm = document.getElementById("loginForm") //Va al documento y obtiene el elemento llamado loginForm

loginForm.addEventListener("submit", (event)=> {
    event.preventDefault() //Evita la acción por defecto

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    if(email==="admin@gmail.com" && password==="123456789012"){
        //Un payload es la información que almaceno en un Token
        const payload = {
            email,
            rol:"admin",
            exp: Date.now() + (60000*15) //SYSDATE y tiempo de duracion del token (ver bien el tiempo)
        }
        //Ahora crearemos el token con su información (payload)
        const token = btoa(JSON.stringify(payload))//Crea el JSON Web Token y transforma el diccionaro a string
        localStorage.setItem("token",token) //Guarda el token en el local storage, con sessionStorage se guarda en session (se pierde al cerrar el navegador)
        window.location.href = "src/admin/admin.html" //Envía a esa dirección
    }

})