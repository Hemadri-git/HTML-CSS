//promise

function getData() {
  fetch('https://api.example.com/user')
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}

//with async await
async function getData() {
  try {
    const res = await fetch('https://api.example.com/user');
    const data = await res.json(); // Pauses here until JSON is ready
    console.log(data);
  } catch (err) {
    console.log("Error caught:", err);
  }
}