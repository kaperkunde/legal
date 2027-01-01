#!/usr/bin/env node
// Writes manifest.json, the record that ships beside the documents in the
// @kaperkunde/legal-docs package: the commit the package was made from and,
// for every document, its git blob SHA, the last commit that changed it, that
// commit's date, and its latest release tag.
//
//   node scripts/manifest.mjs           # write manifest.json
//   node scripts/manifest.mjs verify    # check what `npm pack` would ship
//   node scripts/manifest.mjs changes origin/main
//                                       # check the date and the changelog entry
//                                       # of every document changed since main
//
// The last commit that changed a document is what an app records acceptance
// against (plek.je does it for hosting/tos.md), so a correction to one
// document never makes anybody accept another again. A commit carrying the
// trailer `Acceptance: unchanged` is passed over: an editorial change, or one
// that needs no new consent, keeps the commit (and date) acceptance was
// recorded against, so nobody has to accept the document again. Its blob is
// still the one that ships. It needs the whole history: run it in a full
// clone, never a shallow one.
//
// Plain Node, nothing to install.

import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const REPOSITORY = "kaperkunde/legal"
const FORMAT = 1

function git(...args) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  }).trim()
}

function fail(message) {
  console.error(`manifest: ${message}`)
  process.exit(1)
}

/**
 * What ships: every markdown file at the root or one folder down, except the
 * changelogs and AGENTS.md. The folder READMEs ship too, because the documents link to them.
 * package.json's `files` says the same thing; `verify` holds the two together.
 */
function isDocument(path) {
  const parts = path.split("/")
  if (parts.length > 2 || !path.endsWith(".md")) return false
  if (parts.some((part) => part.startsWith("."))) return false
  return !["AGENTS.md", "CHANGELOG.md"].includes(parts.at(-1))
}

/** git's own blob hash, so it can be checked with `git hash-object`. */
function blobSha(bytes) {
  return createHash("sha1")
    .update(`blob ${bytes.length}\0`)
    .update(bytes)
    .digest("hex")
}

/** hosting/tos.md is tagged hosting-tos-{year}.{revision}; privacy.md, privacy-…. */
function tagPattern(path) {
  const prefix = path.replace(/\.md$/, "").replaceAll("/", "-")
  const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`^${escaped}-(\\d+)\\.(\\d+)$`)
}

const NO_NEW_ACCEPTANCE = "unchanged"

/**
 * The last commit that changed `path` and asked for acceptance: the newest one
 * without the trailer `Acceptance: unchanged`.
 */
function acceptanceCommit(path) {
  const log = git(
    "log",
    "--format=%H%x00%cI%x00%(trailers:key=Acceptance,valueonly,separator=%x2C)%x1e",
    "--",
    path,
  )
  for (const entry of log.split("\x1e")) {
    const [commit, date, trailer = ""] = entry.trim().split("\0")
    if (!commit) continue
    const values = trailer.split(",").map((value) => value.trim().toLowerCase())
    if (!values.includes(NO_NEW_ACCEPTANCE)) return { commit, date }
  }
  return { commit: "", date: "" }
}

function documents() {
  // What HEAD holds, not what the working tree happens to have.
  const tree = git("ls-tree", "-r", "-z", "HEAD")
    .split("\0")
    .filter(Boolean)
    .map((line) => {
      const [meta, path] = line.split("\t")
      const [, type, blob] = meta.split(" ")
      return { path, type, blob }
    })
    .filter(({ path, type }) => type === "blob" && isDocument(path))

  return tree.sort((a, b) => (a.path < b.path ? -1 : 1))
}

function tags() {
  const out = git(
    "for-each-ref",
    "refs/tags",
    "--format=%(refname:strip=2)%00%(objectname)%00%(*objectname)",
  )
  return out
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [name, object, peeled] = line.split("\0")
      // An annotated tag names a tag object; the commit is the peeled one.
      return { name, commit: peeled || object }
    })
}

