"use client";

import { Button } from "@freddie/ui";
import { createAuthClient } from "better-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const authClient = createAuthClient();

export function AuthButton({ signedIn }: { signedIn: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleClick() {
    setPending(true);
    setError("");

    try {
      if (signedIn) {
        const result = await authClient.signOut();
        if (result.error) {
          setError("Sign-out failed. Try again.");
          return;
        }
        router.refresh();
      } else {
        const result = await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
        });
        if (result.error) {
          setError("Google sign-in failed. Try again.");
        }
      }
    } catch {
      setError("The request failed. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Button
        disabled={pending}
        onClick={handleClick}
        variant={signedIn ? "secondary" : "primary"}
      >
        {signedIn ? "Sign out" : "Continue with Google"}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
