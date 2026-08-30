import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|json|webmanifest|ttf|woff2?|png|jpg|jpeg|gif|svg|svgz|ico|tif|tiff|webp|avif|mp4|webm|mov|ogg|mp3|wav|flac|aac|heic|heif|csv|pdf|docx?|xlsx?|zip|rar|7z)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
