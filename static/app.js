//Add javascript
const openAdd = document.getElementById('open-add'); // gets the whole HTML element
const closeAdd = document.getElementById('close-btn'); // gets the whole HTML element
const addDialog = document.getElementById('add-dialog'); // gets the whole HTML element
const addForm = addDialog.querySelector("form");
const addButton = document.getElementById("button-add")

function checkAddForm(){
   addButton.disabled = !addForm.checkValidity();
};
checkAddForm();
addForm.addEventListener("input", checkAddForm);
addForm.addEventListener("change", checkAddForm);

openAdd.addEventListener("click", function(event){ //detects if the add application button was click
    event.preventDefault(); //prevents the default action of the button to happen
    addDialog.showModal(); // shows the dialog pop up
});

closeAdd.addEventListener("click", function(){
    addForm.reset();
    addDialog.close(); // closes the dialog
});

//edit javascript
const editButtons = document.querySelectorAll(".edit-btn"); // gets all element that has the edit-btn class on them
const editDialog = document.getElementById("edit-dialog"); 
const closeEdit = document.getElementById('close-edit'); 
const buttonEdit = document.getElementById('button-edit');
const editForm = document.getElementById('edit-form');

let originalValues = [];

editButtons.forEach(function (button) { //button is the variable that catches each button that is being iterated
    button.addEventListener("click", function () { 

        const applicationId = button.dataset.id; //gets the object value directly 

        document.getElementById("edit-form").action = `/edit-job/${applicationId}`; // sets the url address where the data will be sent

        fetch(`/edit-job/${applicationId}`) // a GET request to get the data that was set to be edited
        .then(response => response.json()) // receives the response data coming flask and converts it to json
        .then(data => { // data is the js object coming from json conversion on the first .then
            document.getElementById("edit-job-name").value = data.job_name; // sets the value to job_name
            document.getElementById("edit-company-name").value = data.company; // sets the value to company
            document.getElementById("edit-date-applied").value = data.date_applied; // sets the value to date_applied
            document.getElementById("edit-status").value = data.status; // sets the value to  status
            document.getElementById("edit-description").value = data.description; // sets the value to description
            document.getElementById("edit-followup-date").value = data.followup_date; // sets the value to followup_date
            document.getElementById("edit-job-link").value = data.job_link; // sets the value to job_link
            document.getElementById("edit-notes").value = data.notes; // // sets the value to notes
            // those job_name, company, date_applied and others are variable comes from app py
            originalValues = Array.from(formFields).map(function(field){
                return field.value;
            });
            buttonEdit.disabled = true;
            editDialog.showModal();
        closeEdit.addEventListener("click", function(){
            editDialog.close();
        });
        });
    });

const formFields = editForm.querySelectorAll("input, select, textarea");

function checkForChange(){
    const hasChanged = Array.from(formFields).some(function(field, index){
        return field.value !== originalValues[index];
    });
    buttonEdit.disabled = !hasChanged;
};

formFields.forEach(function (field){
    field.addEventListener("input", function(){
        checkForChange();
    });
    field.addEventListener("change", function(){
        checkForChange();
    });
}); 
});

//Delete
const deleteButtons = document.querySelectorAll(".delete-btn");
const deleteDialog = document.getElementById("delete-dialog");
const deleteForm = document.getElementById("delete-form");
const cancelDelete = document.getElementById("cancel-delete");

deleteButtons.forEach(function(button){
    button.addEventListener("click", function(){
        deleteForm.action = button.dataset.action;
        deleteDialog.showModal();
    });
});


cancelDelete.addEventListener("click", function(){
    deleteDialog.close();
});

const flashMessages = document.querySelectorAll(".flash");

flashMessages.forEach(function(message){
    setTimeout(function(){
        message.classList.add("fade-out");

        setTimeout(function(){
            message.remove();
        }, 300);
    }, 1500);
});

//view
const viewButtons = document.querySelectorAll(".view-btn");

const viewDialog = document.getElementById("view-dialog");
const closeView = document.getElementById("close-view");

viewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const applicationId = button.dataset.id;

        fetch(`/edit-job/${applicationId}`)
        .then(response => response.json())
        .then(data => {

            document.getElementById("view-job-name").textContent = data.job_name;
            document.getElementById("view-company").textContent = data.company;
            document.getElementById("view-date-applied").textContent = data.date_applied;
            document.getElementById("view-status").textContent = data.status;

            document.getElementById("view-description").textContent = data.description || "Not provided";
            document.getElementById("view-followup-date").textContent = data.followup_date || "Not provided";
            document.getElementById("view-notes").textContent = data.notes || "Not provided";

        const linkContainer = document.getElementById("view-job-link-container");

        linkContainer.replaceChildren();

        if (data.job_link) {
            const link = document.createElement("a");

            link.href = data.job_link;
            link.textContent = data.job_link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            linkContainer.appendChild(link);
        } else {
            linkContainer.textContent = "Not provided";
        }

            viewDialog.showModal();
        });

    });

});

