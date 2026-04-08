
//optional chaning

// const user = {
//     profile : {
//         name : 'leo',
//         age : 3
//     }
// }
// // const bio = user.profile.bio;
// const bio = user.profile?.bio;
// console.log(bio);

// let arr = [1, 2,3 , 5]

// let push = arr[5];
// console.log(push)


// const user = { profile: { name: "Leo" } };

// const bio = user.profile?.bio ?? 'resma, software dev'; 
// console.log(bio); // undefined (No crash!)


//. Nullish Coalescing
const settings = {
    speed : 0,
    label :''
};

const as = settings.speed ?? 10;
console.log(as)

const os = settings.speed || 10;
console.log(os)

//both
const user4 = {
    preferences : {
        theme : null
    }
}

const currentTheme = user4.preferences?.theme ?? 'blue' ;
console.log(currentTheme)