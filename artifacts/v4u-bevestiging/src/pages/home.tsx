import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useFormStore } from "@/store/useFormStore";
import { ArrowRight, RotateCcw } from "lucide-react";
import { sections } from "@/data/questions";
import { V4ULogo } from "@/components/v4u-logo";

export default function Home() {
  const { answers, reset } = useFormStore();
  
  const hasAnswers = Object.keys(answers).length > 0;
  
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_hsl(var(--accent))_0%,_transparent_60%)] opacity-30 pointer-events-none" />
      <div className="max-w-2xl w-full relative z-10">
        <div className="mb-12 flex flex-col gap-4">
          <V4ULogo height={36} />
          <div className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase mt-1">V for Unity</div>
          <h1 className="font-serif text-5xl sm:text-7xl leading-[1.05] tracking-tight mt-2">
            Klant-bevestigings<wbr/>formulier
          </h1>
          <p className="text-xl text-muted-foreground mt-4 max-w-xl leading-relaxed">
            In de werksessies tot nu toe hebben we veel beslissingen genomen over hoe het V4U-platform eruit gaat zien — visie, doelgroep, toon, structuur, lidmaatschap, en de volledige opzet van de coaching-pijler.
          </p>
          <p className="text-lg text-foreground mt-4 max-w-xl leading-relaxed">
            Dit formulier vraagt je om elke beslissing expliciet te bevestigen, te corrigeren of open te laten — voordat we beginnen aan het schrijven van de definitieve content-documenten en uiteindelijk de website zelf.
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {hasAnswers ? (
              <Link href="/formulier" className="w-full sm:w-auto">
                <Button size="lg" className="w-full text-base h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                  Verder waar je gebleven was
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link href="/formulier" className="w-full sm:w-auto">
                <Button size="lg" className="w-full text-base h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                  Start invullen
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            )}
            
            {hasAnswers && (
              <Button 
                variant="ghost" 
                size="lg" 
                onClick={reset}
                className="w-full sm:w-auto text-base h-14 rounded-full px-6"
              >
                <RotateCcw className="mr-2 w-4 h-4" />
                Opnieuw beginnen
              </Button>
            )}
          </div>
          
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary/50" />
            Antwoord wordt automatisch opgeslagen op dit toestel
          </div>
        </div>
      </div>
    </div>
  );
}
