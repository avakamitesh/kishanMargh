import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Map, Truck, Warehouse } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function DashboardPage() {
  const transportImage = PlaceHolderImages.find(p => p.id === 'transport_facility');
  const routesImage = PlaceHolderImages.find(p => p.id === 'optimal_routes');
  const storageImage = PlaceHolderImages.find(p => p.id === 'cold_storage');

  const featureCards = [
    {
      title: "Find Transport",
      description: "Locate available trucks, trains, and other transport options for your goods.",
      link: "/transport",
      icon: <Truck className="h-8 w-8 text-primary" />,
      image: transportImage,
    },
    {
      title: "Plan Optimal Route",
      description: "Get the fastest and most cost-effective routes, even when you're offline.",
      link: "/routes",
      icon: <Map className="h-8 w-8 text-primary" />,
      image: routesImage,
    },
    {
      title: "Locate Cold Storage",
      description: "Find nearby cold storage facilities with details on availability and pricing.",
      link: "/storage",
      icon: <Warehouse className="h-8 w-8 text-primary" />,
      image: storageImage,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome to KishanMarg</h1>
        <p className="text-muted-foreground">Your partner in agricultural logistics.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
            {feature.image && (
              <div className="aspect-video overflow-hidden">
                <Image
                  src={feature.image.imageUrl}
                  alt={feature.title}
                  width={600}
                  height={400}
                  className="object-cover transition-transform hover:scale-105"
                  data-ai-hint={feature.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <div className="flex items-center gap-4">
                {feature.icon}
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href={feature.link}>
                  Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
