import NextAuth from "next-auth";
import { config } from "@/lib/auth";

export const authOptions = {
  ...config,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
