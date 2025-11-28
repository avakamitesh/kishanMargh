import { RouteOptimizationForm } from "./route-optimization-form";

export default function RoutesPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Optimal Route Planning</h1>
        <p className="text-muted-foreground">Find the best route for your goods, online or offline.</p>
      </div>
      <RouteOptimizationForm />
    </div>
  );
}
