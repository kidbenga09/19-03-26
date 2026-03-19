const container = document.querySelector(".container");
const btnRegister = document.querySelector(".register__btn");
const btnLogin = document.querySelector(".login__btn");

btnRegister.addEventListener("click", () => {
    container.classList.add("active");
});

btnLogin.addEventListener("click", () => {
    container.classList.remove("active");
});

btnLogin.addEventListener("click", () => {
  container.classList.remove("active");
})

const registerForm = document.querySelector(".form__box.register form");

const inputs = registerForm.querySelectorAll("input");

const nome = inputs[0];
const email = inputs[1];
const senha = inputs[2];
const confirmarSenha = inputs[3];
const idade = inputs[4];
const cpf = inputs[5];

function mostrarErro(input, mensagem) {
  let erro = input.parentElement.querySelector("small");

  if (!erro) {
    erro = document.createElement("small");
    input.parentElement.appendChild(erro);
  }

  erro.innerText = mensagem;
  erro.style.color = "red";
}

function limparErro(input) {
  const erro = input.parentElement.querySelector("small");
  if (erro) erro.remove();
}

function campoVazio(input, nomeCampo) {
  if (input.value.trim() === "") {
    mostrarErro(input, `${nomeCampo} é obrigatório`);
    return true;
  }
  limparErro(input);
  return false;
}

function emailValido(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function senhaValida(senha) {
  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{10,}$/;
  return regex.test(senha);
}

function maiorDeIdade(idade) {
  return Number (idade) >= 18;
}

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let temErro = false;

  if (campoVazio(nome, "Nome")) temErro = true;

  if (campoVazio(email, "Email")) {
    temErro = true;
  } else if (!emailValido(email.value)) {
    mostrarErro(email, "email inválido");
    temErro = true;
  }

  if (campoVazio(senha, "Senha")) {
    temErro = true;
  } else if (!senhaValida(senha.value)) {
    mostrarErro(
      senha,
      "senha deve ter 8 ou mais caracteres, contendo 1 letra maiuscula, 1 numero e 1 especial"
    );
    temErro = true;
  }

  if (campoVazio(confirmarSenha, "Confirmação de senha")) {
    temErro = true;
  } else if (senha.value !== confirmarSenha.value) {
    mostrarErro(confirmarSenha, "as senhas não são iguais");
    temErro = true;
  }

  if (campoVazio(idade, "Idade")) {
    temErro = true;
  } else if (!maiorDeIdade(idade.value)) {
    mostrarErro(idade, "você tem que ser maior de idade");
    temErro = true;
  }

  if (campoVazio(cpf, "CPF")) temErro = true;

  if (!temErro) {
    alert("cadastro realizado com sucesso!");
    registerForm.reset();
  }
})