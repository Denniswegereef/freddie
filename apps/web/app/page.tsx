import { getInitials } from "@freddie/ui";
import { headers } from "next/headers";
import Image from "next/image";
import { getAuth } from "@/lib/auth";
import { AuthButton } from "./auth-button";

export default async function Home() {
  const requestHeaders = await headers();
  const auth = getAuth();
  const session = await auth?.api.getSession({ headers: requestHeaders });
  const user = session?.user;

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <section
        className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-8 shadow-sm"
        aria-labelledby="profile-title"
      >
        <p className="mb-5 text-sm font-semibold text-emerald-800">Freddie</p>
        <h1
          id="profile-title"
          className="text-2xl font-semibold tracking-tight"
        >
          {user ? "Your profile" : "Sign in"}
        </h1>
        {user ? (
          <div className="my-6 flex items-center gap-4">
            {user.image?.startsWith("https://lh3.googleusercontent.com/") ? (
              <Image
                src={user.image}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-emerald-100 font-semibold text-emerald-900"
              >
                {getInitials(user.name)}
              </span>
            )}
            <div className="min-w-0 wrap-anywhere">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-stone-600">{user.email}</p>
            </div>
          </div>
        ) : (
          <p className="my-6 text-sm leading-6 text-stone-600">
            {auth
              ? "Use your Google account to view your profile."
              : "Set up Google OAuth in the local environment to enable sign-in."}
          </p>
        )}
        {auth && (
          <AuthButton key={user?.id ?? "signed-out"} signedIn={Boolean(user)} />
        )}
      </section>
    </main>
  );
}
