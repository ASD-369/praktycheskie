/*
5.2
fetch("seed.json")
    .then(res => {
        console.log("Статус:", res.status);
        console.log("ok:", res.ok);
        return res.json();
    })
    .then(data => {
        console.log("Книг:", data.books.length);
        console.log("Логины:", data.users.map(u => u.login));
    });

 5.2
fetch("nothing.json")
    .then(res => {
        console.log("Статус:", res.status);
        console.log("ok:", res.ok);
    });

5.2
async function testFetch() {
    try {
        await fetch("http://localhost:9/x.json");
    } catch (e) {
        console.log("Имя ошибки:", e.name);
    }
}
testFetch();
*/

/*
// 4.1 Всплытие
document.body.addEventListener("click", () => { console.log("BODY"); });
document.querySelector("#books").addEventListener("click", () => { console.log("books"); });
document.querySelector("tbody").addEventListener("click", () => { console.log("TBODY"); });

// 4.1 Перехват
document.querySelector("#catalog").addEventListener("click", () => { console.log("catalog"); });
document.querySelector("#catalog").addEventListener("click", () => { console.log("catalog capture"); }, true);

// 4.1 stopPropagation
// (Перед этим нажми F5, чтобы сбросить старые обработчики)
document.body.addEventListener("click", () => { console.log("BODY"); });
document.querySelector("tbody").addEventListener("click", (event) => {
    console.log("TBODY");
    event.stopPropagation();
});
*/

/*
3.1. Перемещение и шаблоны
let table = document.querySelector("#books");
let lastRow = table.tBodies[0].lastElementChild;
table.tBodies[0].prepend(lastRow);

let rows = Array.from(table.tBodies[0].rows).sort((a, b) => {
    return a.querySelector(".title").textContent.localeCompare(b.querySelector(".title").textContent, "ru");
});
rows.forEach(row => {
    table.tBodies[0].append(row);
});

let tpl = document.createElement("template");
tpl.innerHTML = '<li>Новый пункт</li>';
let list = document.querySelector("#my-list");
list.append(tpl.content.cloneNode(true));
list.append(tpl.content.cloneNode(true));

3.2. Подписки на события
const loginBtn = document.querySelector("#login-btn");
const loginForm = document.querySelector("#login");

loginBtn.addEventListener("click", () => {
    loginForm.classList.toggle("hidden");
    if (loginForm.classList.contains("hidden")) {
        loginBtn.textContent = "Войти";
    } else {
        loginBtn.textContent = "Закрыть";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        loginForm.classList.add("hidden");
        loginBtn.textContent = "Войти"
    }
});

function firstHandler() { console.log("Первый обработчик"); }
function secondHandler() { console.log("Второй обработчик"); }
let h1 = document.querySelector("h1");
h1.addEventListener("click", firstHandler);
h1.addEventListener("click", secondHandler);
h1.removeEventListener("click", firstHandler);

document.addEventListener("click", (event) => {
    console.log("Тип:", event.type, "Тег:", event.target.tagName, "X:", event.clientX, "Y:", event.clientY);
});
*/

// 6.2
function createRow(book) {
    return $(`
        <tr class="book" data-id="${book.id}" data-available="${book.available}">
            <td class="title">${book.title}</td>
            <td class="author">${book.author}</td>
            <td class="year">${book.year}</td>
            <td class="genre">${book.genre}</td>
            <td class="rating">${book.rating}</td>
            <td><button class="take" ${!book.available ? 'disabled' : ''}>${!book.available ? 'Выдана' : 'Взять'}</button></td>
        </tr>
    `);
}

// 2.5
// function createRow(book) {
//     let tr = document.createElement("tr");
//     tr.className = "book";
//     tr.dataset.id = book.id;
//     tr.dataset.available = book.available;
//     tr.innerHTML = `
//         <td class="title">${book.title}</td>
//         <td class="author">${book.author}</td>
//         <td class="year">${book.year}</td>
//         <td class="genre">${book.genre}</td>
//         <td class="rating">${book.rating}</td>
//         <td><button class="take" ${!book.available ? 'disabled' : ''}>${!book.available ? 'Выдана' : 'Взять'}</button></td>
//     `;
//     return tr;
// }


