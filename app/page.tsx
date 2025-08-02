export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-bold">Your AI Resume Assistant</h2>
      <p className="text-lg">Build, edit, and manage resumes with AI assistance.</p>
      <div className="space-x-4">
        <a href="/builder" className="px-4 py-2 bg-black text-white rounded-xl hover:opacity-80">Start Building</a>
        <a href="/assistant" className="px-4 py-2 border border-black dark:border-white rounded-xl hover:bg-gray-100 dark:hover:bg-white/10">Ask AI Assistant</a>
      </div>
    </div>
  );
}