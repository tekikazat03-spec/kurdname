import { auth } from "@/lib/firebase";
import { ADMIN_UID } from "@/lib/admin";

// UX and race protection only. Firebase Security Rules remain authoritative.
export async function requireAdminSession() {
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user || user.uid !== ADMIN_UID) {
    throw new Error("Yönetici oturumu bulunamadı. Lütfen yeniden giriş yap.");
  }
  await user.getIdToken();
  if (auth.currentUser !== user) {
    throw new Error("Yönetici oturumu değişti. Lütfen yeniden giriş yap.");
  }
  return user;
}
