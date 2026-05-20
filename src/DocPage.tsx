import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  ChevronDown, 
  ArrowLeft, 
  Copy, 
  Check, 
  Terminal, 
  Code2, 
  Search, 
  ShieldAlert, 
  Sliders, 
  Database, 
  Activity, 
  CheckCircle2, 
  ExternalLink,
  BookOpen,
  Lock,
  Play,
  RotateCcw,
  Zap
} from "lucide-react";

interface FieldInfo {
  name: string;
  type: string;
  required?: boolean;
  desc: string;
  example: string;
}

interface EndpointInfo {
  id: string;
  method: "POST" | "GET" | "DELETE" | "PUT";
  path: string;
  title: string;
  desc: string;
  headers: Record<string, string>;
  fields: FieldInfo[];
  bodySample?: string;
  successResponse: string;
  errorResponse?: string;
}

interface DocSection {
  id: string;
  title: string;
  icon: any;
  subsections: {
    id: string;
    title: string;
    content?: React.ReactNode;
    endpoints?: EndpointInfo[];
  }[];
}

export default function DocPage({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSecId, setActiveSecId] = useState("overview");
  const [activeSubSecId, setActiveSubSecId] = useState("intro");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    overview: true,
    compliance: true,
    auth: true,
    risk: false,
    master: false,
    order: false,
    advance: false,
    report: false,
    stream: false
  });

  // Developer Preferences Panel
  const [selectedLanguage, setSelectedLanguage] = useState<"curl" | "javascript" | "python" | "node">("curl");
  const [isMonospaceMode, setIsMonospaceMode] = useState<boolean>(false);
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);

  // Code Copy State
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const generateCodeSnippet = (
    lang: "curl" | "javascript" | "python" | "node",
    method: string,
    path: string,
    headers: Record<string, string>,
    bodySample?: string
  ) => {
    const url = `https://capi.bigul.co${path}`;
    const reqHeaders = { 
      ...headers,
      "Content-Type": "application/json"
    };

    switch (lang) {
      case "curl": {
        let curlCmd = `curl -X ${method} "${url}" \\\n`;
        const entries = Object.entries(reqHeaders);
        entries.forEach(([key, value], idx) => {
          const isLast = idx === entries.length - 1 && !bodySample;
          curlCmd += `  -H "${key}: ${value}"${isLast ? "" : " \\\n"}`;
        });
        if (bodySample && method !== "GET") {
          curlCmd += `  -d '${bodySample.trim()}'`;
        }
        return curlCmd;
      }
      case "javascript": {
        let hStr = Object.entries(reqHeaders)
          .map(([k, v]) => `    "${k}": "${v}"`)
          .join(",\n");
        return `// Native JS Fetch API
fetch("${url}", {
  method: "${method}",
  headers: {
${hStr}
  }${bodySample && method !== "GET" ? `,\n  body: JSON.stringify(${bodySample.trim().replace(/\n/g, "\n  ")})` : ""}
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error("Error:", err));`;
      }
      case "python": {
        let pyHeaders = Object.entries(reqHeaders)
          .map(([k, v]) => `    "${k}": "${v}"`)
          .join(",\n");
        let queryBody = "";
        let requestLine = `response = requests.${method.toLowerCase()}(url, headers=headers)`;
        if (bodySample && method !== "GET") {
          queryBody = `payload = ${bodySample.trim()}\n`;
          requestLine = `response = requests.${method.toLowerCase()}(url, headers=headers, json=payload)`;
        }
        return `# Python 3 Requests
import requests
import json

url = "${url}"
headers = {
${pyHeaders}
}

${queryBody}${requestLine}
print(response.json())`;
      }
      case "node": {
        let headerStr = Object.entries(reqHeaders)
          .map(([k, v]) => `    "${k}": "${v}"`)
          .join(",\n");
        return `// Node.js Axios Client
const axios = require('axios');

axios({
  method: '${method}',
  url: '${url}',
  headers: {
${headerStr}
  }${bodySample && method !== "GET" ? `,\n  data: ${bodySample.trim().replace(/\n/g, "\n  ")} ` : ""}
})
.then(res => console.log(res.data))
.catch(err => console.error(err));`;
      }
    }
  };

  // State for Interactive Playground
  const [playgroundEndpoint, setPlaygroundEndpoint] = useState<EndpointInfo | null>(null);
  const [playgroundBody, setPlaygroundBody] = useState<string>("");
  const [playgroundHeaders, setPlaygroundHeaders] = useState<string>("");
  const [playgroundResult, setPlaygroundResult] = useState<string>("");
  const [playgroundStatus, setPlaygroundStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const openPlayground = (endpoint: EndpointInfo) => {
    setPlaygroundEndpoint(endpoint);
    setPlaygroundBody(endpoint.bodySample || "{}");
    setPlaygroundHeaders(JSON.stringify(endpoint.headers, null, 2));
    setPlaygroundResult("");
    setPlaygroundStatus("idle");
  };

  const executePlayground = () => {
    setPlaygroundStatus("loading");
    setTimeout(() => {
      try {
        // Simple client-side syntax check & parse
        JSON.parse(playgroundBody);
        setPlaygroundResult(playgroundEndpoint?.successResponse || "{\n  \"status\": true\n}");
        setPlaygroundStatus("success");
      } catch (e: any) {
        setPlaygroundResult(`{\n  "status": false,\n  "message": "Invalid JSON client request parameters",\n  "error": "${e.message}"\n}`);
        setPlaygroundStatus("error");
      }
    }, 600);
  };

  // Sections data representing the pasted Bigul Connect documentation
  const sections: DocSection[] = useMemo(() => [
    {
      id: "overview",
      title: "Overview & Setup",
      icon: <BookOpen size={16} />,
      subsections: [
        {
          id: "intro",
          title: "Introduction",
          content: (
            <div className="space-y-6">
              <div className="p-6 bg-blue-950/20 border border-blue-900/30 rounded-3xl">
                <h4 className="text-xl font-bold text-text-primary mb-2 flex items-center gap-2">
                  <BookOpen className="text-blue-400" size={20} /> Bigul Connect API Ecosystem
                </h4>
                <p className="text-text-secondary leading-relaxed text-sm">
                  Bigul Connect is a high-performance, scalable, and developer-centric API platform that enables seamless programmatic access to Bigul’s core trading ecosystem. It empowers fintech platforms, algorithmic trading systems, institutional participants, and advanced retail users to build, deploy, and operate automated trading, analytics, and portfolio management solutions with high reliability and performance.
                </p>
                <p className="text-text-secondary leading-relaxed text-sm mt-3">
                  Architected for low-latency execution, high throughput, and fault tolerance, Bigul Connect is designed to handle peak market loads while maintaining deterministic behavior required for mission-critical trading applications.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-black text-text-primary border-b border-border-dark pb-2">URL & Source Mappings</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-bg-tertiary/50 text-[10px] uppercase font-black tracking-widest text-[#8DA9C4]">
                        <th className="p-3 border-b border-border-dark">Entity</th>
                        <th className="p-3 border-b border-border-dark">URL Endpoint</th>
                        <th className="p-3 border-b border-border-dark text-right">Source Segment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-dark/60 font-medium">
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Client API</td>
                        <td className="p-3 font-mono text-groww text-xs">capi.bigul.co</td>
                        <td className="p-3 text-right text-text-secondary">B2C</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Partner API</td>
                        <td className="p-3 font-mono text-groww text-xs">papi.bigul.co</td>
                        <td className="p-3 text-right text-text-secondary">B2B</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">UAT Staging - Partner</td>
                        <td className="p-3 font-mono text-groww text-xs">servicestest.bigul.co</td>
                        <td className="p-3 text-right text-text-secondary">B2B Sandbox</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-black text-text-primary">Core Capabilities</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Live Low-Latency Price Broadcast via WebSockets",
                    "Place Equity, Derivatives, and Commodity Orders",
                    "Modify / Cancel Active Orders in Real-Time",
                    "Fetch Live Order Streaming states dynamically",
                    "Fetch Complete Account Portfolios, Marigns & Holdings",
                    "SEBI-Compliant Automated Algo-Tagging Systems"
                  ].map((cap, i) => (
                    <div key={i} className="flex gap-3 bg-bg-secondary p-4 rounded-2xl border border-border-dark/80">
                      <div className="text-groww mt-0.5"><CheckCircle2 size={16} /></div>
                      <span className="text-sm font-medium text-text-primary">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        },
        {
          id: "onboarding",
          title: "Onboarding Flows",
          content: (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* For Clients */}
                <div className="bg-bg-secondary border border-border-dark rounded-3xl p-6 space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 bg-cyan-950/40 border border-cyan-800 text-cyan-400 text-[10px] font-bold tracking-widest uppercase rounded-full mb-2">Individual Clients</div>
                    <h4 className="text-lg font-bold text-text-primary mb-3">Self-Trading & Custom Algo setup</h4>
                    <ol className="space-y-2.5 text-sm text-text-secondary font-medium">
                      <li className="flex gap-2"><span className="text-groww font-mono font-bold">1.</span> Register / Login on connect.bigul.co with credentials and TOTP.</li>
                      <li className="flex gap-2"><span className="text-groww font-mono font-bold">2.</span> Create an App inside dashboard to obtain App Key & Secret.</li>
                      <li className="flex gap-2"><span className="text-groww font-mono font-bold">3.</span> Whitelist static server/VPS IPs under Security settings.</li>
                      <li className="flex gap-2"><span className="text-groww font-mono font-bold">4.</span> Register and configure Algo rules under 'My Algos' sector.</li>
                      <li className="flex gap-2"><span className="text-groww font-mono font-bold">5.</span> Initiate credentials authorization and authenticate programmatically.</li>
                    </ol>
                  </div>
                  <div className="pt-4 border-t border-border-dark text-xs text-text-secondary/60">
                    * Ideal for self-implemented Python scripts, webhooks, or execution environments.
                  </div>
                </div>

                {/* For Partners */}
                <div className="bg-bg-secondary border border-border-dark rounded-3xl p-6 space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 bg-purple-950/40 border border-purple-800 text-purple-400 text-[10px] font-bold tracking-widest uppercase rounded-full mb-2">Partner Onboarding</div>
                    <h4 className="text-lg font-bold text-text-primary mb-3">Fintech Platforms & Strategy Vendors</h4>
                    <ul className="space-y-2.5 text-sm text-text-secondary font-medium">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-groww rounded-full" /> <span className="font-bold text-text-primary">1. Partner Signup:</span> Submission of details on portal</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-groww rounded-full" /> <span className="font-bold text-text-primary">2. Capability Walkthrough:</span> Platform demo & fit analysis</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-groww rounded-full" /> <span className="font-bold text-text-primary">3. Compliance Check:</span> Sign compliance agreement & SLA</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-groww rounded-full" /> <span className="font-bold text-text-primary">4. Sandbox Integration:</span> Testing inside UAT Sandbox</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-groww rounded-full" /> <span className="font-bold text-text-primary">5. Go-Live authorization:</span> Live production credentials issued</li>
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-border-dark text-xs text-text-secondary/60">
                    * Interactive OAuth redirection enables secure SSO client logins.
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#0E1B26] border border-border-dark rounded-3xl space-y-3">
                <h5 className="font-bold text-text-primary flex items-center gap-2"><Lock size={16} className="text-groww" /> Security Setup & TOTP Activation</h5>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Bigul Connect enforces strong, SEBI-aligned multi-factor authentication. Clients require mandatory Time-Based One-Time Password (TOTP) activation. You can activate TOTP by scanning the unique QR code inside Safety settings via Google Authenticator, Microsoft Authenticator, or Authy. Every API key login validation requires sending the active 6-digit TOTP (valid for 30s) securely.
                </p>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "compliance",
      title: "SEBI Compliance & OTR",
      icon: <ShieldAlert size={16} />,
      subsections: [
        {
          id: "sebi_circulars",
          title: "SEBI Circular Reference",
          content: (
            <div className="space-y-6">
              <p className="text-sm text-text-secondary leading-relaxed">
                Bigul Connect trading APIs operate strictly within the bounds set by SEBI, NSE, and BSE regulations governing retail algorithmic execution, client risk parameters, and systems audit workflows.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-bg-tertiary/75 text-[9px] uppercase font-bold tracking-widest text-text-secondary border-b border-border-dark">
                      <th className="p-3">Regulator / Ex</th>
                      <th className="p-3">Circular / Document No.</th>
                      <th className="p-3">Topic / Mandate</th>
                      <th className="p-3 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-dark/50 font-medium">
                    <tr>
                      <td className="p-3 text-text-primary font-bold">SEBI</td>
                      <td className="p-3 font-mono text-cyan-400">SEBI/HO/MIRSD/...CIR/2025/13</td>
                      <td className="p-3 text-text-secondary">Safer Participation of Retail Investors in Algol Trading, client API safeguards, validation and approvals</td>
                      <td className="p-3 text-right text-text-secondary/80">04-Feb-2025</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-text-primary font-bold">SEBI</td>
                      <td className="p-3 font-mono text-cyan-400">SEBI/HO/MIRSD/...PoD/P/CIR/2025/108</td>
                      <td className="p-3 text-text-secondary">Extension of timelines and phased rollout strategy for retail algo framework</td>
                      <td className="p-3 text-right text-text-secondary/80">29-Jul-2025</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-text-primary font-bold">SEBI</td>
                      <td className="p-3 font-mono text-cyan-400">CIR/MRD/DP/16/2013</td>
                      <td className="p-3 text-text-secondary">Mandatory System Audit framework, algorithmic system audits and logs reporting</td>
                      <td className="p-3 text-right text-text-secondary/80">21-May-2013</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-text-primary font-bold">NSE</td>
                      <td className="p-3 font-mono text-cyan-400">NSE/INVG/67858</td>
                      <td className="p-3 text-text-secondary">Implementation Standards, API tagging requirements, operational throttling rules & risk checks</td>
                      <td className="p-3 text-right text-text-secondary/80">05-May-2025</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-text-primary font-bold">NSE</td>
                      <td className="p-3 font-mono text-cyan-400">NSE/INVG/69255</td>
                      <td className="p-3 text-text-secondary">Empanelment requirement for third-party retail Algo providers and vendors</td>
                      <td className="p-3 text-right text-text-secondary/80">22-Jul-2025</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )
        },
        {
          id: "classification",
          title: "Algo Classifications & OTR Rules",
          content: (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-4">
                  <h4 className="font-bold text-text-primary text-base">Algo Scaling Classification</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center bg-bg-primary/50 p-3 rounded-xl border border-border-dark/60">
                      <div>
                        <div className="font-bold text-text-primary">Non-Registered Algo</div>
                        <div className="text-[11px] text-text-secondary">Retail / low-frequency strategies</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-groww">&lt; 10 OPS</div>
                        <div className="text-[10px] text-text-secondary/50 font-semibold">No Exchange ID required</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-bg-primary/50 p-3 rounded-xl border border-border-dark/60">
                      <div>
                        <div className="font-bold text-text-primary">Registered Algo</div>
                        <div className="text-[11px] text-text-secondary">High frequency / Institutional strategy</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-[#ea580c]">&ge; 10 OPS</div>
                        <div className="text-[10px] text-text-secondary/50 font-semibold">Mandatory Exchange Approved ID</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary/70 leading-relaxed">
                    * Order Placement Second (OPS) thresholds determine your registration status. Transitioning above 10 OPS mandates offline/online exchange empanelment procedures and valid NNF IDs.
                  </p>
                </div>

                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-4">
                  <h4 className="font-bold text-text-primary text-base">Static IP Whitelisting & Failover</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Clients are required to configure a <span className="text-text-primary font-bold">Primary Whitelisted Static IP</span> during app setup. Secondary failover IPs are supported for disaster recovery. Client IP switches can be updated only after a <span className="text-text-primary font-bold">7-day holdoff cooldown period</span>.
                  </p>
                  <div className="p-3 bg-bg-primary border border-border-dark rounded-xl text-xs font-mono text-[#8DA9C4]">
                    OPS and Order-Trade Ratio (OTR) parameters are filtered/monitored both individually and across Group/Family aggregated accounts.
                  </div>
                </div>
              </div>

              {/* OTR Table */}
              <div className="space-y-3">
                <h4 className="text-lg font-black text-text-primary">Fair Use Limits & Breach Penalties (OTR)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-bg-tertiary/60 text-[9px] uppercase font-bold tracking-widest text-text-secondary/90 border-b border-border-dark">
                        <th className="p-3">Monitoring Metric</th>
                        <th className="p-3">Configured Limit</th>
                        <th className="p-3">Breach Consequence / Penalty Level</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-dark/50 font-medium">
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Max API Orders per Day</td>
                        <td className="p-3 text-groww">2,000 orders/day</td>
                        <td className="p-3 text-text-secondary">Temporary blocking of the App configuration. Repeated breaches result in permanent suspension.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Max API Requests per Day</td>
                        <td className="p-3 text-groww">216,000 hits/day</td>
                        <td className="p-3 text-text-secondary">Account rate-limited for remainder of active session. Subject to compliance review.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Order-Trade Ratio (OTR)<br /><span className="text-[10px] text-text-secondary font-mono">Formula: (Order Hits / Traded Quantity)</span></td>
                        <td className="p-3 text-yellow-400">49 to 1 (Max OTR)</td>
                        <td className="p-3 text-text-secondary leading-tight">
                          <span className="font-bold text-[#ef4444]">Progressive Lockouts:</span><br />
                          1st Breach: 15-min lock | 2nd Breach: 30-min lock | 3rd: 1-hr lock | 4th: 2-hr lock | 5th: FULL TRADING-DAY BLOCK.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Allowed Orders per second</td>
                        <td className="p-3 text-groww">10 OPS</td>
                        <td className="p-3 text-text-secondary">Automatic rate-throttling & temporary 15-minute API block.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-text-primary font-bold">Continuous Requests per IP</td>
                        <td className="p-3 text-groww">3,000 / 5 min / IP</td>
                        <td className="p-3 text-text-secondary">Throttler blocks incoming IP requests for 1 minute sequence.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "auth",
      title: "Authentication APIs",
      icon: <Lock size={16} />,
      subsections: [
        {
          id: "client_auth",
          title: "Client login & Session Setup",
          endpoints: [
            {
              id: "post_login",
              method: "POST",
              path: "/auth/connect/login",
              title: "Client OTP Verification",
              desc: "Verify Client Code and secure Time-based OTP (TOTP) to generate the active access Bearer token. Used in custom clients, algo platforms, and Python scripts.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "x-api-secret": "{{YOUR_APP_SECRET}}",
                "Content-Type": "application/json"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Source identifier of the requesting client (always CLIENT)", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Your unique client ID issued by Bigul", example: "Y09043516" },
                { name: "totp", type: "String", required: true, desc: "Current 6-digit TOTP displayed in your Authenticator application", example: "123456" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                totp: "123456"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "TOTP verified successfully",
                data: {
                  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbkRhdGEiOnsiY2xpZ..."
                },
                error: null
              }, null, 2),
              errorResponse: JSON.stringify({
                status: false,
                message: "Invalid or expired TOTP token value.",
                data: null,
                error: "AUTH_FAILED"
              }, null, 2)
            }
          ]
        },
        {
          id: "partner_auth",
          title: "Partner Session Authentication",
          endpoints: [
            {
              id: "partner_login",
              method: "POST",
              path: "/partner/auth/session-login",
              title: "Partner Session Initiation",
              desc: "Allow fintech platforms, vendors, and algorithmic platforms to establish premium backend connectivity. Issues a persistent partner Session ID valid until daily expiration.",
              headers: {
                "x-api-key": "{{VENDOR_APP_KEY}}",
                "x-api-secret": "{{VENDOR_APP_SECRET}}",
                "Content-Type": "application/json"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Registered platform source string identifier", example: "FINTECH_VND" },
                { name: "code", type: "String", required: true, desc: "Vendor / Partner identification code", example: "VND_BIGUL_ALPHA" },
                { name: "password", type: "String", required: true, desc: "Partner credential password configured in dashboard", example: "SuperSecurePass123" }
              ],
              bodySample: JSON.stringify({
                source: "FINTECH_VND",
                code: "VND_BIGUL_ALPHA",
                password: "SuperSecurePass123"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Session created successfully.",
                data: {
                  sessionId: "69a8287cff26d6923309cb1d4217674f",
                  expiryTime: "2026-12-30T19:00:00.000Z"
                },
                error: null
              }, null, 2)
            },
            {
              id: "partner_logout",
              method: "POST",
              path: "/partner/auth/session-logout",
              title: "Terminate Partner Session",
              desc: "Explicitly terminate and invalidate active partner session and revoke subsequent operational API authorization keys.",
              headers: {
                "x-access-token": "69a8287cff26d6923309cb1d4217674f",
                "Content-Type": "application/json"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Platform source identifier code", example: "FINTECH_VND" },
                { name: "code", type: "String", required: true, desc: "Registered Partner ID", example: "VND_BIGUL_ALPHA" }
              ],
              bodySample: JSON.stringify({
                source: "FINTECH_VND",
                code: "VND_BIGUL_ALPHA"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Session logged out successfully.",
                data: {},
                error: null
              }, null, 2)
            }
          ]
        },
        {
          id: "sso_flow",
          title: "SSO Client Authorization via Partner",
          content: (
            <div className="space-y-6">
              <div className="p-6 bg-emerald-950/20 border border-emerald-900/30 rounded-3xl space-y-4">
                <h4 className="text-lg font-bold text-groww flex items-center gap-2">
                  <CheckCircle2 size={20} /> Client Authentication Redirect Lifecycle (OAuth)
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Allows third-party partner applications to authorize end-clients without requesting or processing direct Client account passwords. It aligns fully with exchange compliance guidelines.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="font-mono bg-groww/10 text-groww px-2 py-0.5 rounded text-xs h-fit font-bold">STEP 1</span>
                    <div>
                      <h5 className="font-bold text-text-primary">Redirect Client to Bigul Login</h5>
                      <p className="text-xs text-text-secondary mt-1">Application opens / redirects user browser to Bigul Connect OAuth portal:</p>
                      <pre className="p-3 bg-bg-primary rounded-xl text-xs text-cyan-400 overflow-auto border border-border-dark/60 mt-2 font-mono select-all">
                        https://connect.bigul.co/login?app_key=bigul&sessionid=&#123;sessionId&#125;&state=&#123;stateValue&#125;
                      </pre>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <span className="font-mono bg-groww/10 text-groww px-2 py-0.5 rounded text-xs h-fit font-bold">STEP 2</span>
                    <div>
                      <h5 className="font-bold text-text-primary">MFA Auth Handling</h5>
                      <p className="text-xs text-text-secondary mt-1">Client inputs credentials, password, and active 6-digit TOTP on secure Bigul system frames. Secrets remain strictly hidden from the partner system.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <span className="font-mono bg-groww/10 text-groww px-2 py-0.5 rounded text-xs h-fit font-bold">STEP 3</span>
                    <div>
                      <h5 className="font-bold text-text-primary">Redirect Back holding Credentials</h5>
                      <p className="text-xs text-text-secondary mt-1">Bigul returns clients securely to your registered Redirect URL, appending active tokens and tracking state:</p>
                      <pre className="p-3 bg-bg-primary rounded-xl text-xs text-groww overflow-auto border border-border-dark/60 mt-2 font-mono scrollbar-none select-all text-ellipsis">
                        https://yourapp.com/?login_success=true&userid=80126245&state=test123&token=s+4xF+iIYJU9emMt+8DY/GU
                      </pre>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-bold text-text-primary">API Transaction Headers</h4>
                <p className="text-sm text-text-secondary">Include these headers on subsequent authenticated Client requests:</p>
                <div className="p-5 bg-bg-secondary border border-border-dark rounded-2xl">
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div className="text-text-primary font-bold">x-api-key</div>
                    <div className="text-groww">YOUR_VENDOR_APP_KEY</div>
                    <div className="text-text-primary font-bold">x-api-secret</div>
                    <div className="text-groww">YOUR_VENDOR_APP_SECRET</div>
                    <div className="text-text-primary font-bold">x-vendor-auth</div>
                    <div className="text-groww">YOUR_PARTNER_SESSION_ID</div>
                    <div className="text-text-primary font-bold">Authorization</div>
                    <div className="text-cyan-400">Bearer CLIENT_SECRET_SSO_TOKEN</div>
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "risk",
      title: "Risk & Margin APIs",
      icon: <Sliders size={16} />,
      subsections: [
        {
          id: "margin_check",
          title: "Margin calculations & validations",
          endpoints: [
            {
              id: "post_margin",
              method: "POST",
              path: "/order/user-margin",
              title: "Query Order Margin Requirements",
              desc: "Retrieve precise order maintenance cost requirements beforehand. Performs active pre-trade risk and check checks validating parameters.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "x-api-secret": "{{YOUR_APP_SECRET}}",
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Source platform", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Unique target Client ID code to inspect", example: "Y09043516" },
                { name: "exSeg", type: "String", required: true, desc: "Exchange sector segment. Options: nse_cm (Cash), bse_cm, nse_fo (F&O), bse_fo, mcx_fo", example: "nse_cm" },
                { name: "prc", type: "Number", required: true, desc: "Expected limit purchase price in rupees", example: "12500" },
                { name: "prcTp", type: "String", required: true, desc: "Price parameter limit. Options: L (Limit), M (Market)", example: "L" },
                { name: "prod", type: "String", required: true, desc: "Production target. Options: CNC (Delivery), MIS (Intraday), NRML (Carryover)", example: "CNC" },
                { name: "qty", type: "Number", required: true, desc: "Order execution unit quantity sizing", example: "1" },
                { name: "tok", type: "String", required: true, desc: "Target instrument definition code token", example: "11536" },
                { name: "trnsTp", type: "String", required: true, desc: "Transaction Type: B (Buy), S (Sell)", example: "B" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                brnchId: "KALYANNAGAR",
                exSeg: "nse_cm",
                prc: "12500",
                prcTp: "L",
                prod: "CNC",
                qty: "1",
                tok: "11536",
                trnsTp: "B"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  avlCash: "12474366.00",
                  insufFund: "0.00",
                  stat: "Ok",
                  totMrgnUsd: "0.00",
                  mrgnUsd: "0.00",
                  reqdMrgn: "12500.00",
                  avlMrgn: "12474366.00",
                  stCode: 200,
                  tid: "server1_6204",
                  ordMrgn: "12500.00",
                  rmsVldtd: 0
                },
                error: null
              }, null, 2)
            },
            {
              id: "post_limits",
              method: "POST",
              path: "/order/user-limits",
              title: "Retrieve System Limits",
              desc: "Inspect total available, collateralized, and utilized trading allocations across active segments and products.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "x-api-secret": "{{YOUR_APP_SECRET}}",
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Request calling source code", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Target client profile to query", example: "Y09043516" },
                { name: "seg", type: "String", required: true, desc: "Market segment: CASH, FO, CUR, ALL", example: "ALL" },
                { name: "exch", type: "String", required: true, desc: "Target Exchange: NSE, BSE, ALL", example: "ALL" },
                { name: "prod", type: "String", required: true, desc: "Production Target: CNC, MIS, NRML, ALL", example: "ALL" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                seg: "ALL",
                exch: "ALL",
                prod: "ALL"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  AdhocMargin: "0.00",
                  AmountUtilizedPrsnt: "0.00",
                  FoPremiumMisPrsnt: "0.00",
                  RmsPayPayoutAmt: "0.00",
                  RmsPayInAmt: "0.00",
                  RMSRequiredMargin: "0.00",
                  CollateralValue: "0.00",
                  stCode: 200,
                  tid: "server1_6228"
                },
                error: null
              }, null, 2)
            }
          ]
        }
      ]
    },
    {
      id: "master",
      title: "Master & reference Data",
      icon: <Database size={16} />,
      subsections: [
        {
          id: "scrip_info",
          title: "Instrument Verification Data",
          endpoints: [
            {
              id: "post_scrip",
              method: "POST",
              path: "/order/scrip-info",
              title: "Verify Scrip eligibility and specifications",
              desc: "Validate contracts, tick levels, freeze margins and specifications for single or multiple instruments.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "x-api-secret": "{{YOUR_APP_SECRET}}",
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Request calling source string", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Profile ID code", example: "Y09043516" },
                { name: "scripArr", type: "Array of Strings", required: true, desc: "Pipe-separated segment-token strings representing target assets", example: "['nse_cm|21']" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                scripArr: ["nse_cm|21", "bse_cm|500325"]
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: [
                  {
                    refKey: "664UP30",
                    brdLtQty: "100",
                    trdSym: "664UP30-SG",
                    cmpName: "SDL UP 6.64% 2030",
                    strkPrc: "0.00",
                    minRdQt: "0",
                    warn: "0"
                  }
                ]
              }, null, 2)
            },
            {
              id: "post_indices",
              method: "POST",
              path: "/order/index-list",
              title: "Fetch Index Master List",
              desc: "Get indices list for structural market dropdown selections, chart setups or algorithmic monitoring.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Caller source indicator", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Client Code identification key", example: "Y09043516" },
                { name: "exch", type: "String", required: true, desc: "Target Exchange segment: NSE or BSE", example: "NSE" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                exch: "NSE"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  idxList: [
                    "Nifty 50",
                    "Nifty Next 50",
                    "Nifty Bank",
                    "Nifty IT",
                    "Nifty Auto"
                  ]
                }
              }, null, 2)
            }
          ]
        },
        {
          id: "master_files",
          title: "Master File Directories",
          content: (
            <div className="space-y-6">
              <div className="p-6 bg-cyan-950/20 border border-cyan-900/30 rounded-3xl space-y-4">
                <h4 className="text-base font-bold text-text-primary flex items-center gap-2">
                  <Database size={18} className="text-cyan-400" /> S3 Dynamic Daily Masters Sync
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  To optimize high-frequency algorithm runtime performance and prevent repetitive API lookup, Bigul updates and stores comprehensive instrument CSV files inside a high-speed S3 Repository daily at <span className="text-text-primary font-bold">7:00 AM IST</span>.
                </p>
                
                <a 
                  href="https://bigul.s3.ap-south-1.amazonaws.com/BigulMasters/Bigulmastercsv.zip" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 p-3 bg-groww text-bg-primary text-xs font-bold uppercase rounded-xl hover:bg-groww-dark hover:scale-102 transition-all cursor-pointer shadow-lg shadow-groww/10"
                >
                  Download Masters Archive (.zip) <ExternalLink size={14} />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  {[
                    "BseEquityMaster.csv — BSE symbols, codes, lot sizes",
                    "NseEquityMaster.csv — NSE symbol maps, series types",
                    "BseDerivMaster.csv — BANKEX & SENSEX option chains",
                    "NseDerivMaster.csv — NIFTY & BANKNIFTY F&O chains",
                    "NseCurrDerivMaster.csv — Currency Futures metadata",
                    "MCXCommodityDerivMaster.csv — MCX gold/oil contracts"
                  ].map((file, i) => (
                    <div key={i} className="bg-bg-primary/50 text-xs p-3 rounded-lg border border-border-dark flex items-center gap-2 text-text-secondary font-mono">
                      <div className="w-1.5 h-1.5 rounded-full bg-groww" />
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "order",
      title: "Order Management",
      icon: <Activity size={16} />,
      subsections: [
        {
          id: "place_order",
          title: "Order Placement Lifecycle",
          endpoints: [
            {
              id: "vr_place",
              method: "POST",
              path: "/order/vr-place",
              title: "Place New Order",
              desc: "Submit a new buy/sell instruction programmatically. Automatically routes requests inside high-speed OMS engines to exchanges after rapid SEBI and risk verification checks.",
              headers: {
                "x-api-key": "{{YOUR_APP_KEY}}",
                "x-api-secret": "{{YOUR_APP_SECRET}}",
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "es", type: "String", required: true, desc: "Segment selector. Options: nse_cm, bse_cm, nse_fo, bse_fo", example: "nse_cm" },
                { name: "pc", type: "String", required: true, desc: "Product designation: CNC (delivery), MIS (intraday), NRML (derivative limits)", example: "CNC" },
                { name: "pr", type: "String", required: true, desc: "Purchase/Sales price in Rupees. Send limit amount for Limit orders, 0 for Market orders", example: "2329.90" },
                { name: "pt", type: "String", required: true, desc: "Price constraint: M (Market), L (Limit), SL (Stop Loss Limit), SL-M (Stop loss market)", example: "L" },
                { name: "qt", type: "String", required: true, desc: "Order shares quantity count", example: "1" },
                { name: "rt", type: "String", required: true, desc: "Order durability/validity selection: DAY, IOC, GTC, GTD", example: "DAY" },
                { name: "tk", type: "String", required: true, desc: "Instrument ID matching exchange token values", example: "25" },
                { name: "ts", type: "String", required: true, desc: "Trading symbol designation name", example: "ADANIENT-EQ" },
                { name: "tt", type: "String", required: true, desc: "Transaction path instruction: B (Buy), S (Sell)", example: "B" },
                { name: "am", type: "String", required: true, desc: "After Market Order (AMO) flag status: YES / NO", example: "NO" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                es: "nse_cm",
                pc: "CNC",
                pr: "2329.90",
                mp: "0",
                pt: "L",
                qt: "1",
                rt: "DAY",
                tk: "25",
                tp: "0",
                ts: "ADANIENT-EQ",
                tt: "B",
                am: "NO",
                ur: "BOT_TRANS",
                dq: "0"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  nOrdNo: "1310111898"
                },
                error: null
              }, null, 2)
            }
          ]
        },
        {
          id: "modify_order",
          title: "Updates & Cancellations",
          endpoints: [
            {
              id: "vr_modify",
              method: "POST",
              path: "/order/vr-modify",
              title: "Modify Pending Order",
              desc: "Adjust quantities, prices, price conditions or validity settings for active, pending, unexecuted orders.",
              headers: {
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "no", type: "String", required: true, desc: "Unique target Nest Order Number to adjust", example: "1310111898" },
                { name: "pr", type: "Float", required: true, desc: "Adjusted limit price value securely", example: "2335.50" },
                { name: "qt", type: "Integer", required: true, desc: "Update unit values", example: "20" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                no: "1310111898",
                vd: "DAY",
                es: "nse_cm",
                pc: "CNC",
                pr: "2335.50",
                pt: "L",
                qt: "20",
                tk: "25",
                ts: "ADANIENT-EQ",
                tt: "B"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  nOrdNo: "1310111898"
                },
                error: null
              }, null, 2)
            },
            {
              id: "order_cancel",
              method: "POST",
              path: "/order/cancel",
              title: "Cancel Order",
              desc: "Revoke and pull active orders from exchange books. Inexecutable after successful cancellation triggers.",
              headers: {
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "on", type: "String", required: true, desc: "Nest Order number value key to cancel", example: "1310111902" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                am: "NO",
                on: "1310111902",
                ts: "ADANIENT-EQ"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  result: "1310111902"
                },
                error: null
              }, null, 2)
            }
          ]
        }
      ]
    },
    {
      id: "advance",
      title: "Advanced Strategy APIs",
      icon: <Sliders size={16} />,
      subsections: [
        {
          id: "gtt_apis",
          title: "GTT (Good Till Triggered) Orders",
          endpoints: [
            {
              id: "create_gtt",
              method: "POST",
              path: "/order/create-triggers",
              title: "Create GTT Trigger",
              desc: "Create inactive target trigger points executing orders automatically once matched within specified expiries.",
              headers: {
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "type", type: "String", required: true, desc: "Trigger blueprint type: GTT_SINGLE", example: "GTT_SINGLE" },
                { name: "expires_at", type: "String", required: true, desc: "Expiry bounds timeline: YYYY-MM-DD HH:MM:SS", example: "2026-12-30 23:59:59" },
                { name: "trigger_value", type: "Number", required: true, desc: "Desired pricing trigger criteria size", example: "3289" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516",
                expires_at: "2026-12-30 23:59:59",
                type: "GTT_SINGLE",
                trigger: {
                  exchange: "nse_cm",
                  tradingsymbol: "TCS-EQ",
                  usymbol: "TCS",
                  scrip_tkn: "11536",
                  ltp: 3124.2
                },
                executions: [{
                  transaction_type: "S",
                  quantity: 1,
                  price: 3280.5,
                  order_type: "L",
                  product: "CNC",
                  trigger_value: 3289,
                  trigger_value_type: "ltp",
                  trigger_condition: "gte"
                }]
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: {
                  tid: 582,
                  oids: [636]
                },
                error: null
              }, null, 2)
            }
          ]
        },
        {
          id: "bracket_tso",
          title: "VTC, OCO, TSO & WDO Orchestrations",
          content: (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-3">
                  <span className="px-2 py-0.5 bg-cyan-950 text-cyan-400 font-mono text-[9px] font-bold tracking-widest rounded uppercase">VTC (Valid Till Cancelled)</span>
                  <h4 className="font-bold text-text-primary">Persistent Carryover Limit boundaries</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Unlike standard orders, VTC remains fully active cross-days without expiring at end of regular trading sessions. Perfect for long-horizon capital preservation limits.
                  </p>
                </div>

                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-3">
                  <span className="px-2 py-0.5 bg-purple-950 text-purple-400 font-mono text-[9px] font-bold tracking-widest rounded uppercase">OCO (One-Cancels-The-Other)</span>
                  <h4 className="font-bold text-text-primary">Twin exit bracket pathways</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Set dual target + stop boundaries simultaneously. Once first leg matches and submits to exchange, the opposite boundary pulls instantly to prevent duplicated executions.
                  </p>
                </div>

                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-3">
                  <span className="px-2 py-0.5 bg-yellow-950 text-yellow-400 font-mono text-[9px] font-bold tracking-widest rounded uppercase">TSO (Trailing Stop Orders)</span>
                  <h4 className="font-bold text-text-primary">Lock-in dynamic pricing trendlines</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    The stop loss moves automatically to trail favorable market movements by declared ticks. If prices reverse, stops persist dynamically capturing maximizing lockin yields.
                  </p>
                </div>

                <div className="bg-bg-secondary p-6 rounded-3xl border border-border-dark space-y-3">
                  <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 font-mono text-[9px] font-bold tracking-widest rounded uppercase">WDO (With Disclosed Orders / When Done)</span>
                  <h4 className="font-bold text-text-primary">Conditional workflow sequences</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Unleashes chained algorithms mapping sequence limits sequentially. Next orders trigger strictly when predecessor reaches predefined execution states.
                  </p>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "report",
      title: "Reporting & Portfolio APIs",
      icon: <Sliders size={16} />,
      subsections: [
        {
          id: "portfolio_reporting",
          title: "Positions, Order Books & Trade Ledger",
          endpoints: [
            {
              id: "get_order_book",
              method: "POST",
              path: "/order/order-book",
              title: "Fetch Interactive Order Book",
              desc: "Get total log status records mapping user instructions placed across continuous sessions. Essential for reconciliation algorithms.",
              headers: {
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "Source target of the request always CLIENT", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Target profile search key", example: "Y09043516" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: [
                  {
                    exOrdId: "1300000000011514",
                    trdSym: "RELIANCE-EQ",
                    ordSt: "complete",
                    qty: 100,
                    prc: "1564.90",
                    fldQty: 100,
                    avgPrc: "1564.90",
                    ordDtTm: "24-Dec-2025 11:49:18"
                  }
                ]
              }, null, 2)
            },
            {
              id: "get_position_book",
              method: "POST",
              path: "/order/get-position",
              title: "Fetch Interactive Position Book",
              desc: "Get daywise on-book active exposures net assets holding calculations, facilitating instant stop levels updates.",
              headers: {
                "Authorization": "Bearer {{JWT_TOKEN}}"
              },
              fields: [
                { name: "source", type: "String", required: true, desc: "System caller identification source", example: "CLIENT" },
                { name: "clientCode", type: "String", required: true, desc: "Verification client identifier", example: "Y09043516" }
              ],
              bodySample: JSON.stringify({
                source: "CLIENT",
                clientCode: "Y09043516"
              }, null, 2),
              successResponse: JSON.stringify({
                status: true,
                message: "Request successful.",
                data: [
                  {
                    trdSym: "BANKNIFTY25DECFUT",
                    posFlg: "true",
                    buyAmt: "1944054.00",
                    flBuyQty: "35",
                    flSellQty: "0",
                    prod: "NRML",
                    upldPrc: "55865.51"
                  }
                ]
              }, null, 2)
            }
          ]
        }
      ]
    },
    {
      id: "stream",
      title: "Market Data Streaming",
      icon: <Activity size={16} />,
      subsections: [
        {
          id: "websocket_feeds",
          title: "WebSocket low-latency streams",
          content: (
            <div className="space-y-6">
              <p className="text-sm text-text-secondary leading-relaxed">
                Connect once to establish bidirectional WebSockets to stream continuous real-time depth and trading tick data automatically without polling REST endpoints. Excellent for reactive algorithms.
              </p>

              <div className="p-6 bg-[#050E14] border border-border-dark rounded-3xl space-y-4">
                <div className="flex items-center gap-2 text-groww font-mono text-xs font-bold uppercase">
                  <Terminal size={14} className="animate-pulse" /> WebSocket Connection Setup
                </div>
                <div className="space-y-3">
                  <div>
                    <h5 className="font-bold text-text-primary text-sm">Interactive Client SDK Links:</h5>
                    <p className="text-xs text-text-secondary mt-1">Implement quickly using native verified libraries:</p>
                    <div className="flex gap-4 mt-3">
                      <a 
                        href="https://bigul.co/downloads/websocket-js-lib-v1.1.zip" 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-bg-secondary hover:bg-bg-tertiary border border-border-dark rounded-xl text-xs flex items-center gap-2 text-cyan-400 font-semibold"
                      >
                        JavaScript WebSocket Library <ExternalLink size={12} />
                      </a>
                      <a 
                        href="https://bigul.co/downloads/pythonSDK.zip" 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-bg-secondary hover:bg-bg-tertiary border border-border-dark rounded-xl text-xs flex items-center gap-2 text-groww font-semibold"
                      >
                        Python Core SDK Integration <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>

                  <div className="p-4 bg-bg-secondary rounded-2xl border border-border-dark mt-4">
                    <h5 className="font-bold text-text-primary text-xs mb-2">Automated Event Subscriptions callback:</h5>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      All accounts updates (order events, trade matches, margin adjustments) push instantly via specialized WebSocket nodes once authenticated securely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    }
  ], []);

  // Filter sections and subsections based on search query
  const filteredSections = useMemo(() => {
    if (!searchQuery) return sections;
    
    return sections.map(sec => {
      const matchedSub = sec.subsections.filter(sub => {
        const titleMatch = sub.title.toLowerCase().includes(searchQuery.toLowerCase());
        const endpointMatch = sub.endpoints?.some(ep => 
          ep.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          ep.path.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return titleMatch || endpointMatch;
      });

      return {
        ...sec,
        subsections: matchedSub
      };
    }).filter(sec => sec.subsections.length > 0);
  }, [searchQuery, sections]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary relative overflow-hidden flex flex-col z-20">
      
      {/* Doc Top Bar Header */}
      <header className="sticky top-0 z-40 bg-bg-secondary/90 backdrop-blur-md border-b border-border-dark h-16 flex items-center px-4 md:px-8 justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 border border-border-dark rounded-full bg-bg-tertiary/40 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all cursor-pointer flex items-center justify-center animate-fade-in"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-mono text-groww font-black hidden sm:inline">Portal</span>
            <span className="text-sm sm:text-base font-bold text-text-primary font-display">Bigul Connect API Docs</span>
          </div>
        </div>

        {/* Header Action Toolkit */}
        <div className="flex items-center gap-3">
          {/* Search tool */}
          <div className="relative w-44 xl:w-60 hidden md:block">
            <div className="absolute inset-y-0 left-3 flex items-center text-text-secondary/50 pointer-events-none">
              <Search size={14} />
            </div>
            <input
              type="text"
              className="w-full bg-bg-primary border border-border-dark rounded-full py-1.5 pl-9 pr-4 text-xs font-medium placeholder:text-text-secondary/40 focus:outline-none focus:border-groww/50 transition-colors text-text-primary"
              placeholder="Search API endpoints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Monospace Mode Toggle */}
          <button
            onClick={() => setIsMonospaceMode(!isMonospaceMode)}
            className={`p-2 border rounded-xl bg-bg-secondary hover:bg-bg-tertiary transition-all cursor-pointer flex items-center gap-1.5 min-w-[70px] justify-center text-xs font-bold ${
              isMonospaceMode ? "text-groww border-groww/40 bg-groww/5" : "text-text-secondary border-border-dark"
            }`}
            title="Toggle Monospaced Font Mode for documentation description text"
          >
            <span className="font-mono text-[10px]">A_Z</span>
            <span className="text-[10px] hidden sm:inline">{isMonospaceMode ? "Mono" : "Sans"}</span>
          </button>

          {/* Status Dictionary Cheat Sheet Toggle */}
          <button
            onClick={() => setShowCheatSheet(true)}
            className="p-2 border border-border-dark rounded-xl bg-[#08151D] hover:bg-[#122430] text-cyan-400 hover:text-cyan-300 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            title="Open Status & Rate Limit Quick Reference"
          >
            <Terminal size={14} />
            <span className="hidden sm:inline text-[10px] uppercase font-mono tracking-wider">Cheat Sheet</span>
          </button>

          {/* Dynamic active indicator */}
          <div className="hidden lg:flex items-center gap-2 border border-border-dark bg-bg-secondary px-3 py-1.5 rounded-xl">
            <div className="h-2 w-2 rounded-full bg-groww animate-pulse" />
            <span className="text-[10px] font-mono text-text-secondary tracking-wider uppercase">Live</span>
          </div>
        </div>
      </header>

      {/* Main Container Content Segment */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Navigation Sidebar Drawer */}
        <aside className="w-64 md:w-72 bg-bg-secondary border-r border-border-dark flex flex-col shrink-0 overflow-y-auto">
          
          <div className="p-4 sm:hidden">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-3 flex items-center text-text-secondary/50 pointer-events-none">
                <Search size={14} />
              </div>
              <input
                type="text"
                className="w-full bg-bg-primary border border-border-dark rounded-full py-1.5 pl-9 pr-4 text-xs placeholder-text-secondary/40 focus:outline-none focus:border-groww/50"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 p-4 space-y-6">
            {filteredSections.map((sec) => (
              <div key={sec.id} className="space-y-2">
                <button
                  onClick={() => setExpandedSections(prev => ({ ...prev, [sec.id]: !prev[sec.id] }))}
                  className="w-full h-8 flex items-center justify-between px-2 text-xs font-bold uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors hover:bg-bg-tertiary/20 rounded-lg text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-groww">{sec.icon}</span>
                    <span>{sec.title}</span>
                  </div>
                  <ChevronDown 
                    size={14} 
                    className={`transform transition-transform ${expandedSections[sec.id] ? "rotate-0" : "-rotate-90"}`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {expandedSections[sec.id] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden space-y-1 pl-4"
                    >
                      {sec.subsections.map((sub) => {
                        const isActive = activeSubSecId === sub.id;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => {
                              setActiveSecId(sec.id);
                              setActiveSubSecId(sub.id);
                            }}
                            className={`w-full py-2 px-3 text-xs font-semibold rounded-xl text-left transition-all flex items-center justify-between ${
                              isActive 
                                ? "bg-groww/10 text-groww border-l-2 border-groww pl-4" 
                                : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/10"
                            }`}
                          >
                            <span className="truncate">{sub.title}</span>
                            {sub.endpoints && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-bg-tertiary/80 border border-border-dark text-text-secondary scale-90 font-mono font-bold">API</span>
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border-dark bg-bg-tertiary/10 flex flex-col gap-2">
            <div className="text-[10px] font-black uppercase text-text-secondary/60 tracking-widest text-center">Documentation Guide</div>
            <div className="text-[11px] text-text-secondary font-medium leading-relaxed text-center">
              Generated: 18 May 2026. Consistent with SEBI rules.
            </div>
          </div>
        </aside>

        {/* Workspace Documentation Content View / Playground Toggle */}
        <main className="flex-1 overflow-y-auto bg-bg-primary flex flex-col">
          
          <div className="p-6 md:p-10 max-w-5xl w-full mx-auto space-y-12">
            
            {/* Banner details */}
            <div className="border-b border-border-dark pb-6">
              <span className="text-xs uppercase font-mono tracking-widest text-[#8DA9C4] font-bold">Interactive API Deck</span>
              <h1 className="text-3xl md:text-5xl font-black text-text-primary tracking-tight mt-1">
                {sections.find(s => s.id === activeSecId)?.title}
              </h1>
              <p className="text-text-secondary text-sm md:text-base mt-2 font-medium">
                Deep dive inspection regarding endpoints, payload schemas, compliance restrictions and codes mapping.
              </p>
            </div>

            {/* Subsection render anchor point */}
            {(() => {
              const sec = sections.find(s => s.id === activeSecId);
              const sub = sec?.subsections.find(s => s.id === activeSubSecId);
              
              if (!sub) return null;

              return (
                <div className="space-y-8">
                  <h2 className="text-2xl font-black tracking-tight text-text-primary">{sub.title}</h2>
                  
                  {sub.content && (
                    <div className={`text-sm text-text-secondary leading-relaxed ${isMonospaceMode ? "font-mono text-text-primary text-xs bg-bg-secondary/25 p-6 rounded-3xl border border-border-dark/60" : "font-sans font-medium"}`}>
                      {sub.content}
                    </div>
                  )}

                  {sub.endpoints && sub.endpoints.map((ep) => (
                    <div key={ep.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-border-dark pt-8">
                      
                      {/* Left: Fields & Descriptions */}
                      <div className="lg:col-span-7 space-y-6">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2.5 py-1 text-[10px] font-black uppercase rounded-lg tracking-widest ${
                              ep.method === "POST" ? "bg-groww/10 text-groww border border-groww/20" : 
                              ep.method === "GET" ? "bg-cyan-950 text-cyan-400 border border-cyan-800" :
                              "bg-red-950/40 text-red-400 border border-red-900/30"
                            }`}>
                              {ep.method}
                            </span>
                            <span className="font-mono text-sm font-bold text-text-primary bg-bg-secondary px-3 py-1 rounded-xl border border-border-dark/60">
                              {ep.path}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-text-primary tracking-tight">{ep.title}</h3>
                          <p className="text-sm text-text-secondary leading-relaxed font-semibold">{ep.desc}</p>
                        </div>

                        {/* Parameter list tables */}
                        {ep.fields && ep.fields.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-xs uppercase font-black tracking-widest text-text-secondary">Request Parameters</h4>
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs text-left border-collapse">
                                <thead>
                                  <tr className="bg-bg-tertiary/40 text-[9px] uppercase font-bold tracking-wider text-text-secondary">
                                    <th className="p-3 border-b border-border-dark">Field Key</th>
                                    <th className="p-3 border-b border-border-dark">Datatype</th>
                                    <th className="p-3 border-b border-border-dark">Required</th>
                                    <th className="p-3 border-b border-border-dark">Description</th>
                                    <th className="p-3 border-b border-border-dark text-right">Example</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-border-dark/40 font-medium">
                                  {ep.fields.map((f, i) => (
                                    <tr key={i} className="hover:bg-bg-tertiary/10 transition-colors">
                                      <td className="p-3 text-text-primary font-bold font-mono text-xs">{f.name}</td>
                                      <td className="p-3 font-mono text-text-secondary scale-95">{f.type}</td>
                                      <td className="p-3">
                                        <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${f.required ? "bg-red-950/40 text-red-400" : "bg-bg-tertiary text-text-secondary"}`}>
                                          {f.required ? "YES" : "NO"}
                                        </span>
                                      </td>
                                      <td className="p-3 text-text-secondary leading-tight">{f.desc}</td>
                                      <td className="p-3 text-right font-mono text-[11px] text-groww">{f.example}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => openPlayground(ep)}
                          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-500/10 hover:scale-102"
                        >
                          <Play size={12} /> Live API Simulator (Playground)
                        </button>
                      </div>

                      {/* Right: Code Sample Blocks */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="bg-slate-950 border border-slate-900 rounded-3xl overflow-hidden shadow-xl font-mono text-[11px] leading-relaxed">
                          {/* Tabs Header bar */}
                          <div className="bg-slate-900/80 px-2 py-2 border-b border-slate-900 flex flex-wrap gap-1 items-center justify-between text-slate-400 text-[10px] font-bold tracking-wider uppercase">
                            <div className="flex flex-wrap items-center gap-1">
                              {[
                                { id: "curl", label: "cURL" },
                                { id: "javascript", label: "JS Fetch" },
                                { id: "python", label: "Python Requests" },
                                { id: "node", label: "Node Axios" }
                              ].map((lang) => (
                                <button
                                  key={lang.id}
                                  onClick={() => setSelectedLanguage(lang.id as any)}
                                  className={`px-2 py-1 rounded text-[9px] transition-all cursor-pointer ${
                                    selectedLanguage === lang.id 
                                      ? "bg-groww-dark text-groww font-black border border-groww/20" 
                                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                                  }`}
                                >
                                  {lang.label}
                                </button>
                              ))}
                            </div>
                            
                            <button 
                              onClick={() => handleCopy(generateCodeSnippet(selectedLanguage, ep.method, ep.path, ep.headers, ep.bodySample), `${ep.id}-snippet`)}
                              className="px-2 py-1 hover:text-groww transition-colors flex items-center gap-1 cursor-pointer bg-slate-900 border border-slate-800 hover:border-groww/30 rounded-md text-[9px]"
                            >
                              {copiedText === `${ep.id}-snippet` ? <Check size={11} className="text-groww" /> : <Copy size={11} />}
                              <span>{copiedText === `${ep.id}-snippet` ? "Copied" : "Copy Code"}</span>
                            </button>
                          </div>

                          {/* Render generated snippet */}
                          <pre className="p-4 text-cyan-400 max-h-[260px] overflow-auto scrollbar-none select-all whitespace-pre-wrap">
                            <code>{generateCodeSnippet(selectedLanguage, ep.method, ep.path, ep.headers, ep.bodySample)}</code>
                          </pre>
                        </div>

                        {/* Interactive response preview */}
                        <div className="bg-slate-950 border border-slate-900 rounded-3xl overflow-hidden shadow-xl font-mono text-[11px] leading-relaxed">
                          <div className="bg-slate-900/60 p-4 border-b border-slate-900 flex items-center justify-between text-slate-500 text-[10px] font-bold tracking-wider uppercase">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={12} className="text-groww" />
                              <span className="text-groww">Sample Success Response [200]</span>
                            </div>
                            <button 
                              onClick={() => handleCopy(ep.successResponse, `${ep.id}-resp`)}
                              className="hover:text-groww transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              {copiedText === `${ep.id}-resp` ? <Check size={12} /> : <Copy size={12} />}
                              <span>{copiedText === `${ep.id}-resp` ? "Copied" : "Copy"}</span>
                            </button>
                          </div>
                          <pre className="p-4 text-groww max-h-[225px] overflow-auto scrollbar-none select-all">
                            <code>{ep.successResponse}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

          </div>
        </main>
      </div>

      {/* Live Interactive Playground Modal Window */}
      <AnimatePresence>
        {playgroundEndpoint && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-bg-secondary border border-border-dark rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden"
            >
              
              {/* Modal header */}
              <div className="p-6 border-b border-border-dark flex items-center justify-between bg-bg-tertiary/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-groww/10 flex items-center justify-center text-groww"><Sliders size={18} /></div>
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">Interactive API Simulator</h3>
                    <p className="text-xs text-text-secondary mt-0.5">Mocking: {playgroundEndpoint.path}</p>
                  </div>
                </div>
                <button
                  onClick={() => setPlaygroundEndpoint(null)}
                  className="px-4 py-2 border border-border-dark text-text-secondary hover:text-text-primary bg-bg-primary rounded-xl text-xs font-bold hover:bg-bg-tertiary transition-colors cursor-pointer"
                >
                  Close Playground
                </button>
              </div>

              {/* Modal payload body split */}
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden divide-y md:divide-y-0 md:divide-x divide-border-dark/60">
                
                {/* Left: Editable JSON input fields */}
                <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#8DA9C4] tracking-widest">JSON Input Editor</span>
                    <button 
                      onClick={() => setPlaygroundBody(playgroundEndpoint.bodySample || "{}")}
                      className="text-xs text-text-secondary hover:text-groww flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <RotateCcw size={12} /> Reset to Default
                    </button>
                  </div>
                  <textarea
                    className="flex-1 w-full bg-bg-primary font-mono text-xs p-4 rounded-2xl border border-border-dark/80 focus:outline-none focus:border-groww text-slate-300 resize-none min-h-[160px] leading-relaxed select-all"
                    value={playgroundBody}
                    onChange={(e) => setPlaygroundBody(e.target.value)}
                  />
                  <button
                    onClick={executePlayground}
                    className="w-full py-3 bg-groww text-bg-primary rounded-xl font-bold text-sm tracking-wide hover:bg-groww-dark hover:scale-101 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    disabled={playgroundStatus === "loading"}
                  >
                    {playgroundStatus === "loading" ? (
                      <span className="animate-spin h-4 w-4 border-2 border-bg-primary border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Play size={14} className="fill-current" /> Execute Transaction
                      </>
                    )}
                  </button>
                </div>

                {/* Right: Output response stream */}
                <div className="flex-1 p-6 flex flex-col gap-4 bg-[#050E14] overflow-y-auto">
                  <span className="text-xs font-black uppercase text-[#8DA9C4] tracking-widest">Simulator Output</span>
                  <div className="flex-1 rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col">
                    <div className="bg-slate-900/60 px-4 py-2 text-[10px] font-bold font-mono tracking-wider text-slate-500 uppercase flex justify-between items-center">
                      <span>CONSOLE LIVE FLOW</span>
                      {playgroundStatus === "success" && <span className="text-groww font-bold">&bull; 200 OK</span>}
                      {playgroundStatus === "error" && <span className="text-red-400 font-bold">&bull; 400 ERROR</span>}
                    </div>
                    <pre className={`flex-1 p-4 font-mono text-xs overflow-auto leading-relaxed ${
                      playgroundStatus === "success" ? "text-groww" : 
                      playgroundStatus === "error" ? "text-red-400" :
                      "text-slate-500"
                    }`}>
                      <code>
                        {playgroundStatus === "idle" ? "// Click 'Execute Transaction' to view sample JSON responses matching your input fields." : playgroundResult}
                      </code>
                    </pre>
                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}

        {showCheatSheet && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-bg-secondary border border-border-dark rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Cheat sheet header */}
              <div className="p-6 border-b border-border-dark flex items-center justify-between bg-[#0B151F]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                    <Terminal size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-base sm:text-lg">Developer Reference Cheat Sheet</h3>
                    <p className="text-xs text-text-secondary mt-0.5">Quick lookup guides for transaction keys, limits, and status flows</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCheatSheet(false)}
                  className="px-4 py-2 border border-border-dark text-text-secondary hover:text-text-primary bg-bg-primary rounded-xl text-xs font-bold hover:bg-bg-tertiary transition-colors cursor-pointer"
                >
                  Close Reference
                </button>
              </div>

              {/* Cheat sheet tabs/scroll list */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-thin">
                
                {/* Section A: Rate limit levels */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-mono font-black text-cyan-400 tracking-widest flex items-center gap-1.5 border-b border-border-dark pb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> APIS REST & SOCKETS RATE LIMITS
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                    <div className="bg-bg-primary p-4 rounded-xl border border-border-dark/60">
                      <div className="text-text-primary font-bold">Standard Client API Limit</div>
                      <div className="text-groww font-mono text-base mt-1">20 requests / sec</div>
                      <p className="text-[11px] text-text-secondary mt-1 font-medium">Applies to standard automated order routes and live status endpoints.</p>
                    </div>
                    <div className="bg-bg-primary p-4 rounded-xl border border-border-dark/60">
                      <div className="text-text-primary font-bold">Partner B2B API Token Level</div>
                      <div className="text-blue-400 font-mono text-base mt-1">100 requests / sec</div>
                      <p className="text-[11px] text-text-secondary mt-1 font-medium">Elevated pipeline rates. Registered sub-brokers and FinTech integrations only.</p>
                    </div>
                  </div>
                </div>

                {/* Section B: Standard Response status reference */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-mono font-black text-[#8DA9C4] tracking-widest flex items-center gap-1.5 border-b border-border-dark pb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8DA9C4]" /> HTTP & SYSTEM RESPONSE CODES
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px] text-left border-collapse">
                      <thead>
                        <tr className="bg-bg-tertiary/40 uppercase text-text-secondary">
                          <th className="p-2 border-b border-border-dark">CODE / CLASS</th>
                          <th className="p-2 border-b border-border-dark">DESCRIPTION</th>
                          <th className="p-2 border-b border-border-dark">TYPICAL MITIGATION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-dark/30 font-medium text-text-secondary">
                        <tr>
                          <td className="p-2 text-groww font-bold font-mono">200 OK</td>
                          <td className="p-2 text-text-primary">Transaction was processed properly.</td>
                          <td className="p-2">None needed. Ready to pull responses.</td>
                        </tr>
                        <tr>
                          <td className="p-2 text-red-400 font-bold font-mono">400 Bad Request</td>
                          <td className="p-2 text-text-primary">Json validation error, or parameter schema conflict.</td>
                          <td className="p-2">Confirm type declarations (strings vs numbers / standard enums).</td>
                        </tr>
                        <tr>
                          <td className="p-2 text-yellow-500 font-bold font-mono">401 Unauthorized</td>
                          <td className="p-2 text-text-primary">AppKey is incorrect, or Token has expired.</td>
                          <td className="p-2">Tokens refresh at 12:30 AM daily. Request fresh session.</td>
                        </tr>
                        <tr>
                          <td className="p-2 text-yellow-600 font-bold font-mono">403 Forbidden</td>
                          <td className="p-2 text-text-primary">User Code inactive or IP Address not whitelisted.</td>
                          <td className="p-2">Verify API dashboard client credentials & access list mappings.</td>
                        </tr>
                        <tr>
                          <td className="p-2 text-red-500 font-bold font-mono">429 Over Limit</td>
                          <td className="p-2 text-text-primary">Order-to-Trade Ratio (OTR) or OPS threshold exceeded.</td>
                          <td className="p-2">Lower frequency. Limit active polling, favor WebSocket broadcasts.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section C: SEBI Algo tag code variables */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-mono font-black text-groww tracking-widest flex items-center gap-1.5 border-b border-border-dark pb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-groww" /> SEBI ALGO-TAG SYSTEM CODES
                  </h4>
                  <p className="text-[11px] text-text-secondary leading-normal">
                    Mandatory parameter mapping tags that must be passed with all programmatic orders inside the India exchange market structure to prevent penalty flags.
                  </p>
                  <div className="bg-[#050E14] p-4 rounded-xl border border-border-dark/60 font-mono text-[10px] text-slate-300 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-groww">&bull; "algo_tag": "Y"</div>
                      <p className="text-[9px] text-[#8DA9C4] ml-3 mt-0.5 font-sans">Indicates trade is sent by an automated strategy script.</p>
                    </div>
                    <div>
                      <div className="text-cyan-400">&bull; "algo_tag": "N"</div>
                      <p className="text-[9px] text-[#8DA9C4] ml-3 mt-0.5 font-sans">Static manual click transactions or standard non-algorithmic order.</p>
                    </div>
                    <div>
                      <div className="text-groww">&bull; "txn_mode": "B2C"</div>
                      <p className="text-[9px] text-[#8DA9C4] ml-3 mt-0.5 font-sans">Routing through direct customer visual client API terminal.</p>
                    </div>
                    <div>
                      <div className="text-cyan-400">&bull; "txn_mode": "B2B"</div>
                      <p className="text-[9px] text-[#8DA9C4] ml-3 mt-0.5 font-sans">Corporate programmatic integration or partner-level network.</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Cheat sheet footer */}
              <div className="p-4 bg-bg-tertiary/10 border-t border-border-dark text-center text-[10px] text-text-secondary font-mono tracking-widest uppercase">
                Bigul Connect Interactive Technical Spec Sheets (2026)
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
