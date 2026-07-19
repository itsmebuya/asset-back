import bcrypt from 'bcrypt';
import prisma from '../src/config/prisma';

async function main(): Promise<void> {
  const users = [
    {
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'Admin123',
      role: 'ADMIN' as const,
    },
    {
      name: 'Manager User',
      email: 'manager@test.com',
      password: 'Manager123',
      role: 'MANAGER' as const,
    },
    {
      name: 'Test User',
      email: 'user@test.com',
      password: 'User123',
      role: 'USER' as const,
    },
  ];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);

    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        password: hashedPassword,
        role: user.role,
      },
      create: {
        name: user.name,
        email: user.email,
        password: hashedPassword,
        role: user.role,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
