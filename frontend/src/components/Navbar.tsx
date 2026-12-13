import Link from "next/link";


export default function Navbar() {
    return (
        <nav className="sticky top-4 z-50 max-w-fit mx-auto mt-16 flex py-2 px-4 glass rounded-full gap-8 font-sans text-ink-muted">
            <Link className="transition-colors delay-75 duration-300 ease-in hover:text-ink" href="/"> Home </Link>
            <Link className="transition-colors delay-75 duration-300 ease-in hover:text-ink" href="/about"> About </Link>
            <Link className="transition-colors delay-75 duration-300 ease-in hover:text-ink" href="/help"> Help </Link>
        </nav>
    );
}