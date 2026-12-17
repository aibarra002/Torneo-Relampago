function crearEquipo(nombre) {
  return {
    nombre: nombre,
    pj: 0,
    pg: 0,
    pe: 0,
    pp: 0,
    gf: 0,
    gc: 0,
    dg: 0,
    pts: 0
  };
}

function crearTabla(nombres) {
  const tabla = [];
  for (const nombre of nombres) {
    tabla.push(crearEquipo(nombre));
  }
  return tabla;
}

function buscarEquipo(tabla, nombre) {
  for (let i = 0; i < tabla.length; i++) {
    if (tabla[i].nombre === nombre) {
      return tabla[i];
    }
  }
  return null;
}

function actualizarPuntos(equipo) {
  equipo.pts = equipo.pg * 3 + equipo.pe;
  equipo.dg = equipo.gf - equipo.gc;
}

function registrarPartido(tabla, partido) {
  const local = buscarEquipo(tabla, partido.local);
  const visitante = buscarEquipo(tabla, partido.visitante);

  local.pj = local.pj + 1;
  visitante.pj = visitante.pj + 1;

  local.gf = local.gf + partido.golesLocal;
  local.gc = local.gc + partido.golesVisitante;

  visitante.gf = visitante.gf + partido.golesVisitante;
  visitante.gc = visitante.gc + partido.golesLocal;

  if (partido.golesLocal > partido.golesVisitante) {
    local.pg = local.pg + 1;
    visitante.pp = visitante.pp + 1;
  } else if (partido.golesVisitante > partido.golesLocal) {
    visitante.pg = visitante.pg + 1;
    local.pp = local.pp + 1;
  } else {
    local.pe = local.pe + 1;
    visitante.pe = visitante.pe + 1;
  }

  actualizarPuntos(local);
  actualizarPuntos(visitante);
}

module.exports = {
  crearEquipo,
  crearTabla,
  buscarEquipo,
  actualizarPuntos,
  registrarPartido
};