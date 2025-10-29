"use client";
import { FormDataProvider } from "./Context/FormDataContext";

export default function PayoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FormDataProvider>{children}</FormDataProvider>;
}
