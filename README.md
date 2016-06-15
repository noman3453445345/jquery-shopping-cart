# jQuery Shopping Cart

A simple shopping cart built with jQuery and Bootstrap 3.

![Bootstrap](https://img.shields.io/badge/Bootstrap-3.3.6-blue.svg)
![jQuery](https://img.shields.io/badge/jQuery-2.2.4-blue.svg)

## Features

- Product listing with Add to Cart buttons
- Cart sidebar with live item count and total
- Quantity controls (increase/decrease) for each cart item
- Remove individual items or clear entire cart
- Cart persists across page refreshes using localStorage
- Responsive design that works on mobile and desktop
- Floating point precision fix for accurate price calculations

## Getting Started

### Prerequisites

No build tools or package managers needed! This is a simple static site that runs in the browser.

### Setup

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/jquery-shopping-cart.git
   ```

2. Open `index.html` in your browser. That's it!

   You can also use a simple HTTP server if you prefer:
   ```
   # Python 2
   python -m SimpleHTTPServer 8000

   # Python 3
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

## Project Structure

```
jquery-shopping-cart/
├── index.html          # Main HTML file with product grid and cart
├── css/
│   └── style.css       # Custom styles and responsive layout
├── js/
│   └── app.js          # jQuery cart logic
└── README.md
```

## How It Works

- Products are hardcoded in the HTML with data attributes (`data-id`, `data-name`, `data-price`)
- jQuery click handlers manage adding items, updating quantities, and removing items
- The cart state is stored in a JavaScript array and rendered to the DOM on each change
- `localStorage` is used to persist the cart between page loads

## Technologies Used

- [jQuery 2.2.4](https://jquery.com/)
- [Bootstrap 3.3.6](https://getbootstrap.com/docs/3.3/)
- [Font Awesome 4.6.3](https://fontawesome.com/v4.7.0/)

## License

This project is open source and available under the [MIT License](LICENSE).
