import type { ReactNode } from "react";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
    return (
        <>
        <h2>Admin Panel</h2>
        {children}
        </>
    )
}