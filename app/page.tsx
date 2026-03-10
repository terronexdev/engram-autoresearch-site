import Nav from "./components/Nav";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xl font-bold text-white font-mono">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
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
              over 2 days. It found 20 real improvements that stacked to an 11% speedup &mdash; changes like
              adding learnable scalers to attention, applying missing regularization, and fixing
              optimizer parameters.
            </p>
            <p className="text-gray-400 mb-8">
              Scaling this to multiple agents creates a knowledge sharing problem that structured
              logs can&rsquo;t solve.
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
                  <li className="text-red-400 font-medium">The conceptual connection is lost</li>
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
                  <li className="text-green-400 font-medium">Cross-concept knowledge transfer</li>
                </ul>
              </div>
            </div>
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
              <Metric label="LLM" value="Gemini 2.0 Flash" />
              <Metric label="Cost" value="~$2 total" />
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

        {/* Results */}
        <section className="border-b border-gray-800">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="text-3xl font-bold text-white mb-8">Results</h2>

            {/* Validation Run */}
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">Validation Run (1 hour)</h3>
              <p className="text-gray-400 text-sm mb-4">
                A 1-hour validation run confirmed the experiment infrastructure works.
                Gemini Flash generates valid code diffs, the orchestrator applies them, and training
                runs produce meaningful results.
              </p>
              <div className="overflow-x-auto rounded-lg border border-gray-800">
                <table className="min-w-full divide-y divide-gray-800 text-sm">
                  <thead className="bg-gray-900">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase">Agent</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase">Iters</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase">Improvements</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase">Best val_bpb</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase">Notable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    <tr>
                      <td className="px-4 py-2 text-gray-300">Explorer</td>
                      <td className="px-4 py-2 text-gray-400">6</td>
                      <td className="px-4 py-2 text-gray-400">0</td>
                      <td className="px-4 py-2 text-gray-400">1.189370</td>
                      <td className="px-4 py-2 text-gray-500 text-xs">4 crashes &mdash; bold changes break things</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-gray-300">Refiner</td>
                      <td className="px-4 py-2 text-gray-400">6</td>
                      <td className="px-4 py-2 text-green-400 font-medium">1</td>
                      <td className="px-4 py-2 text-green-400 font-mono font-medium">1.186704</td>
                      <td className="px-4 py-2 text-gray-500 text-xs">Gradient clipping &mdash; best result</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-gray-300">Specialist</td>
                      <td className="px-4 py-2 text-gray-400">6</td>
                      <td className="px-4 py-2 text-green-400 font-medium">1</td>
                      <td className="px-4 py-2 text-gray-400 font-mono">1.189120</td>
                      <td className="px-4 py-2 text-gray-500 text-xs">Optimizer parameter tweak</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <Metric label="Hit Rate" value="11.1%" />
                <Metric label="Crash Rate" value="44%" />
                <Metric label="Best val_bpb" value="1.186704" />
                <Metric label="Improvement" value="0.002666" />
              </div>
            </div>

            {/* Full Experiment */}
            <div className="rounded-xl border border-yellow-900/50 bg-yellow-950/20 p-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <h3 className="text-lg font-semibold text-yellow-400">
                  Full Experiment In Progress
                </h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                The full 16-hour experiment is running: 8 hours for the control group (JSON log + keyword search),
                followed by 8 hours for the test group (Engram + semantic search). Results expected March 11, 2026.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Metric label="Phase 1 (Control)" value="Running" />
                <Metric label="Phase 2 (Test)" value="Queued" />
                <Metric label="Baseline val_bpb" value="1.189370" />
                <Metric label="Model" value="11.5M params" />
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
    </>
  );
}
