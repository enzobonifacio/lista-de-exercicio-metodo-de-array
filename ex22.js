let playlist = [
    "Imagine",
    "Bohemian Rhapsody",
    "Billie Jean",
    "Hey Jude",
    "Smells Like Teen Spirit",
    "Hotel California",
    "Thriller",
    "Wonderwall"
];

// Verificar se uma música existe
console.log(playlist.includes("Thriller"));

// Descobrir a posição
console.log(playlist.indexOf("Thriller"));

// Criar uma seleção de músicas
let selecao = playlist.slice(0, 3);

console.log("Seleção:");
console.log(selecao);

// Remover uma música
playlist.splice(2, 1);

console.log("Depois da remoção:");
console.log(playlist);

// Ordenar
playlist.sort();

console.log("Playlist ordenada:");
console.log(playlist);

// Inverter
playlist.reverse();

console.log("Playlist invertida:");
console.log(playlist);

// Transformar em texto
let playlistFinal = playlist.join(" - ");

console.log("Playlist final:");
console.log(playlistFinal);