function blobAt(commit, path) {
  try {
    return execFileSync("git", ["rev-parse", "--verify", "-q", `${commit}:${path}`], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
  } catch {
    return null
  }
}

function latestTag(path, allTags) {
  const pattern = tagPattern(path)
  let best = null

  for (const tag of allTags) {
    const match = tag.name.match(pattern)
    if (!match) continue
    const version = [Number(match[1]), Number(match[2])]
    if (
      !best ||
      version[0] > best.version[0] ||
      (version[0] === best.version[0] && version[1] > best.version[1])
    ) {
      best = { ...tag, version }
    }
  }

  return best
}

function generate() {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    fail(
      "this is a shallow clone, so the last commit to change a document cannot be " +
        "known. Fetch the whole history (actions/checkout with `fetch-depth: 0`).",
    )
  }

  const head = git("rev-parse", "HEAD")
  const headDate = git("log", "-1", "--format=%cI", "HEAD")
  const allTags = tags()
  const docs = {}

  for (const { path, blob } of documents()) {
    const bytes = readFileSync(join(root, path))
    if (blobSha(bytes) !== blob) {
      fail(`${path} differs from HEAD. Commit it first: the manifest names commits.`)
    }

    const { commit, date } = acceptanceCommit(path)
    if (!commit) fail(`no commit changes ${path} without \`Acceptance: ${NO_NEW_ACCEPTANCE}\``)

    const tag = latestTag(path, allTags)

    docs[path] = {
      blob,
      commit,
      date,
      tag: tag
        ? {
            name: tag.name,
            commit: tag.commit,
            // Whether the document is still word for word what was tagged.
            current: blobAt(tag.commit, path) === blob,
          }
        : null,
    }
  }

  const manifest = {
    format: FORMAT,
    repository: REPOSITORY,
    commit: head,
    date: headDate,
    documents: docs,
  }

  writeFileSync(join(root, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(
    `Wrote manifest.json: ${Object.keys(docs).length} documents at ${head}.`,
  )
}

/** What `npm pack` would ship has to be the manifest's documents and nothing else. */
function verify() {
  const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"))
  const packed = JSON.parse(
    execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], {
      cwd: root,
      encoding: "utf8",
    }),
  )
  const shipped = new Set(packed[0].files.map((file) => file.path))
  const expected = new Set([
    "package.json",
    "manifest.json",
    ...Object.keys(manifest.documents),
  ])

  const missing = [...expected].filter((path) => !shipped.has(path))
  const extra = [...shipped].filter((path) => !expected.has(path))

  if (missing.length > 0 || extra.length > 0) {
    fail(
      [
        missing.length > 0 && `not packed: ${missing.join(", ")}`,
        extra.length > 0 && `packed but not in the manifest: ${extra.join(", ")}`,
      ]
        .filter(Boolean)
        .join("; ") + ". Bring package.json's `files` and isDocument() back together.",
    )
  }

  console.log(`npm pack ships manifest.json and the ${Object.keys(manifest.documents).length} documents.`)
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
]

/** The first `**Effective date:** 1 January 2027` line, as 2027-01-01, or null. */
function effectiveDate(text) {
  const match = text.match(/^\*\*Effective date:\*\* (\d{1,2}) ([A-Z][a-z]+) (\d{4})\s*$/m)
  const month = match ? MONTHS.indexOf(match[2]) + 1 : 0
  if (month === 0) return null
  return `${match[3]}-${String(month).padStart(2, "0")}-${match[1].padStart(2, "0")}`
}

/** A file as a commit has it; empty when the commit does not have it. */
function textAt(commit, path) {
  return blobAt(commit, path) ? git("show", `${commit}:${path}`) : ""
}

/** The newest entry for `path` in its changelog: `## [hosting-tos-2026.6] — …`. */
function latestEntry(path, commit) {
  const entries = textAt(commit, join(dirname(path), "CHANGELOG.md"))
    .split(/^(?=## )/m)
    .map((text) => ({ name: text.match(/^## \[([^\]]+)\]/)?.[1] ?? "", text }))
  return latestTag(path, entries)
}

/** What is wrong with the date and the changelog entry of a changed document. */
function changeProblem(path, base) {
  const changelog = join(dirname(path), "CHANGELOG.md")
  const date = effectiveDate(textAt("HEAD", path))
  if (!date) return "has no line like `**Effective date:** 1 January 2027`"

  const before = latestEntry(path, base)
  const entry = latestEntry(path, "HEAD")
  if (!entry || entry.name === before?.name) {
    return `changed, but ${changelog} has no new entry for it` +
      (before ? ` (the newest is still ${before.name})` : "")
  }
  const entryDate = effectiveDate(entry.text)
  if (entryDate !== date) {
    return `is effective ${date}, but ${entry.name} in ${changelog} says ${entryDate ?? "no effective date"}`
  }

  const oldDate = effectiveDate(textAt(base, path))
  if (oldDate && date < oldDate) return `is effective ${date}, before the ${oldDate} it had`
  if (date === oldDate) {
    // Two versions can take effect on one day, so the same date is only wrong
    // when the document was changed after it. A merge commit changes nothing itself.
    const changed = git("log", "--no-merges", "--format=%as", `${base}..HEAD`, "--", path)
      .split("\n")
      .sort()
      .at(-1)
    if (changed > date) return `changed on ${changed}, but is still effective ${date}`
  }
  return null
}

/**
 * Every document changed since `ref` needs a new effective date and a new
 * changelog entry with that date. The READMEs are indexes without versions.
 */
function changes(ref) {
  const base = git("merge-base", ref, "HEAD")
  const changed = documents().filter(
    ({ path, blob }) => !path.endsWith("README.md") && blobAt(base, path) !== blob,
  )
  const problems = changed.flatMap(({ path }) => {
    const problem = changeProblem(path, base)
    return problem ? [`${path} ${problem}`] : []
  })
  if (problems.length > 0) fail(problems.join("\nmanifest: "))

  console.log(`${changed.length} changed documents, each with its date and changelog entry.`)
}

const mode = process.argv[2]
if (mode === undefined) generate()
else if (mode === "verify") verify()
else if (mode === "changes" && process.argv[3]) changes(process.argv[3])
else fail("usage: node scripts/manifest.mjs [verify | changes <base>]")
