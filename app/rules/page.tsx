import Link from "next/link";

const Rules = () => {
    return (
        <main>
            <h1>Dragon Fighter Rules</h1>
            <Link href="/">Home</Link>
            <p>1. Two Players Required.</p>
            <p>2. The match is over, when one players health is 0.</p>
            <p>3. It's Best Two out of three matches.</p>
            <p>4. A draw results in a sudden death.</p>
        </main>
    )
}

export default Rules