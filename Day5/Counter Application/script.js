
// Get HTML elements
let counter = document.getElementById("counter");

let increment = document.getElementById("increment");

let decrement = document.getElementById("decrement");

let reset = document.getElementById("reset");

// Initial counter value
let count = 0;

// Function to update counter
function updateCounter() {

    counter.innerText = count;

    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}

// Increment button
increment.addEventListener("click", function() {

    count++;

    updateCounter();

});

// Decrement button
decrement.addEventListener("click", function() {

    count--;

    updateCounter();

});

// Reset button
reset.addEventListener("click", function() {

    count = 0;

    updateCounter();

});
