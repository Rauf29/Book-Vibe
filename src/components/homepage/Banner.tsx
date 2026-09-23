import bannerImg from "@/assets/hero_img.jpg";
import Image from 'next/image';
import Link from 'next/link';
const Banner = () => {
    return (

        <section className="bg-[#f7f3ed]">
            <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
                <div className="space-y-6">
                    <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-green-700 uppercase">
                        Your next great read
                    </span>
                    <h2 className="text-4xl leading-tight font-bold text-gray-900 md:text-5xl">Books to freshen up your bookshelf</h2>
                    <p className="max-w-md text-sm leading-6 text-gray-500 md:text-base">
                        Browse the collection, save books to your wishlist, and keep
                        track of everything you have read — all in one calm place.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/books" className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700">Browse Books</Link>
                        <Link href="/listed-books" className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50">My Listed Books</Link>
                    </div>
                    <div className="flex gap-8 pt-2">
                        <div>
                            <p className="text-2xl font-bold text-gray-900">100+</p>
                            <p className="text-xs text-gray-500">Curated titles</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900">4.5★</p>
                            <p className="text-xs text-gray-500">Average rating</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900">Free</p>
                            <p className="text-xs text-gray-500">Learning project</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center md:justify-end">
                    <Image src={bannerImg} alt="Stack of books" className="w-full max-w-md rounded-2xl shadow-lg" priority />
                </div>
            </div>
        </section>


    );
};

export default Banner;