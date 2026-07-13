// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {

  // Select elements
  const colorBox = document.getElementById('color-box');
  const changeBtn = document.getElementById('change-color-btn');

  // Function to generate a random hex color
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  // Add click event listener to the button
  changeBtn.addEventListener('click', function() {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
  
});