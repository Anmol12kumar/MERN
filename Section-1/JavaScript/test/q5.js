// Q5 (Arrays - Basic Methods) - Starting with array ['Red', 'Blue', 'Green']: Add 'Yellow' at the end, add 'Purple' at the beginning, remove 'Blue' using splice, then log the final array.

const colors = ['Red', 'Blue', 'Green']

colors.push('Yellow')   

colors.unshift('Purple')  

colors.splice(2, 1)

console.log(colors)            