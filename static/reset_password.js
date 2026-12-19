// Get HTML elements
const resetForm = document.getElementById('reset-password-form');

const resetNewPassword = document.getElementById('new-password');
const resetConfirmPassword = document.getElementById('confirm-password');

const resetNewFeedback = document.getElementById('reset-new-feedback');
const resetConfirmFeedback = document.getElementById('reset-confirm-feedback');


// Password matching function
function checkResetPasswordMatch() {

    const newPassword = resetNewPassword.value;
    const confirmPassword = resetConfirmPassword.value;

    if (!confirmPassword) {
        resetConfirmFeedback.textContent = '';

        resetConfirmFeedback.classList.remove('error', 'success');

        resetConfirmPassword.classList.remove('input-error', 'input-success');

        return;
    }

    if (newPassword !== confirmPassword) {

        resetConfirmFeedback.textContent = '✕ Passwords do not match';

        resetConfirmFeedback.classList.remove('success');
        resetConfirmFeedback.classList.add('error');

        resetConfirmPassword.classList.remove('input-success');
        resetConfirmPassword.classList.add('input-error');

    } else {

        resetConfirmFeedback.textContent = '✓ Passwords match';

        resetConfirmFeedback.classList.remove('error');
        resetConfirmFeedback.classList.add('success');

        resetConfirmPassword.classList.remove('input-error');
        resetConfirmPassword.classList.add('input-success');

    }
}


// New Password input listener
resetNewPassword.addEventListener('input', function() {

    resetNewFeedback.textContent = '';
    resetNewFeedback.classList.remove('error', 'success');

    resetNewPassword.classList.remove('input-error', 'input-success');

    checkResetPasswordMatch();

});


// Confirm Password input listener
resetConfirmPassword.addEventListener('input', checkResetPasswordMatch);

resetForm.addEventListener('submit', function(event) {

    const newPassword = resetNewPassword.value;
    const confirmPassword = resetConfirmPassword.value;

    let hasError = false;

    // New Password validation
    if (!newPassword) {

        resetNewFeedback.textContent = 'New password cannot be empty.';
        resetNewFeedback.classList.add('error');

        resetNewPassword.classList.remove('input-success');
        resetNewPassword.classList.add('input-error');

        hasError = true;
    }

    // Confirm Password validation
    if (!confirmPassword) {

        resetConfirmFeedback.textContent = 'Please confirm your password.';
        resetConfirmFeedback.classList.remove('success');
        resetConfirmFeedback.classList.add('error');

        resetConfirmPassword.classList.remove('input-success');
        resetConfirmPassword.classList.add('input-error');

        hasError = true;

    } else if (newPassword !== confirmPassword) {

        resetConfirmFeedback.textContent = 'Passwords do not match.';
        resetConfirmFeedback.classList.remove('success');
        resetConfirmFeedback.classList.add('error');

        resetConfirmPassword.classList.remove('input-success');
        resetConfirmPassword.classList.add('input-error');

        hasError = true;
    }

    if (hasError) {
        event.preventDefault();
    }

});