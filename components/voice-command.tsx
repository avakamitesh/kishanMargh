"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Mic } from "lucide-react";

export function VoiceCommand() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Mic className="h-5 w-5" />
          <span className="sr-only">Use Voice Command</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Voice Command</DialogTitle>
          <DialogDescription>
            This feature is coming soon to help you operate the app hands-free.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <div className="relative h-24 w-24">
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/50"></div>
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-primary">
              <Mic className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>
          <p className="text-muted-foreground">Listening...</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
