import BgImage from "@/components/common/BgImage/BgImage";
import type { ReactNode } from "react";

export default function Hero():ReactNode {
    return(
        <section className={`w-full h-screen relative`}>
                <BgImage/>
                <div className="z-9 relative flex justify-center items-center w-full h-full flex-row">
                    <div className="flex justify-center items-center w-1/2 h-full flex-col text-base">
                        <h1>Where to move?</h1>
                        <p>Obviously, to the best country in the world.</p>
                        <p>So, what what is the best country in the world?</p>
                        <p>Not that obvious, but there is always an answer. Based on pure statistical data, not opinions</p>
                    </div>
                    <div className="w-1/2 h-1/2 text-6xl flex flex-col justify-center items-center border border-t-0 border-b-0 border-[var(--color-main)] backdrop-blur-xs">
                        <span className="text-[var(--color-main)] font-[var(--font-atkinson-mono)]">Where To Move</span><span className="text-4xl non-italic font-bold">index</span>
                    </div>
                </div>
        </section>
    ) 
}