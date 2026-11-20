import { ChannelBenefits } from './components/ChannelBenefits';
import { ChannelProfile } from './components/ChannelProfile';
import { HighlightsGrid } from './components/HighlightsGrid';
import { InviteTimerFooter } from './components/InviteTimerFooter';
import { JoinActions } from './components/JoinActions';
import { TopStatusBar } from './components/TopStatusBar';

export default function App() {
  return (
    <div className="ambient-backdrop min-h-dvh w-full overflow-x-hidden">
      <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col justify-between gap-4 px-5 py-4">
        <TopStatusBar />

        <section
          aria-label="Channel overview and join link"
          className="my-auto flex w-full flex-col items-center"
        >
          <ChannelProfile />
          <HighlightsGrid />
          <ChannelBenefits />
          <JoinActions />
        </section>

        <InviteTimerFooter />
      </main>
    </div>
  );
}
