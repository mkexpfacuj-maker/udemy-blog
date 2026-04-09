import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const databaseUrl = process.env.DATABASE_URL ?? "file:./blog.db";
const adapter = new PrismaBetterSqlite3({ url: databaseUrl });
const prisma = new PrismaClient({ adapter });

async function main(){
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();

    const hashedPassword = await bcrypt.hash("password123", 12);
    const dummyImage = ['https://picsum.photos/seed/post1/600/400', 'https://picsum.photos/seed/post2/600/400', 'https://picsum.photos/seed/post3/600/400'];
    const users = [
        {
            email: "test@test.com",
            password: hashedPassword,
            name: "Test User",
            posts: {
                create: [
                    {
                        title: "First Post",
                        content: "This is the first post",
                        topImage: dummyImage[0],
                        published: true,
                    },
                    {
                        title: "Second Post",
                        content: "This is the second post",
                        topImage: dummyImage[1],
                        published: true,
                    },
                    {
                        title: "Third Post",
                        content: "This is the third post",
                        published: true,
                    }
                ],
            },
        },
    ];

    for (const user of users) {
        await prisma.user.create({ data: user });
    }
    console.log(`Seeded ${users.length} user(s) with nested posts.`);
}

main().catch((e) => {console.error(e); process.exit(1)}).finally(async () => {await prisma.$disconnect();});