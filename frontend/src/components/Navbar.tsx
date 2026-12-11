import Link from "next/link";

export default function Navbar() {
    return (
        <div>
            <nav>
                <Link href="/"> Home </Link>
                <Link href="/about"> About </Link>
                <Link href="/help"> Help </Link>
            </nav>
        </div>
    );
}