// 6.2
function renderCatalog(list) {
    let $tbody = $("#books tbody");
    $tbody.empty();
    list.forEach(book => {
        $tbody.append(createRow(book));
    });
}

// 2.5
// function renderCatalog(list) {
//     let table = document.querySelector("#books");
//     table.tBodies[0].innerHTML = "";
//     list.forEach(book => {
//         table.tBodies[0].append(createRow(book));
//     });
// }


// 3.4
let state = { query: "", genre: "", sortKey: null, sortDir: 1 };

function refresh() {
    renderCatalog(library.find(state));
}


// 6.1
$('input[name="q"]').on("input", function() {
    state.query = $(this).val();
    refresh();
});

// 3.4
// const searchInput = document.querySelector('input[name="q"]');
// searchInput.addEventListener("input", (event) => {
//     state.query = event.target.value;
//     refresh();
// });


// 6.1
$('select[name="genre"]').on("change", function() {
    state.genre = $(this).val();
    refresh();
});

// 3.4
// const genreSelect = document.querySelector('select[name="genre"]');
// genreSelect.addEventListener("change", (event) => {
//     state.genre = event.target.value;
//     refresh();
// });


// 6.1
$("thead").on("click", "th[data-sort]", function() {
    let key = $(this).data("sort");
    if (state.sortKey === key) {
        state.sortDir = state.sortDir * -1;
    } else {
        state.sortKey = key;
        state.sortDir = 1;
    }
    refresh();
});

// 4.2
// document.querySelector("thead").addEventListener("click", (event) => {
//     let th = event.target.closest("th[data-sort]");
//     if (!th) return;
//     let key = th.dataset.sort;
//     if (state.sortKey === key) {
//         state.sortDir = state.sortDir * -1;
//     } else {
//         state.sortKey = key;
//         state.sortDir = 1;
//     }
//     refresh();
// });


// 6.1
$("#search-form").on("submit", function(event) {
    event.preventDefault();
});

// 3.4
// document.querySelector("#search-form").addEventListener("submit", (event) => {
//     event.preventDefault();
// });


// 6.1
$("#books tbody").on("click", ".take", function() {
    let bookId = Number($(this).closest("tr").data("id"));
    try {
        library.takeBook(bookId);
        refresh();
        renderMyBooks(library.currentUser.id);
    } catch (e) {
        alert(e.message);
    }
});

// 3.5
// const tableBody = document.querySelector("#books tbody");
// tableBody.addEventListener("click", (event) => {
//     if (event.target.classList.contains("take")) {
//         let bookId = Number(event.target.closest("tr").dataset.id);
//         try {
//             library.takeBook(bookId);
//             refresh();
//             renderMyBooks(library.currentUser.id);
//         } catch (e) {
//             alert(e.message);
//         }
//     }
// });


// 6.2
function renderMyBooks(userId) {
    let $list = $("#my-list");
    $list.empty();
    let myLoans = library.getActiveLoans(userId);

    myLoans.forEach(loan => {
        let book = library.books.find(b => b.id === loan.bookId); // <-- исправлено
        let $li = $(`
            <li>
                ${book.title} — взята ${loan.takenAt} 
                <button class="return-btn" data-loan-id="${loan.id}">Вернуть</button>
            </li>
        `);
        $list.append($li);
    });
}

// 4.5
// function renderMyBooks(userId) {
//     let list = document.querySelector("#my-list");
//     list.innerHTML = "";
//     let myLoans = library.getActiveLoans(userId);
//     myLoans.forEach(loan => {
//         let book = books.find(b => b.id === loan.bookId);
//         let newLi = document.createElement("li");
//         newLi.innerHTML = `
//             ${book.title} — взята ${loan.takenAt} 
//             <button class="return-btn" data-loan-id="${loan.id}">Вернуть</button>
//         `;
//         list.append(newLi);
//     });
// }


