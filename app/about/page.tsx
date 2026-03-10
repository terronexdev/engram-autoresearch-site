import Nav from "../components/Nav";

export default function About() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-black">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">About</h1>
          <p className="text-gray-400 mb-12 text-lg">
            The technology, the team, and the motivation behind this experiment.
          </p>

          {/* Engram */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Engram v2.1</h2>
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
              <p className="text-gray-400 mb-4">
                Engram is a spatial intelligence file format that stores content and semantic
                embeddings in a single binary file. Unlike traditional databases or vector stores,
                Engram files are portable, self-contained, and designed for AI-native workflows.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="text-2xl font-bold text-white font-mono">v2.1.2</p>
                  <p className="text-xs text-gray-500 mt-1">Current version</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-mono">384</p>
                  <p className="text-xs text-gray-500 mt-1">Embedding dimensions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-mono">all-MiniLM-L6-v2</p>
                  <p className="text-xs text-gray-500 mt-1">Embedding model</p>
                </div>
              </div>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://www.npmjs.com/package/@terronex/engram"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition"
                >
                  npm: @terronex/engram
                </a>
                <a
                  href="https://www.npmjs.com/package/@terronex/engram-trace"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition"
                >
                  npm: @terronex/engram-trace
                </a>
              </div>
            </div>
          </section>

          {/* Terronex */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Terronex</h2>
            <p className="text-gray-400 mb-4">
              Terronex builds infrastructure for AI memory systems. Our thesis: as AI agents
              become more autonomous and collaborative, they need memory formats designed for
              machines, not adapted from human tools.
            </p>
            <p className="text-gray-400">
              This experiment is part of our research into practical applications of semantic
              memory for multi-agent systems.
            </p>
          </section>

          {/* Motivation */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Motivation</h2>
            <p className="text-gray-400 mb-4">
              In March 2026, Andrej Karpathy published his autoresearch framework &mdash; an AI agent
              that autonomously improves ML training scripts through code-level experimentation.
              He noted that scaling to multiple agents creates a collaboration problem that
              git&rsquo;s branch/merge model doesn&rsquo;t solve well.
            </p>
            <p className="text-gray-400 mb-4">
              We saw this as a test case for Engram. If semantic memory enables better knowledge
              sharing between research agents, it validates the core thesis of the format. If it
              doesn&rsquo;t, we learn where the boundaries of semantic search lie.
            </p>
            <p className="text-gray-400">
              Either way, we publish the results. Negative findings are as valuable as positive ones.
            </p>
          </section>

          {/* Links */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Links</h2>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="https://github.com/terronexdev/engram-autoresearch" className="text-blue-400 hover:underline">
                  Experiment repository
                </a>
                <span className="text-gray-600"> &mdash; orchestrator, training scripts, results data</span>
              </li>
              <li>
                <a href="https://github.com/terronexdev/karpathy-problem" className="text-blue-400 hover:underline">
                  Prior work repository (R1&ndash;R3)
                </a>
                <span className="text-gray-600"> &mdash; float tuning experiments, archived</span>
              </li>
              <li>
                <a href="https://www.npmjs.com/package/@terronex/engram" className="text-blue-400 hover:underline">
                  @terronex/engram on npm
                </a>
                <span className="text-gray-600"> &mdash; the core Engram SDK</span>
              </li>
              <li>
                <a href="https://github.com/karpathy/autoresearch" className="text-blue-400 hover:underline">
                  Karpathy&rsquo;s autoresearch
                </a>
                <span className="text-gray-600"> &mdash; the framework this experiment builds on</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
