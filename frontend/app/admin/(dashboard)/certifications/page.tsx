import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { certificationsConfig } from "@/components/admin/entity-configs";

export default function CertificationsAdminPage() {
  return <AdminEntityManager config={certificationsConfig} />;
}
