import fs from "node:fs/promises";
import path from "node:path";
const files = [
  "src/data/studioData.ts",
  "src/components/Hero.tsx",
  "src/components/SiteLogSection.tsx",
];
const urls = new Set();
for (const file of files) {
  const source = await fs.readFile(file, "utf8");
  for (const match of source.matchAll(
    /https:\/\/images\.unsplash\.com\/[^"\s]+/g,
  ))
    urls.add(match[0]);
}
const photos = [
  ...new Map([...urls].map((url) => [url.split("?")[0], url])).values(),
];
const results = [];
for (let i = 0; i < photos.length; i += 5) {
  results.push(
    ...(await Promise.all(
      photos.slice(i, i + 5).map(async (original) => {
        const url = new URL(original);
        url.searchParams.set("w", "80");
        url.searchParams.set("q", "30");
        try {
          const response = await fetch(url, {
            signal: AbortSignal.timeout(20000),
          });
          await response.arrayBuffer();
          return { photo: url.pathname, status: response.status };
        } catch (error) {
          return { photo: url.pathname, error: error.message };
        }
      }),
    )),
  );
}
await fs.mkdir("artifacts", { recursive: true });
await fs.writeFile(
  path.join("artifacts", "asset-check.json"),
  JSON.stringify(results, null, 2),
);
const failures = results.filter((item) => item.status !== 200);
console.log(
  `${results.length} unique image sources checked; ${failures.length} failures.`,
);
if (failures.length) {
  console.log(failures);
  process.exitCode = 1;
}