// Close View Details dialog
closeView.addEventListener("click", function() {
    viewDialog.close();
});

//sidebar
const openStats = document.getElementById('open-stats');
const closeStats = document.getElementById('close-stats');
const statSidebar = document.getElementById('stats-sidebar');

openStats.addEventListener("click", function(){
    statSidebar.classList.add("open");
    const statCard = document.querySelectorAll(".stat-card");
    statCard.forEach(function(card){
        const statNum = card.querySelector(".stat-number");
        const target = Number(statNum.dataset.target);
        if (target === 0){
            return;
        };
        let current = 0;
        const counter = setInterval(function(){
            current += 1;
            statNum.textContent = current;
            if (current >= target) {
                clearInterval(counter);
            };
        }, 200);
    });
});

closeStats.addEventListener("click", function(){
    statSidebar.classList.remove("open");
});

//profile
const profileDialog = document.getElementById('profile-dialog');
const openProfile = document.getElementById('open-profile');
const closeProfile = document.getElementById('close-profile');
const passwordSection = document.querySelector('.profile-password');
const profileEyeButtons = document.querySelectorAll('#profile-dialog .toggle-password');
const profileUsername = document.getElementById('username');
const usernameFeedback = document.getElementById('username-feedback')
const profileEmail = document.getElementById('email');
const emailFeedback = document.getElementById('email-feedback');
const profileCurrentPassword = document.getElementById('profile-current-password');
const currentPasswordFeedback = document.getElementById('current-password-feedback');
const profileNewPassword = document.getElementById('profile-new-password');
const profileConfirmPassword = document.getElementById('profile-confirm-password');
const newPasswordFeedback = document.getElementById('new-password-feedback');
const confirmPasswordFeedback = document.getElementById('confirm-password-feedback');
const profileForm = document.getElementById('profile-form');

//profile open and close
openProfile.addEventListener('click', function(){
    profileForm.reset();
    passwordSection.open = false;
    profileDialog.showModal();
});
closeProfile.addEventListener("click", function(){
    profileDialog.close();
});

//passwords eye icon open and close
profileEyeButtons.forEach(function(button){
    const targetInputID = button.dataset.target;
    const passwordInput = document.getElementById(targetInputID);
    const eyeOpen = button.querySelector(".eye-open");
    const eyeClosed = button.querySelector(".eye-closed");

    button.addEventListener('click', function(){
        const isHidden = passwordInput.type === "password";
       
        passwordInput.type = isHidden ? 'text' : 'password';

        eyeOpen.style.display = isHidden ? 'block' : 'none';
        eyeClosed.style.display = isHidden ? 'none' : 'block';
    });
});

//edit profile Input validation
profileUsername.addEventListener('input', function(){
    const userName = profileUsername.value.trim();

    if (!userName){
        usernameFeedback.textContent = "";
        usernameFeedback.classList.remove("error", "success");
        profileUsername.classList.remove('input-error', 'input-success');
        return;
    }

    fetch(`/check-username?username=${encodeURIComponent(userName)}`)
        .then(response => response.json())
        .then(data => {
            if (data.available) {
                usernameFeedback.textContent = '✓ Username available';
                usernameFeedback.classList.remove('error');
                usernameFeedback.classList.add('success');
                profileUsername.classList.remove('input-error');
                profileUsername.classList.add('input-success');
            } else {
                usernameFeedback.textContent = '✕ Username already taken';
                usernameFeedback.classList.remove('success');
                usernameFeedback.classList.add('error');
                profileUsername.classList.remove('input-success');
                profileUsername.classList.add('input-error');
            }
        });
});

profileEmail.addEventListener('input', function(){
    const email = profileEmail.value.trim();

    if (!email) {
        emailFeedback.textContent = "";
        emailFeedback.classList.remove("error", "success");
        profileEmail.classList.remove("input-error", "input-success");
        return;
    }

    fetch(`/check-email?email=${encodeURIComponent(email)}`)
        .then(response => response.json())
        .then(data => {
            if (data.available) {
                emailFeedback.textContent = '✓ Email available';
                emailFeedback.classList.remove("error");
                emailFeedback.classList.add("success");
                profileEmail.classList.remove('input-error');
                profileEmail.classList.add('input-success');
            } else {
                emailFeedback.textContent = '✕ Email already taken';
                emailFeedback.classList.remove('success');
                emailFeedback.classList.add('error');
                profileEmail.classList.remove('input-success')
                profileEmail.classList.add('input-error')
            }
        });
});

// CURRENT PASSWORD - REAL-TIME VERIFICATION

