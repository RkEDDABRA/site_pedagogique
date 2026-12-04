import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type ConsentRequest = {
  clientName: string;
  redirectUri?: string;
  scopes: string[];
};

function recordOf(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  return value as Record<string, unknown>;
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function consentRequest(value: unknown): ConsentRequest {
  const details = recordOf(value);
  const client = recordOf(details.client);
  const redirectList = Array.isArray(client.redirect_uris)
    ? client.redirect_uris.find((entry): entry is string => typeof entry === "string")
    : undefined;
  const rawScopes = details.scopes ?? details.scope;
  const scopes = typeof rawScopes === "string"
    ? rawScopes.split(/\s+/).filter(Boolean)
    : Array.isArray(rawScopes)
      ? rawScopes.filter((entry): entry is string => typeof entry === "string")
      : [];

  return {
    clientName: stringValue(client.name) ?? "Application externe",
    redirectUri:
      stringValue(details.redirect_uri) ??
      stringValue(client.redirect_uri) ??
      redirectList,
    scopes,
  };
}

function scopeLabel(scope: string): string {
  const knownScopes: Record<string, string> = {
    openid: "Identité de base",
    profile: "Profil de base",
    email: "Adresse e-mail",
  };
  return knownScopes[scope] ?? `Permission supplémentaire demandée : ${scope}`;
}

export default function OAuthConsent() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const authorizationId = searchParams.get("authorization_id") ?? "";
  const [request, setRequest] = useState<ConsentRequest | null>(null);
  const [accountEmail, setAccountEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRequest() {
      if (!authorizationId) {
        setError("Cette demande d’accès est invalide ou expirée.");
        setLoading(false);
        return;
      }

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;
      if (sessionError) {
        setError("Impossible de vérifier votre session. Réessayez.");
        setLoading(false);
        return;
      }

      if (!sessionData.session) {
        const returnPath = `${window.location.pathname}${window.location.search}`;
        navigate(`/login?next=${encodeURIComponent(returnPath)}`, { replace: true });
        return;
      }

      setAccountEmail(sessionData.session.user.email ?? "Compte connecté");
      const { data, error: detailsError } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
      if (!active) return;
      if (detailsError) {
        setError("Cette demande d’accès est invalide ou expirée.");
        setLoading(false);
        return;
      }

      const rawDetails = recordOf(data);
      const immediateRedirect = stringValue(rawDetails.redirect_url) ?? stringValue(rawDetails.redirect_to);
      if (immediateRedirect && !rawDetails.client) {
        window.location.assign(immediateRedirect);
        return;
      }

      setRequest(consentRequest(data));
      setLoading(false);
    }

    void loadRequest();
    return () => {
      active = false;
    };
  }, [authorizationId, navigate]);

  async function decide(approve: boolean) {
    if (!authorizationId) return;
    setBusy(true);
    setError(null);

    const result = approve
      ? await supabase.auth.oauth.approveAuthorization(authorizationId)
      : await supabase.auth.oauth.denyAuthorization(authorizationId);

    if (result.error) {
      setError("Votre choix n’a pas pu être enregistré. Réessayez.");
      setBusy(false);
      return;
    }

    const destination = result.data?.redirect_url;
    if (!destination) {
      setError("La demande n’a pas pu être finalisée. Réessayez.");
      setBusy(false);
      return;
    }

    window.location.assign(destination);
  }

  async function switchAccount() {
    setBusy(true);
    setError(null);
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      setError("Impossible de changer de compte pour le moment.");
      setBusy(false);
      return;
    }

    const returnPath = `${window.location.pathname}${window.location.search}`;
    navigate(`/login?next=${encodeURIComponent(returnPath)}`, { replace: true });
  }

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 md:py-16">
      <div className="rounded-md border bg-card p-6 text-card-foreground shadow-card md:p-8">
        <p className="text-sm font-semibold text-primary">Rkia EDDABRA</p>
        {loading ? (
          <p aria-live="polite" className="mt-6 text-muted-foreground">Chargement de la demande…</p>
        ) : error && !request ? (
          <div className="mt-6 space-y-4">
            <h1 className="text-2xl font-bold">Demande indisponible</h1>
            <p aria-live="polite" className="text-sm text-destructive">{error}</p>
          </div>
        ) : request ? (
          <>
            <h1 className="mt-2 text-2xl font-bold">
              Connecter {request.clientName} à Rkia EDDABRA
            </h1>
            <p className="mt-3 text-muted-foreground">
              {request.clientName} pourra appeler les outils activés de ce site lorsque vous l’autorisez.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y py-4">
              <div>
                <p className="text-sm font-medium">Compte utilisé</p>
                <p className="break-all text-sm text-muted-foreground">{accountEmail}</p>
              </div>
              <Button disabled={busy} onClick={switchAccount} type="button" variant="outline">
                Changer de compte
              </Button>
            </div>

            {request.redirectUri && (
              <p className="mt-5 break-all text-sm text-muted-foreground">
                Adresse de redirection : <span className="text-foreground">{request.redirectUri}</span>
              </p>
            )}

            <div className="mt-6">
              <h2 className="font-semibold">Accès demandé</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Parcourir les cours Sage-Femme du premier semestre.</li>
                <li>Obtenir les liens des cours disponibles.</li>
                <li>Consulter les coordonnées professionnelles.</li>
              </ul>
            </div>

            <div className="mt-6">
              <h2 className="font-semibold">Données d’identité</h2>
              {request.scopes.length > 0 ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {request.scopes.map((scope) => <li key={scope}>{scopeLabel(scope)}</li>)}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">Aucune donnée d’identité demandée.</p>
              )}
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Cet accès ne contourne pas les autorisations ni les règles de ce site.
            </p>
            {error && <p aria-live="polite" className="mt-4 text-sm text-destructive">{error}</p>}

            <div className="mt-7 flex flex-wrap gap-3">
              <Button disabled={busy} onClick={() => void decide(true)} type="button">
                {busy ? "Patientez…" : "Autoriser"}
              </Button>
              <Button disabled={busy} onClick={() => void decide(false)} type="button" variant="outline">
                Refuser la connexion
              </Button>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}