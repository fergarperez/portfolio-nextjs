import { notFound } from "next/navigation";

// Sin este catch-all, una URL inexistente mostraría el 404 genérico de Next
// en lugar de `app/[lang]/not-found.tsx`.
export default function CatchAllPage() {
  notFound();
}
