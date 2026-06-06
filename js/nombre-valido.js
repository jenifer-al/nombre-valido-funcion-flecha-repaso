// --- 1. Selección de elementos (DOM) ---
const input = document.getElementById('texto');
const btnCalcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

// --- 2. Función lógica (Pura y aislada) ---
const esNombreValido = (nombre) => {
  // Filtro 1: Verifica que solo haya letras, espacios y apóstrofes
  const soloCaracteresPermitidos = /^[A-Za-zÁ-Úá-ú\s']+$/.test(nombre);
  
  // Filtro 2: Verifica que obligatoriamente exista al menos un apóstrofe
  const tieneApostrofe = /'/.test(nombre);

  // La función solo devuelve true si se cumplen ambos requisitos
  return soloCaracteresPermitidos && tieneApostrofe;
};

// --- 3. Función del manejador (Gestiona la interfaz) ---
const procesarValidacion = () => {
  const nombreUsuario = input.value.trim();

  if (!nombreUsuario) {
    resultado.textContent = "Por favor, introduce un nombre.";
    return;
  }

  if (esNombreValido(nombreUsuario)) {
    resultado.textContent = `"${nombreUsuario}" es un nombre válido. ✅`;
  } else {
    resultado.textContent = `"${nombreUsuario}" NO es un nombre válido (debe incluir un apóstrofe). ❌`;
  }

  input.value = "";
};

// --- 4. Escuchador (Aparte, conectando ambos mundos) ---
btnCalcular.addEventListener('click', procesarValidacion);
