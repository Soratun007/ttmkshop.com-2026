import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");

test("homepage clearly repositions ttmkshop as premium photo printing", () => {
  assert.match(html, /บริการพิมพ์ภาพคุณภาพสูง/);
  assert.match(html, /เปลี่ยนไฟล์ภาพให้เป็นงานพิมพ์/);
  assert.match(html, /สีสวย คมชัด/);
  assert.match(html, /ตรวจไฟล์/);
  assert.match(html, /ปรับแต่งภาพด้วย AI/);
  assert.doesNotMatch(html, /ราคาถูก/);
});

test("homepage includes the three launch packages with prices", () => {
  assert.match(html, /Standard Photo Print A4/);
  assert.match(html, /199-249 บาท/);
  assert.match(html, /Premium Display Print A3 Photo Glossy/);
  assert.match(html, /299-349 บาท/);
  assert.match(html, /Premium Display Print A3 Canvas/);
  assert.match(html, /399-449 บาท/);
});

test("homepage covers portfolio, ordering workflow, FAQ, and contact", () => {
  const portfolioMatches = html.match(/class="portfolio-item/g) ?? [];
  assert.ok(portfolioMatches.length >= 6, "expected at least 6 portfolio examples");
  assert.match(html, /ส่งไฟล์ภาพ/);
  assert.match(html, /ยืนยันราคา/);
  assert.match(html, /จัดส่งด่วน 2-3 วัน/);
  assert.match(html, /คำถามที่พบบ่อย/);
  assert.match(html, /สั่งพิมพ์ผ่าน LINE/);
});

test("landing page uses real visual assets and responsive layout styles", () => {
  assert.match(html, /<img /);
  assert.match(css, /@media/);
  assert.match(css, /aspect-ratio/);
});
