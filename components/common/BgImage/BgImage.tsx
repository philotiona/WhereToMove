import Image from "next/image";
import type { ReactNode } from "react";
import background from "../../../public/scattered-forcefields (1).svg"
export default function BgImage(): ReactNode {
    return(
        <Image 
        src ={background} 
        alt= "Hero Grid Image" 
        fill 
        className="object-cover object-center"
        priority
        quality={100}
        sizes="100vw"/>    
    )
}