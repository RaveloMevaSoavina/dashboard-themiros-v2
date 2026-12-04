import { createBrowserRouter, Navigate } from "react-router-dom"

import { RootLayout } from "@/app/root-layout"
import { AuditLogScreen } from "@/features/audit/screens/audit-log-screen"
import { AuthGuard } from "@/features/auth/screens/auth-guard"
import { ConfirmSignupScreen } from "@/features/auth/screens/confirm-signup-screen"
import { LoginScreen } from "@/features/auth/screens/login-screen"
import { ProfileScreen } from "@/features/auth/screens/profile-screen"
import { PublicOnlyRoute } from "@/features/auth/screens/public-only-route"
import { SignupScreen } from "@/features/auth/screens/signup-screen"
import { BILLING_PAGE_ENABLED } from "@/features/billing/model/visibility"
import { BillingScreen } from "@/features/billing/screens/billing-screen"
import { DocumentDetailScreen } from "@/features/corpus/screens/document-detail-screen"
import { DocumentsReviewScreen } from "@/features/corpus/screens/documents-review-screen"
import { ImportDocumentsScreen } from "@/features/corpus/screens/import-documents-screen"
import { navSections } from "@/features/dashboard/model/navigation"
import { DashboardLayout } from "@/features/dashboard/screens/dashboard-layout"
import { PlaceholderScreen } from "@/features/dashboard/screens/placeholder-screen"
import { ApproachFlowLayout } from "@/features/evaluation-frameworks/screens/approach-flow-layout"
import { ApproachGenerationScreen } from "@/features/evaluation-frameworks/screens/approach-generation-screen"
import { ApproachPillarsScreen } from "@/features/evaluation-frameworks/screens/approach-pillars-screen"
import { RecommendedApproachScreen } from "@/features/evaluation-frameworks/screens/recommended-approach-screen"
import { ActionPlanScreen } from "@/features/evaluations/screens/action-plan-screen"
import { AlertsScreen } from "@/features/evaluations/screens/alerts-screen"
import { AnalysisOverviewScreen } from "@/features/evaluations/screens/analysis-overview-screen"
import { FrameworkBriefScreen } from "@/features/evaluations/screens/framework-brief-screen"
import { FrameworkCriteriaScreen } from "@/features/evaluations/screens/framework-criteria-screen"
import { FrameworkPillarsScreen } from "@/features/evaluations/screens/framework-pillars-screen"
import { LayerAScreen } from "@/features/evaluations/screens/layer-a-screen"
import { LayerBScreen } from "@/features/evaluations/screens/layer-b-screen"
import { PillarDetailScreen } from "@/features/evaluations/screens/pillar-detail-screen"
import { SynthesisScreen } from "@/features/evaluations/screens/synthesis-screen"
import { ExportsScreen } from "@/features/exports/screens/exports-screen"
import { AcceptInvitationScreen } from "@/features/team/screens/accept-invitation-screen"
import { TeamScreen } from "@/features/team/screens/team-screen"
import { AI_USAGE_PAGE_ENABLED } from "@/features/usage/model/visibility"
import { AiUsageScreen } from "@/features/usage/screens/ai-usage-screen"
import { CreateWorkspaceScreen } from "@/features/workspaces/screens/create-workspace-screen"
import { WelcomeScreen } from "@/features/workspaces/screens/welcome-screen"
import { WorkspaceAccessLayout } from "@/features/workspaces/screens/workspace-access-layout"
import { WorkspaceProviderLayout } from "@/features/workspaces/screens/workspace-provider-layout"
import {
  FirstWorkspaceRedirect,
  LegacyFrameworkRedirect,
  WorkspaceRedirect,
} from "@/features/workspaces/screens/workspace-redirect"
import { WorkspaceSettingsScreen } from "@/features/workspaces/screens/workspace-settings-screen"

/**
 * Les routes d'espace derivent du meme modele que la barre laterale : une
 * entree de navigation ne peut donc pas pointer vers une route absente.
 */
