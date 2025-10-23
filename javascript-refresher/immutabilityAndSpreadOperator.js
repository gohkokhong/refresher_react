// Immutability = Data not modified directly - instead new copies are made

// Spread operator
const notes = ['Meeting Notes', 'Grocery List'];
const newNotes = notes.map((note) => note === 'Grocery List' ? 'Shopping List' : note);
console.log(notes);
console.log(newNotes);

// Objects
const user = {
    name: 'John Doe',
    age: 30
};

// Immutable
const newUser = {
    ...user,
    age: 31
}

console.log(user);
console.log(newUser);