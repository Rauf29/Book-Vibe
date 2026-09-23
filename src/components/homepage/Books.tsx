import { getBooks } from "@/lib/books";
import { IBook } from "@/types/books";
import Link from "next/link";
import BookCard from "../shared/BookCard";

const Books = async () => {
    const booksData = await getBooks();

    return (
        <section className="container mx-auto my-16 px-4 md:my-24">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
                        Fresh picks
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                        Popular Books
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-gray-500 md:text-base">
                        Handpicked books to freshen up your bookshelf. Explore the
                        collection and find your next read.
                    </p>
                </div>
                <Link
                    href="/books"
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-900 hover:text-white"
                >
                    View All Books →
                </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {booksData.slice(0, 8).map((book: IBook) => (
                    <BookCard key={book.bookId} book={book} />
                ))}
            </div>
        </section>
    );
};

export default Books;