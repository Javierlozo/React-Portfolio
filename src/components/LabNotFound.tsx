import React from "react";
import Link from "next/link";
import { containerShell } from "./ui/Section";

export default function LabNotFound() {
  return (
    <div className="min-h-screen bg-surface pb-16 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-content sm:text-5xl">
          Lab not found
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-content-muted">
          The write-up may have moved. Every published lab is listed on the home page.
        </p>
        <Link href="/#security-labs" className="link mt-6 inline-block text-[0.9375rem]">
          All labs
        </Link>
      </div>
    </div>
  );
}
