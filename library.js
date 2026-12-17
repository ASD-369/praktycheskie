class Library {
    // 5.3 (исправленный конструктор)
    constructor({ books = [], users = [], loans = [] } = {}) {
        this.books = books;
        this.users = users;
        this.loans = loans;
        this.currentUser = null;
    }

    // 5.3, 5.4
    async load() {
        let saved = localStorage.getItem("library");
        if (saved) {
            let data = JSON.parse(saved);
            this.books = data.books;
            this.users = data.users;
            this.loans = data.loans;
            this.currentUser = data.currentUser;
        } else {
            let res = await fetch("seed.json");
            if (!res.ok) {
                throw new Error("Ошибка загрузки: " + res.status);
            }
            let data = await res.json();
            this.books = data.books;
            this.users = data.users;
            this.loans = data.loans;
        }
    }

    // 5.4
    save() {
        let data = {
            books: this.books,
            users: this.users,
            loans: this.loans,
            currentUser: this.currentUser
        };
        localStorage.setItem("library", JSON.stringify(data));
    }

    // 3.3
    find({ query, genre, sortKey, sortDir } = {}) {
        let result = [...this.books];

        result = result.filter(b => {
            if (!query) return true;
            let q = query.toLowerCase();
            return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
        });

        if (genre) {
            result = result.filter(b => b.genre === genre);
        }

        if (sortKey) {
            result = result.sort((a, b) => {
                let valA = a[sortKey];
                let valB = b[sortKey];
                if (typeof valA === "number") {
                    return (valA - valB) * sortDir;
                } else {
                    return valA.localeCompare(valB, "ru") * sortDir;
                }
            });
        }
        return result;
    }

    // 3.5
    takeBook(bookId) {
        if (!this.currentUser) {
            throw new Error("Войдите, чтобы взять книгу");
        }

        let book = this.books.find(b => b.id === bookId);
        if (!book) {
            throw new Error("Книга не найдена");
        }

        if (!book.available) {
            throw new Error("Книга уже выдана");
        }

        let newLoan = {
            id: Math.max(...this.loans.map(l => l.id)) + 1,
            userId: this.currentUser.id,
            bookId: bookId,
            takenAt: new Date().toISOString().slice(0, 10),
            returnedAt: null,
            rating: null
        };

        this.loans.push(newLoan);
        book.available = false;
        this.save(); // 5.4
    }

    // 3.5
    getActiveLoans(userId) {
        return this.loans.filter(loan => loan.userId === userId && loan.returnedAt === null);
    }

    // 4.3
    login(login, password) {
        let user = this.users.find(u => u.login === login && u.password === password);
        if (!user) {
            throw new Error("Неверный логин или пароль");
        }
        this.currentUser = user;
        this.save(); // 5.4
        return user;
    }

    // 4.3
    logout() {
        this.currentUser = null;
        this.save(); // 5.4
    }

    // 4.4
    addBook(data) {
        // 1. Проверки (валидация)
        if (!data.title || data.title.trim().length < 2) {
            throw new Error("Название должно быть не короче 2 символов");
        }
        if (!data.author || data.author.trim() === "") {
            throw new Error("Автор не должен быть пустым");
        }
            
        let year = Number(data.year);
        if (!Number.isInteger(year) || year < 1450 || year > 2026) {
            throw new Error("Год должен быть целым числом от 1450 до 2026");
        }

        let validGenres = ["Роман", "Фантастика", "Повесть"];
        if (!validGenres.includes(data.genre)) {
            throw new Error("Недопустимый жанр");
        }

        // 2. Создание новой книги
        let newBook = {
            id: Math.max(...this.books.map(b => b.id)) + 1,
            title: data.title.trim(),
            author: data.author.trim(),
            year: year,
            genre: data.genre,
            available: data.available !== undefined ? data.available : true,
            rating: 0
        };

        // 3. Добавление в массив
        this.books.push(newBook);
        this.save(); // 5.4
        return newBook;
    }

    // 4.5
    getHistory(userId) {
        return this.loans.filter(loan => loan.userId === userId && loan.returnedAt !== null);
    }

    // 4.5
    returnBook(loanId) {
        let loan = this.loans.find(l => l.id === loanId);
        if (!loan) {
            throw new Error("Выдача не найдена");
        }
        if (loan.returnedAt !== null) {
            throw new Error("Книга уже возвращена");
        }
        
        loan.returnedAt = new Date().toISOString().slice(0, 10);
        
        let book = this.books.find(b => b.id === loan.bookId);
        if (book) {
            book.available = true;
        }
        this.save(); // 5.4
    }

    // 4.5
    rateLoan(loanId, rating) {
        let loan = this.loans.find(l => l.id === loanId);
        if (!loan) {
            throw new Error("Выдача не найдена");
        }
        loan.rating = rating;
        this.save(); // 5.4
    }
}

const library = new Library();