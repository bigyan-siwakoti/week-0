document.addEventListener('DOMContentLoaded', () => {
  
  // Grab all the headings that we gave the 'accordion-header' class to
  const accordions = document.querySelectorAll('.accordion-header');

  // Loop through each heading and tell it to listen for a click
  accordions.forEach(accordion => {
    accordion.addEventListener('click', function() {
      
      // Find the content immediately following the clicked heading
      const content = this.nextElementSibling;

      // If the content is currently open (block), hide it (none)
      if (content.style.display === 'block') {
        content.style.display = 'none';
      } else {
        // Otherwise, show it!
        content.style.display = 'block';
      }
    });
  });
});