import React from 'react';

export default function Header(){
 return (<>
<div className="top-bar">
<p>Free shipping on orders over ₹200</p>
</div>
<header>
<a href="index.html">
<img src="/assets/homepage/images/logo-toyworld-light-red-world.png" alt="ToyWorld home" width="150" height="40" />
</a>
<nav aria-label="Main navigation">
<ul>
<li><a href="shop.html">Shop toys</a></li>
<li><a href="shop-by-age.html">Shop by age</a></li>
<li><a href="bestsellers.html">Bestsellers</a></li>
<li><a href="gift-finder.html">Gift finder</a></li>
</ul>
</nav>
<form role="search" action="search.html" method="get">
<label htmlFor="search-input">Search toys</label>
<input type="search" id="search-input" name="q" placeholder="Search toys…" />
<button type="submit" aria-label="Search">
<img src="/assets/homepage/images/icon-search.svg" alt="" width="20" height="20" />
</button>
</form>
<div className="header-actions">
<a href="login.html">Login</a>
<a href="signup.html">Sign up</a>
<a href="cart.html" aria-label="Cart, 0 items">Cart (0)</a>
</div>
<nav className="page-links" aria-label="More pages">
<ul>
<li><a href="about-us.html">About us</a></li>
<li><a href="contact-us.html">Contact us</a></li>
<li><a href="faq.html">FAQ</a></li>
<li><a href="product.html">Product</a></li>
<li><a href="checkout.html">Checkout</a></li>
<li><a href="forgot-password.html">Forgot password</a></li>
<li><a href="privacy-policy.html">Privacy Policy</a></li>
<li><a href="terms-and-conditions.html">Terms and Conditions</a></li>
</ul>
</nav>
</header>
 </>);
}
