import { useMemo, useState } from 'react';
import { RequestViewer } from './components/RequestViewer';
import { ReviewPanel } from './components/ReviewPanel';
import { analyzeRequest, buildBriefFromAnalysis } from './utils/analyzeRequest';

const SAMPLE_REQUEST =
  'Hey, build me a modern website quickly. I need it to look clean and simple, and let customers contact me.';

export function App() {
  const [originalText, setOriginalText] = useState(SAMPLE_REQUEST);
  const [isEditingText, setIsEditingText] = useState(false);

  const analysis = useMemo(() => analyzeRequest(originalText), [originalText]);
  const [briefText, setBriefText] = useState(() =>
    buildBriefFromAnalysis(analyzeRequest(SAMPLE_REQUEST))
  );

  const handleChangeText = (nextText: string) => {
    setOriginalText(nextText);
    setBriefText(buildBriefFromAnalysis(analyzeRequest(nextText)));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/60 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-100">
              BriefReady
            </h1>
            <p className="text-xs text-slate-400">
              Turn vague client requests into clear, quote-verified briefs without guessing.
            </p>
          </div>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            MVP Preview
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-5 p-6 lg:grid-cols-2">
        <RequestViewer
          originalText={originalText}
          items={analysis.items}
          onChangeText={handleChangeText}
          isEditing={isEditingText}
          onToggleEdit={() => setIsEditingText((prev) => !prev)}
        />
        <ReviewPanel
          items={analysis.items}
          questions={analysis.questions}
          briefText={briefText}
          onChangeBrief={setBriefText}
        />
      </main>
    </div>
  );
}

export default App;