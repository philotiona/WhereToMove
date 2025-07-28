import BgImage from "@/components/common/BgImage/BgImage";
import type { ReactNode } from "react";

export default function Hero():ReactNode {
    return(
        <section className={`w-full h-screen relative`}>
                <BgImage/>
                <div className="z-9 relative flex justify-center items-center w-full h-full flex-col backdrop-blur-xs">
                    <div className="z-9 relative flex justify-center items-center w-full h-4/5 flex-row backdrop-blur-xs">
                        <div className="flex justify-center items-center w-1/2 h-full flex-col text-base">
                            <h3>Where to move?</h3>
                            <p>Obviously, to the best country in the world.</p>
                            <p>So, what what is the best country in the world?</p>
                            <p>Not that obvious, but there is always an answer. Based on pure statistical data, not opinions</p>
                        </div>
                        <div className="w-[0.1px] h-1/2 border border-solid border-[var(--color-main)]"></div>
                        <h1 className="w-1/2 h-1/2 text-6xl flex flex-col justify-center items-center">
                            <span className="text-[var(--color-main)] font-[var(--font-atkinson-mono)]">Where To Move</span><span className="text-4xl non-italic font-bold">index</span>
                        </h1>
                    </div>
                    <div className="text-[var(--color-main)] text-base w-full h-1/5 flex flex-row justify-evenly items-center">
                        <p> <br /> <span className="text-2xl">10+</span><br/> metrics</p>
                        <p><span className="text-2xl">180+</span><br /> countries analyzed</p>
                        <p><span className="text-2xl">30+</span><br />sources examined</p>
                    </div>
                </div>
        </section>
    ) 
}