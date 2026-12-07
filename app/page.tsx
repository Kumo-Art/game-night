import Header from "@/components/Header";
import Scoreboard from "@/components/Scoreboard";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  console.log("Page-rendering");
  return (
    <main>
      <Header />
      <Link href="/rules">Rules</Link>
      <Scoreboard />

    </main>
  );
}
