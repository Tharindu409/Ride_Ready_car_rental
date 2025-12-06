document.addEventListener("DOMContentLoaded", function() {
    const bookingForm = document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", function(event) {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const pickupLocation = document.getElementById("pickupLocation").value;
        const dropoffLocation = document.getElementById("dropoffLocation").value;

         
        if (name === "" || email === "" || phone === "" || pickupLocation === "" || dropoffLocation === "") {
            alert("Please fill all the required fields.");
            event.preventDefault();   
        }

         
    });
});
