const usernameInput = document.getElementById('username');
const saveBtn = document.getElementById('save-btn');
const clearBtn = document.getElementById('clear-btn');
const displayName = document.getElementById('display-name');

function showSavedName() {
    const savedName = localStorage.getItem('username');
    if (savedName) {
        displayName.textContent = `Saved Name => ${savedName}`;
    } else {
        displayName.textContent = '';
    }
}

saveBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();
    if (name) {
        localStorage.setItem('username', name);
        showSavedName();
    }
});

clearBtn.addEventListener('click', () => {
    localStorage.removeItem('username');
    displayName.textContent = '';
    usernameInput.value = '';
});

//Assigment Description:
//Create a simple web page that allows users to save their name in local storage and display it on the page. The page has an input field for the name, a "Save" button, and a "Clear" button to remove the saved name from local storage.

//When the user enters their name and clicks "Save", the name should be stored in local storage and displayed on the page. When the user clicks "Clear", the name should be removed from local storage and the display should be cleared.