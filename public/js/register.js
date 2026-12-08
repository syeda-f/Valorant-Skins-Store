const registerForm = document.getElementById('registerForm');

//validate the registration form before submission
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;
    const phone = document.getElementById('phone').value.replace(/[\s-]/g, '');
    const street = document.getElementById('street').value.trim();
    const landmark = document.getElementById('landmark').value.trim();
    const cityName = document.getElementById('cityName').value.trim();
    const regionName = document.getElementById('regionName').value.trim();
    const countryCode = document.getElementById('countryCode').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();

    const errors = [];

    //validate each field
    if (!name) errors.push('Name is required.');
    if (!email || !email.includes('@')) errors.push('Please enter a valid email address.');
    if (password.length < 6) errors.push('Password must be at least 6 characters.');
    if (password !== confirmPassword) errors.push('Passwords do not match.');
    if (!phone) errors.push('Phone number is required.');
    if (!street) errors.push('Street is required.');
    if (!landmark) errors.push('Landmark is required.');
    if (!cityName) errors.push('City is required.');
    if (!regionName) errors.push('Region is required.');
    if (countryCode.length !== 2) errors.push('Country code must be 2 characters.');
    if (!postalCode || postalCode.length > 8) errors.push('Postal code is required (max 8 characters).');

    if (errors.length > 0) {
      e.preventDefault();
      alert(errors.join('\n'));
    }
  });
}