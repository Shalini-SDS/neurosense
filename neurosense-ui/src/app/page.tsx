import Image from "next/image";
import { getHealth, getPatients, demoPredict } from "../lib/api";
import { useEffect, useState } from "react";

export default function Home() {
  const [health, setHealth] = useState<string>("");
  const [patients, setPatients] = useState<{ id: string; name: string; age: number; risk_level: string }[]>([]);
  const [prediction, setPrediction] = useState<string>("");

  useEffect(() => {
    getHealth().then(h => setHealth(`${h.service}:${h.status}`)).catch(() => setHealth("offline"));
    getPatients().then(p => setPatients(p.patients)).catch(() => setPatients([]));
  }, []);

  const runDemo = async () => {
    try {
      const r = await demoPredict("speech");
      setPrediction(`${r.stage} (${Math.round(r.risk_score * 100)}%)`);
    } catch {
      setPrediction("failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            NeuroSense Integration Demo
          </h1>
          <div className="w-full rounded-lg border border-zinc-200/50 p-4 dark:border-zinc-800/60">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Backend health: <span className="font-medium">{health || "…"}</span></p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Patients:</p>
            <ul className="mt-1 list-disc pl-6 text-sm text-zinc-700 dark:text-zinc-300">
              {patients.map(p => (
                <li key={p.id}>{p.name} • {p.age} • {p.risk_level}</li>
              ))}
              {patients.length === 0 && <li className="list-none text-zinc-500">No data</li>}
            </ul>
            <button onClick={runDemo} className="mt-4 rounded-md bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
              Run Demo Prediction
            </button>
            {prediction && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Result: {prediction}</p>}
          </div>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
