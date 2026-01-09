import { drizzle } from "drizzle-orm/mysql2";
import {
  users,
  courses,
  chapters,
  lessons,
  transcripts,
} from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

async function seed() {
  console.log("Seeding database...");

  // Create a sample instructor user
  const instructorResult = await db.insert(users).values({
    openId: "instructor-001",
    name: "John Instructor",
    email: "instructor@example.com",
    loginMethod: "manus",
    role: "instructor",
  });

  console.log("Created instructor user");

  // Create a sample course
  const courseResult = await db.insert(courses).values({
    title: "Introduction to Web Development",
    description: "Learn the basics of HTML, CSS, and JavaScript",
    instructorId: 1,
    isPublished: true,
  });

  console.log("Created course");

  // Create chapters
  const chapter1Result = await db.insert(chapters).values({
    courseId: 1,
    title: "Chapter 1: HTML Basics",
    description: "Learn the fundamentals of HTML",
    order: 1,
  });

  const chapter2Result = await db.insert(chapters).values({
    courseId: 1,
    title: "Chapter 2: CSS Styling",
    description: "Master CSS for styling web pages",
    order: 2,
  });

  console.log("Created chapters");

  // Create lessons for Chapter 1
  const lesson1Result = await db.insert(lessons).values({
    chapterId: 1,
    title: "Lesson 1.1: HTML Structure",
    description: "Understanding HTML document structure",
    videoId: "cf-video-001",
    duration: 600,
    order: 1,
  });

  const lesson2Result = await db.insert(lessons).values({
    chapterId: 1,
    title: "Lesson 1.2: HTML Tags and Elements",
    description: "Common HTML tags and how to use them",
    videoId: "cf-video-002",
    duration: 720,
    order: 2,
  });

  // Create lessons for Chapter 2
  const lesson3Result = await db.insert(lessons).values({
    chapterId: 2,
    title: "Lesson 2.1: CSS Selectors",
    description: "Understanding CSS selectors",
    videoId: "cf-video-003",
    duration: 540,
    order: 1,
  });

  console.log("Created lessons");

  // Create transcripts for Lesson 1.1
  await db.insert(transcripts).values([
    {
      lessonId: 1,
      startTime: 0,
      endTime: 30000,
      text: "Welcome to this lesson on HTML structure. In this video, we'll explore the basic building blocks of any HTML document.",
      speaker: "Instructor",
      order: 1,
    },
    {
      lessonId: 1,
      startTime: 30000,
      endTime: 60000,
      text: "Every HTML document starts with the DOCTYPE declaration, which tells the browser what version of HTML we're using.",
      speaker: "Instructor",
      order: 2,
    },
    {
      lessonId: 1,
      startTime: 60000,
      endTime: 120000,
      text: "The HTML element is the root element that contains all other elements. Inside it, we have the head and body sections.",
      speaker: "Instructor",
      order: 3,
    },
    {
      lessonId: 1,
      startTime: 120000,
      endTime: 180000,
      text: "The head section contains metadata about the document, such as the title, character encoding, and links to stylesheets.",
      speaker: "Instructor",
      order: 4,
    },
    {
      lessonId: 1,
      startTime: 180000,
      endTime: 240000,
      text: "The body section contains all the visible content of the page, including text, images, links, and other elements.",
      speaker: "Instructor",
      order: 5,
    },
    {
      lessonId: 1,
      startTime: 240000,
      endTime: 300000,
      text: "Let me show you a practical example of a complete HTML document structure.",
      speaker: "Instructor",
      order: 6,
    },
    {
      lessonId: 1,
      startTime: 300000,
      endTime: 360000,
      text: "Here's the basic template you can use for all your HTML projects. Make sure to include all these essential elements.",
      speaker: "Instructor",
      order: 7,
    },
    {
      lessonId: 1,
      startTime: 360000,
      endTime: 420000,
      text: "Now let's talk about semantic HTML. Using semantic elements makes your code more readable and helps with SEO.",
      speaker: "Instructor",
      order: 8,
    },
    {
      lessonId: 1,
      startTime: 420000,
      endTime: 480000,
      text: "Elements like header, nav, main, article, and footer provide meaning to the structure of your document.",
      speaker: "Instructor",
      order: 9,
    },
    {
      lessonId: 1,
      startTime: 480000,
      endTime: 600000,
      text: "That concludes our lesson on HTML structure. In the next lesson, we'll dive into specific HTML tags and how to use them effectively.",
      speaker: "Instructor",
      order: 10,
    },
  ]);

  console.log("Created transcripts for Lesson 1.1");

  // Create transcripts for Lesson 1.2
  await db.insert(transcripts).values([
    {
      lessonId: 2,
      startTime: 0,
      endTime: 30000,
      text: "Welcome back! In this lesson, we'll explore the most common HTML tags and how to use them.",
      speaker: "Instructor",
      order: 1,
    },
    {
      lessonId: 2,
      startTime: 30000,
      endTime: 90000,
      text: "Heading tags range from h1 to h6. H1 is typically used for the main title, while h2 through h6 are used for subheadings.",
      speaker: "Instructor",
      order: 2,
    },
    {
      lessonId: 2,
      startTime: 90000,
      endTime: 150000,
      text: "The paragraph tag is used for blocks of text. It automatically adds spacing before and after the text.",
      speaker: "Instructor",
      order: 3,
    },
    {
      lessonId: 2,
      startTime: 150000,
      endTime: 210000,
      text: "Links are created using the anchor tag. The href attribute specifies the URL where the link should navigate.",
      speaker: "Instructor",
      order: 4,
    },
    {
      lessonId: 2,
      startTime: 210000,
      endTime: 300000,
      text: "Images are inserted using the img tag. Always include the src attribute for the image path and alt text for accessibility.",
      speaker: "Instructor",
      order: 5,
    },
    {
      lessonId: 2,
      startTime: 300000,
      endTime: 360000,
      text: "Lists can be ordered or unordered. Use ol for numbered lists and ul for bullet points.",
      speaker: "Instructor",
      order: 6,
    },
    {
      lessonId: 2,
      startTime: 360000,
      endTime: 420000,
      text: "Form elements like input, textarea, and button allow users to interact with your page.",
      speaker: "Instructor",
      order: 7,
    },
    {
      lessonId: 2,
      startTime: 420000,
      endTime: 480000,
      text: "The div element is a generic container used for grouping content and styling with CSS.",
      speaker: "Instructor",
      order: 8,
    },
    {
      lessonId: 2,
      startTime: 480000,
      endTime: 540000,
      text: "The span element is similar to div but is inline, meaning it doesn't create a new line.",
      speaker: "Instructor",
      order: 9,
    },
    {
      lessonId: 2,
      startTime: 540000,
      endTime: 720000,
      text: "Now you know the most essential HTML tags. Practice using them to build your first web pages!",
      speaker: "Instructor",
      order: 10,
    },
  ]);

  console.log("Created transcripts for Lesson 1.2");

  // Create transcripts for Lesson 2.1
  await db.insert(transcripts).values([
    {
      lessonId: 3,
      startTime: 0,
      endTime: 30000,
      text: "Welcome to CSS selectors! Understanding selectors is crucial for applying styles to your HTML elements.",
      speaker: "Instructor",
      order: 1,
    },
    {
      lessonId: 3,
      startTime: 30000,
      endTime: 90000,
      text: "The element selector targets all instances of a specific HTML element, like all paragraphs or all headings.",
      speaker: "Instructor",
      order: 2,
    },
    {
      lessonId: 3,
      startTime: 90000,
      endTime: 150000,
      text: "The class selector targets elements with a specific class attribute. Use a dot followed by the class name.",
      speaker: "Instructor",
      order: 3,
    },
    {
      lessonId: 3,
      startTime: 150000,
      endTime: 210000,
      text: "The ID selector targets a unique element with a specific ID. Use a hash symbol followed by the ID name.",
      speaker: "Instructor",
      order: 4,
    },
    {
      lessonId: 3,
      startTime: 210000,
      endTime: 270000,
      text: "Attribute selectors target elements based on their attributes, like input fields with type email.",
      speaker: "Instructor",
      order: 5,
    },
    {
      lessonId: 3,
      startTime: 270000,
      endTime: 330000,
      text: "Pseudo-selectors like hover, focus, and active target elements in specific states.",
      speaker: "Instructor",
      order: 6,
    },
    {
      lessonId: 3,
      startTime: 330000,
      endTime: 390000,
      text: "Combinators allow you to select elements based on their relationship to other elements.",
      speaker: "Instructor",
      order: 7,
    },
    {
      lessonId: 3,
      startTime: 390000,
      endTime: 450000,
      text: "The descendant combinator selects all descendants of an element, not just direct children.",
      speaker: "Instructor",
      order: 8,
    },
    {
      lessonId: 3,
      startTime: 450000,
      endTime: 510000,
      text: "The child combinator selects only direct children of an element using the greater than symbol.",
      speaker: "Instructor",
      order: 9,
    },
    {
      lessonId: 3,
      startTime: 510000,
      endTime: 540000,
      text: "Now you have a solid understanding of CSS selectors. Practice combining them to create powerful styling rules!",
      speaker: "Instructor",
      order: 10,
    },
  ]);

  console.log("Created transcripts for Lesson 2.1");
  console.log("Database seeding completed successfully!");
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
