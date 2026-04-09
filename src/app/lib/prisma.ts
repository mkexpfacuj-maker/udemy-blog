import { PrismaClient } from "@prisma/client";

//グローバルスコープでPrismaインスタンスを保持できる場所を作る
const globalFOrPrisma = globalThis as unknown as { prisma: PrismaClient|undefined };

//Prismaインスタンスがあれば使う、なければ作成
export const prisma = globalFOrPrisma.prisma ?? new PrismaClient();

//開発環境でのみ使用
if(process.env.NODE_ENV !== "production") globalFOrPrisma.prisma = prisma;