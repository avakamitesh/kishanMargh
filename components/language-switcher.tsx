"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { toast } = useToast();

  const selectLanguage = (lang: string) => {
    toast({
      title: "Language Changed",
      description: `Language set to ${lang}. (UI demonstration)`,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => selectLanguage("English")}>English</DropdownMenuItem>
        <DropdownMenuItem onClick={() => selectLanguage("Hindi")}>हिन्दी (Hindi)</DropdownMenuItem>
        <DropdownMenuItem onClick={() => selectLanguage("Marathi")}>मराठी (Marathi)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
