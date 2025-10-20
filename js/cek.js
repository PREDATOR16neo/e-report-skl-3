document.addEventListener('DOMContentLoaded', function () {
    // Data laporan dummy untuk simulasi
    const dummyReports = {
        "REP-123456-1111": { name: "Budi Santoso", title: "Kerusakan Hardware", status: 2 },
        "REP-654321-2222": { name: "Ani Yudhoyono", title: "Gangguan Jaringan", status: 4 },
        "REP-789012-3333": { name: "Citra Lestari", title: "Masalah Software", status: 3 },
        "REP-987654-4444": { name: "Dewi Anggraini", title: "Permintaan Akses", status: 1 }
    };

    const checkForm = document.getElementById('check-form');
    const reportIdInput = document.getElementById('report-id-input');
    const resultContainer = document.getElementById('result-container');
    const errorMessage = document.getElementById('error-message');

    const resultId = document.getElementById('result-id');
    const resultName = document.getElementById('result-name');
    const resultTitle = document.getElementById('result-title');

    const flowSteps = document.querySelectorAll('.flow-step');
    const flowArrows = document.querySelectorAll('.flow-arrow');

    checkForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const reportId = reportIdInput.value.trim().toUpperCase();

        // Reset UI
        resultContainer.style.display = 'none';
        errorMessage.style.display = 'none';
        flowSteps.forEach(step => step.classList.remove('active', 'completed'));
        flowArrows.forEach(arrow => arrow.classList.remove('completed'));

        if (dummyReports[reportId]) {
            const report = dummyReports[reportId];

            // Isi data laporan
            resultId.textContent = reportId;
            resultName.textContent = report.name;
            resultTitle.textContent = report.title;

            // Update status visual
            for (let i = 1; i <= 4; i++) {
                const currentStep = document.getElementById(`step-${i}`);
                if (i < report.status) {
                    currentStep.classList.add('completed');
                    if (i < 4) {
                        document.getElementById(`arrow-${i}`).classList.add('completed');
                    }
                } else if (i === report.status) {
                    currentStep.classList.add('active');
                }
            }
            if (report.status === 4) {
                document.getElementById('step-4').classList.add('completed');
            }

            // Tampilkan hasil
            resultContainer.style.display = 'block';

        } else {
            // Tampilkan pesan error
            errorMessage.style.display = 'block';
        }
    });
});