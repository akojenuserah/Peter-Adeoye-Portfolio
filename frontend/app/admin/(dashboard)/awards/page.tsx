import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { awardsConfig } from "@/components/admin/entity-configs";

export default function AwardsAdminPage() {
  return <AdminEntityManager config={awardsConfig} />;
}
