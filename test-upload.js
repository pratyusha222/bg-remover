const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch');

async function test() {
  const formData = new FormData();
  formData.append('image', fs.createReadStream('cheeseburgers.webp'));

  try {
    const res = await fetch('http://127.0.0.1:5000/remove-bg', {
      method: 'POST',
      body: formData
    });
    console.log('Status:', res.status);
    const text = await res.text();
    console.log('Response:', text.substring(0, 100));
  } catch (err) {
    console.error('Error:', err);
  }
}

test();
