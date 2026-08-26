import { SingletonEditor } from "@/components/admin/SingletonEditor";
import { heroAboutConfig } from "@/components/admin/entity-configs";

export default function HeroAboutAdminPage() {
  return <SingletonEditor config={heroAboutConfig} />;
}
