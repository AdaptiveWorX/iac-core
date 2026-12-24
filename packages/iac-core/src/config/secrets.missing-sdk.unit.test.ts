/**
 * AdaptiveWorX™
 * Copyright (c) 2023-2026 Adaptive Intelligence, LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * `@infisical/sdk` is an optional peer dependency. These tests make its import
 * fail, as it does in a project that hasn't installed it: nothing changes
 * without Infisical credentials, and with them every read fails with the
 * install message instead of falling back or returning a default.
 */

import process from "node:process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SecretManager } from "./secrets.js";

const { sdkImport } = vi.hoisted(() => ({ sdkImport: vi.fn() }));

vi.mock("@infisical/sdk", () => {
  sdkImport();
  throw new Error("Cannot find package '@infisical/sdk'");
});

vi.mock("@pulumi/pulumi", () => ({
  log: { info: vi.fn(), warn: vi.fn(), debug: vi.fn(), error: vi.fn() },
}));

const CONTROL_ENV = [
  "INFISICAL_CLIENT_ID",
  "INFISICAL_CLIENT_SECRET",
  "INFISICAL_PROJECT_ID",
  "INFISICAL_SITE_URL",
  "IAC_ENV",
  "PRESENT_KEY",
] as const;

const INSTALL_MESSAGE = /@infisical\/sdk could not be loaded[\s\S]*pnpm add @infisical\/sdk/;

describe("SecretManager without @infisical/sdk installed", () => {
  const saved: Record<string, string | undefined> = {};

  beforeEach(() => {
    for (const key of CONTROL_ENV) {
      saved[key] = process.env[key];
      delete process.env[key];
    }
    process.env.PRESENT_KEY = "from-env";
    sdkImport.mockReset();
  });

  afterEach(() => {
    for (const key of CONTROL_ENV) {
      if (saved[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = saved[key];
      }
    }
  });

  describe("no Infisical credentials", () => {
    it("reads environment variables and never imports the SDK", async () => {
      const sm = new SecretManager();
      await expect(sm.getSecret("PRESENT_KEY")).resolves.toBe("from-env");
      await expect(sm.getOptionalSecret("ABSENT_KEY", "default")).resolves.toBe("default");
      await expect(sm.healthCheck()).resolves.toMatchObject({ infisicalAvailable: false });
      expect(sdkImport).not.toHaveBeenCalled();
    });
  });

  describe("Infisical credentials set", () => {
    beforeEach(() => {
      process.env.INFISICAL_CLIENT_ID = "test-client-id";
      process.env.INFISICAL_CLIENT_SECRET = "test-client-secret";
    });

    it("getSecret fails with the install message, even when the env var exists", async () => {
      await expect(new SecretManager().getSecret("PRESENT_KEY")).rejects.toThrow(INSTALL_MESSAGE);
    });

    it("keeps failing on later reads", async () => {
      const sm = new SecretManager();
      await expect(sm.getSecret("PRESENT_KEY")).rejects.toThrow(INSTALL_MESSAGE);
      await expect(sm.getSecret("PRESENT_KEY")).rejects.toThrow(INSTALL_MESSAGE);
    });

    it("optional and boolean reads fail instead of returning their default", async () => {
      const sm = new SecretManager();
      await expect(sm.getOptionalSecret("ABSENT_KEY", "default")).rejects.toThrow(INSTALL_MESSAGE);
      await expect(sm.getBooleanSecret("ABSENT_KEY", true)).rejects.toThrow(INSTALL_MESSAGE);
    });

    it("healthCheck fails instead of reporting every secret missing", async () => {
      await expect(new SecretManager().healthCheck()).rejects.toThrow(INSTALL_MESSAGE);
    });

    it("the error never contains the credentials", async () => {
      const error: unknown = await new SecretManager().getSecret("PRESENT_KEY").catch(e => e);
      expect(String(error)).toMatch(INSTALL_MESSAGE);
      expect(String(error)).not.toContain("test-client-id");
      expect(String(error)).not.toContain("test-client-secret");
    });

    it("constructing alone doesn't raise an unhandled rejection", async () => {
      const onUnhandled = vi.fn();
      process.on("unhandledRejection", onUnhandled);
      try {
        void new SecretManager();
        await vi.waitFor(() => expect(sdkImport).toHaveBeenCalled());
        await new Promise(resolve => setTimeout(resolve, 10));
        expect(onUnhandled).not.toHaveBeenCalled();
      } finally {
        process.off("unhandledRejection", onUnhandled);
      }
    });
  });
});
