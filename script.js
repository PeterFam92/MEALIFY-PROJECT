// Dark mode functionality
const darkModeToggle = document.querySelector('nav a i.fas.fa-moon');
const body = document.body;

// Check if user has a saved preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
  darkModeToggle.classList.remove('fa-moon');
  darkModeToggle.classList.add('fa-sun');
}

// Toggle dark mode
darkModeToggle.addEventListener('click', function(e) {
  e.preventDefault();
  
  body.classList.toggle('dark-mode');
  
  // Update icon
  if (body.classList.contains('dark-mode')) {
    darkModeToggle.classList.remove('fa-moon');
    darkModeToggle.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    darkModeToggle.classList.remove('fa-sun');
    darkModeToggle.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
  }
}); 