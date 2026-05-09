"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, ClipboardList } from "lucide-react";
import { SECTION_HEADINGS } from "@/lib/types";

interface Props {
  content: string;
  loading: boolean;
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className="h-7 gap-1 text-xs text-muted-foreground hover:text-foreground"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {label ?? "Copy"}
    </Button>
  );
}

/**
 * Splits the full review markdown into sections keyed by heading emoji.
 * Falls back to returning the whole content under a single key if no
 * section headings are detected yet (i.e. streaming hasn't reached them).
 */
function parseSections(content: string): Map<string, string> {
  const map = new Map<string, string>();

  const headingPattern = /^##\s+[^\n]+$/gm;
  const matches = [...content.matchAll(headingPattern)];

  if (matches.length === 0) return map;

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const start = (match.index ?? 0) + match[0].length;
    const end = matches[i + 1]?.index ?? content.length;
    const heading = match[0].trim();
    const body = content.slice(start, end).trim();
    map.set(heading, body);
  }

  return map;
}

export default function ReviewOutput({ content, loading }: Props) {
  const sections = parseSections(content);
  const hasSections = sections.size > 0;

  return (
    <Card>
      <CardContent className="p-6">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-muted-foreground">
            Code Review
          </p>
          {hasSections && !loading && (
            <CopyButton text={content} label="Copy full review" />
          )}
        </div>

        {/* Loading placeholder */}
        {loading && !content && (
          <p className="text-sm text-muted-foreground animate-pulse">
            Agent is reviewing your code...
          </p>
        )}

        {/* Streaming / rendered content */}
        {content && (
          <div className="space-y-6">
            {hasSections ? (
              // Render section by section with individual copy buttons
              [...sections.entries()].map(([heading, body]) => (
                <div key={heading}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold">{heading}</h3>
                    {body && <CopyButton text={`${heading}\n\n${body}`} />}
                  </div>
                  <div className="prose prose-invert prose-zinc prose-sm max-w-none">
                    <ReactMarkdown>{body}</ReactMarkdown>
                  </div>
                </div>
              ))
            ) : (
              // Still streaming the first section — render raw markdown
              <div className="prose prose-invert prose-zinc prose-sm max-w-none">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            )}

            {/* Blinking cursor while streaming */}
            {loading && (
              <span className="inline-block w-2 h-4 bg-blue-400 animate-blink ml-0.5 align-middle" />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
