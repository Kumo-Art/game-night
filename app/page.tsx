import Header from "@/components/Header";
import Scoreboard from "@/components/Scoreboard";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  console.log("Page-rendering");
  return (
    <main>
      <Header />
      <Link className="flex justify-center text-4xl text-orange-400" href="/rules">Rules</Link>
      <Scoreboard />

    </main>
  );
}
