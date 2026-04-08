processUser("Leo", sayFinished);

function processUser(name, callback) {
  console.log("Processing user: " + name);
  callback(); // This is the "callback" being executed
}

function sayFinished() {
  console.log("Done! User processed.");
}

// We pass sayFinished (the function) into processUser
