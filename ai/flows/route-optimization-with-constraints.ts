// route-optimization-with-constraints.ts
'use server';

/**
 * @fileOverview An AI agent that optimizes routes for farmers, considering cost, time, and transport options.
 *
 * - optimizeRouteWithConstraints - A function that handles the route optimization process.
 * - RouteOptimizationInput - The input type for the optimizeRouteWithConstraints function.
 * - RouteOptimizationOutput - The return type for the optimizeRouteWithConstraints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteOptimizationInputSchema = z.object({
  origin: z.string().describe('The starting location for the route.'),
  destination: z.string().describe('The final destination for the route.'),
  goodsType: z.string().describe('The type of goods being transported (e.g., produce, dairy, grain).'),
  quantity: z.string().describe('The quantity of goods being transported (e.g., 10 tons, 500 boxes).'),
  preferredTransport: z
    .string()
    .describe(
      'Preferred transport options (e.g., truck, train, both). If both, the system can decide on the optimal transport. If connectivity is limited, specify which transport options have known availability.'
    ),
  connectivityStatus: z
    .enum(['connected', 'limited', 'none'])
    .describe('The current connectivity status: connected, limited, or none.'),
});
export type RouteOptimizationInput = z.infer<typeof RouteOptimizationInputSchema>;

const RouteOptimizationOutputSchema = z.object({
  optimizedRoute: z.string().describe('The optimized route considering cost, time, and availability.'),
  estimatedCost: z.string().describe('The estimated cost for the route.'),
  estimatedTime: z.string().describe('The estimated travel time for the route.'),
  transportRecommendation: z.string().describe('Recommended transport options for the route.'),
  offlineFeasibility: z
    .boolean()
    .describe(
      'Whether the route optimization is feasible given the connectivity status.  If false, SMS/USSD fallback should be used.'
    ),
});
export type RouteOptimizationOutput = z.infer<typeof RouteOptimizationOutputSchema>;

export async function optimizeRouteWithConstraints(
  input: RouteOptimizationInput
): Promise<RouteOptimizationOutput> {
  return optimizeRouteWithConstraintsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeOptimizationPrompt',
  input: {schema: RouteOptimizationInputSchema},
  output: {schema: RouteOptimizationOutputSchema},
  prompt: `You are an expert logistics coordinator specializing in agricultural transport in rural areas with possibly limited connectivity.

You will be provided with the origin and destination, type of goods, quantity, preferred transport, and connectivity status. You will output an optimized route considering cost, time, and availability.  If connectivityStatus is "none", use only information that would be available offline such as known routes for the given preferredTransport option.

Origin: {{{origin}}}
Destination: {{{destination}}}
Goods Type: {{{goodsType}}}
Quantity: {{{quantity}}}
Preferred Transport: {{{preferredTransport}}}
Connectivity Status: {{{connectivityStatus}}}

Consider the current connectivity status when creating the route:
- If "connected", use real-time data for optimization.
- If "limited", rely on cached or periodically updated data.
- If "none", use only pre-existing offline data for route planning.

Ensure the route is optimized for cost and time, and that the recommended transport is suitable for the type and quantity of goods.

Output the optimized route, estimated cost, estimated time, transport recommendation, and offline feasibility.

Given the above, please respond with the following, in JSON format:
${JSON.stringify(RouteOptimizationOutputSchema.describe)}`,
});

const optimizeRouteWithConstraintsFlow = ai.defineFlow(
  {
    name: 'optimizeRouteWithConstraintsFlow',
    inputSchema: RouteOptimizationInputSchema,
    outputSchema: RouteOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
