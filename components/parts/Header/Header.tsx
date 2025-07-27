import Link from "next/link";
import type { ReactNode } from "react";

export default function Header(): ReactNode { 
    return(
        <header className={`fixed p-4 w-full h-auto bg-transparent flex flex-row justify-between items-center shadow-[0_0_0_1px_var(--color-main)]`}>
            <div className= {`flex justify-start items-center text-2xl w-1/3`}>
                WT<span className={`text-[var(--color-main)]`}>Move</span>
            </div>
            <nav className="w-1/3 flex flex-row justify-around items-center">
                <ul className={`w-full flex flex-row text-base justify-evenly`}>
                    <Link href="/">Data</Link>
                    <Link href="/">Methodology</Link>
                </ul>
            </nav>
            <div className="flex justify-end items-center w-1/3 h-fit">
                <Link href="/" className="p-2 bg-[var(--color-main)] border border-solid border-black flex justify-center items-center rounded-4xl">Compare</Link>
            </div>
        </header>
    )
}