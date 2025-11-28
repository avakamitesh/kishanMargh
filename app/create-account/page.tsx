'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {CreateAccountForm} from './create-account-form';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {Separator} from '@/components/ui/separator';
import { useEffect, useState } from 'react';

export default function CreateAccountPage() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight font-headline">
            Create an Account
          </CardTitle>
          <CardDescription>
            Join KishanMarg to streamline your agricultural logistics.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? <CreateAccountForm /> : null}
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Separator />
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Button variant="link" asChild className="p-0 h-auto">
              <Link href="/login">Login here</Link>
            </Button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}