let PaginaLogar = document.getElementById("containerFilhoLogin")
let PaginaRegistrar = document.getElementById("containerFilhoRegistrar")
let TituloRegistrar = document.getElementById("TituloRegistrar")

function LogarLink() {

    PaginaLogar.style.display = "flex"
    PaginaRegistrar.style.display = "none"

}

function RegistrarLink() {

    PaginaLogar.style.display = "none"
    PaginaRegistrar.style.display = "flex"

}

// Registrar //

function registrar() {

    let TituloRegistrar = document.getElementById("TituloRegistrar")
    let Usuario = document.getElementById("RegistrarUsuario").value
    let RegistrarEmail = document.getElementById("RegistrarEmail").value
    let RegistrarSenha = document.getElementById("RegistrarSenha").value


    if (Usuario === "" || RegistrarEmail === ""  || RegistrarSenha === "") {
        TituloRegistrar.innerHTML = "Prencha todos <br> os campos!"

        setTimeout(() => {
            TituloRegistrar.innerHTML = "Registre-se!"
        }, 3000);
        return
    } else {
        TituloRegistrar.innerHTML = "Registro concluido"
        setTimeout(() => {

            PaginaLogar.style.display = "flex"
            PaginaRegistrar.style.display = "none"
        }, 2000);
    }



    localStorage.setItem("SalvarUsuario", Usuario)
    localStorage.setItem("SalvarRegistrarEmail", RegistrarEmail)
    localStorage.setItem("SalvarRegistrarSenha", RegistrarSenha)

    const USU = localStorage.getItem(SalvarUsuario)
    const SRE = localStorage.getItem(SalvarRegistrarEmail)
    const SRS = localStorage.getItem(SalvarRegistrarSenha)

}

function logar() {

    let TituloLogar = document.getElementById("TituloLogar")
    const EmailSalvo = localStorage.getItem("SalvarRegistrarEmail")
    const SenhaSalva = localStorage.getItem("SalvarRegistrarSenha")

    let Email = document.getElementById("Email").value.trim()
    let Senha = document.getElementById("Senha").value.trim()

    if (Email === "" || Senha === "") {
        TituloLogar.innerHTML = "Preencha os campos"
        setTimeout(() => {
            TituloLogar.innerHTML = "Seja bem vindo!"
        }, 3000);
        return
    }

    if (EmailSalvo === Email && SenhaSalva === Senha) {
        TituloLogar.innerHTML = "Login realizado com sucesso!"
        LogarLink()
    } else {
        TituloLogar.innerHTML = "Email ou Senha incorreta"
    }
}