// 2.1. Текст и разметка

// 1
document.querySelector("h1").textContent = "Библиотека колледжа"

// 2
document.querySelector("#year").textContent = new Date().getFullYear()

// 3
let auth = document.querySelector("#auth");
auth.textContent = "Здравствуйте, Анна!";
auth.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');

// 4
auth.innerHTML = "Здравствуйте, <b>Анна</b>!";
auth.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');
// в первом варинта браузер думает что это текст защет textContent и выводит просто текст,
// а во втором варианте браузер видит тег <b> и деалет текст жирным

// 2.2. Атрибуты и data-*

// 1
console.log(Array.from(document.querySelectorAll("th[data-sort]")).map(cell => cell.dataset.sort))

// 2
document.querySelectorAll(".take").forEach(btn => {
    if (btn.disabled) {
        btn.setAttribute("title", "Книга выдана");
    } else {
        btn.setAttribute("title", "Взять книгу");
    }
});

// 3
const row6 = document.querySelector('tr[data-id="6"]')
row6.dataset.available = "true";
let btn = row6.querySelector(".take");
btn.disabled = false;
btn.textContent = "Взять";

// 2.3. Классы и стили

// 1
document.querySelectorAll("tr.book").forEach(row => {
    let ratingCell = row.querySelector(".rating");
    let rating = Number(ratingCell.textContent);
        if(rating >= 4.5){row.classList.add("highlight");
        }
})

// 2
let loginForm = document.querySelector("#login");
loginForm.classList.remove("hidden");
loginForm.classList.add("hidden")

// 3
let firstRow = document.querySelector("tr.book");
console.log(firstRow.classList.contains("highlight"));
console.log(firstRow.className)

// 4
document.querySelectorAll('tr[data-available="false"]').forEach(row => {
row.style.opacity = "0.5";
});

document.querySelectorAll('tr[data-available="false"]').forEach(row => {
row.style.removeProperty("opacity");
});

// 2.4. Создаём и перемещаем элементы

// 1
let list = document.querySelector("#my-list");
let newLi = document.createElement("li");
newLi.textContent = "Гиперион";
list.append(newLi);

// 2
let newLi_2 = document.createElement("li");
newLi_2.textContent = "Война и мир";
list.prepend(newLi_2);

// 3
let firstLi = list.querySelector("li")
let newLi_3 = document.createElement("li")
newLi_3.textContent = "Собачье сердце"
firstLi.after(newLi_3)

// 4
list.lastElementChild.remove();

// 5
let secondLi = list.children[1];
let newLi_4 = document.createElement("li");
newLi_4.textContent = "Солярис";
secondLi.replaceWith(newLi_4);

// 6
let table = document.querySelector("#books");
let firstCatalogRow = table.tBodies[0].firstElementChild;
let clone = firstCatalogRow.cloneNode(true);
clone.dataset.id = "7";
clone.querySelector(".title").textContent = "Копия";
table.tBodies[0].append(clone);


// 2.5. Каталог из массива

function createRow(book) {
    let tr = document.createElement("tr");
    tr.className = "book";

    tr.dataset.id = book.id;
    tr.dataset.available = book.available;

    let tdTitle = document.createElement("td");
    tdTitle.className = "title";
    tdTitle.textContent = book.title;
    tr.append(tdTitle);

    let tdAuthor = document.createElement("td");
    tdAuthor.className = "author";
    tdAuthor.textContent = book.author;
    tr.append(tdAuthor);

    let tdYear = document.createElement("td");
    tdYear.className = "year";
    tdYear.textContent = book.year;
    tr.append(tdYear);

    let tdGenre = document.createElement("td");
    tdGenre.className = "genre";
    tdGenre.textContent = book.genre;
    tr.append(tdGenre);

    let tdRating = document.createElement("td");
    tdRating.className = "rating";
    tdRating.textContent = book.rating;
    tr.append(tdRating);

    return tr;
}


function renderCatalog(list) {
    let table = document.querySelector("#books");
    
    table.tBodies[0].innerHTML = "";
    
    list.forEach(book => {
        table.tBodies[0].append(createRow(book));
    });
}


renderCatalog(books);
renderCatalog(books.filter(book => book.available));
renderCatalog(books.filter(book => book.genre === "Роман"));
renderCatalog([...books].sort((a, b) => b.year - a.year));
renderCatalog([]);
renderCatalog([{ title: "<i>Тест</i>", author: "Автор", year: 2026, genre: "Роман", rating: 5, available: true }]);

// 2.6. «Мои книги» из loans


function renderMyBooks(userId) {
    let list = document.querySelector("#my-list");
    list.innerHTML = "";

    let myLoans = loans.filter(loan => loan.userId === userId && loan.returnedAt === null);

    myLoans.forEach(loan => {
        let book = books.find(b => b.id === loan.bookId);
        
        let newLi = document.createElement("li");
        newLi.textContent = `${book.title} — взята ${loan.takenAt}`;
        
        list.append(newLi);
    });
}



renderMyBooks(1); // выведет "Мастер и Маргарита" и "Солярис"
renderMyBooks(2); // выведет "Гиперион"
renderMyBooks(99); // очистит список, ничего не добавит