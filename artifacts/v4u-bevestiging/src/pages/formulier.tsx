import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useFormStore, Answer } from "@/store/useFormStore";
import { sections, Question } from "@/data/questions";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Check, ArrowRight, ArrowLeft, Save } from "lucide-react";
import React from "react";

export default function Formulier() {
  const [, setLocation] = useLocation();
  const { answers, setAnswer } = useFormStore();
  const [currentSectionId, setCurrentSectionId] = React.useState(sections[0].id);
  const [showSaved, setShowSaved] = React.useState(false);

  const currentSectionIndex = sections.findIndex(s => s.id === currentSectionId);
  const currentSection = sections[currentSectionIndex];
  
  const isFirst = currentSectionIndex === 0;
  const isLast = currentSectionIndex === sections.length - 1;

  const totalQuestions = React.useMemo(
    () => sections.reduce((acc, s) => acc + s.questions.length, 0),
    []
  );
  const filledQuestions = React.useMemo(() => {
    return Object.keys(answers).filter(id => {
      const a = answers[id];
      if (a.selection) return true;
      if (a.textInput && typeof a.textInput === 'string' && a.textInput.trim() !== '') return true;
      if (a.textInput && typeof a.textInput === 'object') {
        return Object.values(a.textInput as Record<string, string>).some(v => v.trim() !== '');
      }
      return false;
    }).length;
  }, [answers]);

  const isFirstRender = React.useRef(true);
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setShowSaved(true);
    const timer = setTimeout(() => setShowSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [answers]);

  const handleNext = () => {
    if (isLast) {
      setLocation("/overzicht");
    } else {
      setCurrentSectionId(sections[currentSectionIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentSectionId(sections[currentSectionIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderQuestion = (q: Question) => {
    const answer = answers[q.id] || {};
    
    return (
      <div key={q.id} className="py-10 border-b border-border last:border-0 scroll-mt-24" id={q.id}>
        <h3 className="font-serif text-3xl mb-4">{q.title}</h3>
        
        {q.context && (
          <div className="bg-card border border-border p-5 rounded-lg mb-6">
            <div className="font-mono text-[11px] tracking-widest text-primary mb-2 uppercase">Korte uitleg</div>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{q.context}</p>
          </div>
        )}
        
        {q.choice && (
          <div className="mb-6 pl-4 border-l-2 border-primary/30">
            <div className="font-mono text-[11px] tracking-widest text-primary mb-1 uppercase">Onze keuze</div>
            <p className="font-medium text-foreground">{q.choice}</p>
          </div>
        )}

        {q.type === 'radio-with-note' && (
          <div className="space-y-6">
            <div className="font-mono text-[11px] tracking-widest text-primary uppercase mb-3">Jouw bevestiging</div>
            <RadioGroup 
              value={answer.selection || ""} 
              onValueChange={(val) => setAnswer(q.id, { selection: val })}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center space-x-3 p-3 rounded-md border border-border hover:border-primary/50 transition-colors has-[[data-state=checked]]:bg-primary/5 has-[[data-state=checked]]:border-primary">
                <RadioGroupItem value="Akkoord" id={`${q.id}-akkoord`} />
                <Label htmlFor={`${q.id}-akkoord`} className="flex-1 cursor-pointer font-medium text-base">Akkoord</Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-md border border-border hover:border-primary/50 transition-colors has-[[data-state=checked]]:bg-primary/5 has-[[data-state=checked]]:border-primary">
                <RadioGroupItem value="Wijziging gewenst" id={`${q.id}-wijziging`} />
                <Label htmlFor={`${q.id}-wijziging`} className="flex-1 cursor-pointer font-medium text-base">Wijziging gewenst</Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-md border border-border hover:border-primary/50 transition-colors has-[[data-state=checked]]:bg-primary/5 has-[[data-state=checked]]:border-primary">
                <RadioGroupItem value="Open laten" id={`${q.id}-open`} />
                <Label htmlFor={`${q.id}-open`} className="flex-1 cursor-pointer font-medium text-base">Open laten / nog te bespreken</Label>
              </div>
            </RadioGroup>
            
            <div className="mt-4">
              <Label className="font-mono text-[11px] tracking-widest text-primary uppercase mb-2 block">Eventuele opmerking</Label>
              <Textarea 
                placeholder="Ruimte voor toelichting..." 
                value={answer.notes || ""}
                onChange={(e) => setAnswer(q.id, { notes: e.target.value })}
                className="min-h-[100px] resize-y bg-background"
              />
            </div>
          </div>
        )}

        {q.type === 'textarea' && (
          <div className="space-y-4">
            {q.options && (
              <div className="flex flex-wrap gap-2 mb-4">
                {q.options.map(opt => (
                  <div key={opt} className="px-3 py-1.5 bg-muted text-muted-foreground rounded-full text-sm font-medium border border-border">
                    {opt}
                  </div>
                ))}
              </div>
            )}
            <Label className="font-mono text-[11px] tracking-widest text-primary uppercase mb-2 block">Jouw antwoord / input</Label>
            <Textarea 
              placeholder="Vul hier in..." 
              value={(answer.textInput as string) || ""}
              onChange={(e) => setAnswer(q.id, { textInput: e.target.value })}
              className="min-h-[160px] resize-y bg-background"
            />
          </div>
        )}

        {q.type === 'signature' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-mono text-[11px] tracking-widest text-primary uppercase">Naam</Label>
                <Input 
                  value={((answer.textInput as Record<string,string>)?.naam) || ""}
                  onChange={(e) => setAnswer(q.id, { 
                    textInput: { ...(answer.textInput as Record<string,string>), naam: e.target.value } 
                  })}
                  className="bg-background h-12"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-[11px] tracking-widest text-primary uppercase">Datum</Label>
                <Input 
                  value={((answer.textInput as Record<string,string>)?.datum) || ""}
                  onChange={(e) => setAnswer(q.id, { 
                    textInput: { ...(answer.textInput as Record<string,string>), datum: e.target.value } 
                  })}
                  className="bg-background h-12"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-mono text-[11px] tracking-widest text-primary uppercase">Functie / rol</Label>
              <Input 
                value={((answer.textInput as Record<string,string>)?.functie) || ""}
                onChange={(e) => setAnswer(q.id, { 
                  textInput: { ...(answer.textInput as Record<string,string>), functie: e.target.value } 
                })}
                className="bg-background h-12"
                placeholder="Bv. founder V4U"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-mono text-[11px] tracking-widest text-primary uppercase">Handtekening (of typ 'Akkoord [naam]')</Label>
              <Input 
                value={((answer.textInput as Record<string,string>)?.handtekening) || ""}
                onChange={(e) => setAnswer(q.id, { 
                  textInput: { ...(answer.textInput as Record<string,string>), handtekening: e.target.value } 
                })}
                className="bg-background h-12 font-serif text-xl"
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      {/* Top Nav */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border print-hidden">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl hover:opacity-80 transition-opacity">V<span className="italic text-secondary">4</span>U</Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="text-muted-foreground hidden sm:block">
              {filledQuestions} van {totalQuestions} ingevuld
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 ${showSaved ? 'border-primary/50 text-primary bg-primary/5' : 'border-transparent text-muted-foreground'}`}>
              <Save className="w-4 h-4" />
              {showSaved ? 'Opgeslagen' : 'Auto-bewaard'}
            </div>
          </div>
        </div>
        
        {/* Section Tabs */}
        <div className="max-w-4xl mx-auto px-6 flex overflow-x-auto hide-scrollbar border-t border-border/50">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setCurrentSectionId(s.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap px-4 py-3 text-sm font-mono tracking-widest uppercase border-b-2 transition-colors ${currentSectionId === s.id ? 'border-secondary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              {s.id}. {s.title.split('·')[1]?.trim() || s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="font-serif text-5xl mb-4">{currentSection.title}</h2>
          {currentSection.description && (
            <p className="text-lg text-muted-foreground">{currentSection.description}</p>
          )}
        </div>

        <div className="space-y-0">
          {currentSection.questions.map(renderQuestion)}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border p-4 print-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <Button 
            variant="ghost" 
            size="lg" 
            onClick={handlePrev}
            disabled={isFirst}
            className="rounded-full h-12"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Vorige sectie
          </Button>
          
          <Button 
            size="lg" 
            onClick={handleNext}
            className={`rounded-full h-12 px-8 ${isLast ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground' : ''}`}
          >
            {isLast ? "Bevestig & ga naar overzicht" : "Volgende sectie"}
            {!isLast && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
