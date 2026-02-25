const firebaseConfig = {
apiKey: API_KEY,
  authDomain: AUTH_DOMAIN,
  databaseURL: DATABASE_URL,
  projectId: PROJECT_ID,
  storageBucket: STORAGE_BUCKET,
  messagingSenderId: MESSAGING_SENDER_ID,
appId: APP_ID
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const stdIdInput = document.getElementById("stdId");
const nameInput = document.getElementById("name");
const regularInput = document.getElementById("regular");
const outputDiv = document.getElementById("output");


document.getElementById("addBtn").addEventListener("click", () => {

    const id = stdIdInput.value.trim();
    const name = nameInput.value.trim();
    const regular = regularInput.value.trim();

    if (!id || !name || !regular) {
        alert("All fields are required!");
        return;
    }

    db.ref("students/" + id).set({
        name: name,
        regular: regular
    })
    .then(() => {
        outputDiv.innerHTML = `<span style="color:green">Student ${id} added successfully!</span>`;
       
        stdIdInput.value = "";
        nameInput.value = "";
        regularInput.value = "";
    })
    .catch((error) => {
        outputDiv.innerHTML = `<span style="color:red">Error: ${error.message}</span>`;
    });
});


document.getElementById("readBtn").addEventListener("click", () => {

    const id = stdIdInput.value.trim();
    if (!id) {
        alert("Enter Student ID to read!");
        return;
    }

    db.ref("students/" + id).once("value")
    .then((snapshot) => {

        if (snapshot.exists()) {
            const data = snapshot.val();

            nameInput.value = data.name || "";
            regularInput.value = data.regular || "";

            outputDiv.innerHTML = `
                <strong>Data Retrieved:</strong><br>
                Name: ${data.name}<br>
                Regular: ${data.regular}
            `;
        } else {
            outputDiv.innerHTML = `<span style="color:red">No student found with ID: ${id}</span>`;
        }

    })
    .catch((error) => {
        outputDiv.innerHTML = `<span style="color:red">Error: ${error.message}</span>`;
    });
});


document.getElementById("updateBtn").addEventListener("click", () => {

    const id = stdIdInput.value.trim();
    const name = nameInput.value.trim();
    const regular = regularInput.value.trim();

    if (!id) {
        alert("Enter Student ID to update!");
        return;
    }

    db.ref("students/" + id).update({
        name: name,
        regular: regular
    })
    .then(() => {
        outputDiv.innerHTML = `<span style="color:#b8860b">Student ${id} updated successfully!</span>`;
    })
    .catch((error) => {
        outputDiv.innerHTML = `<span style="color:red">Error: ${error.message}</span>`;
    });
});


document.getElementById("deleteBtn").addEventListener("click", () => {

    const id = stdIdInput.value.trim();
    if (!id) {
        alert("Enter Student ID to delete!");
        return;
    }

    db.ref("students/" + id).remove()
    .then(() => {
        outputDiv.innerHTML = `<span style="color:red">Student ${id} deleted successfully!</span>`;

        stdIdInput.value = "";
        nameInput.value = "";
        regularInput.value = "";
    })
    .catch((error) => {
        outputDiv.innerHTML = `<span style="color:red">Error: ${error.message}</span>`;
    });
});
