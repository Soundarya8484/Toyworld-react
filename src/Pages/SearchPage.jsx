import React from 'react';

export default function SearchPage(){
 return (
<main>
<section aria-labelledby="search-heading">
<h1 id="search-heading">Search results</h1>
<p id="search-summary"></p>
<ul id="search-results" className="search-results"></ul>
<p id="search-empty" className="search-empty" hidden>No toys matched your search. Try a different word, such as "dino", "bear", or "rocket".</p>
</section>
</main>
 );
}
