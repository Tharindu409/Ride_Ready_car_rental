// script.js
document.getElementById('addCarForm').addEventListener('submit', function(event) {
    // Prevent default form submission
    event.preventDefault();

    // Show a simple alert popup on successful form submission
    alert('Car added successfully!');

    // Redirect to list_cars.php after form submission
    window.location.href = 'list_cars.php';
});
