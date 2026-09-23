"use client";
import ListedBooksCard from "@/components/shared/ListedBooksCard";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books";
import { useContext, useState } from "react";

const ListedBooks = () => {
    const { readBooks, wishlist } = useContext(BooksContext);
    const [sortBy, setSortBy] = useState<"rating" | "pages" | "year">("rating");

    // console.log(readBooks, wishlist, "readBooks", "wishlist");
    // console.log(sortBy, "sortBy");

    const sortBooks = (books: IBook[]) => {
        const sortedBooks = [...books];

        if (sortBy === "rating") {
            sortedBooks.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "pages") {
            sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
        } else if (sortBy === "year") {
            sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
        }

        return sortedBooks;
    };

    const sortedReadBooks = sortBooks(readBooks);
    const sortedWishlist = sortBooks(wishlist);

    return (
        <div className="container mx-auto px-4 py-10">
            <div className="rounded-3xl bg-[#f7f3ed] px-6 py-12 text-center md:py-16">
                <p className="text-xs font-semibold tracking-widest text-green-700 uppercase">
                    Your shelf
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                    Listed Books
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 md:text-base">
                    {readBooks.length} read · {wishlist.length} in wishlist.
                    Sort them by rating, pages, or publishing year.
                </p>
            </div>

            <div className="mt-6 flex justify-center">
                <select
                    value={sortBy}
                    onChange={(e) =>
                        setSortBy(e.target.value as "rating" | "pages" | "year")
                    }
                    className="select select-bordered w-full max-w-xs"
                    aria-label="Sort books"
                >
                    <option disabled={true}>Sort by</option>
                    <option value={"rating"}>Rating</option>
                    <option value={"pages"}>Number of Pages</option>
                    <option value={"year"}>Published Year</option>
                </select>
            </div>

            {/* name of each tab group should be unique */}
            <div className="tabs tabs-lift">
                <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label={`Read Books (${readBooks.length})`}
                />
                <div className="tab-content bg-base-100 border-base-300 p-6 space-y-[25px]">
                    {sortedReadBooks.length > 0 ? (
                        sortedReadBooks.map((book: IBook) => {
                            return <ListedBooksCard key={book.bookId} book={book} />;
                        })
                    ) : (
                        <p className="text-center text-lg font-semibold">
                            No read books found
                        </p>
                    )}
                </div>

                <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label={`Wishlist books (${wishlist.length})`}
                    defaultChecked
                />
                <div className="tab-content bg-base-100 border-base-300 p-6">
                    {sortedWishlist.length > 0 ? (
                        sortedWishlist.map((book: IBook) => {
                            return <ListedBooksCard key={book.bookId} book={book} />;
                        })
                    ) : (
                        <p className="text-center text-lg font-semibold">
                            No wishlist books found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListedBooks;