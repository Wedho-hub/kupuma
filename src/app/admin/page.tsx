import { getEnquiries } from "@/lib/enquiries";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const enquiries = await getEnquiries();
  return <AdminDashboard initialEnquiries={enquiries} />;
}
