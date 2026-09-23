import Logo from "@/assets/book.ico";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-auto bg-gray-950 text-gray-300">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
              <Image src={Logo} alt="Book Vibe logo" width={24} height={24} />
            </span>
            <span className="text-lg font-bold text-white">Book Vibe</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
            A learning project to explore Next.js App Router — browse books,
            save your wishlist, and track what you have read.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-gray-200">
              Next.js 16
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-gray-200">
              Tailwind CSS
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-gray-200">
              DaisyUI
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
            Explore
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/books" className="transition hover:text-white">
                All Books
              </Link>
            </li>
            <li>
              <Link href="/listed-books" className="transition hover:text-white">
                Listed Books
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
            Categories
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs">
            {["Fiction", "Fantasy", "Mystery", "Sci-Fi", "History"].map(
              (category) => (
                <li key={category}>
                  <Link
                    href="/books"
                    className="inline-block rounded-full border border-white/15 px-3 py-1.5 text-gray-300 transition hover:border-white/40 hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              )
            )}
          </ul>
          <p className="mt-5 text-xs leading-5 text-gray-500">
            Built for learning purposes. Book data is local demo content.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 Book Vibe. Made for learning Next.js.</p>
          <p>Crafted with the BookCard minimal style in mind.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
