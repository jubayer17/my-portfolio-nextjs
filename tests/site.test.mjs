import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";

import { otherWork, products, projects, resume, years } from "../src/data/resume.ts";
import { site, tones } from "../src/data/tones.ts";
import { onShelf, onStage, passed, place } from "../src/stage/pose.ts";

const inPublic = (path) => existsSync(new URL(`../public${path}`, import.meta.url));

function contrast(a, b) {
    const light = (hex) => {
        const [r, g, bl] = [1, 3, 5].map((i) => {
            const c = parseInt(hex.slice(i, i + 2), 16) / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    };
    const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

test("every text colour can be read on its ground", () => {
    const pairs = [
        ["site ink on studio", site.ink, site.studio],
        ["site soft on studio", site.soft, site.studio],
        ["site soft on paper", site.soft, site.paper],
    ];
    for (const [slug, tone] of Object.entries(tones)) {
        pairs.push([`${slug} ink`, tone.ink, tone.ground], [`${slug} soft`, tone.soft, tone.ground]);
    }
    for (const [name, a, b] of pairs) {
        const ratio = contrast(a, b);
        assert.ok(ratio >= 4.5, `${name} is only ${ratio.toFixed(2)}:1`);
    }
});

test("every product has a colour, and every picture and the resume exist", () => {
    for (const { slug } of products) assert.ok(tones[slug], `${slug} has no colour`);
    for (const { images } of projects) for (const { src } of images) assert.ok(inPublic(src), src);
    assert.ok(inPublic(resume.portrait.src));
    assert.ok(inPublic(resume.person.resumeUrl));
});

test("a product has a picture for each part of its text, with a caption and a description", () => {
    for (const { slug, images, points } of products) {
        assert.ok(images.length >= 2, `${slug} needs two pictures or more`);
        assert.ok(points.length >= images.length - 1, `${slug} has a picture without text`);
        for (const { caption, alt } of images) assert.ok(caption && alt, slug);
    }
});

test("slugs are unique, and every role names a product that has a section", () => {
    assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
    assert.equal(products.length + otherWork.length, projects.length);
    for (const { slug } of resume.openTo) assert.ok(products.some((p) => p.slug === slug), slug);
});

test("links are complete", () => {
    const links = [...resume.person.links, ...projects.flatMap((p) => p.links)];
    for (const { href } of links) assert.equal(new URL(href).protocol, "https:");
});

test("dates read as a sentence", () => {
    assert.equal(years({ start: "Apr 2025", end: "Sep 2025" }), "Apr to Sep 2025");
    assert.equal(years({ start: "Oct 2025", end: "Feb 2026" }), "Oct 2025 to Feb 2026");
    assert.equal(years({ start: "Mar 2026", end: "Present" }), "Mar 2026 to now");
});

test("the front screen stands flat and the ones before it are gone", () => {
    for (const pose of [onStage(0, 1440), onShelf(0)]) {
        assert.deepEqual(
            Object.values(pose).map((v) => Math.abs(v)),
            [0, 0, 0, 0, 1]
        );
    }
    for (const d of [-1, -2, -9]) {
        assert.equal(onStage(d, 1440).seen, 0);
        assert.equal(onShelf(d).seen, 0);
    }
});

test("one screen waits behind the front one, and no more", () => {
    assert.equal(onStage(1, 1440).seen, 1);
    assert.equal(onStage(2, 1440).seen, 0);
    assert.equal(onShelf(1).seen, 1);
    assert.equal(onShelf(2).seen, 0);
});

test("a screen never jumps while the page moves", () => {
    const furthest = { x: 4, y: 3, z: 6, turn: 5, seen: 0.12 };
    for (const pose of [(d) => onStage(d, 1440), onShelf]) {
        for (let d = -1.2; d < 3; d += 0.01) {
            const a = pose(d);
            const b = pose(d + 0.01);
            for (const [key, most] of Object.entries(furthest)) {
                assert.ok(Math.abs(a[key] - b[key]) <= most, `${key} jumps at ${d.toFixed(2)}`);
            }
        }
    }
});

test("the products go round without an end, and each is at the front once", () => {
    assert.deepEqual([0, 1, 5].map((j) => place(j, 0, 6)), [0, 1, 5]);
    // While the first one's door opens, the second comes forward and the last still waits.
    assert.deepEqual([0, 1, 5].map((j) => place(j, 0.25, 6)), [-0.25, 0.75, 4.75]);
    assert.equal(place(0, 1, 6), 5);
    assert.equal(place(5, -1, 6), 0);
    assert.equal(place(0, 6, 6), 0);
});

test("a step counts from nothing to one while it crosses its stretch of the window", () => {
    assert.equal(passed(900, 774, 450), 0);
    assert.equal(passed(549, 774, 450), 0.5);
    assert.equal(passed(300, 774, 450), 1);
});
