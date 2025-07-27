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
                    <div className="font-bold italic w-1/2 h-full text-8xl font-stretch-50% flex flex-col justify-center items-center bg-black text-white">
                        WTM<br /><span className="text-4xl non-italic font-bold">index</span>
                    </div>
                </div>
        </section>
    ) 
}