import Image from "next/image";
import Container from "@/components/Container";

export default function AboutPage() {
  return (
    <Container>
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">About Me</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-10">
        I am Areeba, a web developer skilled in React, Next.js, and TailwindCSS.
        I create modern, responsive, and user-friendly websites with a focus on design and performance.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        <Image src="/a.jpg" alt="About 1" width={500} height={350} className="rounded-lg shadow-lg" />
        <Image src="/b.jpg" alt="About 2" width={500} height={350} className="rounded-lg shadow-lg" />
      </div>
    </Container>
  );
}
