export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-black to-purple-950/30" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32">
          <p className="mb-4 font-mono text-sm text-blue-400 tracking-wider uppercase">
            Terronex Research
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Engram Autoresearch
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
            Can semantic memory help AI agents collaborate on{" "}
            <span className="text-blue-400 font-semibold">code-level research</span>?
            Testing multi-agent knowledge sharing with{" "}
            <span className="text-green-400 font-semibold">Engram v2.1</span>.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <a
              href="https://github.com/terronexdev/engram-autoresearch"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition"
            >
              GitHub Repository
            </a>
            <a
              href="https://www.npmjs.com/package/@terronex/engram"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition"
            >
              npm: @terronex/engram
            </a>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="border-b border-gray-800 bg-gray-950/50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <blockquote className="text-lg md:text-xl text-gray-300 italic border-l-4 border-blue-500 pl-6">
            &ldquo;Git(Hub) is <em>almost</em> but not really suited for
            [multi-agent collaborative research]. It has a softly built in
            assumption of one &lsquo;master&rsquo; branch, which temporarily
            forks off into PRs just to merge back a bit later.&rdquo;
          </blockquote>
          <p className="mt-4 text-gray-500 pl-6">
            &mdash;{" "}
            <a
              href="https://x.com/karpathy/status/2029701092347630069"
              className="text-blue-400 hover:underline"
            >
              Andrej Karpathy, March 2026
            </a>
          </p>
        </div>
      </section>

      {/* Why Code Mutations */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Why Code Mutations?</h2>
          <p className="text-gray-400 mb-6">
            Karpathy&rsquo;s autoresearch agent made ~700 autonomous code changes to a training script
            over 2 days. It found 20 real improvements that stacked to an 11% speedup. Changes like
            adding learnable scalers to attention, applying missing regularization, and fixing
            optimizer parameters.
          </p>
          <p className="text-gray-400 mb-8">
            Scaling this to multiple agents creates a knowledge sharing problem that simple file
            formats can&rsquo;t solve.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-6">
              <h3 className="text-lg font-semibold text-red-400 mb-3">
                The Problem with Logs + Grep
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Agent A adds dropout to value embeddings &mdash; loss improves</li>
                <li>Agent B wants to try regularization changes</li>
                <li>Agent B greps for &ldquo;regularization&rdquo; &mdash; finds nothing</li>
                <li>Agent A described it as &ldquo;dropout&rdquo; not &ldquo;regularization&rdquo;</li>
                <li>The conceptual connection is lost</li>
              </ul>
            </div>
            <div className="rounded-xl border border-green-900/50 bg-green-950/20 p-6">
              <h3 className="text-lg font-semibold text-green-400 mb-3">
                The Engram Advantage
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Agent A stores experiment with semantic embeddings</li>
                <li>Agent B queries: &ldquo;what regularization changes helped?&rdquo;</li>
                <li>Engram understands dropout &asymp; regularization &asymp; weight decay</li>
                <li>Returns Agent A&rsquo;s result ranked by relevance</li>
                <li>Cross-concept knowledge transfer, zero keyword guessing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prior Work */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Prior Work: Rounds 1&ndash;3</h2>
          <p className="text-gray-400 mb-6">
            We first tested Engram on hyperparameter float tuning (7 bounded values). After 3 rounds
            and 40 hours of GPU time, the result was clear: <strong className="text-white">no significant difference</strong> between
            Engram and traditional TSV/grep approaches.
          </p>
          <p className="text-gray-400 mb-6">
            The search space was too simple. Grep works fine for 7 named floats. This motivated the
            code-mutation experiment: a search space where semantic search genuinely provides value.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table className="min-w-full divide-y divide-gray-800 text-sm">
              <thead className="bg-gray-950">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Dimension</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Float Tuning (R1&ndash;R3)</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Code Mutations (R4)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                <tr><td className="px-4 py-2 text-gray-300">Search space</td><td className="px-4 py-2 text-gray-400">7 bounded floats</td><td className="px-4 py-2 text-green-400">Infinite (any valid Python)</td></tr>
                <tr><td className="px-4 py-2 text-gray-300">Data format</td><td className="px-4 py-2 text-gray-400">Structured (param, value, score)</td><td className="px-4 py-2 text-green-400">Unstructured (diffs + reasoning)</td></tr>
                <tr><td className="px-4 py-2 text-gray-300">Grep works?</td><td className="px-4 py-2 text-gray-400">Yes</td><td className="px-4 py-2 text-red-400">No</td></tr>
                <tr><td className="px-4 py-2 text-gray-300">Agent reasoning</td><td className="px-4 py-2 text-gray-400">&ldquo;Go higher or lower&rdquo;</td><td className="px-4 py-2 text-green-400">&ldquo;What architectural change to try&rdquo;</td></tr>
                <tr><td className="px-4 py-2 text-gray-300">Knowledge type</td><td className="px-4 py-2 text-gray-400">Numerical</td><td className="px-4 py-2 text-green-400">Conceptual</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Full R1&ndash;R3 results:{" "}
            <a href="https://karpathy-problem-site.vercel.app" className="text-blue-400 hover:underline">
              karpathy-problem-site.vercel.app
            </a>
          </p>
        </div>
      </section>

      {/* Experimental Design */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Experimental Design</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="rounded-xl border border-blue-900/50 bg-blue-950/20 p-6">
              <h3 className="text-lg font-semibold text-blue-400 mb-3">
                Control: JSON Log + Keywords
              </h3>
              <p className="text-gray-400 text-sm">
                3 LLM agents store code diffs and results in a structured JSON lines file.
                Before each experiment, agents search by keyword matching on descriptions
                and reasoning text. Simulates a well-organized research log.
              </p>
            </div>
            <div className="rounded-xl border border-purple-900/50 bg-purple-950/20 p-6">
              <h3 className="text-lg font-semibold text-purple-400 mb-3">
                Test: Shared Engram + Semantic Search
              </h3>
              <p className="text-gray-400 text-sm">
                Same 3 LLM agents, same code changes. One shared Engram file.
                Before each experiment, agents query semantically &mdash;
                &ldquo;what regularization changes helped?&rdquo; returns conceptually
                related results from all agents, regardless of terminology.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Metric label="LLM" value="Qwen2.5-Coder 7B" />
            <Metric label="Cost" value="$0 (local)" />
            <Metric label="Duration" value="8h per group" />
            <Metric label="GPU" value="RTX 4070 Super" />
          </div>
        </div>
      </section>

      {/* Agents */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Agent Strategies</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
              <h3 className="font-semibold text-white mb-2">Explorer</h3>
              <p className="text-gray-400 text-sm">
                Bold architectural changes &mdash; new layers, different activations,
                attention modifications, positional encoding experiments.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
              <h3 className="font-semibold text-white mb-2">Refiner</h3>
              <p className="text-gray-400 text-sm">
                Conservative improvements &mdash; regularization, dropout, weight initialization,
                gradient clipping, numerical stability.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
              <h3 className="font-semibold text-white mb-2">Specialist</h3>
              <p className="text-gray-400 text-sm">
                Optimizer and schedule changes &mdash; learning rate schedules, warmup strategies,
                weight decay patterns, training dynamics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results (placeholder) */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Results</h2>
          <div className="rounded-xl border border-yellow-900/50 bg-yellow-950/20 p-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <h3 className="text-lg font-semibold text-yellow-400">
                Experiment In Progress
              </h3>
            </div>
            <p className="text-gray-400 text-sm">
              The code-mutation experiment is currently running. Results will be published here
              as they become available.
            </p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Metric label="Baseline val_bpb" value="1.189370" />
              <Metric label="Model" value="11.5M params" />
              <Metric label="Training Budget" value="300s/run" />
              <Metric label="Status" value="Running" />
            </div>
          </div>
        </div>
      </section>

      {/* Hypothesis */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Hypothesis</h2>
          <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <p className="text-gray-300 text-lg mb-4">
              In a code-mutation search space, LLM agents with Engram semantic memory will find
              more improvements and find them faster than LLM agents with keyword-searchable
              structured logs.
            </p>
            <div className="space-y-3 text-gray-400 text-sm">
              <p>
                <strong className="text-white">1. Higher hit rate</strong> &mdash; semantic recall surfaces
                conceptually related prior work (dropout &harr; regularization &harr; weight decay),
                helping agents avoid redundant failures.
              </p>
              <p>
                <strong className="text-white">2. More diverse improvements</strong> &mdash; cross-concept retrieval
                encourages agents to connect ideas across different code regions.
              </p>
              <p>
                <strong className="text-white">3. Fewer redundant experiments</strong> &mdash; agents won&rsquo;t
                re-try changes that are semantically similar to prior failures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-600 text-sm">
        <p>
          Built by{" "}
          <a href="https://github.com/terronexdev" className="text-gray-400 hover:text-white">
            Terronex
          </a>{" "}
          &middot;{" "}
          <a href="https://www.npmjs.com/package/@terronex/engram" className="text-gray-400 hover:text-white">
            @terronex/engram v2.1
          </a>{" "}
          &middot;{" "}
          <a href="https://github.com/terronexdev/engram-autoresearch" className="text-gray-400 hover:text-white">
            Source &amp; Data
          </a>
        </p>
      </footer>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xl font-bold text-white font-mono">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}
