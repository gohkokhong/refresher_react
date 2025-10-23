const user = {
    name: 'Brad'
};

console.log(user.address?.city);

// Nullish coalescing (double ??)
// Handle default values for null or undefined values
let value = null;
let result = value ?? 'Default Value';
console.log(result);

console.log(user.address?.city ?? 'Unknown');