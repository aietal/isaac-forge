// partnerRecruiter.ts

/**
 * PartnerRecruiterAgent – simple utility to discover potential software partners in Medellín.
 * In a production system this would call LinkedIn, Crunchbase, or a local DB. Here we provide
 * a deterministic mock that can be extended later.
 */

export interface CompanyProfile {
  name: string;
  sector: string;
  website: string;
  employeeCount: number;
  description: string;
}

/**
 * Returns a curated list of software companies in Medellín that match the given sector filter.
 * @param sector Desired sector (e.g., "AI", "FinTech", "DevOps"). If omitted, returns all.
 */
export function findMedellinPartners(sector?: string): CompanyProfile[] {
  const companies: CompanyProfile[] = [
    {
      name: "CleverTech",
      sector: "AI",
      website: "https://clevertech.co",
      employeeCount: 45,
      description: "AI‑driven automation platform for enterprises.",
    },
    {
      name: "FinScope",
      sector: "FinTech",
      website: "https://finscope.com",
      employeeCount: 30,
      description: "Analytics suite for financial institutions.",
    },
    {
      name: "DevOpsM",
      sector: "DevOps",
      website: "https://devopsm.io",
      employeeCount: 22,
      description: "Continuous delivery pipelines with zero‑downtime deployments.",
    },
    {
      name: "DataPulse",
      sector: "Data",
      website: "https://datapulse.io",
      employeeCount: 55,
      description: "Real‑time data streaming and observability.",
    },
  ];

  if (!sector) return companies;
  const lowered = sector.toLowerCase();
  return companies.filter((c) => c.sector.toLowerCase().includes(lowered));
}
