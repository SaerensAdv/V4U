import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  LogOut,
  RefreshCw,
  Trash2,
  ChevronDown,
  ChevronUp,
  Download,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import { sections } from "@/data/questions";
import { V4ULogo } from "@/components/v4u-logo";

const TOKEN_KEY = "v4u_admin_token";

interface SummaryRow {
  id: number;
  naam: string | null;
  functie: string | null;
  email: string | null;
  filledQuestions: string;
  totalQuestions: string;
  submittedAt: string;
}

interface FullRow extends SummaryRow {
  answers: Record<string, unknown>;
}

async function api<T>(
  path: string,
  token: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(`/api/v4u-bevestigingen${path}`, {
    ...init,
    headers: {
      ...(init.headers || {}),
      "X-Admin-Token": token,
      "Content-Type": "application/json",
    },
  });
  if (res.status === 204) return null as T;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || `HTTP ${res.status}`);
  }
  return body as T;
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem(TOKEN_KEY),
  );
  const [pwInput, setPwInput] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [rows, setRows] = useState<SummaryRow[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<number, FullRow | "loading">>(
    {},
  );

  const loadList = async (t: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api<SummaryRow[]>("", t);
      setRows(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Onbekende fout";
      setError(msg);
      if (msg.includes("401") || msg.toLowerCase().includes("ongeldig")) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken(null);
        toast.error("Sessie verlopen — log opnieuw in");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadList(token);
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setError(null);
    try {
      await api<SummaryRow[]>("", pwInput);
      sessionStorage.setItem(TOKEN_KEY, pwInput);
      setToken(pwInput);
      setPwInput("");
      toast.success("Ingelogd");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Onbekende fout";
      setError(msg);
      toast.error("Inloggen mislukt", { description: msg });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setRows(null);
    setExpanded({});
  };

  const toggleExpand = async (id: number) => {
    if (!token) return;
    if (expanded[id] && expanded[id] !== "loading") {
      const next = { ...expanded };
      delete next[id];
      setExpanded(next);
      return;
    }
    setExpanded((e) => ({ ...e, [id]: "loading" }));
    try {
      const full = await api<FullRow>(`/${id}`, token);
      setExpanded((e) => ({ ...e, [id]: full }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Onbekende fout";
      toast.error("Kon details niet laden", { description: msg });
      setExpanded((e) => {
        const next = { ...e };
        delete next[id];
        return next;
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!token) return;
    if (
      !confirm(
        `Inzending #${id} definitief verwijderen? Dit kan niet ongedaan gemaakt worden.`,
      )
    )
      return;
    try {
      await api<null>(`/${id}`, token, { method: "DELETE" });
      setRows((r) => (r ? r.filter((row) => row.id !== id) : r));
      setExpanded((e) => {
        const next = { ...e };
        delete next[id];
        return next;
      });
      toast.success("Verwijderd");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Onbekende fout";
      toast.error("Verwijderen mislukt", { description: msg });
    }
  };

  const downloadJson = (row: FullRow) => {
    const blob = new Blob([JSON.stringify(row, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `v4u-bevestiging-${row.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="min-h-[100dvh] bg-background flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-sm space-y-6"
        >
          <div className="flex flex-col gap-3">
            <V4ULogo height={28} />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-serif text-2xl">Admin</h1>
                <p className="text-xs text-muted-foreground">
                  Inzendingen klant-bevestiging
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pw">Wachtwoord</Label>
            <Input
              id="pw"
              type="password"
              value={pwInput}
              onChange={(e) => setPwInput(e.target.value)}
              autoFocus
              required
              data-testid="input-admin-password"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button
            type="submit"
            disabled={loginLoading || !pwInput}
            className="w-full"
            data-testid="button-admin-login"
          >
            {loginLoading ? "Inloggen…" : "Inloggen"}
          </Button>

          <Link
            href="/"
            className="block text-sm text-center text-muted-foreground hover:text-foreground"
          >
            ← Terug naar formulier
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background pb-32">
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <V4ULogo height={28} />
            <Link
              href="/"
              className="hidden sm:flex items-center text-sm font-medium hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Naar formulier
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => token && loadList(token)}
              disabled={loading}
              data-testid="button-refresh"
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Vernieuw
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Uitloggen
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="font-mono text-xs tracking-[0.18em] text-primary uppercase mb-3">
            Admin
          </div>
          <h1 className="font-serif text-4xl mb-2">Inzendingen</h1>
          <p className="text-muted-foreground">
            {rows
              ? `${rows.length} inzending${rows.length === 1 ? "" : "en"}`
              : "Laden…"}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg border border-destructive/30 bg-destructive/5 text-destructive text-sm">
            {error}
          </div>
        )}

        {rows && rows.length === 0 && (
          <div className="text-center py-20 border border-dashed border-border rounded-xl">
            <p className="text-muted-foreground">Nog geen inzendingen.</p>
          </div>
        )}

        <div className="space-y-3">
          {rows?.map((row) => {
            const exp = expanded[row.id];
            const isOpen = exp && exp !== "loading";
            return (
              <div
                key={row.id}
                className="bg-card border border-border rounded-xl overflow-hidden"
                data-testid={`row-bevestiging-${row.id}`}
              >
                <div className="flex items-center justify-between p-5 gap-4">
                  <button
                    onClick={() => toggleExpand(row.id)}
                    className="flex-1 text-left flex items-center gap-4"
                  >
                    <div className="font-mono text-xs text-muted-foreground w-12">
                      #{row.id}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">
                        {row.naam || (
                          <span className="italic text-muted-foreground">
                            Geen naam
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 truncate">
                        {row.functie ? `${row.functie} · ` : ""}
                        {new Date(row.submittedAt).toLocaleString("nl-BE", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </div>
                    </div>
                    <div className="font-mono text-xs text-primary tabular-nums">
                      {row.filledQuestions}/{row.totalQuestions}
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(row.id)}
                    className="text-muted-foreground hover:text-destructive"
                    data-testid={`button-delete-${row.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {exp === "loading" && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground">
                    Laden…
                  </div>
                )}

                {isOpen && (
                  <div className="border-t border-border p-6 bg-muted/30 space-y-6">
                    <div className="flex justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadJson(exp as FullRow)}
                        data-testid={`button-download-${row.id}`}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download JSON
                      </Button>
                    </div>

                    {sections.map((s) => (
                      <div key={s.id} className="space-y-3">
                        <h3 className="font-serif text-xl border-b border-border pb-1">
                          {s.title}
                        </h3>
                        {s.questions.map((q) => {
                          const a = (exp as FullRow).answers[q.id] as
                            | {
                                selection?: string;
                                notes?: string;
                                textInput?:
                                  | string
                                  | Record<string, string>
                                  | undefined;
                              }
                            | undefined;
                          return (
                            <div key={q.id} className="text-sm">
                              <div className="font-medium text-foreground mb-1">
                                {q.title}
                              </div>
                              {!a ? (
                                <p className="italic text-muted-foreground text-xs">
                                  Niet ingevuld
                                </p>
                              ) : (
                                <div className="pl-3 border-l-2 border-primary/30 space-y-1 text-muted-foreground">
                                  {q.type === "radio-with-note" && (
                                    <>
                                      <div>
                                        <span className="font-mono text-[10px] uppercase text-primary mr-2">
                                          Keuze
                                        </span>
                                        {a.selection || "—"}
                                      </div>
                                      {a.notes && (
                                        <div className="whitespace-pre-wrap">
                                          <span className="font-mono text-[10px] uppercase text-primary mr-2">
                                            Opmerking
                                          </span>
                                          {a.notes}
                                        </div>
                                      )}
                                    </>
                                  )}
                                  {q.type === "textarea" && (
                                    <p className="whitespace-pre-wrap">
                                      {(a.textInput as string) || "—"}
                                    </p>
                                  )}
                                  {q.type === "signature" &&
                                    typeof a.textInput === "object" && (
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <span className="font-mono text-[10px] uppercase text-primary">
                                            Naam:
                                          </span>{" "}
                                          {(
                                            a.textInput as Record<string, string>
                                          ).naam || "—"}
                                        </div>
                                        <div>
                                          <span className="font-mono text-[10px] uppercase text-primary">
                                            Datum:
                                          </span>{" "}
                                          {(
                                            a.textInput as Record<string, string>
                                          ).datum || "—"}
                                        </div>
                                        <div className="col-span-2">
                                          <span className="font-mono text-[10px] uppercase text-primary">
                                            Functie:
                                          </span>{" "}
                                          {(
                                            a.textInput as Record<string, string>
                                          ).functie || "—"}
                                        </div>
                                        <div className="col-span-2">
                                          <span className="font-mono text-[10px] uppercase text-primary">
                                            Handtekening:
                                          </span>{" "}
                                          <span className="font-serif text-base">
                                            {(
                                              a.textInput as Record<string, string>
                                            ).handtekening || "—"}
                                          </span>
                                        </div>
                                      </div>
                                    )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
