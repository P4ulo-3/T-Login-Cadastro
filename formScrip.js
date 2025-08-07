const formLogin = document.getElementById("form-login-container");
const formCadastro = document.getElementById("form-cadastro-container");
const divCadastro = document.getElementById("form-cadastro-global");
const btnLogin = document.getElementById("login");
const btnCadastroCada = document.getElementById("cadastro");
const imgFundo = document.getElementById("img-bg");

const inputEmailLogin = document.getElementById("email-login");
const inputSenhaLogin = document.getElementById("senha-login");
const limparInput = document.getElementsByClassName("fechar-input");
const btnOlhoOculto = document.getElementById("olhoOculto");
const btnOlhoMostra = document.getElementById("olhoMostra");

const inputSenha = document.getElementById("senha");
const btnOlhoOcultoC = document.getElementById("olhoOcultoC");
const btnOlhoMostraC = document.getElementById("olhoMostraC");

const iconeLimparInput = Array.from(limparInput);

const todosInputs = document.querySelectorAll(".input-icon input");

todosInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value !== "") {
      limparInput[index].style.display = "block";
    } else {
      limparInput[index].style.display = "none";
      
    }
    if (input.type === "password" && input.value !== "") {
      btnOlhoOculto.style.display = "block";
      btnOlhoOcultoC.style.display = "block";
      btnOlhoOculto.addEventListener("click", () => {
        inputSenhaLogin.type = "text";
        btnOlhoOculto.style.display = "none";
        btnOlhoMostra.style.display = "block";
      });
      btnOlhoMostra.addEventListener("click", () => {
        inputSenhaLogin.type = "password";
        btnOlhoMostra.style.display = "none";
        btnOlhoOculto.style.display = "block";
      });
      btnOlhoOcultoC.addEventListener("click", () => {
        inputSenha.type = "text";
        btnOlhoOcultoC.style.display = "none";
        btnOlhoMostraC.style.display = "block";
      });

      btnOlhoMostraC.addEventListener("click", () => {
        inputSenha.type = "password";
        btnOlhoMostraC.style.display = "none";
        btnOlhoOcultoC.style.display = "block";
      });
    }
    if (input.value === "") {
      inputSenhaLogin.type = "password";
      inputSenha.type = "password";
      btnOlhoOcultoC.style.display = "none";
      btnOlhoMostraC.style.display = "none";
      btnOlhoMostra.style.display = "none";
      btnOlhoOculto.style.display = "none";
    }
  });
});

iconeLimparInput.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    todosInputs[index].value = "";
    btn.style.display = "none";
    if (
      todosInputs[index].type === "password" ||
      todosInputs[index].type === "text"
    ) {
      {
        inputSenhaLogin.type = "password";
        inputSenha.type = "password";
        btnOlhoMostra.style.display = "none";
        btnOlhoOculto.style.display = "none";
        btnOlhoMostraC.style.display = "none";
        btnOlhoOcultoC.style.display = "none";
      }
    }
  });
});

formLogin.addEventListener("submit", (event) => {
  event.preventDefault();
});

btnLogin.addEventListener("click", () => {
  imgFundo.classList.remove("escondeCadastro");
  imgFundo.classList.add("activeLogin");

  formLogin.classList.add("escondeCadastro");
  formLogin.classList.remove("escondeLogin");

  formCadastro.classList.add("escondeCadastro");
  formCadastro.classList.remove("escondeLogin");

  form.reset();
  iconeLimparInput.forEach((btn) => {
    btn.style.display = "none";
    btnOlhoOculto.style.display = "none";
    btnOlhoMostra.style.display = "none";
    btnOlhoOcultoC.style.display = "none";
    btnOlhoMostraC.style.display = "none";
  });
});

btnCadastroCada.addEventListener("click", () => {
  imgFundo.classList.add("escondeCadastro");
  imgFundo.classList.remove("activeLogin");

  formCadastro.classList.add("escondeLogin");
  formCadastro.classList.remove("escondeCadastro");

  formLogin.classList.add("escondeLogin");
  formLogin.classList.remove("escondeCadastro");

  formLoginVer.reset();

  iconeLimparInput.forEach((btn) => {
    btn.style.display = "none";
    btnOlhoOculto.style.display = "none";
    btnOlhoMostra.style.display = "none";
    btnOlhoOcultoC.style.display = "none";
    btnOlhoMostraC.style.display = "none";
  });
});
