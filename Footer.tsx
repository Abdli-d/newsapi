import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row">
        <div className="flex items-center gap-2">
          <Logo size={24} />
          <span>Daily Wire</span>
        </div>
        <p>Headlines from NewsAPI, served through a Next.js route handler.</p>
      </div>
    </footer>
  );
}
