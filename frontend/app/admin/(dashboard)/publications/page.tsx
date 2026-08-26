import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { publicationsConfig } from "@/components/admin/entity-configs";

export default function PublicationsAdminPage() {
  return <AdminEntityManager config={publicationsConfig} />;
}
