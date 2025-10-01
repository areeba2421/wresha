export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-6 mt-12 text-center text-gray-600 dark:text-gray-400">
      <p>© {new Date().getFullYear()} Areeba Portfolio. Built with Next.js 15 + TailwindCSS ✨</p>
    </footer>
  );
}
