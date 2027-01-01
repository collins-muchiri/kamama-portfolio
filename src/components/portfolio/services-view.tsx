"use client";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { commercialServices, toolkitDemo, topicContactUrl } from "@/lib/profile-data";
const money = (amount: number) => "KES " + amount.toLocaleString("en-KE");
export function ServicesView() {
  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-8 px-5 py-8 md:px-8 md:py-12">
      <section className="rounded-2xl border border-border bg-card p-6 md:p-8" aria-labelledby="services-heading">
        <p className="text-sm font-medium text-primary">Kamama Consulting Solutions</p>
        <h1 id="services-heading" className="mt-2 text-3xl font-bold md:text-4xl">Simplify your daily operations</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">Start with a specific workflow: enquiries, quotations, inventory, reporting or digital forms. We agree on the desired outcome, configure the system, test with sample data and hand it over.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild><a href={toolkitDemo} target="_blank" rel="noreferrer">Try the interactive SME demo <ExternalLink className="size-4" /></a></Button>
          <Button variant="outline" asChild><a href={topicContactUrl("Business automation discovery")}>Request a discovery conversation <ArrowRight className="size-4" /></a></Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">The demo uses fictional data. The private application needs installation, security review and client acceptance; no fiscal invoice certification or live payment integration is claimed.</p>
      </section>
      <section aria-labelledby="packages-heading" className="space-y-4">
        <h2 id="packages-heading" className="text-2xl font-bold">Scoped service packages</h2>
        <p className="text-sm text-muted-foreground">Indicative starting estimates for a small, clearly scoped implementation. Final scope, taxes if applicable, hosting, integrations and ongoing support are agreed before work starts. Monthly support is optional; no payment is taken here.</p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {commercialServices.map((service) => (
            <Card key={service.title} className="rounded-2xl border-border bg-card">
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <h3 className="text-lg font-bold">{service.title}</h3>
                <p className="flex-1 text-sm text-muted-foreground">{service.summary}</p>
                <div className="border-y border-border py-3">
                  <p className="text-xs text-muted-foreground">Setup from</p>
                  <p className="text-2xl font-bold text-primary">{money(service.setup)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Optional support from {money(service.support)}/month</p>
                </div>
                <Button asChild variant="outline"><a href={topicContactUrl(service.title)}>Discuss scope <ArrowRight className="size-4" /></a></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-border bg-card p-6" aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-xl font-bold">How an engagement works</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Understand the current process", "Agree on scope and acceptance", "Configure and demonstrate", "Train staff and agree support"].map((step) => (<li key={step} className="flex items-center gap-2 text-sm"><CheckCircle2 className="size-5 shrink-0 text-primary" />{step}</li>))}
        </ol>
      </section>
    </div>
  );
}