// 6.2
function renderAuth() {
    let $authBlock = $("#auth");
    if (library.currentUser) {
        $authBlock.html(`Здравствуйте, ${library.currentUser.name}! <button id="logout-btn">Выйти</button>`);
    } else {
        $authBlock.html(`Гость. <button id="login-btn">Войти</button>`);
    }
}

// 4.3
// function renderAuth() {
//     let authBlock = document.querySelector("#auth");
//     if (library.currentUser) {
//         authBlock.innerHTML = `Здравствуйте, ${library.currentUser.name}! <button id="logout-btn">Выйти</button>`;
//     } else {
//         authBlock.innerHTML = `Гость. <button id="login-btn">Войти</button>`;
//     }
// }


// 4.3
function showMessage(text) {
    alert(text);
}


// 4.3
function act(fn) {
    try {
        fn();
        refresh();
        renderAuth();
        renderMyBooks(library.currentUser ? library.currentUser.id : null);
        if (library.currentUser) {
            renderHistory(library.currentUser.id);
        }
    } catch (e) {
        showMessage(e.message);
    }
}


// 6.1
$("#login-form").on("submit", function(event) {
    event.preventDefault();
    let form = $(this);
    let login = form.find('input[name="login"]').val();
    let password = form.find('input[name="password"]').val();
    
    act(() => {
        library.login(login, password);
        form[0].reset();
        $("#login").addClass("hidden");
    });
});

// 4.3
// document.querySelector("#login-form").addEventListener("submit", (event) => {
//     event.preventDefault();
//     let form = event.target;
//     let login = form.elements.login.value;
//     let password = form.elements.password.value;
//     act(() => {
//         library.login(login, password);
//         form.reset();
//         document.querySelector("#login").classList.add("hidden");
//     });
// });


// 6.1
$("#auth").on("click", function(event) {
    if ($(event.target).attr("id") === "login-btn") {
        $("#login").removeClass("hidden");
    }
    if ($(event.target).attr("id") === "logout-btn") {
        act(() => library.logout());
    }
});

// 4.3
// document.querySelector("#auth").addEventListener("click", (event) => {
//     if (event.target.id === "login-btn") {
//         document.querySelector("#login").classList.remove("hidden");
//     }
//     if (event.target.id === "logout-btn") {
//         act(() => library.logout());
//     }
// });


// 6.1
$("#add-form").on("submit", function(event) {
    event.preventDefault();
    let form = $(this);
    let data = {};
    form.serializeArray().forEach(item => {
        data[item.name] = item.value;
    });
    data.available = form.find('input[name="available"]').prop("checked");

    try {
        library.addBook(data);
        form[0].reset();
        $("#add-error").text("");
        refresh();
        if (library.currentUser) {
            renderMyBooks(library.currentUser.id);
        }
    } catch (e) {
        $("#add-error").text(e.message);
    }
});

// 4.4
// document.querySelector("#add-form").addEventListener("submit", (event) => {
//     event.preventDefault();
//     let form = event.target;
//     let data = Object.fromEntries(new FormData(form));
//     data.available = form.elements.available.checked;
//     try {
//         library.addBook(data);
//         form.reset();
//         document.querySelector("#add-error").textContent = "";
//         refresh();
//         if (library.currentUser) {
//             renderMyBooks(library.currentUser.id);
//         }
//     } catch (e) {
//         document.querySelector("#add-error").textContent = e.message;
//     }
// });


// 6.1
$("#my-list").on("click", ".return-btn", function() {
    let loanId = Number($(this).data("loanId"));
    try {
        library.returnBook(loanId);
        refresh();
        renderMyBooks(library.currentUser.id);
        renderHistory(library.currentUser.id);
    } catch (e) {
        alert(e.message);
    }
});

// 4.5
// document.querySelector("#my-list").addEventListener("click", (event) => {
//     if (event.target.classList.contains("return-btn")) {
//         let loanId = Number(event.target.dataset.loanId);
//         try {
//             library.returnBook(loanId);
//             refresh();
//             renderMyBooks(library.currentUser.id);
//             renderHistory(library.currentUser.id);
//         } catch (e) {
//             alert(e.message);
//         }
//     }
// });


