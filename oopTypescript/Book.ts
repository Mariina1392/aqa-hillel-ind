class Book {
    private _title: string;
    private _author: string;
    private _year: number;

    constructor(title: string, author: string, year: number) {
        this._title = title;
        this._author = author;
        this._year = year;
    }

    get title(): string {
        return this._title;
    }

    set title(value: string) {
        if (typeof value !== "string" || !value.trim()) {
            throw new Error("Invalid title");
        }
        this._title = value;
    }

    get author(): string {
        return this._author;
    }

    set author(value: string) {
        if (typeof value !== "string" || !value.trim()) {
            throw new Error("Invalid author");
        }
        this._author = value;
    }

    get year(): number {
        return this._year;
    }

    set year(value: number) {
        if (!Number.isInteger(value) || value < 0) {
            throw new Error("Invalid year");
        }
        this._year = value;
    }

    printInfo(): void {
        console.log(`${this.title}, ${this.author}, ${this.year}`);
    }

    static oldestBook(books: Book[]): Book {
        return books.reduce((oldest, book) =>
            book.year < oldest.year ? book : oldest
        );
    }
}

export default Book;