// Matriz com os nomes dos atletas e suas respectivas notas
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

for (let i = 0; i < atletas.length; i++) {
    const notas = atletas[i].notas.slice().sort((a, b) => b - a); // ordena as notas do atleta em ordem crescente
    const notasValidas = notas.slice(1,4); // exclui a maior e a menor nota
    const soma = notasValidas.reduce((t, n) => t + n, 0); // soma as notas válidas
    const media = soma / notasValidas.length; // calcula a média das notas válidas pela quantidade de notas válidas
    console.log(`Atleta: ${atletas[i].nome}
Notas Obtidas: ${notas} 
Média válida: ${media}`); // imprime o nome do atleta, as notas obtidas e a média válida
}