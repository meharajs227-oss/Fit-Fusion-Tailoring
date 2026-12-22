const bookingForm = document.querySelector("form");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = bookingForm.querySelector(
        'input[type="text"]'
    ).value;

    const phone = bookingForm.querySelector(
        'input[type="tel"]'
    ).value;

    alert(
        "Appointment request submitted successfully!\n" +
        "Customer Name: " + name +
        "\nWe will contact you soon."
    );

    bookingForm.reset();
});