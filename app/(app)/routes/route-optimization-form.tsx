"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  optimizeRouteWithConstraints,
  type RouteOptimizationOutput,
} from "@/ai/flows/route-optimization-with-constraints";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Route, ThumbsUp, WifiOff, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  origin: z.string().min(2, "Origin is required."),
  destination: z.string().min(2, "Destination is required."),
  goodsType: z.string().min(2, "Goods type is required."),
  quantity: z.string().min(1, "Quantity is required."),
  preferredTransport: z.enum(["truck", "train", "both"]),
  connectivityStatus: z.enum(["connected", "limited", "none"]),
});

export function RouteOptimizationForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RouteOptimizationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      origin: "",
      destination: "",
      goodsType: "",
      quantity: "",
      preferredTransport: "both",
      connectivityStatus: "connected",
    },
  });

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast({
            title: 'Location Fetched',
            description: 'Your location has been successfully retrieved. Please enter it in the origin field.',
          });
          // In a real app, you would use a reverse geocoding API
          // to convert lat/lng to an address and fill the fields.
          console.log('Lat:', position.coords.latitude, 'Lng:', position.coords.longitude);
          // For now, we will just set a placeholder. In a real app, you'd use a geocoding service.
          form.setValue('origin', `My Current Location (${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)})`);
        },
        (error) => {
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not retrieve your location. Please enter it manually.',
          });
          console.error('Geolocation Error:', error.message);
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported Browser',
        description: 'Your browser does not support geolocation.',
      });
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await optimizeRouteWithConstraints(values);
      setResult(response);
    } catch (e) {
      setError("An error occurred while optimizing the route. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Enter Route Details</CardTitle>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <div className='flex justify-between items-center'>
                        <FormLabel>Origin</FormLabel>
                        <Button type="button" variant="link" size="sm" className="p-0 h-auto" onClick={handleGetLocation}>
                            <MapPin className="mr-1 h-4 w-4"/>
                            Use My Location
                        </Button>
                    </div>
                    <FormField
                    control={form.control}
                    name="origin"
                    render={({ field }) => (
                        <FormItem className='!mt-0'>
                        <FormControl>
                            <Input placeholder="e.g., Nashik" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <FormField
                control={form.control}
                name="destination"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Destination</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Mumbai" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="goodsType"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Type of Goods</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Onions, Grapes" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., 10 tons" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="preferredTransport"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Preferred Transport</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select transport" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="truck">Truck</SelectItem>
                        <SelectItem value="train">Train</SelectItem>
                        <SelectItem value="both">Both (Optimal)</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="connectivityStatus"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Connectivity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select connectivity status" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="connected">Connected</SelectItem>
                        <SelectItem value="limited">Limited</SelectItem>
                        <SelectItem value="none">None (Offline)</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormDescription>Simulate network conditions for planning.</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Optimizing...</>
                ) : (
                    "Find Optimal Route"
                )}
                </Button>
            </form>
            </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="min-h-[300px]">
            <CardHeader>
                <CardTitle className="font-headline">Optimized Route</CardTitle>
            </CardHeader>
            <CardContent>
                {loading && <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
                {result && (
                    <div className="space-y-4">
                        {!result.offlineFeasibility && (
                            <Alert>
                                <WifiOff className="h-4 w-4" />
                                <AlertTitle>Offline Planning</AlertTitle>
                                <AlertDescription>
                                This route was planned with limited or no data. For real-time booking, consider using SMS/USSD.
                                </AlertDescription>
                            </Alert>
                        )}
                        {result.offlineFeasibility && (
                            <Alert variant="default" className="bg-primary/10">
                                <ThumbsUp className="h-4 w-4" />
                                <AlertTitle>Route is Feasible!</AlertTitle>
                                <AlertDescription>
                                This route is optimized based on current conditions.
                                </AlertDescription>
                            </Alert>
                        )}
                        <div className="prose prose-sm dark:prose-invert">
                            <h4 className="font-semibold">Recommended Route:</h4>
                            <p>{result.optimizedRoute}</p>
                            <h4 className="font-semibold">Transport:</h4>
                            <p>{result.transportRecommendation}</p>
                            <div className="flex justify-between">
                                <div>
                                    <h4 className="font-semibold">Estimated Cost:</h4>
                                    <p className="text-lg font-bold text-primary">{result.estimatedCost}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold">Estimated Time:</h4>
                                    <p className="text-lg font-bold text-primary">{result.estimatedTime}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                 {!loading && !result && !error && (
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-48">
                        <Route className="h-12 w-12 mb-4" />
                        <p>Your optimized route will appear here.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
