"use client";
import { BooksContext } from "@/context/BooksContext";
import { IBook } from "@/types/books";
import { useContext } from "react";
import { toast } from "react-toastify";
const AddToWishlish = ({ book }: { book: IBook }) => {
    const { wishlist, setWishlist } = useContext(BooksContext);

    const handleAddToWishlist = () => {
        if (wishlist.some((item) => item.bookId === book.bookId)) {
            toast.info("Already in your wishlist!");
            return;
        }
        setWishlist([...wishlist, book]);
        toast.success("Added to wishlist!");
    };

    return (
        <button onClick={() => handleAddToWishlist()} className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700">
            Add to Wishlist
        </button>
    );
};

export default AddToWishlish;