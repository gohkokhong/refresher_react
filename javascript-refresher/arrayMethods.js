const notes = [
  { title: 'Meeting Notes', content: 'Discuss project roadmap', isPinned: true },
  { title: 'Grocery List', content: 'Buy milk, eggs, bread', isPinned: false },
  { title: 'Workout Plan', content: 'Push day: Bench, Shoulder Press', isPinned: true },
  { title: 'Recipe Ideas', content: 'Pasta, Salad, Tacos', isPinned: false },
];

// Map = Run a function on each list item
// Map returns a new array
const noteTitles = notes.map((note, index) => `${index + 1}. ${note.title}`);
console.log(noteTitles);

// Filter = Runs a condition on a list
// Filter returns a new array
const pinnedNotes = notes
                        .filter((note) => note.isPinned)
                        .map((note) => note.title);
console.log(pinnedNotes);

// Reduce = Applies a function against an accumulator
// Reduced to a single value
// Commonly used for summing numbers, concatenating strings, anything that involves combining an array, etc.
const numbers =  [1, 2, 3, 4, 5];
const sum = numbers.reduce((total, number) => total + number, 0);   // Start at zero for the accumulator
console.log(sum);


// Reduce example 2
const totalChars = notes.reduce((total, note) => total + note.content.length, 0);
console.log(totalChars);

// Foreach = Does not return a new array
// Perform an action for each element in an array
notes.forEach((note) => console.log(note.title));