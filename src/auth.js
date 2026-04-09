import NextAuth from "next-auth";
import { loginService } from "./service/auth.service";
import Credentials from "next-auth/providers/credentials";
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
      try {
        const res = await loginService(credentials);

        console.log("API response:", res);

        if (!res || res.status !== "200 OK") {
          return null;
        }

        const token = res?.payload?.token;

        if (!token) return null;


        return {
          id: credentials.email,
          email: credentials.email,
          accessToken: token,
        };

      } catch (error) {
        console.error("Internal Auth Error:", error);
        return null;
      }
      },
    }),
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
      jwt: async ({ token, user }) => {
      if (user) {
        token.accessToken = user.accessToken;
        token.email = user.email;
      }
      return token;
    },
    session: async ({ session, token }) => {
    session.user.email = token.email;
    session.accessToken = token.accessToken;
    return session;
    }
  },
}); 