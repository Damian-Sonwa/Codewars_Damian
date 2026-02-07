function spinWords(string) {
  // Split sentence into words, reverse words with 5+ letters, then join back
  return string
    .split(" ")
    .map(word => word.length >= 5 ? word.split("").reverse().join("") : word)
    .join(" ");
}

// Example or Output
console.log(spinWords("Hey fellow warriors")); // "Hey wollef sroirraw"
