const allDetails = document.querySelectorAll('details');

allDetails.forEach(item => {
  item.addEventListener('mouseenter', () => item.setAttribute('open', ''));
  item.addEventListener('mouseleave', () => item.removeAttribute('open'));
});
