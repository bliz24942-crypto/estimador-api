const inputName = document.getElementById('inputName');
const btn = document.getElementById('btnEstimate');
const resultDiv = document.getElementById('result');

btn.addEventListener('click', async () => {
  const name = inputName.value.trim();
  if (!name) {
    resultDiv.textContent = '⚠️ Por favor escribe un nombre.';
    return;
  }

  try {
    const response = await fetch(`https://api.agify.io?name=${encodeURIComponent(name)}`);
    const data = await response.json();
    resultDiv.innerHTML = `
      <p>👤 <strong>Nombre:</strong> ${data.name}</p>
      <p>📅 <strong>Edad estimada:</strong> ${data.age ? data.age + " años" : "sin datos"}</p>
      <p>📊 <strong>Basado en:</strong> ${data.count} registros</p>
    `;
  } catch (error) {
    console.error(error);
    resultDiv.textContent = '❌ Error al obtener los datos.';
  }
});