const workspaceRoutes = navSections.flatMap((section) =>
  section.items.map((item) => ({
    path: item.segment,
    children: [
      {
        index: true,
        element:
          item.segment === "corpus" ? (
            <Navigate replace to="documents" />
          ) : item.segment === "analysis" ? (
            <AnalysisOverviewScreen />
          ) : item.segment === "plan" ? (
            <SynthesisScreen />
          ) : item.segment === "audit" ? (
            <AuditLogScreen />
          ) : item.segment === "exports" ? (
            <ExportsScreen />
          ) : item.segment === "settings" ? (
            <WorkspaceSettingsScreen />
          ) : (
            <PlaceholderScreen labelKey={item.labelKey} />
          ),
      },
      ...(item.children ?? []).map((child) => ({
        path: child.segment,
        element:
          item.segment === "corpus" && child.segment === "documents" ? (
            <DocumentsReviewScreen />
          ) : item.segment === "analysis" && child.segment === "overview" ? (
            <AnalysisOverviewScreen />
          ) : item.segment === "analysis" && child.segment === "pillars" ? (
            <LayerAScreen />
          ) : item.segment === "analysis" && child.segment === "criteria" ? (
            <LayerBScreen />
          ) : item.segment === "analysis" && child.segment === "alerts" ? (
            <AlertsScreen />
          ) : item.segment === "plan" && child.segment === "synthesis" ? (
            <SynthesisScreen />
          ) : item.segment === "plan" && child.segment === "actions" ? (
            <ActionPlanScreen />
          ) : item.segment === "settings" && child.segment === "general" ? (
            <WorkspaceSettingsScreen />
          ) : item.segment === "settings" && child.segment === "brief" ? (
            <FrameworkBriefScreen />
          ) : item.segment === "settings" && child.segment === "pillars" ? (
            <FrameworkPillarsScreen />
          ) : item.segment === "settings" && child.segment === "criteria" ? (
            <FrameworkCriteriaScreen />
          ) : (
            <PlaceholderScreen labelKey={child.labelKey} />
          ),
      })),
      ...(item.segment === "corpus"
        ? [
            /* Ecran 8 : hors menu, ouvert depuis la revue documentaire. */
            {
              path: "import",
              element: <ImportDocumentsScreen />,
            },
            {
              path: "documents/:documentId",
              element: <DocumentDetailScreen />,
            },
          ]
        : []),
      ...(item.segment === "analysis"
        ? [
            {
              path: "pillars/:pillarId",
              element: <PillarDetailScreen />,
            },
          ]
        : []),
    ],
  }))
)

export const appRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Navigate replace to="/workspaces" />,
      },
      /* Lien de l'e-mail d'inscription : ni garde ni redirection, il doit
         s'ouvrir avec ou sans session. */
      {
        path: "/auth/confirm",
        element: <ConfirmSignupScreen />,
      },
      {
        // Publique, connecte ou non : l'invite peut deja avoir un compte.
        path: "/invitation",
        element: <AcceptInvitationScreen />,
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          {
            path: "/login",
            element: <LoginScreen />,
          },
          {
            path: "/signup",
            element: <SignupScreen />,
          },
        ],
      },
      {
        element: <AuthGuard />,
        children: [
          {
            element: <WorkspaceProviderLayout />,
            children: [
              {
                element: <WorkspaceAccessLayout />,
                children: [
                  {
                    path: "/welcome",
                    element: <WelcomeScreen />,
                  },
                  {
                    path: "/workspaces/new",
                    element: <CreateWorkspaceScreen />,
                  },
                  {
                    path: "/workspaces",
                    element: <FirstWorkspaceRedirect />,
                  },
                  {
                    element: <ApproachFlowLayout />,
                    children: [
                      {
                        path: "/workspaces/:workspaceId/approach",
                        element: <RecommendedApproachScreen />,
                      },
                      {
                        path: "/workspaces/:workspaceId/approach/generation",
                        element: <ApproachGenerationScreen />,
                      },
                      {
                        path: "/workspaces/:workspaceId/approach/pillars",
                        element: <ApproachPillarsScreen />,
                      },
                    ],
                  },
                  {
                    element: <DashboardLayout />,
                    children: [
                      {
                        path: "/profile",
                        element: <ProfileScreen />,
                      },
                      /* Equipe de l'organisation (menu du compte). */
                      { path: "/team", element: <TeamScreen /> },
                      /* Facturation de l'organisation (menu du compte). */
                      ...(BILLING_PAGE_ENABLED
                        ? [{ path: "/billing", element: <BillingScreen /> }]
                        : []),
                      {
                        path: "/workspaces/:workspaceId",
                        children: [
                          { index: true, element: <WorkspaceRedirect /> },
                          ...workspaceRoutes,
                          /* Hors menu lateral : ouvert depuis le menu du compte. */
                          ...(AI_USAGE_PAGE_ENABLED
                            ? [{ path: "usage", element: <AiUsageScreen /> }]
                            : []),
                          /* Anciennes URL du cadre, deplace sous Parametres. */
                          {
                            path: "framework/:section?",
                            element: <LegacyFrameworkRedirect />,
                          },
                        ],
                      },
                      {
                        path: "/dashboard",
                        element: <Navigate replace to="/workspaces" />,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: "*",
        element: <Navigate replace to="/login" />,
      },
    ],
  },
])
