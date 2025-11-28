'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { produceList, myProduceList, type Produce } from '@/lib/data/marketplace';
import { Loader2, PackagePlus, ShoppingCart, User } from 'lucide-react';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const produceSchema = z.object({
  name: z.string().min(3, 'Produce name is required.'),
  price: z.string().min(1, 'Price is required.'),
  quantity: z.string().min(1, 'Quantity is required.'),
  imageUrl: z.string().url().optional(),
});

function AddProduceForm({ onAddProduce }: { onAddProduce: (data: Produce) => void }) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const producePlaceholder = PlaceHolderImages.find(p => p.id === 'produce_placeholder');


  const form = useForm<z.infer<typeof produceSchema>>({
    resolver: zodResolver(produceSchema),
    defaultValues: {
      name: '',
      price: '',
      quantity: '',
    },
  });

  async function onSubmit(values: z.infer<typeof produceSchema>) {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newProduce = {
      id: `MYPROD${myProduceList.length + 1}`,
      farmerName: 'My Farm',
      farmerLocation: 'Pune, Maharashtra',
      imageUrl: producePlaceholder?.imageUrl || '',
      imageHint: producePlaceholder?.imageHint || 'vegetables',
      ...values,
    };
    onAddProduce(newProduce);
    toast({
      title: 'Produce Added',
      description: `${values.name} has been listed on the marketplace.`,
    });
    form.reset();
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <PackagePlus /> List Your Produce
        </CardTitle>
        <CardDescription>
          Add a new item to the marketplace for buyers to see.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Produce Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Organic Carrots" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ₹40/kg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 250 kg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Add to Marketplace
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function FarmerView() {
  const [myListings, setMyListings] = useState<Produce[]>(myProduceList);

  const handleAddProduce = (newProduce: Produce) => {
    setMyListings(prev => [newProduce, ...prev]);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <AddProduceForm onAddProduce={handleAddProduce}/>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight font-headline">My Listings</h2>
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {myListings.map(item => (
                <Card key={item.id}>
                    <CardHeader>
                        <div className="flex gap-4">
                            <Image
                                src={item.imageUrl}
                                alt={item.name}
                                width={80}
                                height={80}
                                className="rounded-md object-cover"
                                data-ai-hint={item.imageHint}
                            />
                            <div className='flex-1'>
                                <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
                                <CardDescription className="text-primary font-bold">{item.price}</CardDescription>
                                <p className="text-sm text-muted-foreground">{item.quantity}</p>
                            </div>
                        </div>
                    </CardHeader>
                </Card>
            ))}
            {myListings.length === 0 && <p className='text-muted-foreground text-center py-8'>You haven't listed any produce yet.</p>}
        </div>
      </div>
    </div>
  );
}

function BuyerView() {
  const [listings, setListings] = useState<Produce[]>(produceList);

  return (
    <div className="space-y-6">
       <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Available Produce</h2>
        <p className="text-muted-foreground">Browse fresh produce directly from farmers.</p>
       </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listings.map(item => (
          <Card key={item.id} className="flex flex-col">
            <div className="overflow-hidden aspect-video">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full transition-transform hover:scale-105"
                    data-ai-hint={item.imageHint}
                />
            </div>
            <CardHeader>
              <CardTitle className="font-headline">{item.name}</CardTitle>
              <CardDescription>
                <div className="flex items-center gap-1 text-xs">
                    <User className="h-3 w-3" /> {item.farmerName} - {item.farmerLocation}
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-lg font-bold text-primary">{item.price}</p>
              <p className="text-sm text-muted-foreground">{item.quantity}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <ShoppingCart className="mr-2 h-4 w-4" /> Buy Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  const [userType, setUserType] = useState<'farmer' | 'buyer' | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUserType = localStorage.getItem('userType') as 'farmer' | 'buyer' | null;
      setUserType(storedUserType || 'buyer'); // Default to buyer if not set
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Marketplace</h1>
        <p className="text-muted-foreground">
          {userType === 'farmer'
            ? 'Manage your produce listings.'
            : 'Connect with local farmers and buy fresh produce.'}
        </p>
      </div>
      <Separator />
      {userType === null ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : userType === 'farmer' ? (
        <FarmerView />
      ) : (
        <BuyerView />
      )}
    </div>
  );
}
