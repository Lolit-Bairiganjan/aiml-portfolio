import Link from "next/link";


export default function Navbar() {
    return (
        <div>
            <nav className="sticky top-4 z-50 max-w-fit mx-auto mt-4 flex w-full justify-center gap-8 text-stone-300 font-sans">
                <Link className="hover:text-[#fdf0d5]" href="/"> Home </Link>
                <Link className="hover:text-[#fdf0d5]" href="/about"> About </Link>
                <Link className="hover:text-[#fdf0d5]" href="/help"> Help </Link>
            </nav>
        </div>
    );
}