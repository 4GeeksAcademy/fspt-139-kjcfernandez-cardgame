import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

import "bootstrap";
import "./style.css";
import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

function generateCard() {
  const card = document.getElementById("card");

  const simbolo = ["spade", "club", "heart", "diamond"];
  const valor = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  const randomSimbolo = simbolo[Math.floor(Math.random() * simbolo.length)];
  const randomValor = valor[Math.floor(Math.random() * valor.length)];

  card.className = `card ${randomSimbolo}`;
  card.textContent = randomValor;
}

// Ejecutar al cargar el documento
window.addEventListener("load", generateCard);

