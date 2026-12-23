import React from 'react';

export default function Footer(){
 return (
<footer>
<a href="index.html">
<img src="/assets/homepage/images/logo-toyworld-white.svg" alt="ToyWorld home" width="150" height="40" />
</a>
<p>Thoughtfully chosen toys for the way kids play.</p>
<nav aria-labelledby="footer-shop-heading">
<h2 id="footer-shop-heading">Shop</h2>
<ul>
<li><a href="shop.html">All toys</a></li>
<li><a href="shop-by-age.html">Shop by age</a></li>
<li><a href="bestsellers.html">Bestsellers</a></li>
<li><a href="gift-finder.html">Gift finder</a></li>
</ul>
</nav>
<nav aria-labelledby="footer-help-heading">
<h2 id="footer-help-heading">Help</h2>
<ul>
<li><a href="shipping-returns.html">Shipping & returns</a></li>
<li><a href="track-order.html">Track your order</a></li>
<li><a href="contact-us.html">Contact us</a></li>
</ul>
</nav>
<section aria-labelledby="newsletter-heading">
<h2 id="newsletter-heading">A little more play in your inbox</h2>
<p>New toys, gift ideas, and a first look at offers.</p>
<form action="subscribe.html" method="post">
<label htmlFor="newsletter-email">Email address</label>
<input type="email" id="newsletter-email" name="email" placeholder="Email address" />
<button type="submit">Subscribe</button>
</form>
</section>
<ul aria-label="Social media">
<li><a href="https://www.facebook.com/" aria-label="ToyWorld on Facebook"><img src="/assets/homepage/images/icon-social-facebook.svg" alt="" width="24" height="24" /></a></li>
<li><a href="https://www.instagram.com/" aria-label="ToyWorld on Instagram"><img src="/assets/homepage/images/icon-social-instagram.svg" alt="" width="24" height="24" /></a></li>
<li><a href="https://www.youtube.com/" aria-label="ToyWorld on YouTube"><img src="/assets/homepage/images/icon-social-youtube.svg" alt="" width="24" height="24" /></a></li>
<li><a href="https://x.com/" aria-label="ToyWorld on X"><img src="/assets/homepage/images/icon-social-x.svg" alt="" width="24" height="24" /></a></li>
</ul>
<p>© 2026 ToyWorld</p>
<nav aria-label="Legal">
<ul>
<li><a href="privacy-policy.html">Privacy</a></li>
<li><a href="terms-and-conditions.html">Terms</a></li>
</ul>
</nav>
</footer>
 );
}
