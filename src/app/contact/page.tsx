import Container from "@/components/Container";

export default function ContactPage() {
  return (
    <Container>
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">Contact Me</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-8">
        Let’s connect! Fill the form below or reach out through my social links.
      </p>

      <form className="space-y-4 max-w-md mx-auto mb-12">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700" />
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Send Message
        </button>
      </form>

      <div className="mt-10 space-y-4 text-center">
        <a href="mailto:areeba@example.com" className="block text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          📧 Email: areebayaqoob2421gmail.com
        </a>
        <a href="https://linkedin.com/in/areeba" target="_blank" rel="noopener" className="block text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          💼 LinkedIn
        </a>
        <a href="https://github.com/areeba2421" target="_blank" rel="noopener" className="block text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          🐙 GitHub
        </a>
      </div>
    </Container>
  );
}
