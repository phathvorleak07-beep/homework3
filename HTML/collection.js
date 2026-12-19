document.getElementById('bookForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;

    
    const tableBody = document.querySelector('#bookTable tbody');
    const newRow = tableBody.insertRow(); //new row
    const titleCell = newRow.insertCell(0); //new cell #1
    const authorCell = newRow.insertCell(1); //new cell #2

    titleCell.textContent = title;
    authorCell.textContent = author;

    document.getElementById('bookForm').reset();
    document.getElementById('bookTitle').focus();
});
