

fetch('https://dummyjson.com/RESOURCE/?limit=10&skip=5&select=key1,key2,key3')
    .then(res => {
        if(!res.ok){
            throw new Error('Network response was not ok');
        }
        return res.json();
    })
    .then(data => console.log(data))
    .catch(err => console.error('there was an error: ', err));


//async and await 

// async function getData(){

//     try{
//         const response = await fetch('https://dummyjson.com/test');
//         if(!response.ok){
//             throw new Error('status code error');
//         }
//         const data = await response.json();
//         console.log(data);
//     }
//     catch(error){
//         console.log("fetch failed: ", error);
//     }
// }

// getData();