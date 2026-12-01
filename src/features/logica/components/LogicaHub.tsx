import { useState } from "react";
import { BookOpen, Code2, FlaskConical, Globe, ListChecks, Hammer, Download, CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLogicaProgress } from "../useProgress";
import { LessonsPanel } from "./LessonsPanel";
import { VisualgLab, VISUALG_STARTER } from "./VisualgLab";
import { WebLab, HTML_STARTER, CSS_STARTER } from "./WebLab";
import { ExercisesPanel } from "./ExercisesPanel";
import { visualgBasico } from "../content/visualgBasico";
import { visualgIntermediario } from "../content/visualgIntermediario";
import { htmlBasico, htmlIntermediario } from "../content/htmlLessons";
import { cssBasico, cssIntermediario } from "../content/cssLessons";
import { exercises } from "../content/exercises";
import { projects } from "../content/projects";
import type { Lesson } from "../types";

type Section = "visualg" | "web" | "lab-vg" | "lab-web" | "exercicios" | "projetos" | "ferramentas";
const SECTIONS: { id: Section; label: string; icon: typeof BookOpen }[] = [
  { id: "visualg", label: "Aulas de Lógica (Visualg)", icon: BookOpen },
  { id: "lab-vg", label: "Laboratório Visualg", icon: FlaskConical },
  { id: "web", label: "Aulas de HTML e CSS", icon: Globe },
  { id: "lab-web", label: "Laboratório HTML/CSS", icon: Code2 },
  { id: "exercicios", label: "Teste seus conhecimentos", icon: ListChecks },
  { id: "projetos", label: "Projetos práticos", icon: Hammer },
  { id: "ferramentas", label: "Ferramentas", icon: Download },
];

const vgLessons = [...visualgBasico, ...visualgIntermediario];
const webLessons = [...htmlBasico, ...htmlIntermediario, ...cssBasico, ...cssIntermediario];

