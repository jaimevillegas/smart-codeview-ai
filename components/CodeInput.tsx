"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGES, type Language } from "@/lib/types";

interface Props {
  onSubmit: (code: string, language: Language, context: string) => void;
  loading: boolean;
}

export default function CodeInput({ onSubmit, loading }: Props) {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<Language>("TypeScript");
  const [context, setContext] = useState("");

  return (
    <div className="space-y-3">
      <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((l) => (
            <SelectItem key={l} value={l}>
              {l}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste your code here..."
        className="h-64 font-mono text-sm resize-none"
        spellCheck={false}
      />

      <Input
        value={context}
        onChange={(e) => setContext(e.target.value)}
        placeholder="Optional: what is this code supposed to do?"
      />

      <Button
        variant="blue"
        onClick={() => onSubmit(code, language, context)}
        disabled={!code.trim() || loading}
        className="w-full sm:w-auto"
      >
        {loading ? "Reviewing..." : "Review Code →"}
      </Button>
    </div>
  );
}
