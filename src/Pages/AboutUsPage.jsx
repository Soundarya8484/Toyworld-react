import React from 'react';

export default function AboutUsPage(){
 return (
<main>
<section aria-labelledby="about-heading" className="about-intro">
<h1 id="about-heading">About ToyWorld</h1>
<p>ToyWorld was built on one simple idea: every child deserves toys that spark curiosity, creativity, and joy. We carefully choose each toy for quality, safety, and the fun it brings to playtime.</p>
<img className="page-photo" src="/assets/homepage/images/about-toy-store.jpg" alt="Customers browsing a toy shop with shelves of toys in the window and a Star Wars LEGO display in the middle" width="2070" height="1380" />
</section>
<section aria-labelledby="story-heading">
<h2 id="story-heading">Our story</h2>
<p>We started with a love for playtime and a belief that the right toy can change a child's day. From a small collection of favourites, ToyWorld has grown into a place where parents and gift-givers can find something special for every age.</p>
<img className="page-photo" src="/assets/homepage/images/about-family-playing.jpg" alt="A smiling mother and toddler building a tower with wooden blocks on a rug at home" width="1344" height="756" />
</section>
<section aria-labelledby="values-heading">
<h2 id="values-heading">What we value</h2>
<ul>
<li>
<h3>Safety first</h3>
<p>Every toy is checked for quality and age suitability before it reaches your home.</p>
</li>
<li>
<h3>Joy in every box</h3>
<p>We choose toys that inspire imagination, laughter, and learning.</p>
</li>
<li>
<h3>Friendly support</h3>
<p>Our team is here to help with orders, gift ideas, and questions, every step of the way.</p>
</li>
</ul>
</section>
<section aria-labelledby="team-heading">
<h2 id="team-heading">Our team</h2>
<p>Behind ToyWorld is a small team of playtime enthusiasts who read every review, choose every product with care, and work hard to get your order to you on time.</p>
</section>
<section aria-labelledby="about-cta-heading" className="about-cta">
<h2 id="about-cta-heading">Start exploring</h2>
<p>Discover toys that make every day a little more playful.</p>
<a href="shop.html">Shop all toys</a>
</section>
</main>
 );
}
