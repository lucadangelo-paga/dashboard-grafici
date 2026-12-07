"use client";

import { Grid } from "@/components/charts/grid";
import { Line, LineChart } from "@/components/charts/line-chart";
import { ChartTooltip } from "@/components/charts/tooltip";
import { XAxis } from "@/components/charts/x-axis";

// Dati di esempio (fittizi): sostituirli con i dati reali.
const data = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 10, i + 1);
  return {
    date,
    visite: Math.round(1200 + Math.sin(i / 4) * 300 + i * 15),
  };
});

export default function Home() {
  return (
    <main className="mx-auto flex w-full min-h-screen max-w-4xl flex-col gap-6 p-8">
      <header>
        <h1 className="text-2xl font-semibold">Dashboard grafici</h1>
        <p className="text-muted-foreground text-sm">
          Esempio di grafico a linee con Bklit UI (dati fittizi).
        </p>
      </header>
      <section className="rounded-xl border p-4">
        <LineChart data={data}>
          <Grid horizontal />
          <Line dataKey="visite" />
          <XAxis />
          <ChartTooltip />
        </LineChart>
      </section>
    </main>
  );
}
