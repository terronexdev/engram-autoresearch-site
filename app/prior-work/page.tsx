import Nav from "../components/Nav";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xl font-bold text-white font-mono">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function PriorWork() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-black">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">We Spent 40 Hours Proving Ourselves Wrong</h1>
          <p className="text-gray-400 mb-8 text-lg">
            Before the code-mutation experiment, we tested Engram on hyperparameter float tuning.
            Three rounds, 40 hours of GPU time, and an honest negative result. The search space
            was too simple &mdash; but the failure taught us exactly where semantic memory
            should shine.
          </p>

          {/* What We Tested */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">What We Tested</h2>
            <p className="text-gray-400 mb-6">
              The initial hypothesis was simple: multi-agent systems with semantic memory (Engram)
              would find better hyperparameters faster than agents using traditional structured logs
              (TSV files with keyword search).
            </p>
            <p className="text-gray-400 mb-6">
              We used Karpathy&rsquo;s autoresearch architecture (11.5M parameter GPT on FineWeb-Edu)
              and let agents tune 7 hyperparameters: aspect ratio, head dimension, batch size,
              embedding LR, unembedding LR, matrix LR, scalar LR, weight decay, and warmup/warmdown ratios.
            </p>
          </section>

          {/* Round Results */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Results by Round</h2>

            <div className="space-y-6">
              {/* R1 */}
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">Round 1: Single Agent, Heuristic</h3>
                  <span className="text-xs text-gray-500">~6 hours</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  One agent, random perturbation strategy. 10 iterations each for control (TSV) and test (Engram).
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Control (TSV)</p>
                    <p className="font-mono text-white">val_bpb: 1.1854</p>
                    <p className="text-xs text-gray-500">10% hit rate</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Test (Engram)</p>
                    <p className="font-mono text-white">val_bpb: 1.1885</p>
                    <p className="text-xs text-gray-500">10% hit rate</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-red-400">Result: Control wins. Engram showed no advantage.</p>
              </div>

              {/* R2 */}
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">Round 2: Multi-Agent, Heuristic</h3>
                  <span className="text-xs text-gray-500">~18 hours</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  3 agents (Explorer, Refiner, Specialist) with interleaved exploration.
                  88 iterations each for control and test groups.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Control (TSV)</p>
                    <p className="font-mono text-green-400 font-bold">val_bpb: 1.184903</p>
                    <p className="text-xs text-gray-500">20.5% hit rate</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Test (Engram)</p>
                    <p className="font-mono text-white">val_bpb: 1.185472</p>
                    <p className="text-xs text-gray-500">15% hit rate</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-red-400">Result: Control wins again. Best overall result across all rounds.</p>
              </div>

              {/* R3 */}
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">Round 3: Multi-Agent, LLM Reasoning</h3>
                  <span className="text-xs text-gray-500">~16 hours</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Same 3 agents, but now Gemini 2.0 Flash chooses both parameter and value (no random perturbation).
                  Both groups get the same LLM &mdash; the only difference is data source.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Control (LLM + TSV)</p>
                    <p className="font-mono text-white">val_bpb: 1.186019</p>
                    <p className="text-xs text-gray-500">12% hit rate</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Test (LLM + Engram)</p>
                    <p className="font-mono text-white">val_bpb: 1.186845</p>
                    <p className="text-xs text-gray-500">14% hit rate</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-yellow-400">Result: Roughly equivalent. LLM reasoning distributes improvements more evenly but doesn&rsquo;t find deeper minima.</p>
              </div>
            </div>
          </section>

          {/* Summary Table */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Summary</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="min-w-full divide-y divide-gray-800 text-sm">
                <thead className="bg-gray-900">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Round</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Control val_bpb</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Test val_bpb</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Winner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <tr><td className="px-4 py-2 text-gray-300">R1 Heuristic</td><td className="px-4 py-2 font-mono text-gray-400">1.1854</td><td className="px-4 py-2 font-mono text-gray-400">1.1885</td><td className="px-4 py-2 text-red-400">Control</td></tr>
                  <tr><td className="px-4 py-2 text-gray-300">R2 Multi-Agent</td><td className="px-4 py-2 font-mono text-green-400 font-bold">1.184903</td><td className="px-4 py-2 font-mono text-gray-400">1.185472</td><td className="px-4 py-2 text-red-400">Control</td></tr>
                  <tr><td className="px-4 py-2 text-gray-300">R3 LLM</td><td className="px-4 py-2 font-mono text-gray-400">1.186019</td><td className="px-4 py-2 font-mono text-gray-400">1.186845</td><td className="px-4 py-2 text-yellow-400">Tie</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* What We Learned */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">What We Learned</h2>
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-white mb-1">The search space was too simple</h3>
                <p className="text-gray-400 text-sm">
                  7 bounded floating point values with exact parameter names. Grep works perfectly
                  for this &mdash; you don&rsquo;t need semantic search to find &ldquo;EMBEDDING_LR = 0.6&rdquo;.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Semantic search adds value on unstructured data</h3>
                <p className="text-gray-400 text-sm">
                  Engram&rsquo;s advantage is connecting concepts across terminology boundaries (dropout
                  &harr; regularization &harr; weight decay). Structured TSV rows don&rsquo;t have terminology
                  variance &mdash; so there&rsquo;s nothing for semantic search to improve.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">This motivated the code-mutation experiment</h3>
                <p className="text-gray-400 text-sm">
                  Code-level changes produce unstructured data: diffs, natural language reasoning,
                  architectural descriptions. This is the domain where semantic search should shine.
                </p>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Metric label="Total GPU Time" value="~40 hours" />
            <Metric label="Rounds" value="3" />
            <Metric label="Best Result" value="1.184903" />
            <Metric label="Baseline" value="1.189370" />
          </div>

          <p className="mt-8 text-xs text-gray-500">
            Full R1&ndash;R3 data and code:{" "}
            <a href="https://github.com/terronexdev/karpathy-problem" className="text-blue-400 hover:underline">
              github.com/terronexdev/karpathy-problem
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
