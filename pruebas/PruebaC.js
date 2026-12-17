const {
  ordenarTabla,
  formatearTabla,
  nombresInvictos,
  totalGoles,
  goleadorDelTorneo,
  goleadoresDeEquipo
} = require("../src/reportes");

const tablaDePrueba = [
  { nombre: "Tigres", pj: 3, pg: 1, pe: 1, pp: 1, gf: 4, gc: 4, dg: 0, pts: 4 },
  { nombre: "Leones", pj: 3, pg: 2, pe: 0, pp: 1, gf: 5, gc: 2, dg: 3, pts: 6 },
  { nombre: "Pumas", pj: 3, pg: 1, pe: 1, pp: 1, gf: 3, gc: 3, dg: 0, pts: 4 },
  { nombre: "Cóndores", pj: 3, pg: 1, pe: 2, pp: 0, gf: 2, gc: 1, dg: 1, pts: 5 },
  { nombre: "Búhos", pj: 3, pg: 0, pe: 1, pp: 2, gf: 1, gc: 5, dg: -4, pts: 1 }
];

const goleadoresDePrueba = [
  { nombre: "Ana", equipo: "Leones", goles: 3 },
  { nombre: "Luis", equipo: "Tigres", goles: 2 },
  { nombre: "Camila", equipo: "Leones", goles: 3 },
  { nombre: "Pedro", equipo: "Pumas", goles: 1 }
];

console.log("--- TABLA ORDENADA ---");

const ordenada = ordenarTabla(tablaDePrueba);

for (const fila of formatearTabla(ordenada)) {
  console.log(fila);
}

console.log("--- TABLA ORIGINAL ---");
console.log(tablaDePrueba[0].nombre);

console.log("--- EQUIPOS INVICTOS ---");
console.log(nombresInvictos(tablaDePrueba).join(", "));

console.log("--- TOTAL DE GOLES ---");
console.log(totalGoles(tablaDePrueba));

console.log("--- GOLEADOR DEL TORNEO ---");

const mejor = goleadorDelTorneo(goleadoresDePrueba);

console.log(
  `${mejor.nombre} (${mejor.equipo}) - ${mejor.goles} goles`
);

console.log("--- GOLEADORES DE LEONES ---");
console.log(goleadoresDeEquipo(goleadoresDePrueba, "Leones").join(", "));

console.log("--- GOLEADORES DE BÚHOS ---");
console.log(goleadoresDeEquipo(goleadoresDePrueba, "Búhos").length);