// Croffles Order Function

function order(name, price) {

    let confirmation = confirm(
        "Welcome to CROFFLES! 🧇\n\n" +
        "Product: " + name + "\n" +
        "Price: ₹" + price + "\n\n" +
        "Do you want to confirm your order?"
    );

    if (confirmation) {

        alert(
            "🎉 Order Successful!\n\n" +
            "Thank you for choosing CROFFLES! ❤️\n\n" +
            "Your Order: " + name + "\n" +
            "Total Amount: ₹" + price
        );

    } else {

        alert("Your order has been cancelled!");

    }
}
