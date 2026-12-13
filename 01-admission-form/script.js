const form = document.querySelector('#form');
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const course = document.querySelector('#course').value;
  const terms = document.querySelector('#terms').checked;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  document.querySelector('#nameErr').textContent = name ? '' : 'Name is required';
  document.querySelector('#emailErr').textContent = validEmail ? '' : 'Enter a valid email';
  document.querySelector('#courseErr').textContent = course ? '' : 'Select a course';
  document.querySelector('#termsErr').textContent = terms ? '' : 'Accept the terms';

  const valid = name && validEmail && course && terms;
  document.querySelector('#success').textContent = valid
    ? `Admission submitted for ${name}.`
    : '';
});
