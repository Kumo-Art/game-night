import Link from "next/link";

const Rules = () => {
    return (
        <main>
            <h1 className="flex justify-center mt-40 text-9xl font-bold text-orange-400">Dragon Fighter Rules</h1>
            <Link className="flex justify-center text-4xl text-orange-400 m-10" href="/">Home</Link>
            <div className="text-center">
            <p>1. Two Players Required.</p>
            <p>2. The match is over, when one players health is 0.</p>
            <p>3. It's Best Two out of three matches.</p>
            <p>4. A draw results in a sudden death.</p>
            </div>
        </main>
    )
}

export default Rules