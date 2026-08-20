import { readFile } from "node:fs/promises";

const manifest = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);

const errors = [];
const placeholders = {
  name: "my-extension-pack",
  displayName: "My Extension Pack",
  publisher: "your-publisher-id",
};

for (const [field, placeholder] of Object.entries(placeholders)) {
  if (manifest[field] === placeholder) {
    errors.push(`Replace the placeholder ${field}: ${JSON.stringify(placeholder)}`);
  }
}

if (!Array.isArray(manifest.extensionPack)) {
  errors.push("extensionPack must be an array.");
} else {
  const invalidIds = manifest.extensionPack.filter(
    (id) => typeof id !== "string" || !/^[^.\s]+\.[^.\s]+$/.test(id),
  );
  if (invalidIds.length > 0) {
    errors.push(`Invalid extension IDs: ${invalidIds.join(", ")}`);
  }

  const duplicates = manifest.extensionPack.filter(
    (id, index, ids) => ids.indexOf(id) !== index,
  );
  if (duplicates.length > 0) {
    errors.push(`Duplicate extension IDs: ${[...new Set(duplicates)].join(", ")}`);
  }
}

if (errors.length > 0) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Manifest looks good (${manifest.extensionPack.length} extensions).`,
  );
}
