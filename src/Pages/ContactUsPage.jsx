import React from 'react';

export default function ContactUsPage(){
 return (
<main>
<section aria-labelledby="contact-heading">
<h1 id="contact-heading">Contact us</h1>
<p>We're here to help. Send us a message or call us, and our team will get back to you as soon as possible.</p>
<img className="page-photo" src="/assets/homepage/images/contact-toy-shop-staff.jpg" alt="Smiling shop staff helping a girl choose a toy in a bright toy shop" width="5160" height="3440" />
</section>
<section aria-labelledby="form-heading">
<h2 id="form-heading">Send us a message</h2>
<div id="enquiry-app"></div>
</section>
<section aria-labelledby="details-heading">
<h2 id="details-heading">Our details</h2>
<ul>
<li><h3>Address</h3><p>Shanthinagar, Electronic City Phase 2, Bangalore 560100</p></li>
<li><h3>Phone</h3><p>+91 9742781243</p></li>
<li><h3>Email</h3><p>support@toyworld.com</p></li>
<li><h3>Opening hours</h3><p>Mon–Sun, 10 AM – 10 PM</p></li>
</ul>
</section>
</main>
 );
}
