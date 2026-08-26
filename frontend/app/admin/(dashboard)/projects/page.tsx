import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { projectsConfig } from "@/components/admin/entity-configs";

export default function ProjectsAdminPage() {
  return <AdminEntityManager config={projectsConfig} />;
}
