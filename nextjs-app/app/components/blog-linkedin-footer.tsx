
export default function BlogLinkedInFooter() {
  return (
    <aside className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
      <h2 className="mb-3 text-xl font-semibold text-gray-900">
        Stay connected with Hey Harvey
      </h2>

      <p className="mb-4 leading-relaxed text-gray-700">
        Enjoyed this article? We're always exploring new ideas
        around AI, customer service, and better conversations.
        Follow us for practical insights, fresh ideas, and
        updates on what we're building.
      </p>

      <a
        href="https://www.linkedin.com/company/hey-harvey/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex rounded-lg bg-[#0A66C2] px-5 py-3 font-medium text-white hover:bg-[#004182]"
      >
        Follow Hey Harvey on LinkedIn ↗
      </a>
    </aside>
  );
}