import Link from "next/link";
import type { ReactNode } from "react";

export default function Header(): ReactNode { 
    return(
        <header className={`w-full h-auto bg-transparent flex flex-row justify-between items-center`}>
            <div className={``}>
                WTMove
            </div>
            <nav>
                <ul>
                    <Link href="/">Data</Link>
                    <Link href="/">Methodology</Link>
                    <Link href="/"></Link>
                    <Link href="/"></Link>
                </ul>
            </nav>
        </header>
    )
}