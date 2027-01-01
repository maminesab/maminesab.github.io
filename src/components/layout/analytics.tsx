import { analyticsScript, analyticsToken } from "@/lib/third-party";

/** Cloudflare Web Analytics, without cookies. It also counts page changes that do not reload the document. */
export function Analytics() {
  const token = analyticsToken();
  return token && <script defer src={analyticsScript} data-cf-beacon={JSON.stringify({ token })} />;
}
