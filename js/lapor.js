document.addEventListener('DOMContentLoaded', function () {
    // Script untuk menampilkan kolom "Lainnya" pada Judul Laporan
    const reportTitleSelect = document.getElementById('report-title');
    const otherTitleGroup = document.getElementById('other-title-group');
    const otherTitleInput = document.getElementById('other-title');

    reportTitleSelect.addEventListener('change', function () {
        if (this.value === 'lainnya') {
            otherTitleGroup.style.display = 'block';
            otherTitleInput.required = true;
        } else {
            otherTitleGroup.style.display = 'none';
            otherTitleInput.required = false;
            otherTitleInput.value = '';
        }
    });

    // Script untuk mengganti foto profil
    const userProfileImg = document.getElementById('user-profile-img');
    const profileUpload = document.getElementById('profile-upload');

    userProfileImg.addEventListener('click', function () {
        profileUpload.click();
    });

    profileUpload.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                userProfileImg.src = e.target.result;
            }
            reader.readAsDataURL(file);
        }
    });

    // Script untuk handle submit form dan modal
    const reportForm = document.getElementById('report-form');
    const successModal = document.getElementById('success-modal');
    const reportNumberEl = document.getElementById('report-number');
    const closeModalBtn = document.querySelector('.close-modal');

    reportForm.addEventListener('submit', function (e) {
        e.preventDefault(); // Mencegah form submit secara default

        // Generate nomor laporan unik
        const timestamp = Date.now();
        const randomNumber = Math.floor(Math.random() * 9000) + 1000;
        const reportId = `REP-${timestamp.toString().slice(-6)}-${randomNumber}`;

        // Tampilkan nomor di modal
        reportNumberEl.textContent = reportId;

        // Tampilkan modal
        successModal.classList.add('show');

        // Reset form setelah beberapa saat
        setTimeout(() => {
            reportForm.reset();
            // Pastikan kolom judul 'lainnya' juga tersembunyi
            otherTitleGroup.style.display = 'none';
            otherTitleInput.required = false;
        }, 300);
    });

    // Fungsi untuk menutup modal
    const closeModal = () => {
        successModal.classList.remove('show');
    };

    closeModalBtn.addEventListener('click', closeModal);
    successModal.addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });

});