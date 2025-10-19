const supabaseUrl = 'https://ppyqslwbwzryqniwxvbb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBweXFzbHdid3pyeXFuaXd4dmJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1MDc1MTcsImV4cCI6MjA3NjA4MzUxN30.B9kOb3JLtZHzMr5prjqkUN9qY-48WVR9Q3b0Fndx0p0'
const client = supabase.createClient(supabaseUrl, supabaseKey)

const emailEl = document.getElementById('email');
const passEl = document.getElementById('password'); 
const errorEl = document.getElementById('error');
const btn = document.getElementById('signupBtn');

// signup with supabase
btn.addEventListener('click', async () => {
  const email = emailEl.value;
  const password = passEl.value;
  errorEl.textContent = '';

  if (!email || !password) {
    errorEl.textContent = 'Enter email and password.';
    return;
  }

  try {
    const { data, error } = await client.auth.signUp({
      email,
      password,
    });

    if (error) {
      errorEl.textContent = error.message;
      return;
    }

    alert('Signup successful! Please check your email for verification.');
    window.location.href = 'signin.html';
  } catch (err) {
    errorEl.textContent = 'Something went wrong. Try again.';
    console.error(err);
  }
});
