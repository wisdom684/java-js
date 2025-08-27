function printVowels(word) {
  let vowels = ['a', 'e', 'i', 'o', 'u'];
  let found = "";

  for (let i = 0; i < word.length; i++) {
    let letter = word[i].toLowerCase();
    if (vowels.includes(letter)) {
      found += letter + " ";
    }
  }

  console.log("Vowels found:", found.trim());
}

printVowels("wisdom");
