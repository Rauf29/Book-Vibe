"use client";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books";
import { useContext } from "react";
import { toast } from "react-toastify";


const ReadPreview = ({ book }: { book: IBook }) => {
    const { readBooks, setReadBooks } = useContext(BooksContext);
    const handleReadPreview = () => {
        if (readBooks.some((item) => item.bookId === book.bookId)) {
            toast.info("Already in your read list!");
            return;
        }
        setReadBooks([...readBooks, book]);
        toast.success("Added to read list!");
    }
    return (

        <button onClick={handleReadPreview} className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50">
            Read Preview
        </button>
    );
};

export default ReadPreview;