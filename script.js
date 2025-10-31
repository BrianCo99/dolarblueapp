function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Autenticación básica simulada
  if (user === "admin" && pass === "1234") {
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
    getDolarBlue();
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}

function logout() {
  document.getElementById("app").style.display = "none";
  document.getElementById("login").style.display = "block";
}

function getDolarBlue() {
  fetch("https://api.bluelytics.com.ar/v2/latest")
    .then(response => response.json())
    .then(data => {
      const blue = data.blue;
      document.getElementById("compra").textContent = `$${blue.value_buy}`;
      document.getElementById("venta").textContent = `$${blue.value_sell}`;
      document.getElementById("fecha").textContent = `Última actualización: ${data.last_update}`;
    })
    .catch(error => {
      console.error("Error al obtener datos:", error);
    });
}
