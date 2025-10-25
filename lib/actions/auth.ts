"use server";

import { signIn } from "@/auth";
import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { AuthCredentials } from "@/type";
import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";

export const signInWithCredentials = async (
  params: Pick<AuthCredentials, "email" | "password">
) => {
  if (!params.email || !params.password) {
    return { success: false, message: "Email and password are required" };
  }

  try {
    const result = await signIn("credentials", {
      redirect: false,
      email: params.email,
      password: params.password,
    });
    if (result?.error) {
      return { success: false, message: result.error };
    }
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
};

export const signUp = async (params: AuthCredentials) => {
  if (
    !params.fullName ||
    !params.email ||
    !params.password ||
    !params.universityId ||
    !params.universityCard
  ) {
    return { success: false, message: "All fields are required" };
  }

  const user = await db
    .select()
    .from(users)
    .where(eq(users.email, params.email.toString()))
    .limit(1);
  if (user.length > 0) {
    return { success: false, message: "User already exists" };
  }

  const hashedPassword = await hash(params.password, 10);
  try {
    await db.insert(users).values({
      fullName: params.fullName,
      email: params.email,
      password: hashedPassword,
      universityId: params.universityId,
      universityCard: params.universityCard,
    });

    await signInWithCredentials({
      email: params.email,
      password: params.password,
    });
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
};
