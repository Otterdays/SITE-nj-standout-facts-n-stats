import type { Metadata } from "next";
import SouthJerseyClient from "@/components/SouthJerseyClient";

export const metadata: Metadata = {
  title: "South Jersey & 08081 (Sicklerville / Erial) // NJ ALPHA DOSSIER",
  description:
    "Hyper-local economic, demographic, property tax, real estate, and PA–NJ tax arbitrage intelligence tailored to Sicklerville / Erial (08081) and 7-county South Jersey.",
};

export default function SouthJerseyPage() {
  return <SouthJerseyClient />;
}
