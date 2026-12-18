const test = require("node:test");
const assert = require("node:assert/strict");

function isValidTitle(title) {
  return typeof title === "string" && title.trim().length >= 2;
}

test("accepts a title with at least two non-space characters", () => {
  assert.equal(isValidTitle("Study Java"), true);
});

test("rejects an empty or one-character title", () => {
  assert.equal(isValidTitle(""), false);
  assert.equal(isValidTitle("A"), false);
  assert.equal(isValidTitle("   "), false);
});
