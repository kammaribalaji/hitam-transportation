const res = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ rollNumber: 'ADMIN001', password: 'hitam123' }),
});
const data = await res.json();
console.log('STATUS:', res.status);
console.log('RESPONSE:', JSON.stringify(data, null, 2));
