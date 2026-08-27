const body = document.getElementById("cartBody");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

if (cart.length === 0) {

    body.innerHTML = `
        <tr>
            <td colspan="4" class="empty-cart">
                🛒 Your cart is empty
            </td>
        </tr>
    `;

} else {

    cart.forEach((product, index) => {

        // تنظيف السعر
        let price = Number(
            String(product.price).replace(/[^0-9.]/g, "")
        ) || 0;

        total += price;

        body.innerHTML += `

        <tr>

            <td>
                <img src="${product.image}" alt="${product.name}">
            </td>

            <td>
                ${product.name}
            </td>

            <td>
                $${price}
            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="removeItem(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}


/* Total */

document.getElementById("totalPrice").textContent =
    "$" + total;


/* Delete */

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    location.reload();

}


/* =========================
   WhatsApp
========================= */

function buyProducts() {

    if (cart.length === 0) {

        alert("السلة فارغة، من فضلك اختر منتج أولاً.");

        return;
    }

    let message = "🛒 طلب شراء جديد\n\n";

    let total = 0;


    cart.forEach((product, index) => {

        let price = Number(
            String(product.price).replace(/[^0-9.]/g, "")
        ) || 0;

        total += price;

        message += `${index + 1}- ${product.name}\n`;

        message += `💰 السعر: $${price}\n\n`;

    });


    message += "----------------------\n";

    message += `💰 إجمالي الطلب: $${total}\n\n`;

    message += "أريد شراء هذه المنتجات.";


    let phone = "201117913785";

    let whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}