"use client";
import { useState } from "react";
import { formEndpoint, site, whatsappLink, whatsappNumber } from "@/config";

type State = "idle" | "sending" | "ok" | "mailto" | "error";

export default function ContactForm({ services }: { services: string[] }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // anti-spam (honeypot)
    const payload = Object.fromEntries(data.entries());
    delete payload.website;

    if (formEndpoint) {
      setState("sending");
      try {
        const res = await fetch(formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
        if (!res.ok) throw new Error();
        form.reset();
        setState("ok");
      } catch { setState("error"); }
      return;
    }
    const body = `Nom : ${payload.name}\nTéléphone : ${payload.phone || "-"}\nE-mail : ${payload.email || "-"}\nService : ${payload.service || "-"}\n\n${payload.message}`;
    if (site.contact.email) {
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Demande de devis - " + payload.name)}&body=${encodeURIComponent(body)}`;
      setState("mailto");
    } else if (whatsappNumber) {
      window.open(whatsappLink(body), "_blank");
      setState("mailto");
    } else {
      setState("error");
    }
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="form__row">
        <div className="field"><label htmlFor="name">Nom complet *</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="phone">Téléphone</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" /></div>
        <div className="field">
          <label htmlFor="service">Service concerné</label>
          <select id="service" name="service" defaultValue="">
            <option value="">Je ne sais pas encore</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="field"><label htmlFor="message">Votre message *</label><textarea id="message" name="message" required /></div>
      <div className="hp" aria-hidden="true"><label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn btn--blue" type="submit" disabled={state === "sending"}>{state === "sending" ? "Envoi…" : "Envoyer ma demande"}</button>
      {state === "ok" && <p className="notice notice--ok" role="status">Merci ! Votre message a bien été envoyé.</p>}
      {state === "mailto" && <p className="notice notice--info" role="status">Votre application de messagerie s&apos;est ouverte : envoyez le message pour finaliser votre demande.</p>}
      {state === "error" && <p className="notice notice--error" role="alert">L&apos;envoi n&apos;a pas abouti. Merci de réessayer ou de nous contacter directement.</p>}
    </form>
  );
}
