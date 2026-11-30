import { useParams } from "react-router-dom";
import { AdminShell } from "../../shared/components/layout/AdminShell";
import { useCommunityCopy } from "../communities/useCommunityCopy";
import { ModPanel } from "./ModPanel";

export function ModPanelPage() {
  const { t } = useCommunityCopy();
  const { slug = "" } = useParams();
  const title = t("admin:modPanel.pageTitle");
  return (
    <AdminShell title={title}>
      <ModPanel slug={slug} title={title} />
    </AdminShell>
  );
}
