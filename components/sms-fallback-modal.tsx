"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "./ui/separator";

interface SmsFallbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingType: 'Transport' | 'Storage';
  itemId: string;
}

export function SmsFallbackModal({ open, onOpenChange, bookingType, itemId }: SmsFallbackModalProps) {
  const smsNumber = "555-0101"; // Example number
  const ussdCode = "*123#"; // Example code

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book via SMS/USSD</DialogTitle>
          <DialogDescription>
            No internet? No problem. Use SMS or USSD to complete your booking.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <h3 className="font-semibold">SMS Booking</h3>
            <p className="text-sm text-muted-foreground">Send an SMS to <span className="font-mono text-primary">{smsNumber}</span> with the following format:</p>
            <div className="mt-2 rounded-md bg-muted p-3 font-mono text-sm">
              BOOK {bookingType.toUpperCase()} {itemId}
            </div>
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold">USSD Booking</h3>
            <p className="text-sm text-muted-foreground">Dial <span className="font-mono text-primary">{ussdCode}</span> and follow the on-screen instructions.</p>
            <p className="text-xs text-muted-foreground mt-2">Standard carrier charges may apply.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
