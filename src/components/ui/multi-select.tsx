"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Command as CommandPrimitive } from "cmdk";
import { Checkbox } from "@/components/ui/checkbox";

const multiSelectVariants = cva(
  "m-0 flex flex-wrap gap-1 p-1 leading-tight",
  {
    variants: {
      variant: {
        default: "min-h-10 w-full rounded-md border border-input bg-background text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
        secondary:
          "min-h-10 w-full rounded-md bg-secondary text-secondary-foreground",
        destructive:
          "min-h-10 w-full rounded-md border-destructive text-destructive-foreground",
        ghost: "min-h-10 w-full bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface MultiSelectProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof multiSelectVariants> {
  placeholder?: string;
  options: {
    label: string;
    value: string;
  }[];
  value: string[];
  onValueChange: (value: string[]) => void;
}

const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  (
    {
      className,
      variant,
      placeholder = "Selecione...",
      options,
      value = [],
      onValueChange,
      ...props
    },
    ref
  ) => {
    const commandRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [open, setOpen] = React.useState(false);
    const [inputValue, setInputValue] = React.useState("");

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (commandRef.current && !commandRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);

    const handleToggle = (itemValue: string) => {
      const newValue = value.includes(itemValue)
        ? value.filter((v) => v !== itemValue)
        : [...value, itemValue];
      onValueChange(newValue);
      inputRef.current?.focus();
    };

    const handleUnselect = (selectedValue: string) => {
      onValueChange(value.filter((v) => v !== selectedValue));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current;
      if (input) {
        if (e.key === "Delete" || e.key === "Backspace") {
          if (input.value === "" && value.length > 0) {
            handleUnselect(value[value.length - 1]);
          }
        }
        if (e.key === "Escape") {
          setOpen(false);
          input.blur();
        }
      }
    };

    const selectedOptions = options.filter((option) => value.includes(option.value));
    const filteredOptions = options.filter(option => option.label.toLowerCase().includes(inputValue.toLowerCase()));

    return (
      <Command
        onKeyDown={handleKeyDown}
        className="overflow-visible bg-transparent"
        ref={commandRef}
      >
        <div
          className={cn(multiSelectVariants({ variant }), className)}
          {...props}
          onClick={() => {
            setOpen(true);
            inputRef.current?.focus();
          }}
        >
          <div className="flex flex-wrap gap-1">
            {selectedOptions.map((option) => (
              <Badge
                key={option.value}
                variant="secondary"
                className="gap-1.5"
              >
                {option.label}
                <button
                  aria-label={`Remover ${option.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUnselect(option.value);
                    }
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnselect(option.value);
                  }}
                >
                  <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                </button>
              </Badge>
            ))}
          </div>

          <CommandPrimitive.Input
            ref={inputRef}
            value={inputValue}
            onValueChange={setInputValue}
            onFocus={() => setOpen(true)}
            placeholder={value.length > 0 ? "" : placeholder}
            className="flex-1 bg-transparent p-1 outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="relative mt-2">
          {open ? (
            <div className="absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
              <CommandList>
                <CommandGroup>
                  {filteredOptions.map((option) => (
                    <CommandItem
                      key={option.value}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onSelect={() => {
                        handleToggle(option.value);
                      }}
                      className="flex items-center gap-2"
                    >
                      <div
                        className={cn(
                          "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                          value.includes(option.value)
                            ? "bg-primary text-primary-foreground"
                            : "opacity-50 [&_svg]:invisible"
                        )}
                      >
                        <Check className={cn("h-4 w-4")} />
                      </div>
                      <span>{option.label}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </div>
          ) : null}
        </div>
      </Command>
    );
  }
);

MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
