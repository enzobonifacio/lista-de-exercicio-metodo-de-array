let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];

// Verificar se Café existe
console.log(produtos.includes("Café"));

// Descobrir a posição
console.log(produtos.indexOf("Café"));

// Criar uma cópia parcial
let copia = produtos.slice(1, 4);
console.log(copia);

// Remover Leite
produtos.splice(3, 1);
console.log(produtos);

// Transformar em texto
let texto = produtos.join(", ");
console.log(texto);
