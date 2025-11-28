"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { transportOptions, type TransportOption } from "@/lib/data/transport";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Tractor, TrainFront, Truck } from "lucide-react";
import { SmsFallbackModal } from "@/components/sms-fallback-modal";

const typeIcons = {
  'Truck': <Truck className="h-6 w-6 text-primary" />,
  'Train': <TrainFront className="h-6 w-6 text-primary" />,
  'Tractor': <Tractor className="h-6 w-6 text-primary" />,
};

export default function TransportPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [modalState, setModalState] = useState<{ open: boolean; itemId: string | null }>({ open: false, itemId: null });

  const filteredTransport = transportOptions.filter((option) => {
    const matchesSearch = option.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          option.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || option.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleBooking = (id: string) => {
    setModalState({ open: true, itemId: id });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Transport Finder</h1>
        <p className="text-muted-foreground">Find the right transport for your needs.</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          placeholder="Search by name or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Types</SelectItem>
            <SelectItem value="Truck">Truck</SelectItem>
            <SelectItem value="Train">Train</SelectItem>
            <SelectItem value="Tractor">Tractor</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTransport.map((option) => (
          <Card key={option.id} className="flex flex-col">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {typeIcons[option.type]}
                        <CardTitle className="font-headline">{option.name}</CardTitle>
                    </div>
                    <Badge variant={option.availability === 'Available' ? 'default' : 'secondary'}>{option.availability}</Badge>
                </div>
              <CardDescription>{option.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                <p className="text-sm"><strong>Type:</strong> {option.type}</p>
                <p className="text-sm"><strong>Capacity:</strong> {option.capacity}</p>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                onClick={() => handleBooking(option.id)}
                disabled={option.availability !== 'Available'}
                >
                <Phone className="mr-2 h-4 w-4" /> Book Now
              </Button>
            </CardFooter>
          </Card>
        ))}
        {filteredTransport.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground">No transport options match your criteria.</p>
        )}
      </div>

      {modalState.itemId && (
        <SmsFallbackModal 
          open={modalState.open}
          onOpenChange={(open) => setModalState({ ...modalState, open })}
          bookingType="Transport"
          itemId={modalState.itemId}
        />
      )}
    </div>
  );
}
