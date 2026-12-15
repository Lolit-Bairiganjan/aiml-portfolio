import Link from "next/link";


export default function Navbar() {
    return (
        <header className="sticky top-4 z-50">
            <nav className="max-w-fit mx-auto flex justify-center items-center flex-wrap px-4 py-2 glass rounded-full gap-2 sm:gap-6 md:gap-8 lg:gap-8 font-sans text-ink-muted">
                <Link className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-300 ease-out hover:text-ink" href="/"> Home </Link>
                <Link className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-300 ease-out hover:text-ink" href="/about"> About </Link>
                <Link className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-300 ease-out hover:text-ink" href="/projects"> Projects </Link>
                <Link className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-300 ease-out hover:text-ink" href="/help"> Help </Link>
            </nav>
        </header>
    );
}