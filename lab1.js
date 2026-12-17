// 1.1. Паспорт страницы (BOM)

let parts = location.pathname.split("/");
let fileName = parts[parts.length - 1];

console.log("Адрес страницы", location.href,"Имя файла:", fileName, "Язык браузера:", navigator.language, "Ширина окна:", window.innerWidth,
            "Высота окна:", window.innerHeight, "Онлайн:", navigator.onLine);

let name = prompt("Как вас зовут?");
if (name === null) {
  console.log("Аноним");
} else {
  console.log("Привет, " + name);
}

setTimeout(() => {
    location.hash = "#my";
    setTimeout(() => {
    location.hash = "#catalog"
    }, 3000)
}, 3000);

// 1.2. Карта страницы (дерево)

// 1.
let nav = document.getElementsByTagName("nav")[0];
console.log("childNodes:", nav.childNodes.length, "children:", nav.children.length);

// 2.
let myList = document.getElementById("my-list");
let my = document.getElementById("my");
let main = document.getElementsByTagName("main")[0];

console.log("myList: childNodes =",myList.childNodes.length, "children =", myList.children.length);
console.log("my: childNodes =",my.childNodes.length, "children =", my.children.length);
console.log("main: childNodes =",main.childNodes.length, "children =", main.children.length);
// childNodes.length - находит все узлы, включая текстовые
// children.length - находит только теги

// 3.
console.log(myList.firstChild.nodeType);
console.log(myList.lastChild.nodeType);

// 1.3. Навигация по таблице

// 1
const table = document.getElementById("books");

let headers = table.tHead.rows[0].cells; 

let names = Array.from(headers).map(cell => cell.textContent);

console.log(names);

// 2
console.log(table.tBodies[0].rows[2].cells[1].textContent);

// 3
for (let i = 0; i <table.tBodies[0].rows.length ; i++){
    console.log(`${table.tBodies[0].rows[i].cells[0].textContent} - ${table.tBodies[0].rows[i].cells[2].textContent}`);
}

// 4

console.log(table.tBodies[0].lastElementChild.cells[0].textContent);

// 5

let row = table.tBodies[0].firstElementChild;

while (row) {
    console.log(row.dataset.id);
    row = row.nextElementSibling;
}

// 1.4. Поиск селекторами: десять запросов

// 1. Все названия книг (массив строк)
console.log("1:", Array.from(document.querySelectorAll("tbody .title")).map(cell => cell.textContent));

// 2. Количество доступных книг
console.log("2:", document.querySelectorAll('tr[data-available="true"]').length);

// 3. Названия выданных книг
console.log("3:", Array.from(document.querySelectorAll('tr[data-available="false"] .title')).map(cell => cell.textContent));

// 4. Все книги жанра «Фантастика» (по data-genre)
console.log("4:", Array.from(document.querySelectorAll('tr[data-genre="Фантастика"] .title')).map(cell => cell.textContent));

// 5. Книги Булгакова (нужен фильтр массива)
console.log("5:", Array.from(document.querySelectorAll(".author")).filter(author => author.textContent.includes("Булгаков")).map(author => author.textContent));

// 6. Последняя строка таблицы одним селектором (:last-child)
console.log("6:", document.querySelector("tbody tr:last-child").querySelector(".title").textContent);

// 7. Чётные строки tbody (:nth-child(even))
console.log("7:", Array.from(document.querySelectorAll("tbody tr:nth-child(even) .title")).map(cell => cell.textContent));

// 8. Заголовки th, по которым можно сортировать ([data-sort])
console.log("8:", Array.from(document.querySelectorAll("th[data-sort]")).map(cell => cell.textContent));

// 9. Ссылки, ведущие на якорь (a[href^="#"])
console.log("9:", document.querySelectorAll("a[href^='#']"));

// 10. Обязательные поля формы добавления (#add-form [required])
console.log("10:", document.querySelectorAll("#add-form [required]"));

// 1.5. Очистка таблицы

// 1 способ
// for (let i = table.tBodies[0].rows.length - 1; i >= 0; i--) {
//     table.tBodies[0].rows[i].remove();
// }

// 2 способ
table.tBodies[0].innerHTML = "";

console.log(document.getElementsByClassName("book").length)