export default function LogicaHub() {
  const { items, mark, isDone, signedIn } = useLogicaProgress();
  const [section, setSection] = useState<Section>("visualg");
  const [vgCode, setVgCode] = useState(VISUALG_STARTER);
  const [html, setHtml] = useState(HTML_STARTER);
  const [css, setCss] = useState(CSS_STARTER);
  const [labKey, setLabKey] = useState(0);

  const pct = (ids: string[]) => ids.length ? Math.round((ids.filter(isDone).length / ids.length) * 100) : 0;
  const vgPct = pct(vgLessons.map((l) => l.id));
  const webPct = pct(webLessons.map((l) => l.id));
  const exPct = pct(exercises.map((e) => e.id));
  const prPct = pct(projects.map((p) => p.id));
  const score = exercises.filter((e) => isDone(e.id)).reduce((s, e) => s + e.points, 0);

  const openLab = (l: Lesson) => {
    if (l.track === "visualg") { setVgCode(l.code); setSection("lab-vg"); }
    else { setHtml(l.code); setCss(l.css ?? ""); setLabKey((k) => k + 1); setSection("lab-web"); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-xl p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[["Lógica (Visualg)", vgPct], ["HTML e CSS", webPct], ["Exercícios", exPct], ["Projetos", prPct]].map(([label, v]) => (
          <div key={label as string}><div className="flex justify-between text-xs text-muted-foreground mb-1"><span>{label}</span><span>{v}%</span></div><Progress value={v as number} /></div>
        ))}
        <p className="text-xs text-muted-foreground sm:col-span-2 lg:col-span-4">
          {signedIn ? `Seu progresso fica salvo na sua conta. Pontuação nos exercícios: ${score} pts.` : "Sem login, o progresso fica salvo só neste navegador. Entre na sua conta para guardar em qualquer aparelho."}
        </p>
      </div>

      <nav aria-label="Módulos de Lógica Básica" className="flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <Button key={s.id} size="sm" variant={section === s.id ? "default" : "outline"} onClick={() => setSection(s.id)}>
            <s.icon className="h-4 w-4 mr-1" />{s.label}
          </Button>
        ))}
      </nav>

      {section === "visualg" && <LessonsPanel key="vg" groups={[{ label: "Básico", lessons: visualgBasico }, { label: "Intermediário", lessons: visualgIntermediario }]} isDone={isDone} onComplete={(id) => mark(id, "lesson")} onOpenLab={openLab} />}
      {section === "web" && <LessonsPanel key="web" groups={[{ label: "HTML básico", lessons: htmlBasico }, { label: "HTML intermediário", lessons: htmlIntermediario }, { label: "CSS básico", lessons: cssBasico }, { label: "CSS intermediário", lessons: cssIntermediario }]} isDone={isDone} onComplete={(id) => mark(id, "lesson")} onOpenLab={openLab} />}
      {section === "lab-vg" && <VisualgLab code={vgCode} setCode={setVgCode} />}
      {section === "lab-web" && <WebLab key={labKey} html={html} css={css} setHtml={setHtml} setCss={setCss} />}
      {section === "exercicios" && <ExercisesPanel isDone={isDone} onCorrect={(id) => mark(id, "exercise")} scoreOf={score} />}
      {section === "projetos" && (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div key={p.id} className="glass rounded-xl p-4 space-y-2">
              <p className="text-[11px] text-primary uppercase">{p.module === "visualg" ? "Lógica (Visualg)" : "HTML e CSS"}</p>
              <h3 className="font-display font-bold text-foreground flex items-center gap-2">{p.title}{isDone(p.id) && <CheckCircle2 className="h-4 w-4 text-primary" />}</h3>
              <p className="text-sm text-foreground/90">{p.description}</p>
              <p className="text-sm text-muted-foreground"><b className="text-foreground">Objetivo:</b> {p.objective}</p>
              <ul className="list-disc pl-5 text-sm text-foreground/90">{p.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
              <p className="text-sm text-muted-foreground"><b className="text-foreground">Desafio:</b> {p.challenge}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button size="sm" variant="outline" onClick={() => {
                  if (p.module === "visualg") { setVgCode(p.starterCode); setSection("lab-vg"); }
                  else { setHtml(p.starterCode); setCss(p.starterCss ?? ""); setLabKey((k) => k + 1); setSection("lab-web"); }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}>Abrir no laboratório</Button>
                <Button size="sm" variant={isDone(p.id) ? "outline" : "default"} onClick={() => mark(p.id, "project")}>{isDone(p.id) ? "Concluído ✓" : "Marcar como concluído"}</Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {section === "ferramentas" && (
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold text-foreground">Ferramentas para continuar aprendendo</h3>
          <p className="text-sm text-muted-foreground">O Visualg 3.0 e o Visual Studio são programas diferentes. Use o <b className="text-foreground">Visualg</b> para praticar algoritmos em português. O <b className="text-foreground">Visual Studio</b> não substitui o Visualg: ele serve para aprender e criar projetos em linguagens como C#, C++ e Python.</p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { name: "Visual Studio Community", desc: "Ambiente de desenvolvimento da Microsoft para criar e testar aplicações. Gratuito para estudantes.", url: "https://visualstudio.microsoft.com/pt-br/vs/community/", btn: "Baixar Visual Studio" },
              { name: "Visual Studio Code", desc: "Editor leve e gratuito, ótimo para escrever HTML e CSS no seu computador.", url: "https://code.visualstudio.com/", btn: "Baixar VS Code" },
            ].map((t) => (
              <div key={t.name} className="glass rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2"><Code2 className="h-6 w-6 text-primary" /><h4 className="font-bold text-foreground">{t.name}</h4></div>
                <p className="text-sm text-foreground/90">{t.desc}</p>
                <Button asChild size="sm"><a href={t.url} target="_blank" rel="noopener noreferrer">{t.btn}<ExternalLink className="h-3 w-3 ml-1" /></a></Button>
              </div>
            ))}
          </div>
        </div>
      )}
      <span className="sr-only">{Object.keys(items).length} itens concluídos</span>
    </div>
  );
}
