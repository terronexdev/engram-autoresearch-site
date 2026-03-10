import Nav from "../components/Nav";

export default function Hypothesis() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-black">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Hypothesis</h1>
          <p className="text-gray-400 mb-12 text-lg">
            The formal hypothesis, predictions, and methodology for the code-mutation experiment.
          </p>

          {/* Core Hypothesis */}
          <section className="mb-12">
            <div className="rounded-xl border border-blue-900/50 bg-blue-950/20 p-6">
              <h2 className="text-xl font-bold text-blue-400 mb-4">Core Hypothesis</h2>
              <p className="text-gray-300 text-lg">
                In a code-mutation search space, LLM agents with Engram semantic memory will find
                more improvements and find them faster than LLM agents with keyword-searchable
                structured logs.
              </p>
            </div>
          </section>

          {/* Predictions */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Specific Predictions</h2>
            <div className="space-y-4">
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                <h3 className="font-semibold text-white mb-2">1. Higher hit rate</h3>
                <p className="text-gray-400 text-sm">
                  Semantic recall surfaces conceptually related prior work
                  (dropout &harr; regularization &harr; weight decay), helping agents
                  avoid redundant failures and build on each other&rsquo;s discoveries.
                </p>
              </div>
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                <h3 className="font-semibold text-white mb-2">2. More diverse improvements</h3>
                <p className="text-gray-400 text-sm">
                  Cross-concept retrieval encourages agents to connect ideas across different
                  code regions and techniques, leading to a wider variety of successful changes.
                </p>
              </div>
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                <h3 className="font-semibold text-white mb-2">3. Fewer redundant experiments</h3>
                <p className="text-gray-400 text-sm">
                  Agents won&rsquo;t re-try changes that are semantically similar to prior failures,
                  reducing wasted compute and accelerating discovery.
                </p>
              </div>
            </div>
          </section>

          {/* Why This Is Different */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Why This Search Space Is Different</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="min-w-full divide-y divide-gray-800 text-sm">
                <thead className="bg-gray-900">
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
          </section>

          {/* Methodology */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Methodology</h2>
            <div className="space-y-4 text-gray-400 text-sm">
              <p>
                <strong className="text-white">Model:</strong> 11.5M parameter GPT trained on FineWeb-Edu,
                using Karpathy&rsquo;s autoresearch architecture. Depth 4, head dimension 64, adapted for
                RTX 4070 Super (12GB VRAM).
              </p>
              <p>
                <strong className="text-white">Training budget:</strong> 300 seconds per run. Each agent iteration
                consists of one code change proposal, one training run, and one result evaluation.
              </p>
              <p>
                <strong className="text-white">Code generation:</strong> Gemini 2.0 Flash generates code diffs
                in a structured format (start line, end line, replacement code). The orchestrator validates
                and applies each diff before training.
              </p>
              <p>
                <strong className="text-white">Agent strategies:</strong> 3 agents with distinct specializations
                (Explorer, Refiner, Specialist) interleave their experiments sequentially on a single GPU.
              </p>
              <p>
                <strong className="text-white">Control variable:</strong> The only difference between groups is the
                knowledge retrieval mechanism. Both use the same LLM, same agents, same training infrastructure,
                same baseline code.
              </p>
            </div>
          </section>

          {/* Metrics */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Metrics</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                <h3 className="font-semibold text-white mb-2">Primary</h3>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>Best val_bpb achieved</li>
                  <li>Hit rate (% of experiments that improve)</li>
                </ul>
              </div>
              <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                <h3 className="font-semibold text-white mb-2">Secondary</h3>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>Redundancy rate (similar changes re-tried)</li>
                  <li>Time to first improvement</li>
                  <li>Diversity of successful changes</li>
                  <li>Crash rate</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
