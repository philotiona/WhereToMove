import List from "@/components/List/List";
import Hero from "@/components/parts/Hero/Hero";

export default function Home() {
  return (
    <div className={`w-full h-auto flex flex-col`}>
      <Hero/>
      <List/>
    </div>
  );
}
