import { describe, it, expect } from "vitest";
import crossSpawnManifest from "cross-spawn/package.json";
import reactRouterManifest from "react-router/package.json";
import reactRouterDomManifest from "react-router-dom/package.json";

// Guards the security bumps for cross-spawn (GHSA-ghv9-86vm-4v8m) and
// react-router (GHSA-x8j4-g9rr-8j87). It asserts the resolved versions of the
// installed packages, so it fails against the vulnerable lockfile entries and
// passes once the fixed releases are installed.
const versionOf = (manifest: { version: string }): string => manifest.version;

const isAtLeast = (actual: string, minimum: string): boolean => {
  const parts = (value: string) => value.split(/[.+-]/).slice(0, 3).map(Number);
  const actualParts = parts(actual);
  const minimumParts = parts(minimum);

  for (let i = 0; i < 3; i += 1) {
    const current = actualParts[i] ?? 0;
    const required = minimumParts[i] ?? 0;
    if (current !== required) {
      return current > required;
    }
  }
  return true;
};

describe("dependency security updates", () => {
  it("installs cross-spawn at or above the command-injection fix", () => {
    expect(isAtLeast(versionOf(crossSpawnManifest), "7.1.0")).toBe(true);
  });

  it("installs react-router and react-router-dom at or above the ReDoS fix", () => {
    expect(isAtLeast(versionOf(reactRouterManifest), "7.18.3")).toBe(true);
    expect(isAtLeast(versionOf(reactRouterDomManifest), "7.18.3")).toBe(true);
  });
});
