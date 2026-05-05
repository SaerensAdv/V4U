import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/useFormStore";
import { sections } from "@/data/questions";
import { Download, Copy, Mail, ArrowLeft, Send, Check } from "lucide-react";
import { toast } from "sonner";
import React, { useState } from "react";
import { useCreateBevestiging } from "@workspace/api-client-react";

export default function Overzicht() {
  const { answers } = useFormStore();
  const [submitted, setSubmitted] = useState(false);
  const createBevestiging = useCreateBevestiging();

  const totalQuestions = sections.reduce((acc, s) => acc + s.questions.length, 0);
  const filledQuestions = sections.reduce(
    (acc, s) =>
      acc +
      s.questions.filter((q) => {
        const a = answers[q.id];
        if (!a) return false;
        if (q.type === "radio-with-note") return Boolean(a.selection);
        if (q.type === "textarea") return Boolean((a.textInput as string)?.trim());
        if (q.type === "signature") {
          const sig = (a.textInput as Record<string, string>) || {};
          return Boolean(sig.naam || sig.handtekening);
        }
        return false;
      }).length,
    0,
  );

  const handleSubmit = async () => {
    const sig = (answers["D-2"]?.textInput as Record<string, string>) || {};
    try {
      await createBevestiging.mutateAsync({
        data: {
          naam: sig.naam || null,
          functie: sig.functie || null,
          email: null,
          filledQuestions: String(filledQuestions),
          totalQuestions: String(totalQuestions),
          answers: answers as Record<string, unknown>,
        },
      });
      setSubmitted(true);
      toast.success("Verzonden naar V4U", {
        description: "Je antwoorden zijn veilig opgeslagen. We nemen snel contact op.",
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Onbekende fout";
      toast.error("Versturen mislukt", {
        description: `${msg} — gebruik desnoods 'Mail naar V4U' als backup.`,
      });
    }
  };

  const getMarkdownDump = () => {
    let md = `# V4U Klant-bevestigingsformulier\n\n`;
    
    sections.forEach(s => {
      md += `## ${s.title}\n\n`;
      s.questions.forEach(q => {
        md += `### ${q.title}\n`;
        const a = answers[q.id];
        if (!a) {
          md += `*Geen antwoord ingevuld*\n\n`;
          return;
        }
        
        if (q.type === 'radio-with-note') {
          md += `**Keuze:** ${a.selection || '*Niet ingevuld*'}\n`;
          if (a.notes) {
            md += `**Opmerking:** ${a.notes}\n`;
          }
        } else if (q.type === 'textarea') {
          md += `**Antwoord:**\n${a.textInput || '*Niet ingevuld*'}\n`;
        } else if (q.type === 'signature') {
          const sig = (a.textInput as Record<string, string>) || {};
          md += `**Naam:** ${sig.naam || '*Niet ingevuld*'}\n`;
          md += `**Functie / rol:** ${sig.functie || '*Niet ingevuld*'}\n`;
          md += `**Datum:** ${sig.datum || '*Niet ingevuld*'}\n`;
          md += `**Handtekening:** ${sig.handtekening || '*Niet ingevuld*'}\n`;
        }
        md += `\n`;
      });
      md += `---\n\n`;
    });
    
    return md;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getMarkdownDump());
      toast.success("Gekopieerd naar klembord");
    } catch (err) {
      toast.error("Kon niet kopiëren");
    }
  };

  const handleMail = () => {
    const md = getMarkdownDump();
    const sig = (answers['D-2']?.textInput as Record<string,string>)?.naam || "Klant";
    const email = import.meta.env.VITE_BEVESTIGING_EMAIL || "klant-bevestiging@vforunity.com";
    const subject = `V4U Klant-bevestiging — ${sig}`;
    const body = encodeURIComponent(md);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      {/* Top Nav */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border print-hidden">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/formulier" className="flex items-center text-sm font-medium hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Terug naar formulier
          </Link>
          <div className="font-serif text-2xl">V<span className="italic text-secondary">4</span>U</div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-12 print-hidden">
          <div className="font-mono text-xs tracking-[0.18em] text-primary uppercase mb-4">
            Stap 3 / Klaar
          </div>
          <h1 className="font-serif text-5xl mb-6">Overzicht & Bevestiging</h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
            Controleer je antwoorden hieronder. Klaar? Gebruik één van de acties om het formulier naar ons door te sturen of te bewaren voor je eigen administratie.
          </p>

          <div className="mb-4">
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={createBevestiging.isPending || submitted}
              className="w-full h-16 rounded-full text-base bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-colors disabled:opacity-70"
              data-testid="button-verstuur-naar-v4u"
            >
              {submitted ? (
                <>
                  <Check className="mr-2 w-5 h-5" />
                  Verzonden — V4U heeft je antwoorden ontvangen
                </>
              ) : createBevestiging.isPending ? (
                <>
                  <Send className="mr-2 w-5 h-5 animate-pulse" />
                  Versturen…
                </>
              ) : (
                <>
                  <Send className="mr-2 w-5 h-5" />
                  Verstuur naar V4U
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              {filledQuestions} / {totalQuestions} vragen ingevuld · veilig
              opgeslagen op de V4U-server
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button size="lg" onClick={handlePrint} className="h-14 rounded-full text-base bg-card text-foreground border border-border hover:border-primary/50 shadow-sm transition-colors">
              <Download className="mr-2 w-5 h-5" />
              Download als PDF
            </Button>
            <Button size="lg" onClick={handleCopy} className="h-14 rounded-full text-base bg-card text-foreground border border-border hover:border-primary/50 shadow-sm transition-colors">
              <Copy className="mr-2 w-5 h-5" />
              Kopieer antwoorden
            </Button>
            <Button size="lg" onClick={handleMail} className="h-14 rounded-full text-base bg-card text-foreground border border-border hover:border-primary/50 shadow-sm transition-colors">
              <Mail className="mr-2 w-5 h-5" />
              Mail (backup)
            </Button>
          </div>
        </div>

        {/* Printable Area */}
        <div className="bg-card border border-border rounded-xl p-8 sm:p-12 shadow-sm print:shadow-none print:border-0 print:p-0">
          <div className="hidden print:block mb-8 pb-8 border-b border-border">
            <h1 className="font-serif text-4xl mb-2">V4U Klant-bevestigingsformulier</h1>
            <p className="text-muted-foreground font-mono text-sm">Gegenereerd op: {new Date().toLocaleDateString('nl-BE')}</p>
          </div>

          <div className="space-y-12">
            {sections.map((s, idx) => (
              <div key={s.id} className={idx > 0 ? "print-break" : ""}>
                <h2 className="font-serif text-3xl mb-6 pb-2 border-b border-border/50">{s.title}</h2>
                <div className="space-y-8">
                  {s.questions.map(q => {
                    const a = answers[q.id];
                    return (
                      <div key={q.id} className="space-y-2">
                        <h3 className="font-medium text-lg text-foreground">{q.title}</h3>
                        
                        {!a ? (
                          <p className="text-muted-foreground italic text-sm">Geen antwoord ingevuld</p>
                        ) : (
                          <div className="pl-4 border-l-2 border-primary/30 space-y-3">
                            {q.type === 'radio-with-note' && (
                              <>
                                <div>
                                  <span className="font-mono text-[10px] tracking-wider text-primary uppercase mr-2">Keuze</span>
                                  <span className="font-medium">{a.selection || <span className="italic text-muted-foreground">Niet ingevuld</span>}</span>
                                </div>
                                {a.notes && (
                                  <div>
                                    <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Opmerking</div>
                                    <p className="text-foreground whitespace-pre-wrap text-sm">{a.notes}</p>
                                  </div>
                                )}
                              </>
                            )}
                            
                            {q.type === 'textarea' && (
                              <div>
                                <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Antwoord</div>
                                <p className="text-foreground whitespace-pre-wrap text-sm">{a.textInput as string || <span className="italic text-muted-foreground">Niet ingevuld</span>}</p>
                              </div>
                            )}

                            {q.type === 'signature' && (
                              <div className="grid grid-cols-2 gap-4 mt-4 bg-muted/30 p-4 rounded-lg">
                                <div>
                                  <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Naam</div>
                                  <div className="font-medium">{(a.textInput as Record<string,string>)?.naam || '-'}</div>
                                </div>
                                <div>
                                  <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Datum</div>
                                  <div className="font-medium">{(a.textInput as Record<string,string>)?.datum || '-'}</div>
                                </div>
                                <div className="col-span-2">
                                  <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Functie / rol</div>
                                  <div className="font-medium">{(a.textInput as Record<string,string>)?.functie || '-'}</div>
                                </div>
                                <div className="col-span-2 mt-2">
                                  <div className="font-mono text-[10px] tracking-wider text-primary uppercase mb-1">Handtekening</div>
                                  <div className="font-serif text-xl">{(a.textInput as Record<string,string>)?.handtekening || '-'}</div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
