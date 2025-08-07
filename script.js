const form = document.getElementById("form");
const formLoginVer = document.getElementById("form-login");
const user = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (!nome.trim() || !email.trim() || !senha) {
    return alert("Preencha os campos");
  }

  const newUser = {
    nome: nome,
    email: email,
    senha: senha,
  };

  user.push(newUser);

  console.log(newUser);
  localStorage.setItem("user", JSON.stringify(user));

  iconeLimparInput.forEach((btn) => {
    btn.style.display = "none";
    btnOlhoOculto.style.display = "none";
  });
  alert("Usuário cadastrado com sucesso!");

  form.reset();

});

formLoginVer.addEventListener("submit", (event) => {
  event.preventDefault();

  const usuario = document.getElementById("email-login").value;
  const senha = document.getElementById("senha-login").value;

  if (!usuario.trim() || !senha) {
    return alert("Preencha os campos");
  }

  const objUser = {
    email: usuario,
    senha: senha,
  };

  
  user.push(objUser);

  const storedUser = JSON.parse(localStorage.getItem("user")) || [];
  const verLogin = storedUser.find(
    (e) => e.email === usuario && e.senha === senha
  );
  iconeLimparInput.forEach((btn) => {
    btn.style.display = "none";
    btnOlhoOculto.style.display = "none";
  });

  if (!verLogin) {
    formLoginVer.reset();
    return alert("Usuário ou senha incorretos");
  }

  alert("Login realizado com sucesso!");

  

  formLoginVer.reset();
});
