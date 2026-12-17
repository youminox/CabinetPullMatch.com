"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkTarget,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  target: AmazonLinkTarget;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  target,
  label = "Check Price on Amazon",
  className = "btn btn-amazon text-xs",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(target, region);
  const storeHint = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      className={className}
      aria-label={`${label} (${storeHint})`}
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
