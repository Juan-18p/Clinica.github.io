function getParametroURL(nombre) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const especialidadParam = getParametroURL("especialidad");
    const selectEspecialidad = document.getElementById("especialidad");

    if (especialidadParam && selectEspecialidad) {
      for (let option of selectEspecialidad.options) {
        if (option.value === especialidadParam) {
          option.selected = true;
          break;
        }
      }
    }
  });

  document.getElementById("formReserva").addEventListener("submit", function(e) {
    e.preventDefault(); // Evita refrescar la página
  
    const nombre = document.getElementById("nombre").value.trim();
    const dni = document.getElementById("dni").value.trim();
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
  
    if (!nombre || !dni || !especialidad || !fecha || !hora) {
      alert("⚠️ Por favor, complete todos los campos.");
      return;
    }
    if (dni.length !== 8 || isNaN(dni)) {
      alert("⚠️ El DNI debe tener 8 dígitos numéricos.");
      return;
    }
    if (new Date(fecha) < new Date()) {
      alert("⚠️ La fecha debe ser posterior a hoy.");
      return;
    }
  
    const confirmacion = document.getElementById("confirmacion");
    confirmacion.classList.remove("d-none");
    confirmacion.innerHTML = `
      <h4>✅ Cita reservada con éxito</h4>
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>DNI:</strong> ${dni}</p>
      <p><strong>Especialidad:</strong> ${especialidad}</p>
      <p><strong>Fecha:</strong> ${fecha}</p>
      <p><strong>Hora:</strong> ${hora}</p>
    `;
  
    let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
    reservas.push({ nombre, dni, especialidad, fecha, hora });
    localStorage.setItem("reservas", JSON.stringify(reservas));
  
    alert("✅ ¡Cita reservada con éxito!");

    document.getElementById("formReserva").reset();
  });