import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { experienceConfig } from "@/components/admin/entity-configs";

export default function ExperienceAdminPage() {
  return <AdminEntityManager config={experienceConfig} />;
}
