import path from "node:path";
import sharp from "sharp";
import { posts } from "../../blog/posts";
import { shareSize } from "../../site";

export const dynamic = "force-static";
export const dynamicParams = false;

// Only local covers listed at build time can be used as source files.
const covers = new Map([
  ["studio.jpg", "/images/kuchnia.webp"],
  ["blog.jpg", "/images/salon.webp"],
  ...posts.map(post => [`${post.slug}.jpg`, post.image] as const),
]);

export function generateStaticParams() {
  return Array.from(covers.keys(), file => ({ file }));
}

export async function GET(_request: Request, { params }: RouteContext<"/udostepnij/[file]">) {
  const { file } = await params;
  const source = covers.get(file);
  if (!source) return new Response(null, { status: 404 });

  const root = path.join(process.cwd(), "public");
  const { width, height } = shareSize;
  const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <linearGradient id="shade" x2="0" y2="1">
      <stop offset=".44" stop-color="#130e0a" stop-opacity="0"/>
      <stop offset="1" stop-color="#130e0a" stop-opacity=".91"/>
    </linearGradient>
    <rect width="100%" height="100%" fill="url(#shade)"/>
  </svg>`);
  const logo = await sharp(path.join(root, "proportio.svg"), { density: 144 })
    .resize(file === "studio.jpg" ? 456 : 320).png().toBuffer({ resolveWithObject: true });
  const image = await sharp(path.join(root, source))
    .resize(width, height)
    .composite([
      { input: shade },
      { input: logo.data, left: (width - logo.info.width) / 2, top: height - logo.info.height - 54 },
    ])
    .jpeg({ quality: 87, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
}
