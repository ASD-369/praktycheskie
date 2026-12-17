// 1. Массив всех строк tr.book
function getBookRows() {
    return Array.from(document.querySelectorAll("tr.book"));
}

// 2. Строка по data-id или null
function getRowByBookId(id) {
    return document.querySelector(`tr[data-id="${id}"]`);
}

// 3. Названия доступных книг
function getAvailableTitles() {
    return Array.from(document.querySelectorAll('tr[data-available="true"] .title')).map(cell => cell.textContent);
}

// 4. Названия книг, чей автор содержит text (без учёта регистра)
function findByAuthor(text) {
    let authors = document.querySelectorAll(".author");
    
    let filtered = Array.from(authors).filter(
        author => author.textContent.toLowerCase().includes(text.toLowerCase())
    );
    
    return filtered.map(author => author.parentElement.querySelector(".title").textContent);
}

// 5. Строка, в которой лежит кнопка (через closest)
function getRowFromButton(btn) {
    return btn.closest("tr.book");
}

// 6. Массив объектов (как в задаче 6 разбора)
function readBooks() {
    return getBookRows().map(row => {
        return {
            id: row.dataset.id,
            title: row.querySelector(".title").textContent,
            author: row.querySelector(".author").textContent,
            year: row.querySelector(".year").textContent,
            genre: row.dataset.genre,
            available: row.dataset.available === "true"
        };
    });
}