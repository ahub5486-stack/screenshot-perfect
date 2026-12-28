import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function MissingCard({ what }: { what: string }) {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">We couldn't find that {what}</h1>
      <p className="mt-2 text-muted-foreground">It may have moved. Let's get you back to browsing.</p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/explore">Explore Agents</Link>
      </Button>
    </main>
  );
}

export function ErrorCard({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">This page didn't load</h1>
      <p className="mt-2 text-muted-foreground">Please try again.</p>
      <Button
        className="mt-6 rounded-full"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </main>
  );
}
