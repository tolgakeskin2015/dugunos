import { beforeAll, describe, expect, it, vi } from "vitest";

/**
 * S3 uyumlu depolama sürücüsü. Yerel bir S3 taklidi (ör. `moto_server -p 5055` veya MinIO) varsa çalışır:
 * S3_TEST_ENDPOINT=http://localhost:5055 npx vitest run tests/integration/storage-s3.test.ts
 */
const endpoint = process.env.S3_TEST_ENDPOINT;

describe.skipIf(!endpoint)("S3 depolama sürücüsü", () => {
  let storage: typeof import("@/server/storage");
  let createUser: typeof import("../support/factory").createUser;

  beforeAll(async () => {
    Object.assign(process.env, { STORAGE_DRIVER: "s3", S3_ENDPOINT: endpoint, S3_BUCKET: "dugunos-test", S3_ACCESS_KEY_ID: "test", S3_SECRET_ACCESS_KEY: "test", S3_REGION: "us-east-1" });
    vi.resetModules();
    const { S3Client, CreateBucketCommand } = await import("@aws-sdk/client-s3");
    await new S3Client({ endpoint, region: "us-east-1", forcePathStyle: true, credentials: { accessKeyId: "test", secretAccessKey: "test" } })
      .send(new CreateBucketCommand({ Bucket: "dugunos-test" }))
      .catch(() => {});
    storage = await import("@/server/storage");
    ({ createUser } = await import("../support/factory"));
  });

  it("yükler, okur ve siler", async () => {
    const user = await createUser("couple");
    const png = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
    const asset = await storage.storeUpload(new File([png], "../../etc/passwd.png"), { purpose: "avatar", ownerUserId: user.id, accessLevel: "private", allow: ["image"] });
    expect(asset.storageKey).toMatch(/^private\/\d{4}\/\d{2}\/[0-9a-f-]{36}\.png$/);
    expect((await storage.readStored(asset.storageKey)).equals(png)).toBe(true);
    await storage.deleteStored(asset.storageKey);
    await expect(storage.readStored(asset.storageKey)).rejects.toThrow();
  });
});
