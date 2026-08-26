import { SingletonEditor } from "@/components/admin/SingletonEditor";
import { contactInfoConfig } from "@/components/admin/entity-configs";

export default function ContactInfoAdminPage() {
  return <SingletonEditor config={contactInfoConfig} />;
}
