document.addEventListener('DOMContentLoaded', function () {
    const titleInput = document.querySelector('#title');
    const charCount = document.querySelector('#charCount');

    if (titleInput) {
        titleInput.focus();
        titleInput.addEventListener('input', function () {
            if (charCount) {
                charCount.textContent = `${titleInput.value.length} / 200 characters`;
            }
        });
    }

    document.querySelectorAll('.delete-form').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!window.confirm('Delete this task?')) {
                event.preventDefault();
            }
        });
    });

    console.log('Task Tracker JavaScript loaded.');
});
