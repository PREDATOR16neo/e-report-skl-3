// Fungsi untuk mengganti form
function showForm(formId) {
    document.querySelectorAll('form').forEach(f => f.classList.add('hidden'));
    document.getElementById(formId).classList.remove('hidden');
}

// Daftar akun yang valid
const users = [
    { username: 'admin', password: '123' },
    { username: 'yanto', password: 'yanto' },
    { username: 'Matto Ceo', password: 'billionaire' },
    { username: 'admin kak lathif', password: 'admin' },
    { username: 'IDNBS', password: 'ADMIN IDN' }
];

// Event login
document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const user = document.getElementById('loginUser').value.trim().toLowerCase();
    const pass = document.getElementById('loginPass').value.trim();

    const found = users.find(
        u => u.username.toLowerCase() === user && u.password === pass
    );

    if (found) {
        alert('Login berhasil 🎉 Selamat datang, ' + found.username + '!');
        window.location.href = 'index.html'; // Ganti dengan halaman tujuan setelah login
    } else {
        alert('❌ Username atau password salah!');
    }
});

// Event register
document.getElementById('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Akun berhasil dibuat! Silakan login.');
    showForm('loginForm');
});

// Event lupa password
document.getElementById('forgotForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Link reset password telah dikirim ke email Anda!');
    showForm('loginForm');
});