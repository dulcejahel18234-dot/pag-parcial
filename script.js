
/* CLIC Y CERRAR MENU */
function toggleMenu() {
  document.querySelector('.ada-nav').classList.toggle('active');
}

document.addEventListener('click', function (event) {
  const nav = document.querySelector('.ada-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const links = document.querySelectorAll('.ada-nav a'); 

  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      nav.classList.remove('active');
  }

  links.forEach(link => {
      link.addEventListener('click', () => {
          nav.classList.remove('active');
      });
  });
});

/*API DE ENVIAR CORREO */
emailjs.init({
  publicKey: "AUGo3nGJJpsJqrXBO"
});

function enviarCorreo() {
  const nombre = document.querySelector('input[name="Nombre"]').value;
  const apellido = document.querySelector('input[name="Apellido"]').value;
  const genero = document.querySelector('select[name="genero"]').value;
  const telefono = document.querySelector('input[name="Telefono"]').value;
  const correo = document.querySelector('input[name="Correo"]').value;
  const propuesta = document.querySelector('input[name="Propuesta"]').value;

  if (!nombre || !apellido || !telefono || !correo || !propuesta) {
    alert("Por favor completa todos los campos.");
    return;
  }

  emailjs.send("service_w8wk9wk", "template_kmypc5g", {
      nombre: nombre,
      apellido: apellido,
      genero: genero,
      telefono: telefono,
      correo: correo,
      propuesta: propuesta
  })
  .then(function(response) {
    alert("¡Mensaje enviado correctamente a " + correo + "!");
    document.getElementById("contactForm").reset();
  }, function(error) {
    alert("Ocurrió un error al enviar: " + JSON.stringify(error));
  });
}