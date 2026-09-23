import BookCard from "@/components/shared/BookCard";
import { getBooks } from "@/lib/books";
import { IBook } from "@/types/books";

const Books = async () => {
    const booksData = await getBooks();

    return (
        <section className="container mx-auto my-16 px-4">
            <div className="mb-8">
                <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
                    Full collection
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                    All Books
                </h1>
                <p className="mt-2 text-sm text-gray-500 md:text-base">
                    Browse the complete Book Vibe library.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {booksData.map((book: IBook) => (
                    <BookCard key={book.bookId} book={book} />
                ))}
            </div>
        </section>
    );
};

export default Books;