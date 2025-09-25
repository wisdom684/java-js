function seperatevowelsandconsonat(str) {
let vowels = "";
let consonant = "";
for (let char of str.tolowercase()) {
if ("aeiou".include.(char)) {
    vowels+=char;
} else if (/[a-z]/test.(char)) {
consonants+=char;
}
}
console.log(vowels);
console.log(consonants);


    
    