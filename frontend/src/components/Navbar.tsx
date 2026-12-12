import Link from "next/link";


export default function Navbar() {
    return (
        <div>
            <nav className="sticky top-4 z-50 max-w-fit mx-auto mt-4 flex w-full justify-center gap-8 text-amber-100/90 font-sans">
                <Link href="/"> Home </Link>
                <Link href="/about"> About </Link>
                <Link href="/help"> Help </Link>
            </nav>
        </div>
    );
}