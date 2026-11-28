import type { APIRoute } from "astro";
import { llmsSummary } from "../lib/llms";

export const GET: APIRoute = ({ site }) =>
  new Response(llmsSummary(site!.toString().replace(/\/$/, "")), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
