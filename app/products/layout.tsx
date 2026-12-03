import type { ReactNode } from "react";

export default function ProductsLayout({
  children,
}: {
  children: ReactNode;
}) {

    return (
        <>
        <h2>Product Page</h2>
        {children}
        </>
    )
}