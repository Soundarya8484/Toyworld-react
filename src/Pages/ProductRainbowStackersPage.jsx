import React from 'react';

export default function ProductRainbowStackersPage(){
 return (
<main>
<nav aria-label="Breadcrumb">
<ol>
<li><a href="index.html">Home</a></li>
<li><a href="shop.html">All toys</a></li>
<li><span aria-current="page">Rainbow Stackers</span></li>
</ol>
</nav>
<article aria-labelledby="product-heading">
<img src="/assets/homepage/images/product-rainbow-stackers.jpg" alt="Rainbow Stackers, a set of wooden arches in soft colours" width="500" height="500" />
<h1 id="product-heading">Rainbow Stackers</h1>
<p>Ages 2+</p>
<p>₹349</p>
<p>[Placeholder: short product description]</p>
<form action="cart.html" method="post">
<label htmlFor="product-quantity">Quantity</label>
<input type="number" id="product-quantity" name="quantity" value="1" min="1" />
<button type="submit">Add to cart</button>
</form>
<button type="button" aria-label="Add Rainbow Stackers to wishlist">Add to wishlist</button>
</article>
<section aria-labelledby="details-heading">
<h2 id="details-heading">Product details</h2>
<ul>
<li>Age range: 2+ years</li>
<li>Material: [Placeholder: material]</li>
<li>Size: [Placeholder: size]</li>
<li>Care instructions: [Placeholder: care instructions]</li>
</ul>
</section>
<section aria-labelledby="shipping-info-heading">
<h2 id="shipping-info-heading">Delivery and returns</h2>
<p>Free shipping over ₹200.</p>
<p>Easy 7-day returns. <a href="shipping-returns.html">Read our shipping and returns policy</a></p>
</section>
<section aria-labelledby="enquiry-heading">
<h2 id="enquiry-heading">Quick enquiry</h2>
<p>Have a question? Send us a message.</p>
<div id="enquiry-app"></div>
</section>
</main>
 );
}
