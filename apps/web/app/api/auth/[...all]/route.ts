import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

function handleAuth(request: Request) {
  const auth = getAuth();

  if (!auth) {
    return Response.json(
      { message: "Google sign-in is not configured." },
      { status: 503 },
    );
  }

  return auth.handler(request);
}

export { handleAuth as GET, handleAuth as POST };
