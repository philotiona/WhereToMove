import Link from "next/link";
import type { ReactNode } from "react";

export default function Footer():ReactNode {
    return(
        <footer>
            <div>
                <Link href="/">Data</Link>
                <Link href="/">Methdology</Link>
                <Link href="/">Compare</Link>
            </div>
            <p></p>
        </footer>
    ) 
}