import Book from "./Book.js";

class EBook extends Book {
    private _format!: string;

    constructor(title: string, author: string, year: number, format: string) {
        super(title, author, year);
        this.format = format;
    }

    get format(): string {
        return this._format;
    }

    set format(value: string) {
        if (typeof value !== "string" || !value.trim()) {
            throw new Error("Invalid format");
        }
        this._format = value;
    }

    printInfo(): void {
        super.printInfo();
        console.log(`Format: ${this.format}`);
    }

    static fromBook(book: Book, format: string): EBook {
        return new EBook(book.title, book.author, book.year, format);
    }
}

export default EBook;