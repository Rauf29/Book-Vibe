import Logo from "@/assets/book.ico";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    const links = <>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/books">Books</Link></li>
        <li><Link href="/listed-books">Listed Books</Link></li>
        <li><Link href="/read-books">Read Books</Link></li>

    </>
    return (
        <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/90 backdrop-blur">
            <div className="container mx-auto navbar bg-transparent px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Link href="/" className="flex items-center gap-2.5">
                        <Image src={Logo} alt="Book Vibe logo" width={36} height={36}></Image>
                        <span className="text-lg font-bold tracking-tight text-gray-900">Book Vibe</span>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium text-gray-600">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end gap-2">
                    <Link href="/books" className="btn btn-ghost btn-sm text-gray-700">Browse</Link>
                    <Link href="/listed-books" className="btn btn-sm bg-gray-900 text-white hover:bg-gray-700">My List</Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;