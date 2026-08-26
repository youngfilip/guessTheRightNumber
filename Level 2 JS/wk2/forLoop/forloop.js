let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 'a'];


/* for (let index = 1; index <= arr.length; index++) {
  console.log(index);
  
} 
 */


/* for (let index = arr.length; index >= 1; index--) {
  console.log(index);
  
} */



//Nested loop-- follows the iteration of the big loop.

for (let a = 1; a <= 5; a++) {

  for (let b = 1; b <= 12; b++) {
    console.log(`${a} x ${b} = ${a * b}`);

  }
}


let str = 'Nancy is a Freaky Puta';
//for of --loop or iterate strings

for(let tola of str) //tola ia a variable, can also be replaced with the word value
  console.log(tola);
  

//for in --loop or iterate {}

let user = {
  name: 'Tunji',
  age: 12,
  address: 'Ibadan'
}

console.log(user);

for(let keys in user) { //keys is just a variable
  console.log(keys);
  console.log(keys, user[keys]);
  console.log(user[keys]);
}
