import { readFile, writeFile } from "node:fs/promises";

const version = process.env.npm_new_version;
if (!version) {
  throw new Error("[release-changelog]: npm_new_version is required to publish the changelog.");
}

const source = await readFile("CHANGELOG.md", "utf8");
const unreleasedMatch = (/^## \[Unreleased] -> (\d+\.\d+\.\d+) \((patch|minor|major)\)$/m).exec(source);
if (unreleasedMatch?.index === undefined) {
  throw new Error("[release-changelog]: CHANGELOG.md must declare the planned version in its [Unreleased] heading.");
}

const unreleasedHeading = unreleasedMatch[0];
const plannedVersion = unreleasedMatch[1];

if (!unreleasedHeading || !plannedVersion) {
  throw new Error("[release-changelog]: CHANGELOG.md has an invalid [Unreleased] heading.");
}

if (plannedVersion !== version) {
  throw new Error(`[release-changelog]: CHANGELOG.md plans ${plannedVersion}; run the matching release command instead.`);
}

const unreleasedStart = unreleasedMatch.index;
const contentStart = unreleasedStart + unreleasedHeading.length;

const nextReleaseStart = source.indexOf("\n## [", contentStart);
if (nextReleaseStart === -1) {
  throw new Error("[release-changelog]: CHANGELOG.md must contain a release section after [Unreleased].");
}

const unreleasedContent = source.slice(contentStart, nextReleaseStart).trim();
if (!unreleasedContent) {
  throw new Error("[release-changelog]: CHANGELOG.md has no entries under [Unreleased].");
}

const date = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
}).format(new Date());
const beforeUnreleased = source.slice(0, unreleasedStart);
const existingReleases = source.slice(nextReleaseStart + 1);
const [ major, minor, patch ] = version.split(".").map(Number);

if (major === undefined || minor === undefined || patch === undefined) {
  throw new Error("[release-changelog]: npm_new_version must be a stable SemVer version.");
}

const nextPlannedVersion = [ major, minor, patch + 1 ].join(".");
const nextSource = `${beforeUnreleased}## [Unreleased] -> ${nextPlannedVersion} (patch)\n\n## [${version}] - ${date}\n\n${unreleasedContent}\n\n${existingReleases}`;

await writeFile("CHANGELOG.md", nextSource, "utf8");
