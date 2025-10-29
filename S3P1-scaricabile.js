/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/




function crazySum (num1 , num2) {

let somma = num1 + num2;
if (num1 === num2) {
    return (num1 + num2) * 3 
}
return somma 
}

console.log (crazySum (6,6))
console.log (crazySum (10,6))





/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

function boundray (a) {
    if ((a>= 20 && a <=100) || a === 400) {
        return true
    } else {
        return false
    }
}

console.log (boundray(10))
console.log (boundray(40))
console.log (boundray(400))



/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/

function reverseString (string) {
    let stringReverse = '';
    for (let i = string.length - 1; i >= 0; i--) {
        stringReverse = stringReverse + string [i]
    }
    return stringReverse
}

console.log (reverseString ('EPICODE'))




/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/

function upperFirst (string) {
    let words = string.split (' ');
    for (let i = 0; i < words.length; i++) {
        let currentWords = words [i];
        currentWords = currentWords.charAt(0).toUpperCase () + currentWords.slice (1) 
        words [i] = currentWords
    }
        return words.join (' ')
}

console.log (upperFirst('ciao sono virgola e sono un gattino'))




/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/

function giveMeRandom (n) {
    let numeri = [ ]

    for (i = 0; i < n ; i++) {
        let randomNumber = Math.floor (Math.random () * 11);
        while (numeri.includes (randomNumber)) {
            randomNumber = Math.floor (Math.random () * 11) 
        }
        numeri [i] = randomNumber;
    }
    return numeri 
}
console.log (giveMeRandom (10))




//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

function area (l1, l2) {
    return l1 * l2 ;
}

let areaRettangolo = area (10, 16)
console.log (areaRettangolo)





/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

function crazyDiff (number) {
    let differenza = Math.abs(number - 19);

    if (differenza > 19 ) {
        return differenza *3 
    } else {
        return differenza
    }
}

console.log (crazyDiff (47))




/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/

function codify (stringa) {
    let primaParola = stringa.split (' ') [0];

    if (primaParola !== 'code') {
        return 'code' + ' ' + stringa
    } else {
        return stringa
    }
}

console.log (codify ('ciao mi chiamo martina'))
console.log (codify ('code lioko era una bella serie'))





/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

function check3and7 (x) {

    if (x % 3 == 0 || x % 7 == 0) {
        return true
    } else {
        return false
    }
}

console.log (check3and7 (21))
console.log (check3and7 (5))




/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/

function cutString (stringa) {
    return stringa.slice ( 1, -1 )
}

console.log (cutString ('sollazzare'))
