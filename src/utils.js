export { createNode };

/**
 * Crea un nodo HTML
 *
 * @param {string} tipo    etiqueta del nodo ("tr", "td", "span"...)
 * @param {string|number} texto   texto que llevará dentro ("" si no lleva)
 * @param {string} id      id del nodo ("" si no lleva)
 * @param {string} estilos estilos en línea ("" si no lleva)
 * @param {Array} props    array de objetos con atributos: [{ class: "avatar" }, { title: "hola" }]
 *
 * @return {Node|null} el nodo creado, o null si no se ha podido crear
 */
function createNode(tipo, texto, id, estilos, props) {
  let elemento = null;

  if (tipo && typeof tipo === "string") {
    elemento = document.createElement(tipo);
  } else {
    return null;
  }

  if (texto !== undefined && texto !== "") {
    let elementoText = document.createTextNode(String(texto));
    elemento.appendChild(elementoText);
  }

  if (id) {
    elemento.id = id;
  }

  if (estilos && typeof estilos === "string") {
    elemento.style = estilos;
  }

  if (props && Array.isArray(props)) {
    for (const prop of props) {
      for (const clave in prop) {
        elemento.setAttribute(clave, prop[clave]);
      }
    }
  }

  return elemento;
}