// 6.2
function renderHistory(userId) {
    let $historyList = $("#history");
    if ($historyList.length === 0) return;

    $historyList.empty();
    let historyLoans = library.getHistory(userId);

    historyLoans.forEach(loan => {
        let book = library.books.find(b => b.id === loan.bookId); // <-- исправлено
        let stars = loan.rating ? " " + "★".repeat(loan.rating) : "";
        let $li = $(`
            <li>
                ${book.title} — ${stars}
                <select class="rate-select" data-loan-id="${loan.id}">
                    <option value="">оценить</option>
                    <option value="1">1 ★</option>
                    <option value="2">2 ★★</option>
                    <option value="3">3 ★★★</option>
                    <option value="4">4 ★★★★</option>
                    <option value="5">5 ★★★★★</option>
                </select>
            </li>
        `);
        $historyList.append($li);
    });
}

// 4.5
// function renderHistory(userId) {
//     let historyList = document.querySelector("#history");
//     if (!historyList) return;
//     historyList.innerHTML = "";
//     let historyLoans = library.getHistory(userId);
//     historyLoans.forEach(loan => {
//         let book = books.find(b => b.id === loan.bookId);
//         let newLi = document.createElement("li");
//         let stars = "";
//         if (loan.rating) {
//             stars = " " + "★".repeat(loan.rating);
//         }
//         newLi.innerHTML = `
//             ${book.title} — ${stars}
//             <select class="rate-select" data-loan-id="${loan.id}">
//                 <option value="">оценить</option>
//                 <option value="1">1 ★</option>
//                 <option value="2">2 ★★</option>
//                 <option value="3">3 ★★★</option>
//                 <option value="4">4 ★★★★</option>
//                 <option value="5">5 ★★★★★</option>
//             </select>
//         `;
//         historyList.append(newLi);
//     });
// }


// 6.1
$("#my").on("change", ".rate-select", function() {
    let loanId = Number($(this).data("loanId"));
    let rating = Number($(this).val());
    if (rating) {
        try {
            library.rateLoan(loanId, rating);
            renderHistory(library.currentUser.id);
        } catch (e) {
            alert(e.message);
        }
    }
});

// 4.5
// document.querySelector("#my").addEventListener("change", (event) => {
//     if (event.target.classList.contains("rate-select")) {
//         let loanId = Number(event.target.dataset.loanId);
//         let rating = Number(event.target.value);
//         if (rating) {
//             try {
//                 library.rateLoan(loanId, rating);
//                 renderHistory(library.currentUser.id);
//             } catch (e) {
//                 alert(e.message);
//             }
//         }
//     }
// });


// 6.2
function renderHistoryList() {
    let $mySection = $("#my");
    if ($("#history-title").length > 0) return;
    let $h3 = $("<h3>", { id: "history-title", text: "История" });
    let $ul = $("<ul>", { id: "history" });
    $mySection.append($h3);
    $mySection.append($ul);
}

// 4.5
// function renderHistoryList() {
//     let mySection = document.querySelector("#my");
//     if (document.querySelector("#history-title")) return;
//     let h3 = document.createElement("h3");
//     h3.id = "history-title";
//     h3.textContent = "История";
//     let ul = document.createElement("ul");
//     ul.id = "history";
//     mySection.append(h3);
//     mySection.append(ul);
// }


// 5.3
async function init() {
    try {
        await library.load();
        renderAuth();
        refresh();
        renderHistoryList();
    } catch (e) {
        showMessage("Не удалось загрузить данные: " + e.message);
    }
}

// 5.1
window.addEventListener("resize", () => {
    console.log("Ширина окна:", window.innerWidth);
});

// 5.1
let oldTitle = document.title;
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        document.title = "Вернись";
    } else {
        document.title = oldTitle;
    }
});

// Запуск
init();

// 3.5, 4.5 старые запуски
// renderAuth();
// refresh();
// renderHistoryList();
// if (library.currentUser) {
//     renderHistory(library.currentUser.id);
// }