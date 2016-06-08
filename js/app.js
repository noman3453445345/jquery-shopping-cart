// Shopping Cart App
$(document).ready(function() {

    // cart array to hold items
    var cart = [];

    // Load cart from localStorage if available
    function loadCart() {
        try {
            var savedCart = localStorage.getItem('shoppingCart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
        } catch (e) {
            console.log('Could not load cart from localStorage');
            cart = [];
        }
    }

    // Save cart to localStorage
    function saveCart() {
        try {
            localStorage.setItem('shoppingCart', JSON.stringify(cart));
        } catch (e) {
            console.log('Could not save cart to localStorage');
        }
    }

    // Add to cart click handler
    $('.btn-add-cart').on('click', function() {
        var $btn = $(this);
        var id = $btn.data('id');
        var name = $btn.data('name');
        var price = parseFloat($btn.data('price'));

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

        // little feedback animation
        $btn.text('Added!').removeClass('btn-primary').addClass('btn-success');
        setTimeout(function() {
            $btn.html('<i class="fa fa-cart-plus"></i> Add to Cart')
                .removeClass('btn-success').addClass('btn-primary');
        }, 800);

        saveCart();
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
            // fix: use Math.round to avoid floating point precision issues
            // e.g. 34.95 * 3 was showing as 104.85000000000001
            var subtotal = Math.round(item.price * item.qty * 100) / 100;
            total += subtotal;
            itemCount += item.qty;

            var itemHtml = '<div class="cart-item" data-id="' + item.id + '">' +
                '<div class="cart-item-header">' +
                '<strong>' + item.name + '</strong>' +
                '<button class="btn btn-xs btn-danger btn-remove-item pull-right" data-id="' + item.id + '">' +
                '<i class="fa fa-times"></i></button>' +
                '</div>' +
                '<div class="cart-item-details">' +
                '<span class="item-price">$' + item.price.toFixed(2) + '</span>' +
                '<div class="qty-controls">' +
                '<button class="btn btn-xs btn-default btn-qty-minus" data-id="' + item.id + '">-</button>' +
                '<span class="qty-display">' + item.qty + '</span>' +
                '<button class="btn btn-xs btn-default btn-qty-plus" data-id="' + item.id + '">+</button>' +
                '</div>' +
                '</div>' +
                '<div class="cart-item-subtotal">' +
                'Subtotal: $' + subtotal.toFixed(2) +
                '</div>' +
                '</div>';

            $cartItems.append(itemHtml);
        }

        $('#cart-total').text((Math.round(total * 100) / 100).toFixed(2));
        $('#cart-count').text(itemCount);
        $('.cart-footer').show();
    }

    // helper function to find item index by id
    function findItemIndex(id) {
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                return i;
            }
        }
        return -1;
    }

    // Increase quantity
    $('#cart-items').on('click', '.btn-qty-plus', function() {
        var id = $(this).data('id');
        var index = findItemIndex(id);
        if (index !== -1) {
            cart[index].qty += 1;
            saveCart();
            renderCart();
        }
    });

    // Decrease quantity
    $('#cart-items').on('click', '.btn-qty-minus', function() {
        var id = $(this).data('id');
        var index = findItemIndex(id);
        if (index !== -1) {
            cart[index].qty -= 1;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
            saveCart();
            renderCart();
        }
    });

    // Remove item from cart
    $('#cart-items').on('click', '.btn-remove-item', function() {
        var id = $(this).data('id');
        var index = findItemIndex(id);
        if (index !== -1) {
            cart.splice(index, 1);
        }
        saveCart();
        renderCart();
    });

    // Clear cart
    $('#btn-clear-cart').on('click', function() {
        cart = [];
        saveCart();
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
        saveCart();
        renderCart();
    });

    // Initialize - load saved cart and render
    loadCart();
    renderCart();

});
