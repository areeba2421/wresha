import Image from "next/image";
import Container from "@/components/Container";

export default function ProductsPage() {
  return (
    <Container>
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-12 text-center">My Products</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition">
          <Image src="/dev.jpg" alt="Product 1" width={500} height={350} className="rounded mb-4" />
          <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">Web Design</h3>
          <p className="text-gray-600 dark:text-gray-300">Creative and modern UI/UX design solutions.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition">
          <Image src="/web.jpg" alt="Product 2" width={500} height={350} className="rounded mb-4" />
          <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">Web Development</h3>
          <p className="text-gray-600 dark:text-gray-300">Responsive, scalable, and optimized websites.</p>
        </div>
      </div>
    </Container>
  );
}
