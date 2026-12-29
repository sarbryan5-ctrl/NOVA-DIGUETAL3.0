const whatsappNumber = "50583358228";

// Solicitudes de servicios
function pedirServicio(servicio) {
  const mensaje =
    `Hola, NOVA DIGITAL. Me interesa el servicio de ${servicio}. ¿Podrían darme información?`;

  if (whatsappNumber.includes("X")) {
    alert("Configura primero tu número de WhatsApp en script.js");
    return;
  }

  const enlace =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`;

  window.open(enlace, "_blank", "noopener,noreferrer");
}

// Año automático
document.getElementById("year").textContent =
  new Date().getFullYear();