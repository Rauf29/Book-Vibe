import AddToWishlish from "@/components/bookSinglePage/AddToWishlish";
import ReadPreview from "@/components/bookSinglePage/ReadPreview";
import { getBookById } from "@/lib/books";
import Image from "next/image";
import { notFound } from "next/navigation";

interface IBookDetailsPageProps {
    params: Promise<{ id: string }>
}
const BookDetailsPage = async ({ params }: IBookDetailsPageProps) => {
    const { id } = await params;
    const book = await getBookById(parseInt(id));

    if (!book) {
        notFound();
    }

    return (
        <main className="bg-[#faf9f6] py-12">
            <div className="container mx-auto px-4">

                {/* Main Details */}
                <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                    <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-2 md:p-10 lg:grid-cols-[380px_1fr]">

                        {/* Book Cover */}
                        <div className="flex min-h-[450px] items-center justify-center rounded-2xl bg-[#f5efe6] p-8">
                            <Image
                                src={book.image}
                                alt={book.bookName}
                                width={300}
                                height={420}
                                className="max-h-[400px] w-auto object-contain drop-shadow-xl"
                            />
                        </div>

                        {/* Book Information */}
                        <div className="flex flex-col justify-center">

                            {/* Category */}
                            <div className="mb-4 flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                                    {book.category}
                                </span>

                                {book.tags.map((tag: string) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-600"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Title */}
                            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                                {book.bookName}
                            </h1>

                            {/* Author */}
                            <p className="mt-3 text-base text-gray-500">
                                Written by{" "}
                                <span className="font-semibold text-gray-800">
                                    {book.author}
                                </span>
                            </p>

                            {/* Rating */}
                            <div className="mt-5 flex items-center gap-3">
                                <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-2">
                                    <span className="text-lg text-yellow-500">
                                        ★
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        {book.rating.toFixed(1)}
                                    </span>
                                </div>

                                <span className="text-sm text-gray-500">
                                    Book Rating
                                </span>
                            </div>

                            {/* Description */}
                            <div className="mt-7">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    About this book
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                                    {book.review}
                                </p>
                            </div>

                            {/* Book Information */}
                            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-gray-100 py-6 sm:grid-cols-4">

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Pages
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {book.totalPages}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Published
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {book.yearOfPublishing}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Publisher
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {book.publisher}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Category
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-800">
                                        {book.category}
                                    </p>
                                </div>

                            </div>

                            {/* Actions */}
                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                                <AddToWishlish book={book} />

                                <ReadPreview book={book} />

                            </div>

                        </div>
                    </div>

                    {/* Bottom Review Section */}
                    <div className="border-t border-gray-100 bg-[#faf9f6] px-6 py-8 md:px-10">

                        <div className="max-w-4xl">
                            <h2 className="text-xl font-bold text-gray-900">
                                About the Author
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                {book.author} · {book.publisher}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {book.tags.map((tag: string) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs text-gray-600"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </main>
    );
};

export default BookDetailsPage;