import { createHash } from "crypto";
import { NextResponse } from "next/server";

type AdminRecord = {
  username: string;
  passwordHash: string;
};

const ADMIN_STORE_PATH = "src/app/api/admin/reset-password/route.ts (in-memory fallback store)";

let adminRecord: AdminRecord | null = null;

function hashPassword(password: string) {
  return createHash("sha256").update(password).digest("hex");
}

export async function POST() {
  const passwordHash = hashPassword("admin123");

  if (!adminRecord) {
    adminRecord = {
      username: "admin",
      passwordHash,
    };
  } else {
    adminRecord.passwordHash = passwordHash;
  }

  console.log(`[admin-reset] admin credentials stored at: ${ADMIN_STORE_PATH}`);
  console.log(`[admin-reset] admin username updated: ${adminRecord.username}`);
  console.log("[admin-reset] admin password reset to hashed value for admin123");

  return NextResponse.json({
    message: "Admin password reset successful",
  });
}
