const myModal = new bootstrap.Modal("#register-modal");

//CRIAR CONTA
document.getElementById("create-form").addEventListener("submit"), function(e) {
    e.preventDefault();
    
    const email = document.getElementById("email-create-input").value;
    const password = document.getElementById("password-create-input").value;

    if(email.length < 5) {
        alert("Preencha o campo com um email valido.");
        return;
    }

    if(password.length < 4) {
        alert("Preencha a senha com no minimo 4 digitos");
        return;
    }

    myModal.hide();

    alert("Conta criada com sucesso.")
};

