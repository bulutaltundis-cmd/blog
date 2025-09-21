
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <Link href="/admin/add-article">
        <Button>Add New Article</Button>
      </Link>
    </div>
  );
}
