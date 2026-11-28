import Link from "next/link";

export default function Home() {
    return (
        <div className="container">
            <header className="section">
                <h1 className="text-center text-2xl font-bold">Max Liu</h1>
                <div className="text-center text-sm">
                    <Link href="https://github.com/maxliu42" target="_blank" className="mx-1">{`{GitHub}`}</Link>
                    <Link href="https://linkedin.com/in/maxliu42" target="_blank" className="mx-1">{`{LinkedIn}`}</Link>
                    <Link href="https://liumax.me/blog" className="mx-1">{`{blog}`}</Link>
                </div>
            </header>

            <section className="section">
                <p className="text-center text-sm">
                    Hi! I&apos;m Max, a Computer Science student at the University of Toronto, previously at Cerebras.
                </p>
            </section>
        </div>
    );
}
