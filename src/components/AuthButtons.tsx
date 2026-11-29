"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthButtons({
  variant,
  onNavigate,
}: {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    onNavigate?.();
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  if (isPending) return <span className="h-5 w-16" />;

  const linkClass =
    variant === "desktop"
      ? "text-sm font-medium text-muted transition-colors hover:text-brand"
      : "rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-alt";

  if (!session) {
    return (
      <Link href="/login" onClick={onNavigate} className={linkClass}>
        Masuk
      </Link>
    );
  }

  return (
    <>
      <Link href="/dashboard" onClick={onNavigate} className={linkClass}>
        Dashboard
      </Link>
      <button onClick={handleSignOut} className={`${linkClass} text-left`}>
        Keluar
      </button>
    </>
  );
}