import bcrypt from "bcrypt";
import User from "../models/User.js";

export const adminEmail = () =>
  (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

// Creates the admin account, or resets its password, from ADMIN_EMAIL and
// ADMIN_PASSWORD. ADMIN_PASSWORD can be removed again after the first login.
export async function ensureAdmin() {
  const email = adminEmail();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) return;

  const hashed = await bcrypt.hash(password, 10);
  await User.findOneAndUpdate(
    { email },
    { email, password: hashed },
    { upsert: true }
  );
  console.log("✅ Admin account is ready");
}
