declare module "next-auth" {
  export interface DefaultSession {
    user?: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
    expires: string;
  }

  export interface Session extends DefaultSession {
    user?: DefaultSession["user"] & {
      id: string;
    };
  }

  export interface User {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  }

  export interface NextAuthOptions {
    callbacks?: {
      jwt?: (params: { token: { sub?: string | null }; user?: User }) => Promise<{ sub?: string | null }> | { sub?: string | null };
      session?: (params: { session: Session; token: { sub?: string | null } }) => Promise<Session> | Session;
    };
    pages?: {
      signIn?: string;
    };
    providers?: unknown[];
    secret?: string;
    session?: {
      strategy?: "jwt" | "database";
    };
  }

  export function getServerSession(options: NextAuthOptions): Promise<Session | null>;

  export default function NextAuth(
    options: NextAuthOptions
  ): (request: Request) => Promise<Response>;
}

declare module "next-auth/providers/credentials" {
  const CredentialsProvider: (config: {
    name?: string;
    credentials?: Record<string, { label?: string; type?: string; placeholder?: string }>;
    authorize?: (credentials?: Record<string, string>) => Promise<{
      id: string;
      email?: string | null;
      name?: string | null;
    } | null>;
  }) => unknown;

  export default CredentialsProvider;
}

declare module "next-auth/providers/google" {
  const GoogleProvider: (config: { clientId: string; clientSecret: string }) => unknown;
  export default GoogleProvider;
}
