import { FormEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { oauthReturnPath } from "@/lib/oauth-return-path";

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const returnTo = oauthReturnPath(searchParams.get("next"));
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    if (mode === "signin") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      setBusy(false);
      if (signInError) {
        setError("Connexion impossible. Vérifiez votre adresse e-mail et votre mot de passe.");
        return;
      }

      navigate(returnTo, { replace: true });
      return;
    }

    const emailRedirectTo = new URL(returnTo, window.location.origin).href;
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo },
    });

    setBusy(false);
    if (signUpError) {
      setError("Création du compte impossible. Vérifiez les informations et réessayez.");
      return;
    }

    if (data.session) {
      navigate(returnTo, { replace: true });
      return;
    }

    setNotice("Consultez votre boîte e-mail pour confirmer votre adresse avant de poursuivre.");
  }

  return (
    <section className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-10 md:py-16">
      <div className="w-full rounded-md border bg-card p-6 text-card-foreground shadow-card md:p-8">
        <p className="mb-2 text-sm font-semibold text-primary">Rkia EDDABRA</p>
        <h1 className="text-2xl font-bold">
          {mode === "signin" ? "Connexion" : "Créer un compte"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Connectez-vous pour poursuivre la demande d’accès.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="login-email">Adresse e-mail</Label>
            <Input
              autoComplete="email"
              id="login-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Mot de passe</Label>
            <Input
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              id="login-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error && <p aria-live="polite" className="text-sm text-destructive">{error}</p>}
          {notice && <p aria-live="polite" className="text-sm text-primary">{notice}</p>}

          <Button className="w-full" disabled={busy} type="submit">
            {busy ? "Patientez…" : mode === "signin" ? "Se connecter" : "Créer mon compte"}
          </Button>
        </form>

        <div className="mt-5 text-center text-sm text-muted-foreground">
          {mode === "signin" ? "Vous n’avez pas encore de compte ?" : "Vous avez déjà un compte ?"}{" "}
          <Button
            className="h-auto p-0 text-sm"
            disabled={busy}
            onClick={() => {
              setMode((current) => current === "signin" ? "signup" : "signin");
              setError(null);
              setNotice(null);
            }}
            type="button"
            variant="link"
          >
            {mode === "signin" ? "Créer un compte" : "Se connecter"}
          </Button>
        </div>

        <Link className="mt-6 inline-block text-sm text-muted-foreground underline-offset-4 hover:underline" to="/">
          Retour au site
        </Link>
      </div>
    </section>
  );
}