import BgImage from "@/components/common/BgImage/BgImage";
import type { ReactNode } from "react";

export default function Hero():ReactNode {
    return(
        <section className={`w-full h-screen relative`}>
            <BgImage/>
        </section>
    ) 
}