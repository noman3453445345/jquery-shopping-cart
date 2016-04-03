// Shopping Cart App
$(document).ready(function() {

    // cart array to hold items
    var cart = [];

    // Add to cart click handler
    $('.btn-add-cart').on('click', function() {
        var id = $(this).data('id');
        var name = $(this).data('name');
        var price = parseFloat($(this).data('price'));

        // check if item already in cart
        var found = false;
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                cart[i].qty += 1;
                found = true;
                break;
            }
        }

        if (!found) {
            cart.push({
                id: id,
                name: name,
                price: price,
                qty: 1
            });
        }

        renderCart();
    });

    // render the cart sidebar
    function renderCart() {
        var $cartItems = $('#cart-items');
        $cartItems.empty();

        if (cart.length === 0) {
            $cartItems.html('<p class="empty-cart-msg">Your cart is empty.</p>');
            $('.cart-footer').hide();
            $('#cart-count').text('0');
            return;
        }

        var total = 0;
        var itemCount = 0;

        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            var subtotal = item.price * item.qty;
            total += subtotal;
            itemCount += item.qty;

            var itemHtml = '<div class="cart-item" data-id="' + item.id + '">' +
                '<p><strong>' + item.name + '</strong></p>' +
                '<p>$' + item.price.toFixed(2) + ' x ' + item.qty + '</p>' +
                '<p>Subtotal: $' + subtotal.toFixed(2) + '</p>' +
                '<button class="btn btn-xs btn-danger btn-remove-item" data-id="' + item.id + '">' +
                '<i class="fa fa-trash"></i> Remove</button>' +
                '<hr>' +
                '</div>';

            $cartItems.append(itemHtml);
        }

        $('#cart-total').text(total.toFixed(2));
        $('#cart-count').text(itemCount);
        $('.cart-footer').show();
    }

    // Remove item from cart
    $('#cart-items').on('click', '.btn-remove-item', function() {
        var id = $(this).data('id');

        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                cart.splice(i, 1);
                break;
            }
        }

        renderCart();
    });

    // Checkout button
    $('#btn-checkout').on('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Thank you for your order! Total: $' + $('#cart-total').text());
        cart = [];
        renderCart();
    });

});
