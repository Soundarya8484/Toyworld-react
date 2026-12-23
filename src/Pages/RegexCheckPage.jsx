import React from 'react';

export default function RegexCheckPage(){
 return (
<main style={{"maxWidth": "40rem", "margin": "3rem auto", "padding": "0 1.5rem"}}>
<h1>Regular expression validation</h1>
<p>Type a value in each box and press <strong>Check</strong>. The result appears in a pop-up.</p>
<form id="regex-form" noValidate>
<label htmlFor="r-name">Name (letters only, 2 to 50)</label>
<input type="text" id="r-name" />
<label htmlFor="r-email">Email address</label>
<input type="text" id="r-email" />
<label htmlFor="r-mobile">Indian mobile (10 digits, starts with 6 to 9)</label>
<input type="text" id="r-mobile" />
<label htmlFor="r-pin">PIN code (6 digits, does not start with 0)</label>
<input type="text" id="r-pin" />
<label htmlFor="r-password">Password (8+ characters, one capital, one number, one symbol)</label>
<input type="text" id="r-password" />
<button type="button" id="check-all">Check all</button>
</form>
</main>
 );
}
