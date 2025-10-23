// Promises have three states; pending, resolve, reject
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Promise Rejected');
    }, 2000)
});

// Calling the Promise
myPromise.then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error);
})

// Fetch method
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error));

// Async await
// Has to be within a function that is asynchronous
const fetchData = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
};

fetchData();