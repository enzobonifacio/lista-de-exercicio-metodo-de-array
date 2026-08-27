let alunos = [
    "João",
    "Maria",
    "Pedro",
    "Ana",
    "Lucas",
    "Carlos",
    "Juliana",
    "Felipe",
    "Beatriz",
    "Rafael"
];

console.log("Lista original:");
console.log(alunos);



let existe = alunos.includes("Maria");

console.log("Maria existe na lista?");
console.log(existe);



let posicao = alunos.indexOf("Maria");

console.log("Posição da Maria:");
console.log(posicao);



let parteLista = alunos.slice(0, 5);

console.log("Parte da lista:");
console.log(parteLista);



alunos.splice(2, 1);

console.log("Lista depois de remover Pedro:");
console.log(alunos);



alunos.splice(2, 0, "Gabriel");

console.log("Lista depois de inserir Gabriel:");
console.log(alunos);



alunos.sort();

console.log("Lista ordenada:");
console.log(alunos);



alunos.reverse();

console.log("Lista invertida:");
console.log(alunos);



let listaTexto = alunos.join(", ");

console.log("Lista como texto:");
console.log(listaTexto);
