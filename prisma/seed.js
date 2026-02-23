import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // --- Create Categories ---
  const categories = await prisma.category.createMany({
    data: [
      { name: "Programming" },
      { name: "Design" },
      { name: "Marketing" },
    ],
  });

  const allCategories = await prisma.category.findMany();

  // --- Create Courses ---
  const courses = await Promise.all(
    Array.from({ length: 3 }).map(async (_, i) => {
      return prisma.course.create({
        data: {
          userId: `user-${i + 1}`,
          title: `Course ${i + 1}`,
          description: `This is course ${i + 1} description.`,
          imageUrl: `https://placehold.co/600x400?text=Course+${i + 1}`,
          price: 49.99 + i * 10,
          isPublished: i % 2 === 0,
          categoryId: allCategories[i % allCategories.length].id,
        },
      });
    })
  );

  // --- Create Chapters ---
  for (const course of courses) {
    await Promise.all(
      Array.from({ length: 3 }).map((_, i) =>
        prisma.chapter.create({
          data: {
            title: `Chapter ${i + 1} of ${course.title}`,
            description: `Detailed info about chapter ${i + 1}`,
            videoUrl: `https://videos.com/${course.id}-${i + 1}`,
            position: i + 1,
            isPublished: true,
            isFree: i === 0,
            courseId: course.id,
          },
        })
      )
    );
  }

  const allChapters = await prisma.chapter.findMany();

  // --- Create MuxData ---
  await Promise.all(
    allChapters.slice(0, 3).map((chapter, i) =>
      prisma.muxData.create({
        data: {
          assetId: `asset-${i + 1}`,
          playbackId: `playback-${i + 1}`,
          chapterId: chapter.id,
        },
      })
    )
  );

  // --- Create Attachments ---
  for (const course of courses) {
    await Promise.all(
      Array.from({ length: 3 }).map((_, i) =>
        prisma.attachment.create({
          data: {
            name: `Attachment ${i + 1}`,
            url: `https://files.com/attachment-${i + 1}.pdf`,
            courseId: course.id,
          },
        })
      )
    );
  }

  // --- Create Purchases ---
  await Promise.all(
    Array.from({ length: 3 }).map((_, i) =>
      prisma.purchase.create({
        data: {
          userId: `user-${i + 1}`,
          courseId: courses[i % courses.length].id,
        },
      })
    )
  );

  // --- Create UserProgress ---
  await Promise.all(
    Array.from({ length: 3 }).map((_, i) =>
      prisma.userProgress.create({
        data: {
          userId: `user-${i + 1}`,
          chapterId: allChapters[i % allChapters.length].id,
          isCompleted: i % 2 === 0,
        },
      })
    )
  );

  // --- Create Stripe Customers ---
  await Promise.all(
    Array.from({ length: 3 }).map((_, i) =>
      prisma.stripeCustomer.create({
        data: {
          userId: `user-${i + 1}`,
          stripeCustomerId: `stripe-cust-${i + 1}`,
        },
      })
    )
  );

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
