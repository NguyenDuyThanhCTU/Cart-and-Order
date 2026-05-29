"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { getOrderApiConfig } from "@/lib/submit-public-order";
import type { PublicOrderPayload } from "@/types/public-order";

type CheckoutDebugPanelProps = {
  payload: PublicOrderPayload;
  lastResponse?: unknown;
};

function maskSiteKey(value: string) {
  if (value.length <= 8) return "****";
  return `${value.slice(0, 6)}...${value.slice(-4)}`;
}

function buildCurl(apiUrl: string, siteKey: string, payload: PublicOrderPayload) {
  return [
    `curl -X POST "${apiUrl}"`,
    `  -H "Content-Type: application/json"`,
    `  -H "x-public-site-key: ${siteKey}"`,
    `  -d '${JSON.stringify(payload, null, 2)}'`,
  ].join(" \\\n");
}

async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
  toast.success("Da copy vao clipboard.");
}

export function CheckoutDebugPanel({
  payload,
  lastResponse,
}: CheckoutDebugPanelProps) {
  const { apiUrl, publicSiteKey, showDebug } = getOrderApiConfig();

  if (!showDebug) return null;

  const payloadJson = JSON.stringify(payload, null, 2);
  const curl = buildCurl(apiUrl, publicSiteKey, payload);

  return (
    <section className="rounded-lg border border-amber-200 bg-amber-50 p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-amber-800">
            Checkout debug
          </p>
          <p className="mt-1 text-sm leading-6 text-amber-900">
            Day la panel ho tro test, khong nen bat o production.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => copyText(payloadJson)}
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-white px-3 text-sm font-semibold text-slate-800 shadow-sm"
          >
            <Copy className="h-4 w-4" />
            Copy payload
          </button>
          <button
            type="button"
            onClick={() => copyText(curl)}
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-white px-3 text-sm font-semibold text-slate-800 shadow-sm"
          >
            <Copy className="h-4 w-4" />
            Copy curl
          </button>
        </div>
      </div>
      <dl className="mt-4 grid gap-2 text-sm">
        <div>
          <dt className="font-semibold text-slate-950">API URL</dt>
          <dd className="break-all text-slate-700">{apiUrl}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">Public site key</dt>
          <dd className="text-slate-700">{maskSiteKey(publicSiteKey)}</dd>
        </div>
      </dl>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <pre className="max-h-80 overflow-auto rounded-md bg-slate-950 p-4 text-xs leading-5 text-slate-100">
          {payloadJson}
        </pre>
        <pre className="max-h-80 overflow-auto rounded-md bg-slate-950 p-4 text-xs leading-5 text-slate-100">
          {lastResponse ? JSON.stringify(lastResponse, null, 2) : "No API response yet."}
        </pre>
      </div>
    </section>
  );
}
