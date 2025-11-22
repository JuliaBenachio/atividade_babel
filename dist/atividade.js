"use strict";

var alunos = [{
  nome: "Ana",
  nota: 8
}, {
  nome: "Bruno",
  nota: 5
}, {
  nome: "Carla",
  nota: 7
}, {
  nome: "Daniel",
  nota: 4
}, {
  nome: "Eduarda",
  nota: 9
}];
var filtrarAprovados = function filtrarAprovados(lista) {
  return lista.filter(function (aluno) {
    return aluno.nota >= 6;
  });
};
var aprovados = filtrarAprovados(alunos);
console.log(aprovados);