profileCurrentPassword.addEventListener('input', function() {

    const currentPassword = profileCurrentPassword.value;

    if (!currentPassword) {
        currentPasswordFeedback.textContent = '';
        currentPasswordFeedback.classList.remove('error', 'success');

        profileCurrentPassword.classList.remove('input-error', 'input-success');
        return;
    }

    fetch('/check-current-password', {
        method: 'POST',
        body: new URLSearchParams({
            current_password: currentPassword
        })
    })
    .then(response => response.json())
    .then(data => {

        if (profileCurrentPassword.value !== currentPassword) return;

        if (data.valid) {
            currentPasswordFeedback.textContent = '✓ Current password verified';
            currentPasswordFeedback.classList.remove('error');
            currentPasswordFeedback.classList.add('success');

            profileCurrentPassword.classList.remove('input-error');
            profileCurrentPassword.classList.add('input-success');

        } else {
            currentPasswordFeedback.textContent = '✕ Current password is incorrect';
            currentPasswordFeedback.classList.remove('success');
            currentPasswordFeedback.classList.add('error');

            profileCurrentPassword.classList.remove('input-success');
            profileCurrentPassword.classList.add('input-error');
        }

    });

});


// NEW PASSWORD AND CONFIRM PASSWORD MATCHING

function checkPasswordMatch() {

    const newPassword = profileNewPassword.value;
    const confirmPassword = profileConfirmPassword.value;

    if (!confirmPassword) {
        confirmPasswordFeedback.textContent = '';
        confirmPasswordFeedback.classList.remove('error', 'success');

        profileConfirmPassword.classList.remove('input-error', 'input-success');
        return;
    }

    if (newPassword !== confirmPassword) {
        confirmPasswordFeedback.textContent = '✕ Passwords do not match';
        confirmPasswordFeedback.classList.remove('success');
        confirmPasswordFeedback.classList.add('error');

        profileConfirmPassword.classList.remove('input-success');
        profileConfirmPassword.classList.add('input-error');

    } else {
        confirmPasswordFeedback.textContent = '✓ Passwords match';
        confirmPasswordFeedback.classList.remove('error');
        confirmPasswordFeedback.classList.add('success');

        profileConfirmPassword.classList.remove('input-error');
        profileConfirmPassword.classList.add('input-success');
    }
}


// NEW PASSWORD INPUT

profileNewPassword.addEventListener('input', function() {

    if (profileNewPassword.value) {
        newPasswordFeedback.textContent = '';
        newPasswordFeedback.classList.remove('error', 'success');

        profileNewPassword.classList.remove('input-error', 'input-success');
    }

    checkPasswordMatch();

});


// CONFIRM PASSWORD INPUT

profileConfirmPassword.addEventListener('input', checkPasswordMatch);

profileForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    let hasError = false;

    const userName = profileUsername.value.trim();
    const email = profileEmail.value.trim();

    // Username validation
    if (!userName) {
        usernameFeedback.textContent = 'Username cannot be empty.';
        usernameFeedback.classList.remove('success');
        usernameFeedback.classList.add('error');

        profileUsername.classList.remove('input-success');
        profileUsername.classList.add('input-error');

        hasError = true;
    }

    // Email validation
    if (!email) {
        emailFeedback.textContent = 'Email cannot be empty.';
        emailFeedback.classList.remove('success');
        emailFeedback.classList.add('error');

        profileEmail.classList.remove('input-success');
        profileEmail.classList.add('input-error');

        hasError = true;

    } else if (profileEmail.validity.typeMismatch) {
        emailFeedback.textContent = 'Please enter a valid email address.';
        emailFeedback.classList.remove('success');
        emailFeedback.classList.add('error');

        profileEmail.classList.remove('input-success');
        profileEmail.classList.add('input-error');

        hasError = true;
    }

    if (hasError) return;

    try {

        const response = await fetch(profileForm.action, {
            method: 'POST',
            body: new FormData(profileForm)
        });

        if (response.redirected) {
            window.location.assign(response.url);
            return;
        }

        const data = await response.json();

        if (!response.ok) {

            const fields = {
                current_password: {
                    input: profileCurrentPassword,
                    feedback: currentPasswordFeedback
                },

                new_password: {
                    input: profileNewPassword,
                    feedback: newPasswordFeedback
                },

                confirm_password: {
                    input: profileConfirmPassword,
                    feedback: confirmPasswordFeedback
                }
            };

            const field = fields[data.field];

            if (field) {
                field.feedback.textContent = `✕ ${data.message}`;

                field.feedback.classList.remove('success');
                field.feedback.classList.add('error');

                field.input.classList.remove('input-success');
                field.input.classList.add('input-error');
            }

            return;
        }

    } catch (error) {
        console.error('Profile update failed:', error);
    }

});