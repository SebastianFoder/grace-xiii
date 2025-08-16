"use client";

import {
  getProviders,
  signIn,
  LiteralUnion,
  ClientSafeProvider,
} from "next-auth/react";
import { BuiltInProviderType } from "next-auth/providers/index";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  const [providers, setProviders] = useState<Record<
    LiteralUnion<BuiltInProviderType, string>,
    ClientSafeProvider
  > | null>(null);

  useEffect(() => {
    getProviders().then((prov) => {
      setProviders(prov);
    });
  }, []);

  if (!providers) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-lg text-gray-600 animate-pulse">
          Loading providers...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6">
      <div className="flex flex-col gap-4 w-64">
        {Object.values(providers).map((provider) => (
          <Button
            size="lg"
            key={provider.id}
            onClick={() => signIn(provider.id)}
          >
            Sign in with {provider.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
