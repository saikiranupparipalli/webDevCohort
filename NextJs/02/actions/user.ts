"use server";
import { prisma } from "../lib/db.ts";
 
interface type {
  name: string;
  email: string;
}
export async function createNewUser({ name, email }: type) {
  const store = await prisma.userInfo.create({
    data: { name, email },
  });

  return { success: true, data: store };
}
