// Run inside an isolated copy of the archived site, after building dist.
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { join, relative } from "node:path"
import { fromHtml } from "hast-util-from-html"
import { visit } from "unist-util-visit"

const read = (file) => readFileSync("dist/" + file, "utf8")
const files = new Set(readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile()).map((f) => relative("dist", join(f.parentPath, f.name))))
const index = JSON.parse(read("static/contentIndex.json"))
assert.equal(Object.keys(index).length, 559)
assert(!files.has("CNAME"))
if (process.argv[2]) {
  const live = JSON.parse(readFileSync(process.argv[2], "utf8"))
  assert.equal(Object.keys(live).length, Object.keys(index).length)
  for (const key of Object.keys(live)) assert.deepEqual(index[key], live[key], key)
  console.log("归档索引与线上一致")
}

const base = new URL("https://wiki.azusaaa.com/old/")
const ids = new Map()
const links = []
const missing = new Set()
const anchors = new Set()
let aliases = 0
for (const name of files) {
  if (!name.endsWith(".html")) continue
  const page = read(name)
  const targets = new Set()
  ids.set(name, targets)
  const here = new URL(name.split("/").map(encodeURIComponent).join("/"), base)
  if (page.includes('http-equiv="refresh"')) aliases++
  else assert(page.includes('data-basepath="/old"') && page.includes('class="archive-bar"'), name)
  visit(fromHtml(page), "element", (node) => {
    const { href, src, id, dataRouterIgnore } = node.properties
    if (id) targets.add(String(id))
    const link = href || src
    if (typeof link !== "string" || !link || (link === "/" && dataRouterIgnore)) return
    const url = new URL(link, here)
    if (url.origin !== base.origin) return
    const path = decodeURIComponent(url.pathname)
    if (path !== "/old" && !path.startsWith("/old/")) {
      missing.add(name + " → " + link)
      return
    }
    const dest = path.slice(base.pathname.length)
    const target = [dest + ".html", dest, (dest ? dest.replace(/\/?$/, "/") : "") + "index.html"]
      .find((f) => files.has(f))
    if (!target) missing.add(name + " → " + link)
    else links.push([name, target, decodeURIComponent(url.hash.slice(1))])
  })
}
for (const [from, to, fragment] of links) {
  if (fragment && ids.has(to) && !ids.get(to).has(fragment)) anchors.add(from + " → " + to + "#" + fragment)
}
for (const [slug] of Object.entries(index)) assert(ids.has(slug + ".html"), slug)
console.log({ pages: ids.size, aliases, links: links.length, missing: missing.size, anchors: anchors.size })
if (missing.size || anchors.size) {
  console.error([...missing, ...anchors].slice(0, 12).join("\n"))
  process.exitCode = 1
}
