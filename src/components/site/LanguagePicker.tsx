import { useState } from "react";
import { Check, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LANGUAGES } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";

export function LanguagePicker() {
  const { lang, setLang } = usePrefs();
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-1.5 rounded-full px-3 font-semibold" aria-label={`Language: ${lang}`}>
          <Globe />
          {lang}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-0">
        <Command>
          <CommandInput placeholder="Search language" />
          <CommandList>
            <CommandEmpty>No language found.</CommandEmpty>
            <CommandGroup>
              {LANGUAGES.map((l) => (
                <CommandItem
                  key={l.code}
                  value={`${l.name} ${l.native} ${l.code}`}
                  onSelect={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                >
                  <span className="w-7 text-xs font-bold text-primary">{l.code}</span>
                  <span className="min-w-0 flex-1 truncate">
                    {l.native} <span className="text-muted-foreground">· {l.name}</span>
                  </span>
                  {lang === l.code ? <Check className="text-pumpkin" /> : null}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <p className="border-t border-border px-3 py-2 text-[11px] leading-4 text-muted-foreground">
            Menus and main buttons change for the first 10 languages. Each agent shows the languages it really speaks.
          </p>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
