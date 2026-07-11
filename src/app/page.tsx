import JoinChannel from "./components/JoinChannel";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(225,29,46,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(24,28,40,0.9),_#07080c_70%)]" />
        <div className="animate-glow-drift absolute -left-24 top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(225,29,46,0.28),_transparent_65%)] blur-2xl" />
        <div className="animate-glow-drift absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(39,55,90,0.45),_transparent_65%)] blur-2xl [animation-delay:-4s]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <p className="animate-fade-up mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-muted sm:text-sm">
          WhatsApp Channel
        </p>

        <h1 className="animate-fade-up font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          JUMBA LA MIKEKA
        </h1>

        <p className="animate-fade-up-delay mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
          Jiunge na WhatsApp Channel yetu kupata mikeka ya uhakika kila siku.
        </p>

        <div className="mt-10 w-full sm:mt-12">
          <JoinChannel />
        </div>
      </div>
    </main>
  );
}
