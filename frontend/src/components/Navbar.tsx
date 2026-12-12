import Link from "next/link";


export default function Navbar() {
    return (
        <nav className="sticky top-4 z-50 max-w-fit mx-auto mt-16 flex py-2 px-4 backdrop-blur-md bg-stone-950/55 border border-[#fdf0d5]/20 rounded-full shadow-[inset_0_1px_0_0_rgba(253,240,213,0.25),0_8px_32px_rgba(0,0,0,0.45)] gap-8 text-stone-300 font-sans">
            <Link className="hover:text-[#fdf0d5]" href="/"> Home </Link>
            <Link className="hover:text-[#fdf0d5]" href="/about"> About </Link>
            <Link className="hover:text-[#fdf0d5]" href="/help"> Help </Link>
        </nav>
    );
}