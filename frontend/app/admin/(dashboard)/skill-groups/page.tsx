import { AdminEntityManager } from "@/components/admin/AdminEntityManager";
import { skillGroupsConfig } from "@/components/admin/entity-configs";

export default function SkillGroupsAdminPage() {
  return <AdminEntityManager config={skillGroupsConfig} />;
}
