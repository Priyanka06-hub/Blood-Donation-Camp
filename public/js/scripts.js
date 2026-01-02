function showForm(formId) {
    const forms = document.querySelectorAll('.form-section');
    forms.forEach(form => {
        form.classList.add('hidden-form');
    });

    const activeForm = document.getElementById(formId);
    if (activeForm) {
        activeForm.classList.remove('hidden-form');
    }
}
