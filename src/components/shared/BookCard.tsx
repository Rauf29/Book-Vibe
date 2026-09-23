import { IBook } from "@/types/books";
import Image from "next/image";
import Link from "next/link";
interface BookProps {
    book: IBook
}
const BookCard = ({ book }: BookProps) => {
    return (
        <div
            key={book.bookId}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="p-3">
                <div className="relative flex h-[240px] items-center justify-center overflow-hidden rounded-xl bg-[#f7f3ed]">
                    <Image
                        src={book.image}
                        alt={book.bookName}
                        width={180}
                        height={220}
                        className="h-[210px] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium shadow-sm backdrop-blur">
                        <span className="text-yellow-500">★</span>
                        <span className="text-gray-700">
                            {book.rating.toFixed(1)}
                        </span>
                    </div>
                </div>

                <div className="px-1 pt-4">
                    <div className="flex items-center gap-2">
                        {book.tags.slice(0, 2).map((tag: string) => (
                            <span
                                key={tag}
                                className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-medium text-green-600"
                            >
                                {tag}
                            </span>
                        ))}

                        <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-700">
                            {book.category}
                        </span>
                    </div>

                    <h2 className="mt-3 line-clamp-1 text-lg font-semibold text-gray-900">
                        {book.bookName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        By {book.author}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                        <span className="text-xs text-gray-400">
                            {book.totalPages} Pages
                        </span>

                        <span className="text-xs font-medium text-gray-500">
                            {book.yearOfPublishing}
                        </span>
                    </div>

                    <Link href={`/books/${book.bookId}`}>
                        <button
                            className="mt-4 w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-gray-700"
                        >
                            View Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookCard;