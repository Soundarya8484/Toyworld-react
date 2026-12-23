import React from 'react';

export default function ProductPage(){
 return (
<main className="product-page">

<div className="product-breadcrumb">
<a href="index.html">Home</a>
      /

      <a href="shop.html">All toys</a>
      /

      <a href="shop.html" id="category-link">All toys</a>
      /

      <span id="breadcrumb-name">Product</span>
</div>

<section className="product-container">

<div className="product-image-section">
<img id="product-image" src="" alt="Product image" />
</div>

<div className="product-info">
<h1 id="product-name">Loading product...</h1>
<p className="product-age" id="product-age"></p>
<p className="product-price" id="product-price"></p>
<p className="product-description" id="product-description"></p>

<div className="product-quantity">
<label htmlFor="quantity">Quantity</label>
<input type="number" id="quantity" name="quantity" value="1" min="1" max="10" />
</div>

<div className="product-buttons">
<button type="button" id="add-to-cart">
            Add to Cart
          </button>
<button type="button" id="buy-now">
            Buy Now
          </button>
</div>
<p id="cart-message" aria-live="polite"></p>
</div>
</section>

<section className="product-details">
<h2>Product details</h2>
<ul>
<li>
<strong>Age range:</strong>
<span id="detail-age"></span>
</li>
<li>
<strong>Material:</strong>
<span id="product-material">See product packaging</span>
</li>
<li>
<strong>Size:</strong>
<span id="product-size">Refer to product packaging</span>
</li>
<li>
<strong>Care instructions:</strong>
<span id="product-care">Clean with a soft, dry cloth.</span>
</li>
</ul>
</section>

<section className="product-delivery">
<h2>Delivery and returns</h2>
<p>Free shipping over ₹200.</p>
<p>
        Easy 7-day returns.
        <a href="shipping-returns.html">
          Read our shipping and returns policy
        </a>.
      </p>
</section>

<div className="back-to-category">
<a href="shop.html" id="back-category-link">
        ← Back to All Toys
      </a>
</div>
</main>
 );
}
