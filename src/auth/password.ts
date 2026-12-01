import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

const ALGORITHM = "scrypt";
const SALT_BYTES = 16;
const KEY_BYTES = 64;
const COST = 2 ** 15;
const BLOCK_SIZE = 8;
const PARALLELIZATION = 1;
const MAX_MEMORY_BYTES = 64 * 1024 * 1024;
const HASH_PART_COUNT = 6;

function deriveKey(password: string, salt: Buffer, options: ScryptOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, KEY_BYTES, { ...options, maxmem: MAX_MEMORY_BYTES }, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(SALT_BYTES);
  const options = { N: COST, r: BLOCK_SIZE, p: PARALLELIZATION };
  const key = await deriveKey(password, salt, options);

  return [ALGORITHM, COST, BLOCK_SIZE, PARALLELIZATION, salt.toString("base64"), key.toString("base64")].join("$");
}

export async function verifyPassword(password: string, storedHash: string) {
  const parts = storedHash.split("$");
  if (parts.length !== HASH_PART_COUNT || parts[0] !== ALGORITHM) return false;

  const [, cost, blockSize, parallelization, encodedSalt, encodedKey] = parts;
  const expectedKey = Buffer.from(encodedKey, "base64");
  const options = { N: Number(cost), r: Number(blockSize), p: Number(parallelization) };

  try {
    const key = await deriveKey(password, Buffer.from(encodedSalt, "base64"), options);
    return key.length === expectedKey.length && timingSafeEqual(key, expectedKey);
  } catch {
    return false;
  }
}
