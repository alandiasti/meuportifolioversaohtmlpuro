const textos = [
    "Professor",
    "Desenvolvedor",
    "Tecnologia na Educação",
    "Inteligência Artificial"
];

let index = 0;
let letra = 0;
let escrevendo = true;

function animarTexto() {
    const elemento = document.getElementById("texto-dinamico");

    if (escrevendo) {
        elemento.textContent = textos[index].substring(0, letra + 1);
        letra++;

        if (letra === textos[index].length) {
            escrevendo = false;
            setTimeout(animarTexto, 1500);
            return;
        }
    } else {
        elemento.textContent = textos[index].substring(0, letra - 1);
        letra--;

        if (letra === 0) {
            escrevendo = true;
            index = (index + 1) % textos.length;
        }
    }

    setTimeout(animarTexto, 100);
}

animarTexto();