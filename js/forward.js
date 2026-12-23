/* forward.js — oksat*.html, the Quiz pages' old addresses: go to the same page
   under its new name, query and hash kept. Only the file name is taken from the
   URL, so the target is always a page beside this one. */
location.replace(location.pathname.split('/').pop().replace(/^oksat/, 'quiz') + location.search + location.hash);
