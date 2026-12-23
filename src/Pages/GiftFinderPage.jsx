import React from 'react';

export default function GiftFinderPage(){
 return (
<main>
<section aria-labelledby="gift-finder-heading">
<p>THE GIFT FINDER</p>
<h1 id="gift-finder-heading">Good gifts. Big little smiles.</h1>
<p>Find a toy they'll love by age, interest, or budget.</p>
<form action="gift-finder.html" method="get">
<fieldset>
<legend>Age</legend>
<input type="radio" id="age-1" name="age" value="1" />
<label htmlFor="age-1">1+</label>
<input type="radio" id="age-2" name="age" value="2" />
<label htmlFor="age-2">2+</label>
<input type="radio" id="age-3" name="age" value="3" />
<label htmlFor="age-3">3+</label>
<input type="radio" id="age-4" name="age" value="4" />
<label htmlFor="age-4">4+</label>
</fieldset>
<fieldset>
<legend>Interest</legend>
<input type="checkbox" id="interest-building" name="interest" value="building" />
<label htmlFor="interest-building">Building toys</label>
<input type="checkbox" id="interest-plush" name="interest" value="plush" />
<label htmlFor="interest-plush">Plush friends</label>
<input type="checkbox" id="interest-arts" name="interest" value="arts" />
<label htmlFor="interest-arts">Arts & crafts</label>
<input type="checkbox" id="interest-games" name="interest" value="games" />
<label htmlFor="interest-games">Games & puzzles</label>
<input type="checkbox" id="interest-outdoor" name="interest" value="outdoor" />
<label htmlFor="interest-outdoor">Outdoor play</label>
</fieldset>
<fieldset>
<legend>Budget</legend>
<label htmlFor="budget">Maximum price (₹)</label>
<input type="number" id="budget" name="budget" min="0" step="50" value="1000" />
</fieldset>
<button type="submit">Find a gift</button>
</form>
</section>
</main>
 );
}
