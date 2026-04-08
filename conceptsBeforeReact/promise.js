const myPromise = new Promise((resolve, reject) => {
  const success = true;

  setTimeout(() => {
    if (success) {
      resolve("Success! Here is your data.");
    } else {
      reject("Error: Something went wrong.");
    }
  }, 2000);
});

myPromise
  .then((data) => {
    console.log(data); // "Success! Here is your data."
  })
  .catch((err) => {
    console.error(err); // "Error: Something went wrong."
  })
  .finally(() => {
    console.log("Operation finished."); // Runs no matter what
  });

// Chaining Promises
//   fetchUser()
//   .then(user => fetchPosts(user.id))
//   .then(posts => fetchComments(posts[0].id))
//   .then(comments => console.log(comments))
//   .catch(err => console.log(err));