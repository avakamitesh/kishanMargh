"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { storageFacilities, type StorageFacility } from "@/lib/data/storage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Warehouse } from "lucide-react";
import { SmsFallbackModal } from "@/components/sms-fallback-modal";

export default function StoragePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalState, setModalState] = useState<{ open: boolean; itemId: string | null }>({ open: false, itemId: null });

  const filteredFacilities = storageFacilities.filter((facility) =>
    facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    facility.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBooking = (id: string) => {
    setModalState({ open: true, itemId: id });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Cold Storage Locator</h1>
        <p className="text-muted-foreground">Find secure storage for your produce.</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search by name or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredFacilities.map((facility) => (
          <Card key={facility.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Warehouse className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline">{facility.name}</CardTitle>
                </div>
                <Badge variant={facility.available === 'Full' ? 'secondary' : 'default'}>
                  {facility.available === 'Full' ? 'Full' : 'Available'}
                </Badge>
              </div>
              <CardDescription>{facility.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
              <p className="text-sm"><strong>Total Capacity:</strong> {facility.capacity}</p>
              <p className="text-sm"><strong>Available Space:</strong> {facility.available}</p>
              <p className="text-sm"><strong>Pricing:</strong> {facility.pricing}</p>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full"
                onClick={() => handleBooking(facility.id)}
                disabled={facility.available === 'Full'}
              >
                <Phone className="mr-2 h-4 w-4" /> Book Now
              </Button>
            </CardFooter>
          </Card>
        ))}
        {filteredFacilities.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground">No storage facilities match your criteria.</p>
        )}
      </div>

      {modalState.itemId && (
        <SmsFallbackModal 
          open={modalState.open}
          onOpenChange={(open) => setModalState({ ...modalState, open })}
          bookingType="Storage"
          itemId={modalState.itemId}
        />
      )}
    </div>
  );
}
