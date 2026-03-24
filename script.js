`use strict`;

///// RAGIONAMENTO
// Il programma deve stampare numeri da 1 a 100;
// Quando stampa un multiplo di 3, deve stampare stringa 'Fizz' al posto del numero;
// Quando stampa un multiplo di 5, deve stampare stringa 'Buzz' al posto del numero;
//      Domanda: come faccio a sapere se un valore è divisibile per 3 o 5?
// Posso usare il modulo (val % n).
// Appunto 0: non ci sono variabili da stabilire globalmente;
// Appunto 1: il for loop da stabilire è (let i=0; i<101; i++);

for (let i=0;i<101;i++) {
    if ((i % 3) === 0) {
        console.log('Fizz');
    } else if  ((i % 5) === 0) {
        console.log('Buzz');
    } else {
        console.log(i);
    }
}