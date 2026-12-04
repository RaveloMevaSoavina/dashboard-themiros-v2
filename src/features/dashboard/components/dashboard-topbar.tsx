import { UserPlus } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"

import { InviteCollaboratorDialog } from "@/features/team/components/invite-collaborator-dialog"
import { useWorkspaces } from "@/features/workspaces/model/workspace-provider"
import { Badge } from "@/shared/ui/base/badge"
import { Button } from "@/shared/ui/base/button"
import { SidebarTrigger } from "@/shared/ui/base/sidebar"

export function DashboardTopbar() {
  const { t } = useTranslation()
  const { activeWorkspace, isOrganizationAdmin } = useWorkspaces()
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 flex h-[62px] shrink-0 items-center justify-between gap-2 border-b border-border bg-background/90 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <SidebarTrigger className="-ml-1" />
        <span className="truncate text-[13px] font-semibold">
          {activeWorkspace?.name ?? t("workspaces.title")}
        </span>
        {/* US-1.1 : le cadre non valide doit se signaler partout. */}
        {activeWorkspace && activeWorkspace.frameworkStatus === "draft" ? (
          <Badge variant="warning">{t("workspaces.framework.draft")}</Badge>
        ) : null}
      </div>

      {/* Réservé à l'administrateur de l'organisation. */}
      {isOrganizationAdmin ? (
        <>
          <Button
            aria-label={t("team.invite.button")}
            className="shrink-0"
            onClick={() => setInviteOpen(true)}
            size="sm"
          >
            <UserPlus />
            <span className="hidden sm:inline">{t("team.invite.button")}</span>
          </Button>
          <InviteCollaboratorDialog
            onOpenChange={setInviteOpen}
            open={inviteOpen}
          />
        </>
      ) : null}
    </header>
  )
}
