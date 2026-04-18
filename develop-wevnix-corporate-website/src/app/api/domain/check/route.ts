import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns/promises";

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get("domain");
  if (!domain) {
    return NextResponse.json({ available: false, error: "Missing domain" }, { status: 400 });
  }

  const clean = domain.toLowerCase().trim();
  
  // Basic validation for Bangladesh domains
  const allowedTlds = [".bd", ".com.bd", ".net.bd", ".org.bd", ".edu.bd", ".com", ".net", ".org"];
  const isValid = allowedTlds.some(tld => clean.endsWith(tld));
  
  if (!isValid) {
    return NextResponse.json({ available: false, domain: clean });
  }

  try {
    // Try RDAP first for modern TLDs
    if (clean.endsWith(".com") || clean.endsWith(".net") || clean.endsWith(".org")) {
      const rdapRes = await fetch(`https://rdap.org/domain/${clean}`, {
        signal: AbortSignal.timeout(3000),
      }).catch(() => null);
      
      if (rdapRes?.ok) {
        const data = await rdapRes.json();
        // If RDAP returns data, domain is registered
        return NextResponse.json({ available: false, domain: clean, source: "rdap" });
      }
    }

    // Fallback: DNS lookup
    await dns.resolveAny(clean);
    // If DNS resolves, it's taken
    return NextResponse.json({ available: false, domain: clean, source: "dns" });
  } catch (error: any) {
    // ENOTFOUND or similar means likely available
    if (error.code === "ENOTFOUND" || error.code === "ENODATA" || error.name === "TimeoutError") {
      // Double-check with A record
      try {
        await dns.resolve4(clean);
        return NextResponse.json({ available: false, domain: clean, source: "dns-a" });
      } catch {
        return NextResponse.json({ available: true, domain: clean, source: "dns" });
      }
    }
    
    // For .bd domains, try whois via public API
    if (clean.endsWith(".bd")) {
      try {
        // Use hack: check if domain has SOA record (indicates registration)
        await dns.resolveSoa(clean);
        return NextResponse.json({ available: false, domain: clean, source: "soa" });
      } catch {
        return NextResponse.json({ available: true, domain: clean, source: "soa-miss" });
      }
    }
    
    return NextResponse.json({ available: true, domain: clean, source: "fallback" });
  }
}