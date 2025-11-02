// let promise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) {
//         resolve("The operation was successful.");
//     } else {
//         reject("The operation failed.");
//     }
// });
// console.log(promise)

// promise.then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log("Error: ");
//     console.log(error);
//     console.error(error);
// }).finally(() => {
//     console.log("Promise has been settled (either resolved or rejected).");
// });


fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => {
        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error');
        console.error('Error fetching data:', error);
    })
    .finally(() => {
        console.log('Fetch operation completed.');
    });


Promise.all/rase andmmany more ([
    fetch("https://jsonplaceholder.typicode.com/posts/1"),
    fetch("https://jsonplaceholder.typicode.com/posts/1")
    fetch("https://jsonplaceholder.typicode.com/posts/1")
])
.then((response) => {
    console.log("All Done",response);
})
.catch((error) => {
    console.log("Error");
})


async function getData() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        const data = await response.json();
        console.log(data);
    }catch(error){
        console.log(error);
    } finally{
        console.log("Done");
    }
}
getData()


function debouncing(search, timeDelay){
    let clearTimer;
    return function(query){
        clearTimeout(clearTimer);
        clearTimer = setTimeout(() => {
            search(query);
        },timeDelay);
    }
}

const search = (query) => {
    console.log(`searching for` , query);
};

let debouneFunction = debouncing(search,1);


debouneFunction("j");
debouneFunction("js");
debouneFunction("jsv");


// function throttling(sendMessage,timeDelay){
//     letcall = 0;
//     return function(message){
//         const now = Date.now();
//         if(now - lastCall >= timeDelay){
//             return;
//         }
//         lastcall = now;
//         sendMessage(message);
//     };
// }  

// function sendMessage(message){
//     console.log(`sending Message` , message);
// }



function 