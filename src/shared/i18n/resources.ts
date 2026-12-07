export const fallbackLanguage = "fr"
export const defaultNamespace = "translation"
export const languageStorageKey = "themiros-language"
/** Parametre d'URL qui impose la langue, ex. /login?lang=en */
export const languageQueryParam = "lang"
export const supportedLanguages = ["fr", "en"] as const

export type SupportedLanguage = (typeof supportedLanguages)[number]

export const resources = {
  fr: {
    translation: {
      brand: { name: "Themiros" },
      company: { name: "EvoranQ" },
      auth: {
        login: {
          description: "Connectez-vous pour accéder à votre tableau de bord.",
          emailLabel: "Adresse e-mail",
          emailPlaceholder: "vous@exemple.com",
          passwordLabel: "Mot de passe",
          passwordPlaceholder: "Votre mot de passe",
          showPassword: "Afficher le mot de passe",
          hidePassword: "Masquer le mot de passe",
          submit: "Se connecter",
          forgotPassword: "Mot de passe oublié ?",
          success: "Connexion réussie.",
          failure: "Impossible de se connecter. Vérifiez vos identifiants.",
          noAccount: "Pas encore de compte ?",
          createAccount: "Créer une organisation",
        },
        signup: {
          title: "Créer votre organisation",
          description:
            "Ouvrez l'espace de votre organisation et son compte administrateur.",
          organizationSection: "Organisation",
          organizationNameLabel: "Nom de l'organisation",
          organizationTypeLabel: "Type",
          countryLabel: "Pays",
          optional: "facultatif",
          selectPlaceholder: "Sélectionner",
          organizationTypes: {
            government: "Gouvernement",
            donor: "Bailleur",
            ngo: "ONG",
            agency: "Agence",
            regional: "Organisation régionale",
          },
          adminSection: "Administrateur",
          adminHint:
            "Ce compte administre l'organisation : il crée les espaces et invite les membres.",
          fullNameLabel: "Nom complet",
          passwordConfirmationLabel: "Confirmer le mot de passe",
          passwordHint: "Au moins {{count}} caractères.",
          terms:
            "J'accepte les conditions d'utilisation et la politique de confidentialité.",
          submit: "Créer l'organisation",
          hasAccount: "Déjà un compte ?",
          success: "Organisation créée.",
          failure: "Impossible de créer l'organisation. Réessayez.",
          errors: {
            organizationName: "Indiquez le nom de l'organisation.",
            fullName: "Indiquez votre nom complet.",
            passwordLength:
              "Le mot de passe doit contenir au moins {{count}} caractères.",
            passwordMismatch: "Les mots de passe ne correspondent pas.",
            terms: "Acceptez les conditions d'utilisation pour continuer.",
            alreadyRegistered:
              "Un compte existe déjà avec cette adresse. Connectez-vous.",
            disposableEmail:
              "Les adresses e-mail jetables ne sont pas acceptées. Utilisez votre adresse professionnelle.",
            weakPassword:
              "Ce mot de passe est trop faible. Choisissez-en un plus long ou plus varié.",
            invalid: "Certains champs sont invalides. Vérifiez le formulaire.",
            tooManyAttempts:
              "Trop de tentatives. Patientez quelques minutes avant de réessayer.",
            unavailable:
              "L'inscription est momentanément indisponible. Réessayez plus tard.",
          },
          confirm: {
            loading: "Confirmation de votre adresse…",
            success: "Adresse confirmée. Bienvenue sur Themiros.",
            invalidTitle: "Lien invalide ou expiré",
            invalidDescription:
              "Ce lien de confirmation n'est plus valable. Recommencez l'inscription avec la même adresse pour en recevoir un nouveau.",
            backToSignup: "Revenir à l'inscription",
          },
          confirmation: {
            title: "Vérifiez votre boîte mail",
            description:
              "Si cette adresse peut être utilisée, un e-mail vient d'être envoyé à {{email}}. Ouvrez le lien qu'il contient pour activer votre compte administrateur.",
            backToLogin: "Retour à la connexion",
          },
        },
        logout: "Se déconnecter",
      },
      account: {
        fallbackName: "Mon compte",
        profile: "Profil",
        aiUsage: "Consommation IA",
        billing: "Facturation",
        team: "Équipe",
        email: "Adresse e-mail",
        profilePage: {
          memberSince: "Membre depuis le {{date}}",
          notProvided: "Non renseigné",
          save: "Enregistrer",
          roles: { superadmin: "Superadmin", admin: "Administrateur" },
          identity: {
            title: "Identité",
            fullName: "Nom complet",
            role: "Rôle",
            saved: "Nom mis à jour.",
            saveFailed: "Le nom n'a pas pu être enregistré. Réessayez.",
          },
          organization: {
            title: "Organisation",
            description:
              "Pour modifier ces informations, contactez l'équipe Themiros.",
            adminDescription:
              "En tant qu'administrateur, vous pouvez renommer l'organisation. Pour modifier le type ou le pays, contactez l'équipe Themiros.",
            saved: "Nom de l'organisation mis à jour.",
            saveFailed:
              "Le nom de l'organisation n'a pas pu être enregistré. Réessayez.",
            name: "Nom",
            type: "Type",
            country: "Pays",
            none: "Ce compte n'est rattaché à aucune organisation.",
          },
          security: {
            title: "Mot de passe",
            description:
              "Choisissez un nouveau mot de passe pour vous connecter à Themiros.",
            newPassword: "Nouveau mot de passe",
            confirmPassword: "Confirmation",
            submit: "Changer le mot de passe",
            saved: "Mot de passe modifié.",
            errors: {
              length:
                "Le mot de passe doit contenir au moins {{count}} caractères.",
              mismatch: "Les deux mots de passe ne correspondent pas.",
              samePassword:
                "Le nouveau mot de passe doit être différent de l'actuel.",
              weak: "Ce mot de passe est trop faible. Choisissez-en un plus long ou plus varié.",
              reauthentication:
                "Pour des raisons de sécurité, déconnectez-vous puis reconnectez-vous avant de changer le mot de passe.",
              failed: "Le mot de passe n'a pas pu être modifié. Réessayez.",
            },
          },
        },
        theme: {
          label: "Thème",
          dark: "Sombre",
          light: "Clair",
        },
        language: { label: "Langue" },
      },
      nav: {
        open: "Ouvrir la navigation",
        close: "Fermer la navigation",
        sections: {
          corpus: "Corpus",
          evaluation: "Évaluation",
          governance: "Gouvernance",
        },
        items: {
          workspaces: "Espaces de travail",
          corpus: "Corpus",
          documents: "Revue documentaire",
          framework: "Cadre d'évaluation",
          approach: "Approche d'évaluation",
          recommendedApproach: "Approche recommandée",
          pillarGeneration: "Génération des piliers",
          brief: "Brief du cadre",
          pillars: "Piliers",
          criteria: "Critères et questions",
          analysis: "Analyse",
          overview: "Comparatif général",
          layerA: "Piliers",
          layerB: "Critères",
          layerC: "Alertes",
          plan: "Restitution",
          synthesis: "Synthèse",
          actions: "Plan d'action",
          audit: "Journal d'audit",
          exports: "Exports",
          settings: "Cadre d'évaluation",
          fingerprint: "Empreinte sémantique",
        },
      },
      personas: {
        label: "Rôle de lecture",
        decideur: {
          name: "Décideur",
          description: "Analyse, plan d'action et exports uniquement.",
        },
        pmu: {
          name: "Chef de projet / PMU",
          description: "Pilotage complet de l'espace et du corpus.",
        },
        analyste: {
          name: "Analyste",
          description: "Tout le détail : critères, variables, journal.",
        },
      },
      workspaces: {
        eyebrow: "Tableau de bord",
        title: "Espaces de travail",
        create: "Créer un espace",
        objectType: {
          policy: "Politique publique",
          program: "Programme",
          project: "Projet",
        },
        framework: {
          draft: "Cadre non validé",
          validated: "Cadre validé",
          locked: "Cadre verrouillé",
        },
        card: {
          documents_one: "{{count}} document",
          documents_other: "{{count}} documents",
          noRun: "Aucune analyse",
          noOrganization: "Organisation non renseignée",
        },
        switcher: {
          label: "Vos espaces",
          none: "Aucun espace ouvert",
          selectPrompt: "Choisir un espace",
          manage: "Gérer les espaces",
        },
        empty: {
          title: "Aucun espace de travail",
          description: "Créez un espace pour lancer votre première évaluation.",
          action: "Créer votre premier espace",
        },
        welcome: {
          eyebrow: "Premiers pas",
          title: "Bienvenue sur {{brand}}",
          description:
            "Créez votre premier espace de travail pour commencer à analyser vos programmes, projets et politiques publiques.",
          action: "Créer mon espace de travail",
          hint: "3 étapes · modifiable à tout moment dans les paramètres",
          steps: {
            1: "Nommez l'évaluation, rattachée à votre organisation.",
            2: "Pays, financeurs, thématiques et langues attendues.",
            3: "Stade du programme, années et versions à évaluer.",
          },
        },
        access: {
          loadingEyebrow: "Espaces de travail",
          loadingTitle: "Vérification de vos espaces...",
          loadingDescription:
            "Nous préparons l'environnement associé à votre compte.",
        },
        entitlement: {
          SUBSCRIPTION_REQUIRED: {
            title: "Un abonnement est nécessaire",
            description:
              "Chaque espace correspond à une évaluation de votre abonnement. Choisissez une offre pour créer votre premier espace.",
            action: "Choisir une offre",
          },
          SUBSCRIPTION_PAST_DUE: {
            title: "Paiement en attente",
            description:
              "Le dernier paiement de votre abonnement n'a pas abouti. Mettez à jour votre moyen de paiement pour créer de nouveaux espaces ; vos espaces existants restent accessibles.",
            action: "Gérer la facturation",
          },
          EVALUATION_QUOTA_REACHED: {
            title: "Quota d'évaluations atteint",
            description:
              "Votre abonnement inclut {{included}} évaluation(s) sur la période, toutes utilisées ({{used}}/{{included}}). Passez à une offre supérieure pour en créer davantage.",
            action: "Voir les offres",
          },
          contactAdmin:
            "Contactez l'administrateur de votre organisation pour activer ou étendre l'abonnement.",
          contactSales:
            "Contactez l'équipe Themiros pour activer ou étendre votre abonnement.",
        },
        creation: {
          eyebrow: "Nouvel espace",
          onboardingEyebrow: "Bienvenue sur Themiros",
          title: "Créer un espace de travail",
          onboardingTitle: "Configurez votre premier espace",
          description:
            "Renseignez les informations principales de l'évaluation. Vous pourrez les modifier plus tard dans les paramètres.",
          progressLabel: "Progression de la création de l'espace",
          steps: {
            1: {
              label: "Identité",
              title: "Identifiez l'espace",
              description:
                "Donnez un nom clair à l'évaluation. L'organisation est automatiquement celle liée à votre compte.",
              whyTitle: "Pourquoi cette étape ?",
              why: "L'identité de l'espace permet à votre équipe de retrouver rapidement l'évaluation, sans dupliquer les informations déjà portées par votre compte.",
              points: {
                1: "L'organisation est récupérée automatiquement depuis votre compte.",
                2: "Le nom sera visible dans la navigation, les exports et le journal.",
                3: "Le type Programme reste verrouillé pendant le MVP.",
              },
            },
            2: {
              label: "Périmètre",
              title: "Déclarez le périmètre",
              description:
                "Ces informations servent à contrôler automatiquement la pertinence des documents chargés.",
              whyTitle: "Comment ces données seront-elles utilisées ?",
              why: "Elles constituent l'empreinte sémantique de l'évaluation. Chaque document importé sera comparé à ce périmètre avant d'intégrer le corpus.",
              points: {
                1: "Le pays aide à détecter les documents hors périmètre géographique.",
                2: "Le financeur principal oriente le cadre méthodologique recommandé.",
                3: "Les thématiques et langues améliorent le contrôle de pertinence.",
              },
            },
            3: {
              label: "Cycle et phase",
              title: "Précisez le calendrier",
              description:
                "Le stade et les années permettent d'adapter l'approche d'évaluation. La phase situe la tranche du programme évaluée.",
              whyTitle: "Quel impact sur l'évaluation ?",
              why: "Le cycle du programme détermine les questions pertinentes et évite d'évaluer un programme en conception comme un programme déjà clôturé.",
              points: {
                1: "Le stade et les années alimentent l'approche recommandée.",
                2: "La phase précise quelle tranche du programme est évaluée (I à IV).",
                3: "Une seule phase est retenue par espace de travail.",
              },
            },
          },
          nameLabel: "Nom de l'espace",
          namePlaceholder: "Ex. Programme Santé 2026",
          nameHelp:
            "Choisissez un nom facile à identifier par les membres de votre équipe.",
          organizationLabel: "Organisation",
          organizationPlaceholder: "Ex. Ministère de la Santé",
          organizationHelp:
            "L'espace sera rattaché à l'organisation de votre compte.",
          organizationAutomatic:
            "Cette organisation provient de votre compte et sera appliquée automatiquement.",
          organizationMissing: "Aucune organisation rattachée",
          objectTypeLabel: "Type d'objet évalué",
          objectTypeHelp:
            "Choisissez le module adapté à l'objet que vous souhaitez évaluer.",
          modules: {
            program: {
              name: "Programme",
              description: "Évaluer un programme et ses différentes versions.",
            },
            project: {
              name: "Projet",
              description: "Évaluer un projet délimité dans le temps.",
            },
            policy: {
              name: "Politique",
              description: "Évaluer une politique publique ou une stratégie.",
            },
          },
          comingSoon: "À venir",
          countryLabel: "Pays cible",
          countryPlaceholder: "Sélectionnez un pays",
          financiersLabel: "Financeurs",
          financiersHelp:
            "Choisissez le financeur principal qui déterminera le référentiel, puis ajoutez les cofinanceurs éventuels.",
          financierSelectLabel: "Sélectionner un financeur",
          financierPlaceholder: "Sélectionnez un financeur",
          financierOptions: {
            GCF: "Fonds vert pour le climat (GCF)",
            AFD: "Agence française de développement (AFD)",
            WB: "Banque mondiale",
            FIDA: "FIDA",
            PNUD: "PNUD",
            UE: "Union européenne",
            FEM: "Fonds pour l'environnement mondial (FEM)",
            AF: "Fonds d'adaptation",
            OTHER: "Autre financeur",
          },
          otherFinancierLabel: "Nom de l'autre financeur",
          otherFinancierPlaceholder: "Saisissez le nom du financeur",
          mainFinancier: "Financeur principal",
          coFinancier: "Cofinanceur",
          principal: "Définir comme financeur principal",
          addFinancier: "Ajouter un financeur",
          addCoFinancier: "Ajouter un cofinanceur",
          remove: "Supprimer",
          themesLabel: "Thématiques principales",
          customThemeLabel: "Autre thématique principale",
          customThemePlaceholder: "Ex. Santé, éducation, gouvernance",
          addTheme: "Ajouter",
          removeTheme: "Retirer la thématique {{theme}}",
          themeAlreadyAdded: "Cette thématique a déjà été ajoutée.",
          themes: {
            agriculture: "Agriculture",
            water: "Eau",
            nature: "Solutions fondées sur la nature",
            gender: "Genre",
            energy: "Énergie",
          },
          languagesLabel: "Langues attendues",
          languages: {
            fr: "Français",
            en: "Anglais",
            pt: "Portugais",
            es: "Espagnol",
          },
          stageLabel: "Stade du cycle",
          stages: {
            design: "Conception",
            pre_launch: "Avant lancement",
            implementation: "Mise en œuvre",
            mid_term: "Mi-parcours",
            closing: "Clôture",
            post_closure: "Après clôture",
            cross_cutting: "Transversal",
          },
          stageDescriptions: {
            design:
              "Évaluation ex-ante, étude de faisabilité (appraisal), étude d'impact ou analyse d'impact de la réglementation (AIR).",
            pre_launch:
              "Évaluation de l'évaluabilité ou étude de référence (baseline).",
            implementation:
              "Suivi, évaluation formative ou de processus, ou évaluation en temps réel.",
            mid_term: "Revue ou évaluation à mi-parcours.",
            closing:
              "Évaluation finale ou rapport d'achèvement, par exemple l'ICR de la Banque mondiale.",
            post_closure:
              "Évaluation ex-post, évaluation d'impact ou évaluation de la durabilité.",
            cross_cutting:
              "Évaluation transversale couvrant plusieurs stades du cycle.",
          },
          startYearLabel: "Année de début",
          endYearLabel: "Année de fin",
          versionsLabel: "Phase du programme",
          versionsHelp:
            "Sélectionnez la phase du programme concernée par l'évaluation.",
          phaseOption: "Phase {{phase}}",
          previous: "Précédent",
          next: "Continuer",
          validation: {
            identity: "Renseignez le nom de l'espace.",
            organizationMissing:
              "Votre compte doit être rattaché à une organisation avant de créer un espace.",
            fingerprint:
              "Renseignez le pays, les financeurs, une thématique et une langue au minimum.",
            timeline: "Vérifiez le stade et les années du programme.",
          },
          summary: {
            eyebrow: "Récapitulatif",
            mainFinancier: "Financeur principal",
            principal: "principal",
            period: "Période",
          },
          generation: {
            eyebrow: "Finalisation",
            title: "Votre espace est prêt à être créé",
            description:
              "Vérifiez le récapitulatif, puis créez votre espace. Vous pourrez ensuite choisir l'approche d'évaluation adaptée à votre programme.",
            completeTitle: "Votre espace est prêt",
            completeDescription:
              "L'espace a été créé. Vous pouvez maintenant poursuivre la configuration de l'évaluation.",
            launch: "Créer l'espace",
            running: "Création en cours...",
            retry: "Réessayer",
            edit: "Modifier les informations",
            openWorkspace: "Ouvrir l'espace",
            error:
              "La création de l'espace n'a pas abouti. Vous pouvez réessayer sans perdre les informations saisies.",
            steps: {
              identity: {
                title: "Informations de l'espace",
                description:
                  "Le nom et l'organisation de rattachement sont définis.",
              },
              scope: {
                title: "Périmètre de l'évaluation",
                description:
                  "Le pays, les financeurs, les thématiques et les langues sont renseignés.",
              },
              timeline: {
                title: "Cycle et phase",
                description:
                  "Le stade, la période et les phases du programme sont précisés.",
              },
              workspace: {
                title: "Création de l'espace",
                description:
                  "Les informations sont enregistrées avant le choix de l'approche d'évaluation.",
              },
            },
          },
          optional: "(facultatif)",
          submit: "Créer l'espace",
          submitting: "Création...",
          cancel: "Annuler",
          back: "Retour aux espaces",
          success: "Espace de travail créé.",
          error:
            "Impossible de créer l'espace. Vérifiez les informations et réessayez.",
        },
        settings: {
          eyebrow: "Paramètres du workspace",
          title: "Informations générales",
          description:
            "Modifiez l'identité, le périmètre et le cycle de cet espace de travail.",
          identityTitle: "Identité",
          identityDescription:
            "Le nom apparaît dans la navigation, les exports et le journal.",
          scopeTitle: "Périmètre",
          scopeDescription:
            "Ces informations composent l'empreinte sémantique de l'évaluation.",
          cycleTitle: "Cycle du programme",
          cycleDescription:
            "Le calendrier permet d'adapter l'approche d'évaluation.",
          adminOnly:
            "Seuls les administrateurs peuvent modifier ou supprimer ce workspace.",
          save: "Enregistrer les modifications",
          saving: "Enregistrement...",
          saveSuccess: "Les informations du workspace ont été mises à jour.",
          saveError: "Impossible d'enregistrer les modifications.",
          loadError: "Impossible de charger les informations du workspace.",
          validation:
            "Renseignez tous les champs requis et vérifiez les années.",
          dangerTitle: "Zone de danger",
          dangerDescription:
            "La suppression est définitive et efface toutes les données associées à ce workspace.",
          deleteConfirmation:
            "Saisissez « {{name}} » pour confirmer la suppression.",
          deleteAction: "Supprimer le workspace",
          cancelDelete: "Annuler",
          deleteSuccess: "Le workspace a été supprimé.",
          deleteError: "Impossible de supprimer le workspace.",
        },
        error: {
          title: "Vos espaces sont indisponibles",
          description:
            "Le chargement de vos espaces a échoué. Réessayez dans un instant.",
          retry: "Réessayer",
        },
      },
      approach: {
        flow: {
          exit: "Quitter la configuration",
          progress: "Progression de la configuration du cadre",
          steps: {
            approach: "Approche",
            generation: "Génération",
            pillars: "Validation des piliers",
          },
        },
        eyebrow: "Moteur d'évaluation",
        title: "Approche recommandée",
        description:
          "Vérifiez la méthode d'évaluation proposée pour {{workspace}}. Elle est calculée à partir des informations de l'espace et de vos réponses, sans recours à l'IA générative.",
        loading: "Calcul de l'approche recommandée...",
        error: "L'approche ne peut pas être calculée",
        retry: "Réessayer",
        recomputed: "Calcul transparent, sans IA",
        deterministic: "Règle déterministe",
        recommendationsStep: "Étape 1",
        recommendationsTitle: "Vérifiez l'approche proposée",
        recommendationsDescription:
          "Ces six recommandations définissent la manière dont l'évaluation sera conduite. Sélectionnez une carte pour comprendre son calcul.",
        recommended: "Recommandé",
        recalculated: "Recalculé",
        seeWhy: "Voir pourquoi",
        recommendationRationale: "Justification de la recommandation",
        ruleApplied: "Règle appliquée : {{rule}}",
        ruleExplanation: "Règle métier",
        ruleDescriptions: {
          framework:
            "Le financeur principal sélectionne le référentiel actif le plus récent qui lui correspond. Si aucun référentiel n'est reconnu, le référentiel Themiros est utilisé.",
          cycle:
            "Le stade déclaré détermine d'abord le cycle d'évaluation. Pour une évaluation transversale, la progression entre les années de début et de fin départage en cours, mi-parcours et finale.",
          instrument:
            "Le type d'objet, l'échelle géographique, le nombre d'acteurs et le nombre de thématiques déterminent le module et le sous-type d'instrument.",
          complexity:
            "Le score additionne cinq facteurs : échelle, acteurs, thématiques, type d'objet et budget. De 0 à 3 l'approche est simple, de 4 à 6 compliquée, et de 7 à 10 complexe.",
          nature:
            "La relation de l'utilisateur à l'objet, son rôle de lecture et le nombre de financeurs déterminent si l'évaluation est une auto-évaluation, interne, externe indépendante ou conjointe.",
          method:
            "Le moteur exécute toujours le socle : analyse de contribution, traçage de processus et contrôle de cohérence. La classe de complexité, le cycle, la finalité, la disponibilité d'une situation de référence, d'un groupe de comparaison et de données de suivi, l'échelle et le budget ajoutent des méthodes exécutées ou recommandées hors moteur.",
        },
        inputsUsed: "Éléments pris en compte",
        overridden: "Valeur ajustée manuellement par rapport au calcul",
        justificationUnavailable:
          "Le détail du calcul n'a pas été enregistré pour cette version de l'approche.",
        contextFilter: "Questions de cadrage",
        questionnaireStep: "Étape 2",
        questionnaireTitle: "Questions de cadrage",
        questionnaireDescription:
          "Précisez les conditions de l'évaluation pour affiner l'approche recommandée. Les réponses sont préremplies et chaque modification recalcule immédiatement les recommandations.",
        liveUpdate: "Recalcul automatique",
        viewRecommendations: "Voir les recommandations",
        proposed: "Proposé",
        adjusted: "Modifié",
        fields: {
          scale: "Échelle géographique",
          actors: "Nombre d'acteurs",
          budget: "Budget",
          baseline: "Situation de référence",
          comparisonGroup: "Groupe de comparaison",
          monitoringData: "Données de suivi",
          relation: "Relation à l'objet",
          purpose: "Finalité principale",
        },
        options: {
          local: "Locale",
          national: "Nationale",
          multi_country: "Multi-pays",
          one: "Un acteur",
          two_to_three: "Deux à trois",
          four_plus: "Quatre ou plus",
          under_5m: "Moins de 5 M",
          between_5m_50m: "De 5 à 50 M",
          over_50m: "Plus de 50 M",
          unknown: "Non renseigné",
          yes: "Oui",
          no: "Non",
          partial: "Partielles",
          pilot: "Pilotage",
          finance: "Financement",
          mandated_evaluator: "Évaluateur mandaté",
          partner: "Partenaire",
          accountability: "Redevabilité",
          learning_steering: "Apprentissage et pilotage",
          funding_decision: "Décision de financement",
        },
        instruments: {
          programme_multi_acteurs: "Programme multi-acteurs",
          programme_regional_multi_pays: "Programme régional multi-pays",
          programme_national_multisectoriel:
            "Programme national multisectoriel",
          programme_national_sectoriel: "Programme national sectoriel",
          projet_operationnel: "Projet opérationnel",
          strategie_plan: "Stratégie ou plan",
        },
        methods: {
          contribution_analysis: "Analyse de contribution",
          process_tracing: "Traçage de processus",
          coherence_check: "Contrôle de cohérence",
          realist_evaluation: "Évaluation réaliste",
          outcome_harvesting: "Récolte des effets",
          most_significant_change:
            "Changement le plus significatif (si témoignages au corpus)",
          difference_in_differences: "Doubles différences",
          propensity_score_matching: "Appariement sur score de propension",
          regression_discontinuity: "Régression sur discontinuité",
          synthetic_control: "Contrôle synthétique",
          instrumental_variables: "Variables instrumentales",
          interrupted_time_series: "Séries temporelles interrompues",
          randomized_controlled_trial: "Essai contrôlé randomisé",
          quasi_experimental_by_component:
            "Approche quasi expérimentale par composante",
          intervention_logic_analysis: "Analyse de la logique d'intervention",
          evaluability_assessment: "Évaluation de l'évaluabilité",
          forecast_economic_analysis: "Analyse économique prévisionnelle",
          before_after_indicator_comparison:
            "Comparaison des indicateurs avant-après",
          process_evaluation: "Évaluation de processus",
          sustainability_assessment: "Évaluation de la durabilité",
          cost_effectiveness_reading: "Lecture d'une analyse coût-efficacité",
        },
        rationales: {
          framework:
            "Cadre retenu à partir du financeur principal : {{financier}}.",
          cycle: "Stade {{stage}} et période {{startYear}}–{{endYear}}.",
          instrument:
            "Échelle {{scale}}, {{actors}} et {{count}} thématique(s).",
          complexity:
            "Score de {{score}}/10 selon l'échelle, les acteurs, les thématiques, le type d'objet et le budget.",
          nature: "Déduite de votre relation au programme : {{relation}}.",
          method:
            "Méthodes adaptées à une évaluation {{complexity}} au cycle {{cycle}}.",
        },
        inputLabels: {
          financierCode: "Financeur principal",
          stage: "Stade déclaré",
          startYear: "Année de début",
          endYear: "Année de fin",
          currentYear: "Année courante",
          progression: "Progression",
          objectType: "Type d'objet",
          scale: "Échelle",
          actors: "Acteurs",
          themeCount: "Nombre de thématiques",
          themes: "Thématiques",
          budget: "Budget",
          relation: "Relation à l'objet",
          persona: "Rôle de lecture",
          financierCount: "Nombre de financeurs",
          complexity: "Complexité",
          cycle: "Cycle",
          baseline: "Situation de référence",
          comparisonGroup: "Groupe de comparaison",
          monitoringData: "Données de suivi",
          purpose: "Finalité",
        },
        points_one: "{{count}} point",
        points_other: "{{count}} points",
        cards: {
          framework: "Référentiel",
          cycle: "Cycle",
          instrument: "Instrument",
          complexity: "Complexité",
          nature: "Nature",
          method: "Méthodes recommandées",
        },
        cycles: {
          ex_ante: "Ex ante",
          en_cours: "En cours",
          mi_parcours: "À mi-parcours",
          finale: "Finale",
          ex_post: "Ex post",
        },
        complexity: {
          simple: "Simple",
          complique: "Compliquée",
          complexe: "Complexe",
        },
        nature: {
          auto_evaluation: "Auto-évaluation",
          interne: "Évaluation interne",
          externe_independante: "Évaluation externe indépendante",
          conjointe: "Évaluation conjointe",
        },
        methodGroups: {
          core: "Socle ({{count}})",
          coreHint: "toujours appliqué",
          added: "Ajoutées ({{count}})",
          addedHint: "selon votre contexte",
          noAdded: "Aucune méthode ajoutée pour ce contexte.",
          offEngine: "hors moteur",
          coreBadge: "Socle",
          coreOnly: "Socle uniquement",
          offEngineBadge: "Hors moteur",
        },
        warnings: "Incohérences à vérifier",
        warningCodes: {
          start_year_after_end_year: "L'année de début dépasse l'année de fin.",
          post_closure_stage_with_non_past_end_year:
            "Le programme est déclaré après clôture mais sa fin n'est pas passée.",
          stage_cycle_conflict: "Le stade déclaré contredit le cycle calculé.",
          latest_version_label_cycle_conflict:
            "La dernière version semble finale, mais le cycle calculé est à mi-parcours.",
        },
        criteriaStep: "Étape 3",
        criteriaTitle: "Vérifiez les critères qui seront appliqués",
        criteriaDescription:
          "Les critères CAD-OCDE sont toujours appliqués. Le cycle définit leur applicabilité ; le référentiel et la nature de l'évaluation ajustent leur poids.",
        activeCriteria_one: "{{count}} critère actif",
        activeCriteria_other: "{{count}} critères actifs",
        totalWeight: "Total : {{weight}} %",
        criterionSource: "Pondération issue du : {{source}}",
        weightLabel: "Pondération",
        lockedCriterion: "Critère CAD-OCDE · toujours appliqué",
        removeCriterion: "Retirer ce critère",
        addCriterion: "Ajouter ce critère",
        optionalCriteriaTitle: "Critères complémentaires",
        optionalCriteriaDescription:
          "Ces critères d'adaptation climatique ne sont pas appliqués par défaut. Ajoutez-les si l'évaluation doit les couvrir ; les pondérations sont recalculées.",
        showExcludedCriteria_one:
          "Afficher {{count}} critère exclu par le cycle",
        showExcludedCriteria_other:
          "Afficher {{count}} critères exclus par le cycle",
        hideExcludedCriteria: "Masquer les critères exclus",
        applicability: {
          obligatoire: "Obligatoire",
          optionnel: "Optionnel",
          prospectif: "Prospectif",
          non_applicable: "Non applicable",
        },
        sources: {
          cycle: "cycle",
          framework: "référentiel",
          nature: "nature de l'évaluation",
        },
        whyTitle: "Pourquoi ce résultat ?",
        readyTitle: "L'approche vous convient ?",
        confirm: "Confirmer l'approche",
        confirming: "Confirmation...",
        confirmationHelp:
          "La confirmation verrouille cette version et lance la génération des piliers.",
        confirmationSuccess:
          "Approche confirmée. La génération des piliers a démarré.",
        confirmationError:
          "La confirmation a échoué. Vérifiez les migrations et réessayez.",
        unknownError: "Erreur inconnue du service de persistance.",
        generation: {
          eyebrow: "Génération du cadre",
          title: "Préparation des piliers",
          description:
            "L'approche est confirmée. Le moteur prépare maintenant 5 à 8 piliers adaptés au contexte.",
          running: "Génération en cours",
          runningHelp:
            "Vous pouvez quitter cet écran : le traitement continue.",
          statusQueued: "La demande attend le démarrage du moteur.",
          statusRunning: "Le modèle structure et contrôle les piliers.",
          completed: "Les piliers sont prêts",
          completedHelp:
            "Vous pouvez maintenant les vérifier, les ajuster et valider le cadre.",
          failed: "La génération a échoué",
          failedHelp: "Réessayez sans perdre l'approche confirmée.",
          missingJob:
            "Confirmez d'abord l'approche afin de créer une demande de génération.",
          backToApproach: "Retour à l'approche",
          retry: "Réessayer",
          reviewPillars: "Vérifier les piliers",
        },
      },
      corpus: {
        eyebrow: "Corpus documentaire",
        category: {
          principal: "Document principal",
          complementaire: "Document complémentaire",
          autre: "Autre pièce",
        },
        status: {
          conforme: "Conforme",
          a_verifier: "À vérifier",
          rejete: "Rejeté",
          integre_decision_humaine: "Intégré sur décision humaine",
          non_classe: "Non classé",
          processing: "Traitement en cours",
          failed: "Échec du traitement",
        },
        table: {
          name: "Nom",
          category: "Catégorie",
          language: "Langue",
          country: "Pays",
          version: "Version",
          score: "Pertinence",
          status: "Statut",
          languageToConfirm: "À confirmer",
          scoreInline: "Pertinence {{score}}/100",
          languageUnexpected: "Langue non attendue",
          actions: "Actions",
        },
        actions: {
          open: "Ouvrir la fiche",
          integrate: "Ajouter quand même",
          verify: "Marquer à vérifier",
          reject: "Rejeter",
        },
        messages: {
          countryMismatch:
            "⚠ Ce document semble concerner {{detected}}, alors que ce workspace est configuré pour {{target}}. Souhaitez-vous l'ajouter quand même, vérifier le document, ou l'annuler ?",
          outOfScope:
            "⚠ Ce document ne semble pas lié au programme analysé dans ce workspace. Le moteur n'a pas identifié de contenu pertinent pour les piliers d'analyse définis. Souhaitez-vous l'ajouter quand même, vérifier, ou annuler ?",
          countryUndetected:
            "⚠ Le pays concerné par ce document n'a pas pu être détecté. Souhaitez-vous l'ajouter quand même, vérifier le document, ou l'annuler ?",
          partialCoverage:
            "ℹ Ce document a été accepté, mais seules {{n}} pages sur {{total}} contiennent du contenu exploitable pour l'analyse. Les scores refléteront cette couverture partielle.",
          humanAdd: "Intégré au corpus sur décision humaine.",
          humanCancel:
            "Annulé sur décision humaine : ce document n'alimente pas l'analyse.",
        },
        ingestionErrors: {
          default:
            "Le traitement du document a échoué. Vous pouvez le relancer.",
          CORRUPTED_FILE:
            "Le contenu du document est illisible ou corrompu : il n'a pas été intégré.",
          UNSUPPORTED_FORMAT:
            "Ce format n'est pas pris en charge : seuls les PDF, DOCX et XLSX le sont.",
          PASSWORD_PROTECTED_PDF:
            "Le PDF est protégé par un mot de passe : chargez une version sans protection.",
          NO_EXPLOITABLE_CONTENT:
            "Aucune page du document ne contient de texte exploitable.",
          FILE_INTEGRITY_ERROR:
            "Le fichier stocké ne correspond pas au document chargé. Chargez-le de nouveau.",
          DOCUMENT_FILE_NOT_FOUND:
            "Le fichier du document est introuvable dans le stockage.",
          OCR_SERVICE_UNAVAILABLE:
            "Le service de lecture des scans est indisponible. Relancez le traitement plus tard.",
          EMBEDDING_SERVICE_UNAVAILABLE:
            "L'analyse sémantique est momentanément indisponible. Relancez le traitement plus tard.",
          AI_PROVIDER_NOT_CONFIGURED:
            "L'analyse sémantique n'est pas configurée sur le serveur.",
          WORKER_TIMEOUT:
            "Le traitement a dépassé le délai autorisé. Vous pouvez le relancer.",
        },
        delete: {
          action: "Supprimer",
          actionFor: "Supprimer {{name}}",
          title_one: "Supprimer ce document ?",
          title_other: "Supprimer ces {{count}} documents ?",
          description:
            "Le fichier est supprimé définitivement du stockage, avec son texte extrait et son index. Cette action est irréversible ; elle reste tracée dans le journal d'audit.",
          more_one: "et {{count}} autre",
          more_other: "et {{count}} autres",
          corpusWarning_one:
            "Ce document fait partie du corpus : il ne sera plus utilisé par les analyses.",
          corpusWarning_other:
            "{{count}} de ces documents font partie du corpus : ils ne seront plus utilisés par les analyses.",
          cancel: "Annuler",
          confirm: "Supprimer définitivement",
          success_one: "Document supprimé.",
          success_other: "{{count}} documents supprimés.",
          partial_one: "Un document n'a pas pu être supprimé. Réessayez.",
          partial_other:
            "{{count}} documents n'ont pas pu être supprimés. Réessayez.",
        },
        requestErrors: {
          INGESTION_LOCKED:
            "L'import s'ouvre à la validation du cadre d'analyse.",
          UNSUPPORTED_FORMAT:
            "Seuls les fichiers PDF, DOCX et XLSX sont acceptés.",
          FILE_TOO_LARGE: "Le fichier dépasse la taille maximale autorisée.",
          DUPLICATE_DOCUMENT:
            "Un fichier identique est déjà présent dans ce corpus documentaire.",
          VERSION_REQUIRED:
            "Choisissez la version de rattachement du programme.",
          VERSION_NOT_FOUND: "Cette version du programme n'existe plus.",
          STORAGE_OBJECT_MISSING:
            "Le fichier n'a pas été reçu par le stockage. Réessayez.",
          INVALID_FILE_HASH: "Le fichier n'a pas pu être vérifié. Réessayez.",
          WORKSPACE_ACCESS_DENIED:
            "Vous n'avez pas accès à cet espace de travail.",
          DOCUMENT_NOT_READY: "Le document est encore en cours de traitement.",
          INVALID_TRANSITION:
            "Cette décision n'est plus possible pour ce document.",
          WORKSPACE_ADMIN_REQUIRED:
            "Seul un administrateur de l'espace peut modifier ces paramètres.",
          INVALID_SETTINGS:
            "Certaines valeurs sont hors des limites autorisées.",
          DOCUMENT_NOT_FOUND: "Ce document n'existe plus.",
        },
        errors: {
          load: "Impossible de charger le corpus documentaire.",
          update: "La modification du document a échoué.",
        },
        import: {
          title: "Import documentaire",
          description:
            "Chargez un ou plusieurs fichiers. Vous ne choisissez que la catégorie : le moteur lit chaque document, détecte sa langue et son pays, puis décide s'il a le droit d'entrer dans l'analyse.",
          lock: {
            title: "L'ingestion n'est pas encore activée",
            description:
              "Le cadre d'analyse de ce workspace n'est pas encore validé - les piliers doivent être confirmés avant de lancer une analyse. L'import de documents s'ouvre à la validation du cadre.",
            action: "Voir le cadre",
          },
          dropTitle: "Déposez vos documents ici",
          dropDescription: "PDF, DOCX ou XLSX · un ou plusieurs fichiers",
          invalidFormat: "Seuls les fichiers PDF, DOCX et XLSX sont acceptés.",
          tooManyFiles:
            "Au plus {{count}} fichiers par ajout : les fichiers en trop ont été ignorés.",
          fileTooLarge: "Dépasse la limite de {{max}}",
          confirm: {
            title: "Confirmer le chargement",
            description:
              "Vérifiez les fichiers ajoutés et les métadonnées communes qui leur seront appliquées avant de lancer le chargement.",
            files_one: "{{count}} fichier ajouté",
            files_other: "{{count}} fichiers ajoutés",
            filesDescription:
              "Chaque fichier reprend la catégorie commune ; changez-la ici pour un fichier différent. Les doublons sont signalés et ne seront pas chargés.",
            cancel: "Annuler",
          },
          uploads: {
            title_one: "{{count}} fichier en cours de chargement",
            title_other: "{{count}} fichiers en cours de chargement",
          },
          retry: "Réessayer",
          duplicate:
            "Doublon : identique à « {{name}} », déjà présent. Il ne sera pas chargé.",
          duplicateAllowed:
            "Doublon de « {{name}} » : il sera chargé sur votre décision.",
          duplicateUpload: "Charger quand même",
          duplicateSkip: "Ne pas charger",
          state: {
            checking: "Vérification du fichier…",
            ready: "Prêt à charger",
            uploading: "Chargement en cours",
          },
          errors: {
            check:
              "Le fichier n'a pas pu être vérifié. Retirez-le puis ajoutez-le de nouveau.",
            duplicate:
              "Un fichier identique est déjà présent dans ce corpus documentaire.",
            tooLarge: "Le fichier dépasse la taille maximale autorisée.",
            upload: "Le chargement a échoué. Vous pouvez réessayer.",
          },
          remove: "Retirer {{name}}",
          tracking: {
            title: "Suivi du traitement",
            description:
              "Les fichiers chargés sont conservés : vous pouvez quitter cette page et retrouver leur état ici ou dans la revue documentaire.",
            score: "Pertinence {{score}}/100",
            state: {
              pending: "En file d'attente de traitement",
              extraction: "Extraction du texte et OCR",
              detection: "Détection de la langue et du pays",
              pertinence: "Analyse de pertinence",
              indexation: "Segmentation et indexation",
              failed: "Échec du traitement",
            },
          },
          steps: {
            upload: "Chargement",
            extraction: "Extraction",
            detection: "Détection",
            pertinence: "Pertinence",
          },
          decision: {
            addAnyway: "Ajouter quand même",
            verify: "Vérifier",
            cancel: "Annuler",
          },
          metadata: {
            title: "Métadonnées communes",
            description:
              "Saisies une seule fois pour tous les fichiers du lot. Les anomalies se corrigent ensuite ligne à ligne dans la revue documentaire.",
          },
          category: "Catégorie documentaire",
          commonCategory: "Catégorie commune",
          commonCategoryHint:
            "Appliquée à tous les fichiers du lot, sauf ceux dont la catégorie a été changée.",
          commonCategoryOption: "Catégorie commune ({{category}})",
          fileCategory: "Catégorie de {{name}}",
          categoryHint: {
            principal: "ProDoc, PAR, rapport d'évaluation…",
            complementaire: "Annexes, données, budgets, MRV…",
            autre: "Toute autre pièce utile à l'analyse",
          },
          version: "Version de rattachement",
          selectVersion: "Sélectionnez une version",
          versionHint:
            "Demandée car l'espace compare plusieurs versions du programme.",
          versionRequired:
            "Choisissez la version de rattachement pour charger les fichiers.",
          country: "Pays cible",
          countryHint:
            "Pré-rempli depuis l'espace de travail et comparé au pays détecté dans chaque document.",
          language: "Langue",
          languageHint:
            "Détectée automatiquement pour chaque document. Une langue non attendue est signalée, sans bloquer l'analyse. Langues attendues :",
          submit: "Charger les documents",
          submitCount_one: "Charger {{count}} document",
          submitCount_other: "Charger {{count}} documents",
          openReview: "Ouvrir la revue documentaire",
          success:
            "Les documents ont été chargés et ajoutés à la file de traitement.",
          failure:
            "Un ou plusieurs documents n'ont pas pu être chargés. Vous pouvez les relancer.",
          engine: {
            title: "Décision du moteur",
            description:
              "Chaque document reçoit un score de pertinence de 0 à 100, calculé par rapport à l'empreinte sémantique de l'espace.",
            accepted: "Conforme, intégré au corpus",
            ambiguous: "À vérifier : ajouter, vérifier ou annuler",
            rejected: "Rejeté avec motif, non intégré",
            limits: "{{size}} max. par fichier · {{count}} fichiers par ajout",
          },
        },
        criticalMass: {
          title: "Masse critique documentaire",
          counted_one: "{{count}} document conforme compté",
          counted_other: "{{count}} documents conformes comptés",
          blocked:
            "Analyse impossible. Le corpus actuel contient {{count}} document(s), soit insuffisant pour produire des résultats fiables. Themiros requiert un minimum de {{minimum}} documents pour ce type d'analyse. Ajoutez des documents pour continuer.",
          blockedTitle: "Analyse impossible",
          meanRelevance: "pertinence moyenne {{mean}}/100",
          ladder: "Niveaux de masse critique",
          reached: "atteint",
          notReached: "non atteint",
          complete: "Toutes les conditions du niveau Défendable sont réunies.",
          conditions: {
            floor_one: "{{count}} document conforme",
            floor_other: "{{count}} documents conformes",
            pillars_one: "Chaque pilier : {{count}} source",
            pillars_other: "Chaque pilier : {{count}} sources",
            variables_one: "{{pct}} % des variables : {{count}} source",
            variables_other: "{{pct}} % des variables : {{count}} sources",
            pending: "en attente",
          },
          exploratoryWarning:
            "Le corpus contient {{count}} documents. Les résultats sont indicatifs et ne doivent pas être utilisés comme base de décision formelle.",
          levels: {
            exploratoire: "Exploratoire",
            standard: "Standard",
            defendable: "Défendable",
          },
          scope: {
            exploratoire: "Résultats indicatifs",
            standard: "Usage professionnel",
            defendable: "Usage bailleur / audit",
          },
          coverage: {
            no_framework:
              "Validez le cadre d'analyse : les niveaux Standard et Défendable exigent une couverture de ses piliers.",
            pending:
              "Classification du corpus par pilier en cours : la couverture du cadre s'affichera dans quelques instants.",
            failed:
              "La classification du corpus a échoué à plusieurs reprises : la couverture du cadre ne peut pas être vérifiée. Contactez l'équipe Themiros.",
            error: "La couverture du cadre n'a pas pu être chargée.",
          },
          gaps: {
            title: "Pour passer en {{level}}",
            floorLabel: "Documents conformes",
            caption_one:
              "Sources indépendantes (documents distincts) : {{count}} requise.",
            caption_other:
              "Sources indépendantes (documents distincts) : {{count}} requises.",
            variables_one: "Couvrir {{count}} variable de plus parmi :",
            variables_other: "Couvrir {{count}} variables de plus parmi :",
            moreVariables_one: "et {{count}} autre variable",
            moreVariables_other: "et {{count}} autres variables",
          },
          warnings: {
            corpus_volumineux: {
              title: "Corpus volumineux : privilégier la pertinence au volume",
              detail:
                "{{count}} documents comptés, au-delà du plafond de {{cap}}. Trop de documents peu pertinents dégradent la fiabilité de l'analyse.",
            },
            pertinence_faible: {
              title:
                "Pertinence moyenne faible : privilégier la pertinence au volume",
              detail:
                "La pertinence moyenne du corpus est de {{mean}}/100, sous le seuil de {{minimum}}/100.",
            },
          },
          candidates_one: "{{count}} document proposé au retrait",
          candidates_other: "{{count}} documents proposés au retrait",
          moreCandidates_one: "et {{count}} autre document",
          moreCandidates_other: "et {{count}} autres documents",
          remove_one: "Retirer ce document",
          remove_other: "Retirer ces {{count}} documents",
        },
        review: {
          title: "Revue documentaire",
          description:
            "Contrôlez les résultats de qualification, corrigez les anomalies et décidez quels documents alimentent le corpus.",
          add: "Ajouter des documents",
          filter: "Filtrer par statut",
          all: "Tous les statuts",
          count_one: "{{count}} document affiché",
          count_other: "{{count}} documents affichés",
          emptyTitle: "Aucun document à afficher",
          emptyDescription:
            "Ajoutez des documents ou choisissez un autre filtre de statut.",
          decisionSaved: "La décision documentaire a été enregistrée.",
          selectAll: "Sélectionner tous les documents",
          selectDocument: "Sélectionner {{name}}",
          selected_one: "{{count}} document sélectionné",
          selected_other: "{{count}} documents sélectionnés",
          apply: "Appliquer au lot",
          bulkSuccess:
            "La catégorie a été appliquée aux documents sélectionnés.",
        },
        detail: {
          eyebrow: "Fiche document",
          back: "Retour à la revue",
          openSource: "Ouvrir le fichier",
          notFound: "Ce document est introuvable ou n'est plus accessible.",
          metadata: "Métadonnées",
          importedAt: "Chargé le",
          coverage: "Couverture exploitable",
          coveragePending:
            "La couverture sera disponible après l'extraction du document.",
          pages: "pages exploitables",
          uses: "Utilisations dans les calculs",
          noUses: "Ce document n'a encore été utilisé dans aucun calcul.",
          history: "Historique des contrôles et décisions",
          noHistory:
            "Aucun événement n'est encore enregistré pour ce document.",
        },
        events: {
          document_uploaded: "Document chargé",
          document_duplicate_detected: "Doublon détecté",
          document_extracted: "Texte extrait",
          document_language_detected: "Langue détectée",
          document_country_detected: "Pays détecté",
          document_relevance_scored: "Pertinence calculée",
          document_qualified: "Document qualifié",
          document_rejected: "Document rejeté",
          document_segmented: "Document segmenté",
          document_indexed: "Document indexé",
          document_unindexed: "Document retiré de l'index",
          document_integrated_by_human: "Intégré sur décision humaine",
          document_cancelled_by_human: "Annulé sur décision humaine",
          document_metadata_corrected: "Métadonnées corrigées",
          document_ingestion_failed: "Échec du traitement",
          document_ingestion_retried: "Traitement relancé",
          document_deleted: "Document supprimé",
          metadata_corrected: "Métadonnées corrigées",
          document_integrate: "Intégration décidée manuellement",
          document_verify: "Vérification demandée",
          document_reject: "Document rejeté",
        },
      },
      evaluation: {
        eyebrow: "Cadre et évaluation",
        loadError: "Impossible de charger les données d'évaluation.",
        back: "Retour aux piliers",
        viewEvidence: "Voir la preuve",
        nonConcluded: "Non conclu",
        demo: {
          title: "Données de démonstration.",
          description:
            "Ces résultats sont fictifs (VITE_EVALUATION_DEMO) et ne proviennent d'aucun run réel.",
        },
        criterionNote: "Note {{note}}/3",
        pillar: {
          open: "Ouvrir le détail de {{name}}",
          version: "Version",
          allEvidence: "Toutes les preuves",
          criteriaTitle: "Critères du pilier",
          criteriaDescription:
            "Notes évaluatives des critères rattachés à ce pilier. Sélectionnez un critère pour lire ses preuves.",
          noCriteria: "Aucun critère noté n'est rattaché à ce pilier.",
          questionsDocumented:
            "{{documented}}/{{total}} sous-questions documentées",
          ambiguous: "Preuves contradictoires",
          concludedHint: "Note conclue sur la base des preuves reliées.",
          nonConcludedHint:
            "Critère non conclu : moins de la moitié des sous-questions sont documentées.",
          openCriterion: "Voir dans Critères",
          subQuestions: "Sous-questions",
          noSubQuestions: "Aucune réponse aux sous-questions pour ce run.",
          evidenceCount_one: "{{count}} preuve",
          evidenceCount_other: "{{count}} preuves",
          noEvidence: "Aucune preuve reliée à ce critère.",
          viewCriterionEvidence_one: "Voir la preuve ({{count}})",
          viewCriterionEvidence_other: "Voir les preuves ({{count}})",
          criterionEvidenceTitle: "Preuves · {{name}}",
          documentsTitle: "Documents utilisés",
          documentsDescription_one:
            "{{count}} document a fourni des preuves à ce pilier.",
          documentsDescription_other:
            "{{count}} documents ont fourni des preuves à ce pilier.",
          documentsUsage_one:
            "{{count}} document sur les {{total}} du corpus analysé a fourni des preuves à ce pilier.",
          documentsUsage_other:
            "{{count}} documents sur les {{total}} du corpus analysé ont fourni des preuves à ce pilier.",
          notReportedHint:
            "Aucune preuve textuelle trouvée : la variable n'est ni présente ni absente, elle n'est pas documentée.",
          noDocuments: "Aucun document utilisé pour ce pilier.",
          usages_one: "{{count}} preuve",
          usages_other: "{{count}} preuves",
          alertsTitle: "Alertes du pilier",
          noAlerts: "Aucune alerte de cohérence sur ce pilier.",
          seeAlerts: "Voir les alertes",
          variablesDescription:
            "Ce que le moteur a repéré dans le corpus pour chaque variable. Le score du pilier est la moyenne des valeurs des variables renseignées, pondérée par leur poids.",
          variableWeight: "Poids {{weight}} %",
          variableRules: {
            present:
              "valeur 1 : un passage très proche de la variable figure dans au moins 2 documents distincts.",
            partiel:
              "valeur 0,5 : la variable est repérée, sans cette convergence de 2 sources.",
            non_renseigne:
              "aucun passage repéré : la variable est exclue du score, sans le faire baisser.",
          },
          notFound: "Pilier non évalué",
          notFoundDescription:
            "Ce pilier n'a pas de score dans le dernier run.",
        },
        brief: {
          title: "Brief du cadre",
          description:
            "Retrouvez l'approche retenue pour cette évaluation : référentiel, cycle, instrument, complexité, nature, méthodes et critères appliqués.",
          version: "Version {{version}}",
          status: {
            proposed: "Proposée",
            modified: "Modifiée",
            confirmed: "Confirmée",
          },
          confirmedAt: "Approche confirmée le {{date}}",
          updatedAt: "Dernière mise à jour le {{date}}",
          approachTitle: "Approche retenue",
          criteriaTitle: "Critères appliqués",
          empty: "Aucune approche retenue",
          emptyDescription:
            "Le brief apparaîtra une fois l'approche d'évaluation confirmée pour cet espace.",
          configure: "Définir l'approche",
        },
        framework: {
          title: "Piliers du cadre",
          methodsBanner: {
            title: "Piliers dérivés des méthodes recommandées",
            meta: "Approche v{{version}} · {{cycle}}",
            link: "Voir l'approche",
          },
          description:
            "Vérifiez la structure de l'évaluation, ses variables observables et la pondération de chaque pilier.",
          templateNotice:
            "La génération personnalisée n'est pas encore disponible. Le référentiel applicable au cycle est affiché comme gabarit de secours.",
          pillarName: "Nom du pilier",
          referential: "Référentiel",
          new: "Nouveau",
          notTranslated: "Non traduit",
          notTranslatedHelp:
            "Ce pilier n'a pas de traduction dans cette langue : il s'affiche dans la langue où il a été rédigé ou modifié.",
          variables: "Variables observables",
          otherCriteria: "+ {{count}} autres",
          weight: "Pondération",
          decreaseWeight: "Diminuer la pondération",
          increaseWeight: "Augmenter la pondération",
          remove: "Supprimer le pilier",
          totalWeight: "Somme des pondérations",
          balanceWeights: "Équilibrer à 100 %",
          add: "Ajouter un pilier",
          addTitle: "Ajouter un pilier manuellement",
          addDescription:
            "Définissez le contenu du pilier avant de l'intégrer au cadre d'évaluation.",
          pillarDescription: "Description",
          weightPercent: "Pondération (%)",
          weightHint:
            "Après l'ajout, ajustez les pondérations pour obtenir un total de 100 %.",
          criteria: "Critères associés",
          criteriaHint: "Sélectionnez au moins un critère.",
          variablesPlaceholder:
            "Une variable par ligne\nEx. Accès effectif aux services",
          variablesHint: "Ajoutez au moins une variable, une par ligne.",
          cancel: "Annuler",
          addAction: "Ajouter au cadre",
          validate: "Valider le cadre",
          validated: "Le cadre d'évaluation a été validé.",
          validationError: "Impossible de valider le cadre.",
        },
        criteria: {
          title: "Critères et questions",
          description:
            "Consultez les critères applicables et les sous-questions retenues pour cette évaluation.",
          addQuestion: "Ajouter une question",
          empty: "Aucune grille de questions générée",
          emptyDescription:
            "Les critères et sous-questions apparaîtront après la génération puis la validation du cadre.",
          noExpectedEvidence: "Preuve attendue non précisée",
          summary:
            "{{criteria}} critères · {{questions}} sous-questions retenues",
          weight: "Pondération",
          question: "Sous-question",
          expectedEvidence: "Preuve attendue",
          noActiveQuestions: "Aucune sous-question retenue pour ce critère.",
          inactive: "Non retenues ({{count}})",
          noneInactive: "Aucune question désactivée.",
          confirm: "Confirmer les critères",
        },
        applicability: {
          obligatoire: "Obligatoire",
          optionnel: "Optionnel",
          prospectif: "Prospectif",
          non_applicable: "Non applicable",
        },
        analysis: {
          title: "Comparatif général",
          description:
            "Lecture consolidée des scores objectivés, appréciations évaluatives, alertes et preuves du dernier run.",
          noRun: "Aucune analyse disponible",
          noRunDescription:
            "Un run pourra être lancé lorsque le cadre sera validé et que le corpus aura atteint la masse minimale.",
          launch: "Lancer l'analyse",
          running: "Analyse en cours",
          runningDescription:
            "Le moteur poursuit le traitement en arrière-plan. Vous pouvez quitter cet écran.",
          averageScore: "Score moyen A",
          scoreDescription: "Score objectivé sur 100",
          concludedCriteria: "Critères conclus B",
          criteriaDescription: "Critères disposant de preuves suffisantes",
          pendingAlerts: "Alertes à instruire",
          alertsDescription: "Contradictions restant à examiner",
          traceability: "Traçabilité par preuve",
          traceabilityDescription: "Sorties reliées à des extraits sources",
          runReference: "Run {{id}} · {{date}}",
          notScored: "Pas encore évalué",
          notComputed: "Non calculé : aucune variable renseignée",
          pillarDescription: "Description du pilier",
          pillarsDescription:
            "Score objectivé sur 100 par pilier. Ouvrez une carte pour lire son détail.",
          priorities: {
            title: "Piliers à prioriser",
            description: "Les trois piliers au score objectivé le plus faible.",
            criteria: "Critères : {{criteria}}",
          },
          coverage: {
            title: "Couverture des critères",
            description:
              "Vue transversale des notes évaluatives, tous piliers confondus.",
          },
          layout: {
            label: "Affichage des piliers",
            vertical: "Blocs",
            horizontal: "Horizontal",
          },
          steps: {
            classification: "Classification des segments",
            variables: "Calcul des variables intermédiaires",
            layerA: "Scores objectivés",
            layerB: "Appréciations évaluatives",
            layerC: "Alertes de cohérence",
            reporting: "Restitution et journalisation",
          },
        },
        launch: {
          demo: "Mode démonstration : les résultats affichés sont fictifs.",
          checkError:
            "Les conditions de lancement n'ont pas pu être vérifiées. Réessayez.",
          blockers: {
            FRAMEWORK_NOT_VALIDATED:
              "Validez le cadre d'analyse pour lancer une analyse.",
            CRITERIA_NOT_CONFIRMED:
              "Confirmez l'approche et les critères avant de lancer une analyse.",
            CRITERIA_NOT_CONFIRMED_detail:
              "Chaque critère obligatoire doit compter au moins 3 sous-questions actives : {{detail}}.",
            RUN_ALREADY_ACTIVE: "Une analyse est déjà en cours.",
            INSUFFICIENT_CORPUS:
              "Corpus insuffisant : {{count}} document(s) conforme(s), {{minimum}} requis au minimum.",
            CORPUS_NOT_READY:
              "{{detail}} document(s) du corpus en cours d'indexation : patientez avant de lancer l'analyse.",
          },
        },
        run: {
          launched: "Analyse lancée. Vous pouvez quitter cet écran.",
          launchError: "L'analyse n'a pas pu être lancée. Réessayez.",
          relaunch: "Relancer l'analyse",
          completedToast: "L'analyse est terminée.",
          failedToast: "L'analyse a échoué.",
          open: "Voir les résultats",
          failedTitle: "La dernière analyse a échoué",
          failedDescription: "Le calcul n'a pas abouti.",
          previousResults:
            "Les résultats affichés sont ceux de la dernière analyse réussie.",
          outdated: {
            corpus: "Le corpus a changé depuis la dernière analyse.",
            parameters: "Les paramètres ont changé depuis la dernière analyse.",
            both: "Le corpus et les paramètres ont changé depuis la dernière analyse.",
            description:
              "Les résultats affichés n'en tiennent pas compte : relancez l'analyse pour les actualiser.",
          },
          exploratoryTitle: "Niveau exploratoire",
          comingSoon: "Disponible dans une prochaine version",
          layerBComingSoon:
            "Les appréciations évaluatives (couche B) seront calculées dans une prochaine version du moteur.",
          layerCComingSoon:
            "Les alertes de cohérence (couche C) n'ont pas été calculées pour ce run : relancez l'analyse pour les obtenir.",
          waitingClassification:
            "En attente de la classification du corpus par le cadre validé.",
          stepNotAvailable: "Non disponible dans cette version du moteur",
          stepNotReached: "Étape non atteinte",
          stepStatus: {
            pending: "En attente",
            running: "En cours",
            completed: "Terminée",
            failed: "Échec",
            skipped: "—",
          },
        },
        validation: {
          action: "Valider le run",
          title: "Valider ce run ?",
          description:
            "Vous attestez avoir relu ces résultats. La validation est définitive, journalisée et mentionnée dans les exports ; une correction passera par une nouvelle analyse.",
          exploratoryWarning:
            "Ce run porte sur un corpus exploratoire : ses résultats restent indicatifs, même validés.",
          pendingAlerts_one:
            "{{count}} alerte de cohérence reste à instruire. Vous pouvez valider quand même, mais il vaut mieux l'instruire d'abord.",
          pendingAlerts_other:
            "{{count}} alertes de cohérence restent à instruire. Vous pouvez valider quand même, mais il vaut mieux les instruire d'abord.",
          cancel: "Annuler",
          confirm: "Valider",
          saved: "Run validé.",
          saveError: "La validation n'a pas pu être enregistrée. Réessayez.",
          staleHint:
            "Le corpus a changé depuis ce calcul : relancez l'analyse avant de valider.",
          validatedBy: "Validé par {{name}} le {{date}}",
          unknownMember: "un membre de l'espace",
          refused: {
            RUN_NOT_COMPLETED: "Ce run n'est pas terminé.",
            RUN_ALREADY_VALIDATED: "Ce run a déjà été validé.",
            RUN_SUPERSEDED:
              "Une analyse plus récente est disponible : c'est elle qu'il faut valider.",
            RUN_CORPUS_CHANGED:
              "Le corpus a changé depuis ce calcul : relancez l'analyse avant de valider.",
          },
        },
        layerA: {
          title: "Piliers",
          description: "Scores factuels par pilier et variables observables.",
          bannerTitle: "Analyse objectivée",
          bannerDescription:
            "Ce qui a factuellement changé, mesuré sur éléments observables. Aucun jugement.",
          objectiveScore: "Score objectivé",
          variables: "Variables observables",
          noVariables: "Aucune variable calculée pour ce pilier.",
          listTitle: "Piliers évalués",
          summary_one: "{{count}} pilier noté par le dernier run.",
          summary_other: "{{count}} piliers notés par le dernier run.",
        },
        variableState: {
          present: "Présent",
          partiel: "Partiel",
          absent: "Absent",
          non_renseigne: "Non renseigné",
        },
        layerB: {
          title: "Critères",
          description:
            "Notes encadrées par les critères et la couverture documentaire des sous-questions.",
          bannerTitle: "Analyse évaluative",
          bannerDescription:
            "Appréciation encadrée par critères et sous-questions. Jamais une opinion libre.",
          documented: "documenté",
          ambiguous:
            "Preuves contradictoires — ouvrir pour examiner les deux bords",
          empty: "Aucune note évaluative n'est disponible pour ce run.",
          listTitle: "Critères évalués",
          summary_one: "{{count}} critère · {{concluded}} conclu",
          summary_other: "{{count}} critères · {{concluded}} conclus",
          note: "Note évaluative",
          subQuestionsCoverage: "Sous-questions documentées",
          pillars: "Piliers :",
          filtered: "Critère affiché : {{name}}",
          showAll: "Voir tous les critères",
        },
        answerStatus: {
          documentee: "Documentée",
          non_documentee: "Non documentée",
        },
        alerts: {
          title: "Alertes de cohérence",
          description:
            "Écarts détectés entre les constats factuels et les appréciations évaluatives.",
          bannerTitle: "Contrôle de cohérence",
          bannerDescription:
            "Les alertes signalent les contradictions à instruire. Elles ne modifient jamais les scores.",
          comment: "Commentaire d'instruction",
          markInstructed: "Marquer instruite",
          saved: "L'alerte a été instruite et commentée.",
          saveError: "Impossible d'enregistrer l'instruction.",
          empty: "Aucune alerte de cohérence pour ce run.",
          emptyNothingCompared:
            "Aucune alerte, mais aucun critère n'a été conclu : les couches A et B n'ont pas pu être comparées. L'absence d'alerte ne dit rien de leur cohérence.",
          emptyConsistent_one:
            "Aucun écart entre les couches A et B sur le critère conclu.",
          emptyConsistent_other:
            "Aucun écart entre les couches A et B sur les {{count}} critères conclus.",
          emptyInfirmed_one:
            "Aucune alerte : un écart détecté par les règles a été écarté par l'IA après examen des preuves.",
          emptyInfirmed_other:
            "Aucune alerte : {{count}} écarts détectés par les règles ont été écartés par l'IA après examen des preuves.",
          pendingTitle: "À instruire ({{count}})",
          pendingDescription:
            "Alertes majeures en tête. Instruisez chaque alerte avec un commentaire.",
          nonePending: "Toutes les alertes ont été instruites.",
          instructedTitle: "Instruites ({{count}})",
          filtered: "Alertes du pilier {{name}}",
          showAll: "Voir toutes les alertes",
          unqualified: "Non qualifiée par l'IA",
          unqualifiedHint:
            "Écart détecté par les règles, sans qualification par l'IA : gravité et message par défaut.",
        },
        restitution: {
          origin: {
            pillar: "Pilier",
            criterion: "Critère",
            alert: "Alerte",
          },
          limitsTitle: "Limites du corpus",
          limits_one:
            "{{count}} critère sur {{criteria}} non conclu, confiance corpus moyenne {{confidence}} % : lisez ces résultats comme provisoires.",
          limits_other:
            "{{count}} critères sur {{criteria}} non conclus, confiance corpus moyenne {{confidence}} % : lisez ces résultats comme provisoires.",
          notComputed:
            "La synthèse et le plan d'action n'ont pas été calculés pour ce run : relancez l'analyse pour les obtenir.",
        },
        synthesis: {
          title: "Synthèse",
          description:
            "Trois progrès, trois faiblesses, trois zones à vérifier et une conclusion prudente, tirés du dernier run.",
          bannerTitle: "Synthèse en une page",
          bannerDescription:
            "Chaque constat renvoie à ses preuves. La synthèse est figée avec le run : elle n'est jamais recalculée à l'affichage.",
          empty:
            "Lancez une analyse pour obtenir la synthèse et le plan d'action.",
          notice: {
            not_needed:
              "Aucun progrès, faiblesse ni zone à vérifier n'a été retenu pour ce run : il n'y avait rien à faire rédiger par l'IA.",
            disabled:
              "L'IA était désactivée lors du calcul : les constats sont des libellés factuels, sans conclusion ni plan d'action.",
            failed:
              "La rédaction par l'IA a échoué lors du calcul : les constats sont des libellés factuels, sans conclusion ni plan d'action. Relancez l'analyse pour réessayer.",
          },
          sections: {
            progres: "Progrès principaux",
            faiblesse: "Faiblesses principales",
            a_verifier: "Zones à vérifier",
          },
          none: {
            progres: "Aucun pilier renforcé depuis la version précédente.",
            faiblesse: "Aucune faiblesse retenue.",
            a_verifier: "Aucune alerte de cohérence à vérifier.",
          },
          conclusionTitle: "Conclusion",
          noConclusion: {
            completed: "L'IA n'a pas rédigé de conclusion pour ce run.",
            not_needed:
              "Pas de conclusion : aucun constat n'a été retenu pour ce run.",
            disabled: "Conclusion non rédigée : l'IA était désactivée.",
            failed: "Conclusion non rédigée : la rédaction par l'IA a échoué.",
          },
        },
        actionPlan: {
          title: "Plan d'action",
          description:
            "Actions recommandées à partir des faiblesses et des alertes du dernier run, formulées pour votre rôle de lecture.",
          bannerTitle: "Lecture {{persona}}",
          register: {
            decideur: "Des arbitrages : réallouer, exiger, décider.",
            pmu: "Des actions opérationnelles : compléter un dispositif, documenter un mécanisme.",
            analyste:
              "Des travaux d'instruction : documenter une variable, vérifier une contradiction.",
          },
          listTitle: "Actions ({{count}})",
          listDescription:
            "Les mêmes actions pour les trois rôles, reformulées pour chacun : changer de rôle ne recalcule rien.",
          because: "Recommandée parce que {{reason}}.",
          empty: {
            completed:
              "Aucune action : l'IA n'a proposé aucune action étayée pour ce run.",
            not_needed:
              "Aucune action : aucune faiblesse, alerte ni critère non conclu n'a été retenu.",
            disabled:
              "Plan d'action non généré : l'IA était désactivée lors du calcul.",
            failed:
              "Plan d'action non généré : la rédaction par l'IA a échoué lors du calcul.",
          },
        },
        severity: { mineure: "Mineure", majeure: "Majeure" },
        alertStatus: {
          a_instruire: "À instruire",
          instruite: "Instruite",
        },
        evidence: {
          title: "Preuves",
          position: "Preuve {{current}}/{{total}}",
          unavailable: "Preuve indisponible",
          page: "Page",
          criterion: "Critère",
          pillar: "Pilier",
          question: "Question",
          answer: "Réponse",
          variable: "Variable évaluée",
          confidence: "Confiance corpus",
          interpretation: "Ce que dit la source",
          previous: "Précédente",
          next: "Suivante",
          openDocument: "Ouvrir dans le document",
          viewer: {
            notHighlighted:
              "Passage non retrouvé dans la page (scan ou tableau) : document ouvert à la page citée",
            error: "Impossible d'afficher le document.",
            loading: "Chargement du document…",
            original: "Ouvrir le fichier d'origine",
            notPdf: "Aperçu intégré disponible pour les PDF uniquement.",
          },
          showForPillar: "Voir les preuves de {{name}}",
          pillarSummary_one:
            "{{count}} preuve · note {{score}}/100 · confiance {{confidence}} %",
          pillarSummary_other:
            "{{count}} preuves · note {{score}}/100 · confiance {{confidence}} %",
          noneForScore: "Aucune preuve rattachée à cette note.",
          loadError: "Impossible de charger les preuves.",
        },
        citations: {
          source: "Source {{number}}",
          unavailable: "Source indisponible",
        },
        interpretation: {
          pillar: "Interprétation du pilier",
          unavailable: "Interprétation indisponible",
        },
      },
      billing: {
        firstWorkspace: {
          title: "Votre abonnement est actif",
          description:
            "Créez votre premier espace de travail pour lancer votre première évaluation.",
          action: "Créer mon premier espace",
        },
        eyebrow: "Organisation",
        title: "Facturation",
        description:
          "Offre, évaluations consommées sur la période, factures et coordonnées de facturation de votre organisation.",
        banner: {
          checkoutPending:
            "Paiement reçu : activation de l'abonnement en cours…",
          checkoutSlow:
            "Le paiement est enregistré chez Stripe ; l'abonnement apparaîtra ici dans quelques minutes.",
          checkoutCanceled:
            "Souscription interrompue : aucun paiement n'a été effectué.",
          pastDue:
            "Le dernier paiement a échoué. Mettez à jour votre moyen de paiement pour conserver l'accès.",
          endsSoon: "Abonnement résilié : il reste actif jusqu'au {{date}}.",
          activated: "Abonnement activé.",
        },
        plan: {
          title: "Offre en cours",
          none: "Aucun abonnement en cours.",
          period: "Du {{start}} au {{end}}",
          price: "{{amount}} HT",
          renewal: "renouvellement automatique",
          noRenewal: "sans renouvellement",
          manage: "Gérer le paiement",
        },
        status: {
          trialing: "Pilote",
          active: "Actif",
          past_due: "Paiement en retard",
          canceled: "Résilié",
        },
        source: {
          manual: "Contrat",
          stripe: "En ligne",
        },
        quota: {
          title: "Évaluations",
          usage: "{{used}} sur {{included}}",
          unlimited: "{{used}} · volume non plafonné",
          hint: "Une évaluation est un espace créé pendant la période de l'abonnement.",
        },
        plans: {
          title: "Choisir une offre",
          perYear: "{{amount}} HT / an",
          onQuote: "Sur devis",
          evaluations_one: "{{count}} évaluation par an",
          evaluations_other: "{{count}} évaluations par an",
          unlimited: "Volume d'évaluations non plafonné",
          subscribe: "Souscrire",
          redirecting: "Redirection…",
          bespoke:
            "Volume, accompagnement et conditions adaptés à votre organisation.",
          contact: "Nous contacter",
          contactSubject: "Offre {{plan}}",
          taxNote:
            "Prix hors taxes, facturés annuellement. Paiement par carte ou prélèvement SEPA via Stripe ; la TVA est calculée selon votre pays et votre numéro de TVA.",
        },
        invoices: {
          title: "Factures",
          empty: "Aucune facture émise.",
          number: "Numéro",
          label: "Libellé",
          issuedOn: "Date",
          amount: "HT",
          tax: "TVA",
          total: "TTC",
          status: "Statut",
          download: "Télécharger",
          downloadNumber: "Télécharger la facture {{number}}",
          overdue: "En retard",
          statuses: {
            issued: "À régler",
            paid: "Payée",
            void: "Annulée",
          },
        },
        contact: {
          title: "Coordonnées de facturation",
          email: "E-mail de facturation",
          address: "Adresse",
          vat: "Numéro de TVA intracommunautaire",
          managedByStripe:
            "Ces coordonnées se modifient depuis « Gérer le paiement ».",
          managedByTeam:
            "Pour modifier ces coordonnées, contactez l'équipe Themiros.",
        },
        errors: {
          default: "Une erreur est survenue. Réessayez dans un instant.",
          ORGANIZATION_ADMIN_REQUIRED:
            "La facturation est réservée aux administrateurs de l'organisation.",
          MANUAL_CONTRACT_ACTIVE:
            "Votre contrat en cours se modifie avec l'équipe Themiros.",
          ALREADY_SUBSCRIBED:
            "Un abonnement est déjà en cours : gérez-le depuis « Gérer le paiement ».",
          PLAN_NOT_SELF_SERVE: "Cette offre se souscrit sur devis.",
          BILLING_NOT_CONFIGURED:
            "La souscription en ligne n'est pas encore disponible.",
          BILLING_CUSTOMER_MISSING:
            "Aucun paiement en ligne n'est associé à l'organisation.",
          BILLING_EMAIL_INVALID:
            "L'adresse e-mail de facturation est invalide.",
          INVOICE_NOT_FOUND: "Facture introuvable.",
          INVOICE_PDF_UNAVAILABLE:
            "Le PDF de cette facture n'est pas encore disponible.",
          STRIPE_UNAVAILABLE: "Stripe est momentanément injoignable.",
          STRIPE_PRICE_MISSING:
            "Le prix de cette offre n'est pas configuré. Contactez-nous.",
          STRIPE_REQUEST_FAILED: "Stripe a refusé la demande. Réessayez.",
        },
      },
      usage: {
        eyebrow: "Espace",
        title: "Consommation IA",
        description:
          "Tokens facturés par OpenAI pour cet espace et coût correspondant.",
        descriptionSince:
          "Tokens facturés par OpenAI pour cet espace et coût correspondant, depuis le {{date}}.",
        loadError: "Impossible de charger la consommation IA.",
        empty: "Aucune consommation IA enregistrée pour cet espace.",
        total: {
          cost: "Coût total",
          calls_one: "{{count}} appel au modèle",
          calls_other: "{{count}} appels au modèle",
          completion: "Tokens de rédaction",
          completionHint: "Génération du cadre, notes, alertes, synthèse",
          embedding: "Tokens d'embeddings",
          embeddingHint: "Documents, cadre et recherche des extraits",
        },
        unpriced:
          "Les coûts sont à 0 : les tarifs OpenAI ne sont pas renseignés dans la configuration de l'API (OPENAI_*_COST_EUR_PER_MILLION). Les tokens, eux, sont exacts.",
        bySource: "Par source",
        byRun: "Par analyse",
        partialSplit:
          "« — » en sortie : détail entrée / sortie inconnu pour les générations antérieures au suivi ; la colonne Entrée donne alors le total.",
        note: "Tokens tels que facturés par OpenAI. Le coût est calculé avec les tarifs configurés au moment de chaque appel. Les embeddings ne sont comptés que depuis la mise en place de ce suivi.",
        columns: {
          source: "Source",
          model: "Modèle",
          calls: "Appels",
          input: "Entrée",
          output: "Sortie",
          cost: "Coût",
          run: "Analyse du",
          status: "Statut",
          completion: "Rédaction",
          embedding: "Embeddings",
        },
        sources: {
          pillar_generation: "Génération du cadre",
          ingestion: "Import des documents",
          classification: "Classification du corpus",
          layer_b_search: "Recherche des extraits (couche B)",
          reading: "Lecture des documents (interprétations)",
          layer_b: "Notes évaluatives (couche B)",
          layer_c: "Qualification des alertes (couche C)",
          restitution: "Synthèse et plan d'action",
        },
      },
      exports: {
        title: "Exports",
        description:
          "Le dernier run terminé, en rapport PDF, document Word retravaillable ou tableau. Les limites du corpus y figurent toujours.",
        empty: "Lancez une analyse pour pouvoir l'exporter.",
        loadError: "Impossible de charger le dernier run.",
        retry: "Réessayer",
        demo: "Données de démonstration : l'export est désactivé.",
        run: {
          title: "Run exporté",
          date: "Date du run",
          corpus: "Corpus",
          documents_one: "{{count}} document",
          documents_other: "{{count}} documents",
          validation: "Validation humaine",
          notValidated: "Non validé : l'export le mentionne.",
        },
        formatsTitle: "Formats",
        formatsDescription:
          "Le plan d'action est rédigé pour votre rôle de lecture : {{persona}}.",
        formats: {
          pdf: {
            name: "PDF",
            description:
              "Rapport mis en forme, à diffuser tel quel. Les preuves figurent en notes numérotées.",
          },
          docx: {
            name: "Word",
            description:
              "Même rapport en document retravaillable, pour l'intégrer à vos livrables.",
          },
          xlsx: {
            name: "Excel",
            description:
              "Un onglet par écran : comparatif, variables, critères, alertes, synthèse, plan d'action, preuves.",
          },
          csv: {
            name: "CSV",
            description:
              "Tableau unique, une ligne par élément, la couche (A, B, C) en première colonne.",
          },
        },
        action: "Télécharger",
        exporting: "Export en cours…",
        done: "Export {{format}} téléchargé.",
        error: "L'export a échoué.",
        failed: "Échec de l'export. Réessayez.",
        contents: {
          title: "Contenu de l'export",
          sections: {
            overview: "Comparatif général",
            pillars:
              "Piliers : scores objectivés (couche A), avec leurs variables",
            criteria:
              "Critères : notes évaluatives (couche B), conclues ou non",
            alerts: "Alertes de cohérence (couche C) et leur instruction",
            synthesis: "Synthèse et conclusion",
            actions: "Plan d'action pour votre rôle de lecture",
            notes:
              "Notes : document et page de chaque preuve, avec la date du run et la version du moteur",
          },
          limits:
            "Les limites du corpus et les sections non conclues ouvrent toujours le rapport. Un run exploratoire porte le bandeau d'avertissement en première page.",
          audit:
            "Chaque export est inscrit au journal d'audit : format, run, auteur et horodatage.",
        },
      },
      audit: {
        title: "Journal d'audit",
        description:
          "Mémoire de l'espace : chaque opération significative, humaine ou du moteur, avec ses valeurs avant et après. Les échecs y figurent au même titre que les succès.",
        appendOnly:
          "Journal en ajout seul : aucun événement ne peut être modifié ni supprimé. Une correction est un nouvel événement.",
        export: "Exporter le journal",
        exporting: "Export en cours…",
        exportDone_one: "{{count}} événement exporté.",
        exportDone_other: "{{count}} événements exportés.",
        exportError: "L'export du journal a échoué.",
        loadError: "Impossible de charger le journal d'audit.",
        retry: "Réessayer",
        empty: "Aucun événement n'est encore enregistré pour cet espace.",
        emptyFiltered: "Aucun événement ne correspond à ces filtres.",
        count_one: "{{count}} événement affiché",
        count_other: "{{count}} événements affichés",
        loadMore: "Afficher plus",
        details: "Détails",
        failed: "Échec",
        succeeded: "Succès",
        engine: "Moteur",
        deletedUser: "Compte supprimé",
        run: "Run",
        engineVersion: "moteur {{version}}",
        field: "Champ",
        before: "Avant",
        after: "Après",
        metadata: "Métadonnées",
        filters: {
          type: "Type d'événement",
          allTypes: "Tous les types",
          actor: "Acteur",
          allActors: "Tous les acteurs",
          from: "Du",
          to: "Au",
          failuresOnly: "Échecs uniquement",
          reset: "Effacer les filtres",
        },
        categories: {
          framework: "Cadre",
          corpus: "Corpus",
          run: "Analyse",
          alert: "Alertes",
          ai: "Appel IA",
          export: "Export",
        },
        objects: {
          document: "Document",
          run: "Run",
          layer_c_alert: "Alerte",
          framework: "Cadre",
          prompt: "Prompt",
          approach: "Approche",
          pillar: "Pilier",
          ingestion_settings: "Réglages d'ingestion",
          critical_mass_settings: "Réglages de masse critique",
          audit_log: "Journal d'audit",
        },
        operations: {
          approach_created: "Approche proposée",
          approach_modified: "Approche modifiée",
          approach_confirmed: "Approche confirmée",
          approach_status_changed: "Statut de l'approche modifié",
          criterion_added: "Critère ajouté à l'approche",
          criterion_modified: "Critère de l'approche modifié",
          criterion_removed: "Critère retiré de l'approche",
          framework_created: "Cadre créé",
          framework_validated: "Cadre validé",
          framework_status_changed: "Statut du cadre modifié",
          pillar_added: "Pilier ajouté",
          pillar_modified: "Pilier modifié",
          pillar_removed: "Pilier retiré",
          run_created: "Analyse lancée",
          run_completed: "Analyse terminée",
          run_failed: "Échec de l'analyse",
          run_validated: "Run validé humainement",
          rag_query: "Recherche de preuves",
          corpus_classified: "Corpus classé par pilier",
          ingestion_settings_updated: "Réglages d'ingestion modifiés",
          critical_mass_settings_updated: "Réglages de masse critique modifiés",
          alert_instructed: "Alerte instruite",
          prompt_call: "Appel au modèle",
          audit_log_exported: "Journal d'audit exporté",
          report_exported: "Rapport du run exporté",
          report_export_failed: "Échec de l'export du rapport",
        },
        csv: {
          createdAt: "Horodatage",
          category: "Type",
          operationCode: "Code opération",
          operation: "Opération",
          outcome: "Résultat",
          actorType: "Type d'acteur",
          actor: "Acteur",
          objectType: "Type d'objet",
          objectId: "Identifiant de l'objet",
          runId: "Run",
          engineVersion: "Version du moteur",
          eventId: "Identifiant de l'événement",
        },
      },
      team: {
        invite: {
          button: "Inviter un collaborateur",
          title: "Inviter un collaborateur",
          description:
            "Un lien de connexion lui sera envoyé par e-mail. Il aura accès à tous les espaces de l'organisation, présents et à venir ; son rôle détermine ce qu'il y voit.",
          email: "Adresse e-mail",
          emailPlaceholder: "prenom.nom@organisation.org",
          fullName: "Nom complet (facultatif)",
          role: "Rôle",
          adminDescription:
            "Tout le détail, plus la gestion des espaces, de l'équipe et de la facturation.",
          cancel: "Annuler",
          submit: "Envoyer l'invitation",
          sent: "Invitation envoyée à {{email}}",
          attached: "{{email}} a été ajouté à l'organisation",
          errors: {
            INVITATION_ALREADY_EXISTS:
              "Une invitation est déjà en attente pour cette adresse.",
            USER_ALREADY_IN_ORGANIZATION:
              "Cette personne fait déjà partie de l'organisation.",
            USER_IN_OTHER_ORGANIZATION:
              "Cette adresse est rattachée à une autre organisation.",
            DATABASE_ACCESS_DENIED:
              "Seul un administrateur de l'organisation peut inviter.",
            INVITATION_EMAIL_FAILED:
              "L'e-mail n'a pas pu partir. Réessayez dans un instant.",
            INVITATION_NOT_CONFIGURED:
              "L'envoi des invitations n'est pas encore configuré.",
            generic: "L'invitation n'a pas pu être envoyée.",
          },
        },
        screen: {
          eyebrow: "Organisation",
          title: "Équipe",
          description:
            "Les collaborateurs de l'organisation et les invitations en attente. Le rôle décide de ce que chacun voit dans tous les espaces.",
          adminOnly: "Réservé aux administrateurs de l'organisation.",
          members: "Membres ({{count}})",
          invitations: "Invitations en attente ({{count}})",
          noInvitations: "Aucune invitation en attente.",
          you: "Vous",
          columns: {
            member: "Membre",
            email: "Adresse",
            role: "Rôle",
            status: "Statut",
            lastSignIn: "Dernière connexion",
            workspaces: "Espaces",
            sentAt: "Envoyée le",
            invitedBy: "Invité par",
            actions: "Actions",
          },
          status: {
            active: "Actif",
            blocked: "Bloqué",
            neverSignedIn: "Jamais connecté",
            pending: "En attente",
            expired: "Expirée",
          },
          actions: {
            block: "Bloquer l'accès",
            unblock: "Débloquer",
            delete: "Supprimer le compte",
            resend: "Renvoyer l'invitation",
            revoke: "Annuler l'invitation",
          },
          confirm: {
            block: {
              title: "Bloquer l'accès ?",
              description:
                "{{name}} ne pourra plus se connecter. Rien n'est effacé : vous pourrez le débloquer à tout moment.",
              confirm: "Bloquer",
            },
            delete: {
              title: "Supprimer le compte ?",
              description:
                "Le compte de {{name}} sera supprimé définitivement. Si cette personne a déjà produit des données, la suppression est refusée : bloquez-la plutôt.",
              confirm: "Supprimer",
            },
            revoke: {
              title: "Annuler l'invitation ?",
              description:
                "Le lien envoyé à {{name}} ne fonctionnera plus. Vous pourrez l'inviter de nouveau.",
              confirm: "Annuler l'invitation",
            },
          },
          success: {
            role: "Rôle de {{name}} mis à jour",
            block: "{{name}} est bloqué",
            unblock: "{{name}} est débloqué",
            delete: "Compte de {{name}} supprimé",
            resend: "Nouvelle invitation envoyée à {{name}}",
            revoke: "Invitation de {{name}} annulée",
          },
          errors: {
            CANNOT_MANAGE_SELF:
              "Vous ne pouvez pas modifier votre propre compte ici.",
            CANNOT_MANAGE_SUPERADMIN:
              "Ce compte appartient à l'équipe Themiros : il se gère depuis le backoffice.",
            MEMBER_NOT_FOUND:
              "Ce membre ne fait plus partie de l'organisation.",
            PROFILE_HAS_RECORDS:
              "Ce membre a déjà produit des données : il ne peut pas être supprimé. Bloquez-le plutôt.",
            INVITATION_NOT_FOUND: "Cette invitation n'existe plus.",
            INVITATION_NOT_PENDING: "Cette invitation n'est plus en attente.",
            INVITATION_EMAIL_FAILED:
              "L'e-mail n'a pas pu partir. Réessayez dans un instant.",
            INVITATION_NOT_CONFIGURED:
              "L'envoi des invitations n'est pas encore configuré.",
            USER_BAN_FAILED:
              "Le blocage n'a pas pu être appliqué. Réessayez dans un instant.",
            generic: "L'action n'a pas pu aboutir. Réessayez.",
          },
        },
        accept: {
          loading: "Ouverture de l'invitation…",
          title: "Rejoindre {{organization}}",
          byInviter: "{{inviter}} vous invite en tant que {{role}}.",
          asRole: "Vous êtes invité en tant que {{role}}.",
          fullName: "Nom complet",
          newPassword: "Choisissez un mot de passe (8 caractères min.)",
          confirmPassword: "Confirmez le mot de passe",
          passwordMismatch: "Les deux mots de passe ne correspondent pas.",
          existingAccount:
            "Un compte existe déjà pour cette adresse : connectez-vous pour accepter.",
          otherAccount:
            "Vous êtes connecté en tant que {{current}}. Cette invitation est destinée à {{email}}.",
          signOut: "Se déconnecter",
          submit: "Rejoindre l'équipe",
          success: "Bienvenue dans {{organization}}",
          unavailableTitle: "Invitation indisponible",
          errors: {
            INVITATION_NOT_FOUND:
              "Ce lien est invalide ou a été remplacé par une invitation plus récente.",
            INVITATION_EXPIRED:
              "Ce lien a expiré. Demandez à l'administrateur de vous inviter à nouveau.",
            INVITATION_REVOKED: "Cette invitation a été annulée.",
            INVITATION_ALREADY_ACCEPTED:
              "Cette invitation a déjà été acceptée : connectez-vous.",
            INVITATION_EMAIL_MISMATCH:
              "Connectez-vous avec l'adresse à laquelle l'invitation a été envoyée.",
            INVITATION_SIGN_IN_REQUIRED:
              "Un compte existe déjà pour cette adresse : connectez-vous.",
            USER_IN_OTHER_ORGANIZATION:
              "Cette adresse est rattachée à une autre organisation.",
            WEAK_PASSWORD: "Mot de passe trop faible.",
            signIn: "Mot de passe incorrect.",
            generic: "L'invitation n'a pas pu être acceptée. Réessayez.",
          },
        },
      },
      placeholder: {
        description: "Cet écran arrive dans un prochain sprint.",
      },
      footer: {
        legalNotice: "Mentions légales",
        privacyPolicy: "Politique de confidentialité",
        copyright: "Tous droits réservés.",
      },
    },
  },
  en: {
    translation: {
      brand: { name: "Themiros" },
      company: { name: "EvoranQ" },
      auth: {
        login: {
          description: "Sign in to access your dashboard.",
          emailLabel: "Email address",
          emailPlaceholder: "you@example.com",
          passwordLabel: "Password",
          passwordPlaceholder: "Your password",
          showPassword: "Show password",
          hidePassword: "Hide password",
          submit: "Sign in",
          forgotPassword: "Forgot password?",
          success: "Signed in successfully.",
          failure: "Unable to sign in. Please check your credentials.",
          noAccount: "No account yet?",
          createAccount: "Create an organization",
        },
        signup: {
          title: "Create your organization",
          description:
            "Set up your organization's space and its administrator account.",
          organizationSection: "Organization",
          organizationNameLabel: "Organization name",
          organizationTypeLabel: "Type",
          countryLabel: "Country",
          optional: "optional",
          selectPlaceholder: "Select",
          organizationTypes: {
            government: "Government",
            donor: "Donor",
            ngo: "NGO",
            agency: "Agency",
            regional: "Regional organization",
          },
          adminSection: "Administrator",
          adminHint:
            "This account manages the organization: it creates workspaces and invites members.",
          fullNameLabel: "Full name",
          passwordConfirmationLabel: "Confirm password",
          passwordHint: "At least {{count}} characters.",
          terms: "I accept the terms of use and the privacy policy.",
          submit: "Create organization",
          hasAccount: "Already have an account?",
          success: "Organization created.",
          failure: "Unable to create the organization. Please try again.",
          errors: {
            organizationName: "Enter the organization name.",
            fullName: "Enter your full name.",
            passwordLength:
              "The password must be at least {{count}} characters.",
            passwordMismatch: "Passwords do not match.",
            terms: "Accept the terms of use to continue.",
            alreadyRegistered:
              "An account already exists with this address. Please sign in.",
            disposableEmail:
              "Disposable email addresses are not accepted. Use your work address.",
            weakPassword:
              "This password is too weak. Choose a longer or more varied one.",
            invalid: "Some fields are invalid. Please check the form.",
            tooManyAttempts:
              "Too many attempts. Please wait a few minutes before trying again.",
            unavailable:
              "Sign-up is temporarily unavailable. Please try again later.",
          },
          confirm: {
            loading: "Confirming your email address…",
            success: "Email confirmed. Welcome to Themiros.",
            invalidTitle: "Invalid or expired link",
            invalidDescription:
              "This confirmation link is no longer valid. Sign up again with the same address to receive a new one.",
            backToSignup: "Back to sign-up",
          },
          confirmation: {
            title: "Check your inbox",
            description:
              "If this address can be used, an email has just been sent to {{email}}. Open the link it contains to activate your administrator account.",
            backToLogin: "Back to sign in",
          },
        },
        logout: "Sign out",
      },
      account: {
        fallbackName: "My account",
        profile: "Profile",
        aiUsage: "AI usage",
        billing: "Billing",
        team: "Team",
        email: "Email address",
        profilePage: {
          memberSince: "Member since {{date}}",
          notProvided: "Not provided",
          save: "Save",
          roles: { superadmin: "Superadmin", admin: "Administrator" },
          identity: {
            title: "Identity",
            fullName: "Full name",
            role: "Role",
            saved: "Name updated.",
            saveFailed: "The name could not be saved. Try again.",
          },
          organization: {
            title: "Organization",
            description: "To change these details, contact the Themiros team.",
            adminDescription:
              "As an administrator, you can rename the organization. To change its type or country, contact the Themiros team.",
            saved: "Organization name updated.",
            saveFailed: "The organization name could not be saved. Try again.",
            name: "Name",
            type: "Type",
            country: "Country",
            none: "This account is not linked to any organization.",
          },
          security: {
            title: "Password",
            description: "Choose a new password to sign in to Themiros.",
            newPassword: "New password",
            confirmPassword: "Confirmation",
            submit: "Change password",
            saved: "Password changed.",
            errors: {
              length:
                "The password must be at least {{count}} characters long.",
              mismatch: "The two passwords do not match.",
              samePassword:
                "The new password must differ from the current one.",
              weak: "This password is too weak. Choose a longer or more varied one.",
              reauthentication:
                "For security reasons, sign out and sign back in before changing your password.",
              failed: "The password could not be changed. Try again.",
            },
          },
        },
        theme: {
          label: "Theme",
          dark: "Dark",
          light: "Light",
        },
        language: { label: "Language" },
      },
      nav: {
        open: "Open navigation",
        close: "Close navigation",
        sections: {
          corpus: "Corpus",
          evaluation: "Evaluation",
          governance: "Governance",
        },
        items: {
          workspaces: "Workspaces",
          corpus: "Corpus",
          documents: "Document review",
          framework: "Evaluation framework",
          approach: "Evaluation approach",
          recommendedApproach: "Recommended approach",
          pillarGeneration: "Pillar generation",
          brief: "Framework brief",
          pillars: "Pillars",
          criteria: "Criteria and questions",
          analysis: "Analysis",
          overview: "General comparison",
          layerA: "Pillars",
          layerB: "Criteria",
          layerC: "Alerts",
          plan: "Reporting",
          synthesis: "Synthesis",
          actions: "Action plan",
          audit: "Audit log",
          exports: "Exports",
          settings: "Evaluation framework",
          fingerprint: "Semantic fingerprint",
        },
      },
      personas: {
        label: "Reading role",
        decideur: {
          name: "Decision maker",
          description: "Analysis, action plan and exports only.",
        },
        pmu: {
          name: "Project manager / PMU",
          description: "Full control of the workspace and corpus.",
        },
        analyste: {
          name: "Analyst",
          description: "Full detail: criteria, variables, audit log.",
        },
      },
      workspaces: {
        eyebrow: "Dashboard",
        title: "Workspaces",
        create: "Create workspace",
        objectType: {
          policy: "Policy",
          program: "Programme",
          project: "Project",
        },
        framework: {
          draft: "Framework not validated",
          validated: "Framework validated",
          locked: "Framework locked",
        },
        card: {
          documents_one: "{{count}} document",
          documents_other: "{{count}} documents",
          noRun: "No analysis yet",
          noOrganization: "No organization set",
        },
        switcher: {
          label: "Your workspaces",
          none: "No workspace open",
          selectPrompt: "Select a workspace",
          manage: "Manage workspaces",
        },
        empty: {
          title: "No workspace yet",
          description: "Create a workspace to start your first evaluation.",
          action: "Create your first workspace",
        },
        welcome: {
          eyebrow: "Getting started",
          title: "Welcome to {{brand}}",
          description:
            "Create your first workspace to start analysing your programmes, projects and public policies.",
          action: "Create my workspace",
          hint: "3 steps · editable anytime in settings",
          steps: {
            1: "Name the evaluation, linked to your organization.",
            2: "Country, funders, themes and expected languages.",
            3: "Programme stage, years and versions to evaluate.",
          },
        },
        access: {
          loadingEyebrow: "Workspaces",
          loadingTitle: "Checking your workspaces...",
          loadingDescription:
            "We are preparing the environment linked to your account.",
        },
        entitlement: {
          SUBSCRIPTION_REQUIRED: {
            title: "A subscription is required",
            description:
              "Each workspace counts as one evaluation of your subscription. Choose a plan to create your first workspace.",
            action: "Choose a plan",
          },
          SUBSCRIPTION_PAST_DUE: {
            title: "Payment pending",
            description:
              "The last payment for your subscription failed. Update your payment method to create new workspaces; your existing workspaces remain available.",
            action: "Manage billing",
          },
          EVALUATION_QUOTA_REACHED: {
            title: "Evaluation quota reached",
            description:
              "Your subscription includes {{included}} evaluation(s) for the period, all used ({{used}}/{{included}}). Upgrade your plan to create more.",
            action: "View plans",
          },
          contactAdmin:
            "Contact your organization's administrator to activate or extend the subscription.",
          contactSales:
            "Contact the Themiros team to activate or extend your subscription.",
        },
        creation: {
          eyebrow: "New workspace",
          onboardingEyebrow: "Welcome to Themiros",
          title: "Create a workspace",
          onboardingTitle: "Set up your first workspace",
          description:
            "Enter the main evaluation details. You can change them later in settings.",
          progressLabel: "Workspace creation progress",
          steps: {
            1: {
              label: "Identity",
              title: "Identify the workspace",
              description:
                "Give the evaluation a clear name. The organization is automatically inherited from your account.",
              whyTitle: "Why this step?",
              why: "The workspace identity helps your team find the evaluation without duplicating information already held by your account.",
              points: {
                1: "The organization is retrieved automatically from your account.",
                2: "The name appears in navigation, exports and the audit log.",
                3: "Programme remains the only object type available in the MVP.",
              },
            },
            2: {
              label: "Scope",
              title: "Define the scope",
              description:
                "This information is used to automatically check the relevance of uploaded documents.",
              whyTitle: "How will this information be used?",
              why: "It forms the evaluation's semantic fingerprint. Every imported document is compared with this scope before entering the corpus.",
              points: {
                1: "The country helps detect documents outside the geographical scope.",
                2: "The main funder guides the recommended methodological framework.",
                3: "Themes and languages improve relevance checks.",
              },
            },
            3: {
              label: "Cycle and phase",
              title: "Set the timeline",
              description:
                "The stage and years help tailor the evaluation approach. The phase identifies which part of the programme is evaluated.",
              whyTitle: "How does this affect the evaluation?",
              why: "The programme cycle determines which questions are relevant and prevents a programme in design from being assessed like a closed programme.",
              points: {
                1: "The stage and years inform the recommended approach.",
                2: "The phase specifies which part of the programme is evaluated (I to IV).",
                3: "A single phase is selected per workspace.",
              },
            },
          },
          nameLabel: "Workspace name",
          namePlaceholder: "E.g. Health Programme 2026",
          nameHelp: "Choose a name that your team members can easily identify.",
          organizationLabel: "Organization",
          organizationPlaceholder: "E.g. Ministry of Health",
          organizationHelp:
            "The workspace will be linked to your account organization.",
          organizationAutomatic:
            "This organization comes from your account and is applied automatically.",
          organizationMissing: "No organization linked",
          objectTypeLabel: "Evaluated object type",
          objectTypeHelp:
            "Choose the module that matches the object to assess.",
          modules: {
            program: {
              name: "Programme",
              description: "Assess a programme and its different versions.",
            },
            project: {
              name: "Project",
              description: "Assess a project with a defined timeline.",
            },
            policy: {
              name: "Policy",
              description: "Assess a public policy or strategy.",
            },
          },
          comingSoon: "Coming soon",
          countryLabel: "Target country",
          countryPlaceholder: "Select a country",
          financiersLabel: "Funders",
          financiersHelp:
            "Choose the main funder that will determine the framework, then add any co-funders.",
          financierSelectLabel: "Select a funder",
          financierPlaceholder: "Select a funder",
          financierOptions: {
            GCF: "Green Climate Fund (GCF)",
            AFD: "French Development Agency (AFD)",
            WB: "World Bank",
            FIDA: "IFAD",
            PNUD: "UNDP",
            UE: "European Union",
            FEM: "Global Environment Facility (GEF)",
            AF: "Adaptation Fund",
            OTHER: "Other funder",
          },
          otherFinancierLabel: "Other funder name",
          otherFinancierPlaceholder: "Enter the funder name",
          mainFinancier: "Main funder",
          coFinancier: "Co-funder",
          principal: "Set as main funder",
          addFinancier: "Add a funder",
          addCoFinancier: "Add a co-funder",
          remove: "Remove",
          themesLabel: "Main themes",
          customThemeLabel: "Other main theme",
          customThemePlaceholder: "E.g. Health, education, governance",
          addTheme: "Add",
          removeTheme: "Remove the {{theme}} theme",
          themeAlreadyAdded: "This theme has already been added.",
          themes: {
            agriculture: "Agriculture",
            water: "Water",
            nature: "Nature-based solutions",
            gender: "Gender",
            energy: "Energy",
          },
          languagesLabel: "Expected languages",
          languages: {
            fr: "French",
            en: "English",
            pt: "Portuguese",
            es: "Spanish",
          },
          stageLabel: "Cycle stage",
          stages: {
            design: "Design",
            pre_launch: "Before launch",
            implementation: "Implementation",
            mid_term: "Mid-term",
            closing: "Closing",
            post_closure: "After closing",
            cross_cutting: "Cross-cutting",
          },
          stageDescriptions: {
            design:
              "Ex-ante evaluation, feasibility study (appraisal), impact study or regulatory impact assessment (RIA).",
            pre_launch: "Evaluability assessment or baseline study.",
            implementation:
              "Monitoring, formative or process evaluation, or real-time evaluation.",
            mid_term: "Mid-term review or evaluation.",
            closing:
              "Final evaluation or completion report, such as a World Bank ICR.",
            post_closure: "Ex-post, impact or sustainability evaluation.",
            cross_cutting:
              "Cross-cutting evaluation spanning several stages of the cycle.",
          },
          startYearLabel: "Start year",
          endYearLabel: "End year",
          versionsLabel: "Programme phase",
          versionsHelp: "Select the programme phase covered by the evaluation.",
          phaseOption: "Phase {{phase}}",
          previous: "Previous",
          next: "Continue",
          validation: {
            identity: "Enter the workspace name.",
            organizationMissing:
              "Your account must be linked to an organization before creating a workspace.",
            fingerprint:
              "Enter the country, funders, at least one theme and one language.",
            timeline: "Check the programme stage and years.",
          },
          summary: {
            eyebrow: "Summary",
            mainFinancier: "Main funder",
            principal: "main",
            period: "Period",
          },
          generation: {
            eyebrow: "Final step",
            title: "Your workspace is ready to be created",
            description:
              "Review the summary, then create your workspace. You can then choose the evaluation approach best suited to your programme.",
            completeTitle: "Your workspace is ready",
            completeDescription:
              "The workspace has been created. You can now continue setting up the evaluation.",
            launch: "Create workspace",
            running: "Creating workspace...",
            retry: "Try again",
            edit: "Edit information",
            openWorkspace: "Open workspace",
            error:
              "The workspace could not be created. You can try again without losing the information you entered.",
            steps: {
              identity: {
                title: "Workspace information",
                description: "The name and organization are defined.",
              },
              scope: {
                title: "Evaluation scope",
                description:
                  "The country, funders, themes and languages are provided.",
              },
              timeline: {
                title: "Cycle and phase",
                description:
                  "The stage, period and programme phases are specified.",
              },
              workspace: {
                title: "Workspace creation",
                description:
                  "The information is saved before choosing the evaluation approach.",
              },
            },
          },
          optional: "(optional)",
          submit: "Create workspace",
          submitting: "Creating...",
          cancel: "Cancel",
          back: "Back to workspaces",
          success: "Workspace created.",
          error:
            "Unable to create the workspace. Check the details and try again.",
        },
        settings: {
          eyebrow: "Workspace settings",
          title: "General information",
          description: "Edit the identity, scope and cycle of this workspace.",
          identityTitle: "Identity",
          identityDescription:
            "The name appears in navigation, exports and the audit log.",
          scopeTitle: "Scope",
          scopeDescription:
            "This information makes up the evaluation's semantic fingerprint.",
          cycleTitle: "Programme cycle",
          cycleDescription:
            "The timeline is used to tailor the evaluation approach.",
          adminOnly: "Only administrators can edit or delete this workspace.",
          save: "Save changes",
          saving: "Saving...",
          saveSuccess: "The workspace information has been updated.",
          saveError: "Unable to save the changes.",
          loadError: "Unable to load the workspace information.",
          validation: "Complete all required fields and check the years.",
          dangerTitle: "Danger zone",
          dangerDescription:
            "Deletion is permanent and removes all data associated with this workspace.",
          deleteConfirmation: "Enter “{{name}}” to confirm deletion.",
          deleteAction: "Delete workspace",
          cancelDelete: "Cancel",
          deleteSuccess: "The workspace has been deleted.",
          deleteError: "Unable to delete the workspace.",
        },
        error: {
          title: "Your workspaces are unavailable",
          description:
            "We could not load your workspaces. Please try again in a moment.",
          retry: "Retry",
        },
      },
      approach: {
        flow: {
          exit: "Exit setup",
          progress: "Framework setup progress",
          steps: {
            approach: "Approach",
            generation: "Generation",
            pillars: "Pillar validation",
          },
        },
        eyebrow: "Evaluation engine",
        title: "Recommended approach",
        description:
          "Review the evaluation method proposed for {{workspace}}. It is calculated from the workspace information and your answers, without generative AI.",
        loading: "Computing the recommended approach...",
        error: "The approach cannot be computed",
        retry: "Retry",
        recomputed: "Transparent calculation, no AI",
        deterministic: "Deterministic rule",
        recommendationsStep: "Step 1",
        recommendationsTitle: "Review the proposed approach",
        recommendationsDescription:
          "These six recommendations define how the evaluation will be conducted. Select a card to understand its calculation.",
        recommended: "Recommended",
        recalculated: "Recalculated",
        seeWhy: "See why",
        recommendationRationale: "Recommendation rationale",
        ruleApplied: "Rule applied: {{rule}}",
        ruleExplanation: "Business rule",
        ruleDescriptions: {
          framework:
            "The main funder selects the latest active framework that matches it. If no framework is recognized, the Themiros framework is used.",
          cycle:
            "The declared stage determines the evaluation cycle first. For a cross-cutting evaluation, progress between the start and end years determines ongoing, mid-term or final.",
          instrument:
            "The object type, geographic scale, number of actors and number of themes determine the instrument module and subtype.",
          complexity:
            "The score adds five factors: scale, actors, themes, object type and budget. Scores 0–3 are simple, 4–6 complicated and 7–10 complex.",
          nature:
            "The user's relationship to the object, reading role and number of funders determine whether the evaluation is self-led, internal, independent external or joint.",
          method:
            "The engine always runs the core: contribution analysis, process tracing and coherence check. The complexity class, cycle, purpose, availability of a baseline, comparison group and monitoring data, scale and budget add methods run by the engine or recommended outside it.",
        },
        inputsUsed: "Inputs used",
        overridden: "Value manually adjusted from the calculation",
        justificationUnavailable:
          "The calculation details were not saved for this version of the approach.",
        contextFilter: "Scoping questions",
        questionnaireStep: "Step 2",
        questionnaireTitle: "Scoping questions",
        questionnaireDescription:
          "Specify the evaluation conditions to refine the recommended approach. Answers are prefilled and every change immediately updates the recommendations.",
        liveUpdate: "Automatic recalculation",
        viewRecommendations: "View recommendations",
        proposed: "Proposed",
        adjusted: "Changed",
        fields: {
          scale: "Geographic scale",
          actors: "Number of actors",
          budget: "Budget",
          baseline: "Baseline",
          comparisonGroup: "Comparison group",
          monitoringData: "Monitoring data",
          relation: "Relationship to the object",
          purpose: "Primary purpose",
        },
        options: {
          local: "Local",
          national: "National",
          multi_country: "Multi-country",
          one: "One actor",
          two_to_three: "Two to three",
          four_plus: "Four or more",
          under_5m: "Under 5M",
          between_5m_50m: "5M to 50M",
          over_50m: "Over 50M",
          unknown: "Unknown",
          yes: "Yes",
          no: "No",
          partial: "Partial",
          pilot: "Programme management",
          finance: "Funding",
          mandated_evaluator: "Commissioned evaluator",
          partner: "Partner",
          accountability: "Accountability",
          learning_steering: "Learning and steering",
          funding_decision: "Funding decision",
        },
        instruments: {
          programme_multi_acteurs: "Multi-stakeholder programme",
          programme_regional_multi_pays: "Regional multi-country programme",
          programme_national_multisectoriel: "National multisector programme",
          programme_national_sectoriel: "National sector programme",
          projet_operationnel: "Operational project",
          strategie_plan: "Strategy or plan",
        },
        methods: {
          contribution_analysis: "Contribution analysis",
          process_tracing: "Process tracing",
          coherence_check: "Coherence review",
          realist_evaluation: "Realist evaluation",
          outcome_harvesting: "Outcome harvesting",
          most_significant_change:
            "Most significant change (if testimonies in the corpus)",
          difference_in_differences: "Difference in differences",
          propensity_score_matching: "Propensity score matching",
          regression_discontinuity: "Regression discontinuity",
          synthetic_control: "Synthetic control",
          instrumental_variables: "Instrumental variables",
          interrupted_time_series: "Interrupted time series",
          randomized_controlled_trial: "Randomized controlled trial",
          quasi_experimental_by_component:
            "Quasi-experimental approach by component",
          intervention_logic_analysis: "Intervention logic analysis",
          evaluability_assessment: "Evaluability assessment",
          forecast_economic_analysis: "Forecast economic analysis",
          before_after_indicator_comparison:
            "Before-and-after indicator comparison",
          process_evaluation: "Process evaluation",
          sustainability_assessment: "Sustainability assessment",
          cost_effectiveness_reading: "Cost-effectiveness analysis review",
        },
        rationales: {
          framework: "Framework selected from the main funder: {{financier}}.",
          cycle: "{{stage}} stage and {{startYear}}–{{endYear}} period.",
          instrument: "{{scale}} scale, {{actors}} and {{count}} theme(s).",
          complexity:
            "Score of {{score}}/10 based on scale, actors, themes, object type and budget.",
          nature:
            "Derived from your relationship to the programme: {{relation}}.",
          method:
            "Methods suited to a {{complexity}} evaluation in the {{cycle}} cycle.",
        },
        inputLabels: {
          financierCode: "Main funder",
          stage: "Declared stage",
          startYear: "Start year",
          endYear: "End year",
          currentYear: "Current year",
          progression: "Progress",
          objectType: "Object type",
          scale: "Scale",
          actors: "Actors",
          themeCount: "Number of themes",
          themes: "Themes",
          budget: "Budget",
          relation: "Relationship to the object",
          persona: "Reading role",
          financierCount: "Number of funders",
          complexity: "Complexity",
          cycle: "Cycle",
          baseline: "Baseline",
          comparisonGroup: "Comparison group",
          monitoringData: "Monitoring data",
          purpose: "Purpose",
        },
        points_one: "{{count}} point",
        points_other: "{{count}} points",
        cards: {
          framework: "Framework",
          cycle: "Cycle",
          instrument: "Instrument",
          complexity: "Complexity",
          nature: "Nature",
          method: "Recommended methods",
        },
        cycles: {
          ex_ante: "Ex ante",
          en_cours: "Ongoing",
          mi_parcours: "Mid-term",
          finale: "Final",
          ex_post: "Ex post",
        },
        complexity: {
          simple: "Simple",
          complique: "Complicated",
          complexe: "Complex",
        },
        nature: {
          auto_evaluation: "Self-evaluation",
          interne: "Internal evaluation",
          externe_independante: "Independent external evaluation",
          conjointe: "Joint evaluation",
        },
        methodGroups: {
          core: "Core ({{count}})",
          coreHint: "always applied",
          added: "Added ({{count}})",
          addedHint: "based on your context",
          noAdded: "No method added for this context.",
          offEngine: "off-engine",
          coreBadge: "Core",
          coreOnly: "Core methods only",
          offEngineBadge: "Off-engine",
        },
        warnings: "Inconsistencies to review",
        warningCodes: {
          start_year_after_end_year: "The start year is after the end year.",
          post_closure_stage_with_non_past_end_year:
            "The programme is marked post-closure but its end date is not past.",
          stage_cycle_conflict:
            "The declared stage conflicts with the computed cycle.",
          latest_version_label_cycle_conflict:
            "The latest version looks final, but the computed cycle is mid-term.",
        },
        criteriaStep: "Step 3",
        criteriaTitle: "Review the criteria that will be applied",
        criteriaDescription:
          "OECD-DAC criteria are always applied. The cycle determines applicability; the framework and evaluation nature adjust their weights.",
        activeCriteria_one: "{{count}} active criterion",
        activeCriteria_other: "{{count}} active criteria",
        totalWeight: "Total: {{weight}}%",
        criterionSource: "Weight derived from: {{source}}",
        weightLabel: "Weight",
        lockedCriterion: "OECD-DAC criterion · always applied",
        removeCriterion: "Remove this criterion",
        addCriterion: "Add this criterion",
        optionalCriteriaTitle: "Additional criteria",
        optionalCriteriaDescription:
          "These climate adaptation criteria are not applied by default. Add them if the evaluation must cover them; weights are recomputed.",
        showExcludedCriteria_one:
          "Show {{count}} criterion excluded by the cycle",
        showExcludedCriteria_other:
          "Show {{count}} criteria excluded by the cycle",
        hideExcludedCriteria: "Hide excluded criteria",
        applicability: {
          obligatoire: "Required",
          optionnel: "Optional",
          prospectif: "Prospective",
          non_applicable: "Not applicable",
        },
        sources: {
          cycle: "cycle",
          framework: "framework",
          nature: "evaluation nature",
        },
        whyTitle: "Why this result?",
        readyTitle: "Does this approach work for you?",
        confirm: "Confirm approach",
        confirming: "Confirming...",
        confirmationHelp:
          "Confirmation locks this version and starts pillar generation.",
        confirmationSuccess:
          "Approach confirmed. Pillar generation has started.",
        confirmationError:
          "Confirmation failed. Check the migrations and try again.",
        unknownError: "Unknown persistence service error.",
        generation: {
          eyebrow: "Framework generation",
          title: "Preparing pillars",
          description:
            "The approach is confirmed. The engine is now preparing 5 to 8 contextual pillars.",
          running: "Generation in progress",
          runningHelp: "You can leave this screen; processing will continue.",
          statusQueued: "The request is waiting for the engine to start.",
          statusRunning: "The model is structuring and validating the pillars.",
          completed: "The pillars are ready",
          completedHelp:
            "You can now review, adjust and validate the framework.",
          failed: "Generation failed",
          failedHelp: "Retry without losing the confirmed approach.",
          missingJob:
            "Confirm the approach first to create a generation request.",
          backToApproach: "Back to approach",
          retry: "Retry",
          reviewPillars: "Review pillars",
        },
      },
      corpus: {
        eyebrow: "Document corpus",
        category: {
          principal: "Main document",
          complementaire: "Supporting document",
          autre: "Other item",
        },
        status: {
          conforme: "Compliant",
          a_verifier: "Needs review",
          rejete: "Rejected",
          integre_decision_humaine: "Included by human decision",
          non_classe: "Unclassified",
          processing: "Processing",
          failed: "Processing failed",
        },
        table: {
          name: "Name",
          category: "Category",
          language: "Language",
          country: "Country",
          version: "Version",
          score: "Relevance",
          status: "Status",
          languageToConfirm: "To confirm",
          scoreInline: "Relevance {{score}}/100",
          languageUnexpected: "Unexpected language",
          actions: "Actions",
        },
        actions: {
          open: "Open details",
          integrate: "Include anyway",
          verify: "Mark for review",
          reject: "Reject",
        },
        messages: {
          countryMismatch:
            "⚠ This document seems to concern {{detected}}, while this workspace is configured for {{target}}. Do you want to add it anyway, review the document, or cancel it?",
          outOfScope:
            "⚠ This document does not seem related to the programme analysed in this workspace. The engine found no content relevant to the defined analysis pillars. Do you want to add it anyway, review it, or cancel it?",
          countryUndetected:
            "⚠ The country this document concerns could not be detected. Do you want to add it anyway, review the document, or cancel it?",
          partialCoverage:
            "ℹ This document was accepted, but only {{n}} of {{total}} pages contain content usable for the analysis. Scores will reflect this partial coverage.",
          humanAdd: "Included in the corpus by human decision.",
          humanCancel:
            "Cancelled by human decision: this document does not feed the analysis.",
        },
        ingestionErrors: {
          default: "Document processing failed. You can run it again.",
          CORRUPTED_FILE:
            "The document content is unreadable or corrupted: it was not included.",
          UNSUPPORTED_FORMAT:
            "This format is not supported: only PDF, DOCX and XLSX are.",
          PASSWORD_PROTECTED_PDF:
            "The PDF is password-protected: upload an unprotected version.",
          NO_EXPLOITABLE_CONTENT:
            "No page of the document contains usable text.",
          FILE_INTEGRITY_ERROR:
            "The stored file does not match the uploaded document. Upload it again.",
          DOCUMENT_FILE_NOT_FOUND:
            "The document file cannot be found in storage.",
          OCR_SERVICE_UNAVAILABLE:
            "The scan reading service is unavailable. Run the processing again later.",
          EMBEDDING_SERVICE_UNAVAILABLE:
            "Semantic analysis is temporarily unavailable. Run the processing again later.",
          AI_PROVIDER_NOT_CONFIGURED:
            "Semantic analysis is not configured on the server.",
          WORKER_TIMEOUT: "Processing took too long. You can run it again.",
        },
        delete: {
          action: "Delete",
          actionFor: "Delete {{name}}",
          title_one: "Delete this document?",
          title_other: "Delete these {{count}} documents?",
          description:
            "The file is permanently deleted from storage, along with its extracted text and index. This cannot be undone; it remains recorded in the audit log.",
          more_one: "and {{count}} more",
          more_other: "and {{count}} more",
          corpusWarning_one:
            "This document is part of the corpus: analyses will no longer use it.",
          corpusWarning_other:
            "{{count}} of these documents are part of the corpus: analyses will no longer use them.",
          cancel: "Cancel",
          confirm: "Delete permanently",
          success_one: "Document deleted.",
          success_other: "{{count}} documents deleted.",
          partial_one: "One document could not be deleted. Try again.",
          partial_other: "{{count}} documents could not be deleted. Try again.",
        },
        requestErrors: {
          INGESTION_LOCKED:
            "Import opens once the analysis framework is validated.",
          UNSUPPORTED_FORMAT: "Only PDF, DOCX and XLSX files are accepted.",
          FILE_TOO_LARGE: "The file exceeds the maximum allowed size.",
          DUPLICATE_DOCUMENT:
            "An identical file already exists in this corpus.",
          VERSION_REQUIRED: "Choose the programme version.",
          VERSION_NOT_FOUND: "This programme version no longer exists.",
          STORAGE_OBJECT_MISSING: "The file did not reach storage. Try again.",
          INVALID_FILE_HASH: "The file could not be checked. Try again.",
          WORKSPACE_ACCESS_DENIED: "You do not have access to this workspace.",
          DOCUMENT_NOT_READY: "The document is still being processed.",
          INVALID_TRANSITION:
            "This decision is no longer possible for this document.",
          WORKSPACE_ADMIN_REQUIRED:
            "Only a workspace administrator can change these settings.",
          INVALID_SETTINGS: "Some values are outside the allowed limits.",
          DOCUMENT_NOT_FOUND: "This document no longer exists.",
        },
        errors: {
          load: "Unable to load the document corpus.",
          update: "The document could not be updated.",
        },
        import: {
          title: "Document import",
          description:
            "Upload one or more files. You only choose the category: the engine reads each document, detects its language and country, then decides whether it may enter the analysis.",
          lock: {
            title: "Ingestion is not enabled yet",
            description:
              "The analysis framework of this workspace is not validated yet - the pillars must be confirmed before running an analysis. Document import opens once the framework is validated.",
            action: "View framework",
          },
          dropTitle: "Drop your documents here",
          dropDescription: "PDF, DOCX or XLSX · one or more files",
          invalidFormat: "Only PDF, DOCX and XLSX files are accepted.",
          tooManyFiles:
            "At most {{count}} files per upload: the extra files were ignored.",
          fileTooLarge: "Exceeds the {{max}} limit",
          confirm: {
            title: "Confirm upload",
            description:
              "Check the added files and the shared metadata applied to them before starting the upload.",
            files_one: "{{count}} file added",
            files_other: "{{count}} files added",
            filesDescription:
              "Each file uses the shared category; change it here for a different file. Duplicates are flagged and will not be uploaded.",
            cancel: "Cancel",
          },
          uploads: {
            title_one: "{{count}} file uploading",
            title_other: "{{count}} files uploading",
          },
          retry: "Retry",
          duplicate:
            "Duplicate: identical to “{{name}}”, already present. It will not be uploaded.",
          duplicateAllowed:
            "Duplicate of “{{name}}”: it will be uploaded on your decision.",
          duplicateUpload: "Upload anyway",
          duplicateSkip: "Do not upload",
          state: {
            checking: "Checking file…",
            ready: "Ready to upload",
            uploading: "Uploading",
          },
          errors: {
            check: "The file could not be checked. Remove it and add it again.",
            duplicate: "An identical file already exists in this corpus.",
            tooLarge: "The file exceeds the maximum allowed size.",
            upload: "The upload failed. You can try again.",
          },
          remove: "Remove {{name}}",
          tracking: {
            title: "Processing status",
            description:
              "Uploaded files are kept: you can leave this page and find their status here or in the document review.",
            score: "Relevance {{score}}/100",
            state: {
              pending: "Waiting for processing",
              extraction: "Text extraction and OCR",
              detection: "Language and country detection",
              pertinence: "Relevance analysis",
              indexation: "Segmentation and indexing",
              failed: "Processing failed",
            },
          },
          steps: {
            upload: "Upload",
            extraction: "Extraction",
            detection: "Detection",
            pertinence: "Relevance",
          },
          decision: {
            addAnyway: "Add anyway",
            verify: "Review",
            cancel: "Cancel",
          },
          metadata: {
            title: "Shared metadata",
            description:
              "Entered once for every file in the batch. Anomalies are then fixed row by row in the document review.",
          },
          category: "Document category",
          commonCategory: "Shared category",
          commonCategoryHint:
            "Applied to every file in the batch, except those whose category was changed.",
          commonCategoryOption: "Shared category ({{category}})",
          fileCategory: "Category of {{name}}",
          categoryHint: {
            principal: "ProDoc, PAR, evaluation report…",
            complementaire: "Annexes, data, budgets, MRV…",
            autre: "Any other item useful to the analysis",
          },
          version: "Programme version",
          selectVersion: "Select a version",
          versionHint:
            "Required because this workspace compares several programme versions.",
          versionRequired: "Choose the programme version to upload the files.",
          country: "Target country",
          countryHint:
            "Pre-filled from the workspace and compared with the country detected in each document.",
          language: "Language",
          languageHint:
            "Detected automatically for each document. An unexpected language is flagged without blocking the analysis. Expected languages:",
          submit: "Upload documents",
          submitCount_one: "Upload {{count}} document",
          submitCount_other: "Upload {{count}} documents",
          openReview: "Open document review",
          success:
            "The documents were uploaded and added to the processing queue.",
          failure:
            "One or more documents could not be uploaded. You can retry them.",
          engine: {
            title: "Engine decision",
            description:
              "Each document receives a relevance score from 0 to 100, computed against the workspace's semantic fingerprint.",
            accepted: "Compliant, included in the corpus",
            ambiguous: "Needs review: add, review or cancel",
            rejected: "Rejected with a reason, not included",
            limits: "{{size}} max. per file · {{count}} files per upload",
          },
        },
        criticalMass: {
          title: "Critical document mass",
          counted_one: "{{count}} compliant document counted",
          counted_other: "{{count}} compliant documents counted",
          blocked:
            "Analysis not possible. The current corpus contains {{count}} document(s), which is not enough to produce reliable results. Themiros requires at least {{minimum}} documents for this type of analysis. Add documents to continue.",
          blockedTitle: "Analysis not possible",
          meanRelevance: "average relevance {{mean}}/100",
          ladder: "Critical mass levels",
          reached: "reached",
          notReached: "not reached",
          complete: "All conditions for the Defensible level are met.",
          conditions: {
            floor_one: "{{count}} compliant document",
            floor_other: "{{count}} compliant documents",
            pillars_one: "Each pillar: {{count}} source",
            pillars_other: "Each pillar: {{count}} sources",
            variables_one: "{{pct}}% of variables: {{count}} source",
            variables_other: "{{pct}}% of variables: {{count}} sources",
            pending: "pending",
          },
          exploratoryWarning:
            "The corpus contains {{count}} documents. Results are indicative and must not be used as a basis for formal decisions.",
          levels: {
            exploratoire: "Exploratory",
            standard: "Standard",
            defendable: "Defensible",
          },
          scope: {
            exploratoire: "Indicative results",
            standard: "Professional use",
            defendable: "Funder / audit use",
          },
          coverage: {
            no_framework:
              "Validate the analysis framework: the Standard and Defensible levels require its pillars to be covered.",
            pending:
              "Classifying the corpus by pillar: framework coverage will appear shortly.",
            failed:
              "Corpus classification failed several times: framework coverage cannot be checked. Contact the Themiros team.",
            error: "Framework coverage could not be loaded.",
          },
          gaps: {
            title: "To reach {{level}}",
            floorLabel: "Compliant documents",
            caption_one:
              "Independent sources (distinct documents): {{count}} required.",
            caption_other:
              "Independent sources (distinct documents): {{count}} required.",
            variables_one: "Cover {{count}} more variable among:",
            variables_other: "Cover {{count}} more variables among:",
            moreVariables_one: "and {{count}} other variable",
            moreVariables_other: "and {{count}} other variables",
          },
          warnings: {
            corpus_volumineux: {
              title: "Large corpus: favour relevance over volume",
              detail:
                "{{count}} documents counted, above the cap of {{cap}}. Too many weakly relevant documents reduce the reliability of the analysis.",
            },
            pertinence_faible: {
              title: "Low average relevance: favour relevance over volume",
              detail:
                "The corpus average relevance is {{mean}}/100, below the {{minimum}}/100 threshold.",
            },
          },
          candidates_one: "{{count}} document suggested for removal",
          candidates_other: "{{count}} documents suggested for removal",
          moreCandidates_one: "and {{count}} other document",
          moreCandidates_other: "and {{count}} other documents",
          remove_one: "Remove this document",
          remove_other: "Remove these {{count}} documents",
        },
        review: {
          title: "Document review",
          description:
            "Review qualification results, fix anomalies and decide which documents feed the corpus.",
          add: "Add documents",
          filter: "Filter by status",
          all: "All statuses",
          count_one: "{{count}} document shown",
          count_other: "{{count}} documents shown",
          emptyTitle: "No documents to show",
          emptyDescription: "Add documents or select another status filter.",
          decisionSaved: "The document decision was saved.",
          selectAll: "Select all documents",
          selectDocument: "Select {{name}}",
          selected_one: "{{count}} document selected",
          selected_other: "{{count}} documents selected",
          apply: "Apply to selection",
          bulkSuccess: "The category was applied to the selected documents.",
        },
        detail: {
          eyebrow: "Document details",
          back: "Back to review",
          openSource: "Open file",
          notFound:
            "This document could not be found or is no longer accessible.",
          metadata: "Metadata",
          importedAt: "Uploaded on",
          coverage: "Usable coverage",
          coveragePending:
            "Coverage will be available after document extraction.",
          pages: "usable pages",
          uses: "Uses in calculations",
          noUses: "This document has not been used in any calculation yet.",
          history: "Review and decision history",
          noHistory: "No events have been recorded for this document yet.",
        },
        events: {
          document_uploaded: "Document uploaded",
          document_duplicate_detected: "Duplicate detected",
          document_extracted: "Text extracted",
          document_language_detected: "Language detected",
          document_country_detected: "Country detected",
          document_relevance_scored: "Relevance scored",
          document_qualified: "Document qualified",
          document_rejected: "Document rejected",
          document_segmented: "Document segmented",
          document_indexed: "Document indexed",
          document_unindexed: "Document removed from the index",
          document_integrated_by_human: "Included by human decision",
          document_cancelled_by_human: "Cancelled by human decision",
          document_metadata_corrected: "Metadata corrected",
          document_ingestion_failed: "Processing failed",
          document_ingestion_retried: "Processing restarted",
          document_deleted: "Document deleted",
          metadata_corrected: "Metadata corrected",
          document_integrate: "Included by human decision",
          document_verify: "Review requested",
          document_reject: "Document rejected",
        },
      },
      evaluation: {
        eyebrow: "Framework and evaluation",
        loadError: "Unable to load evaluation data.",
        back: "Back to pillars",
        viewEvidence: "View evidence",
        nonConcluded: "Not concluded",
        demo: {
          title: "Demo data.",
          description:
            "These results are fictitious (VITE_EVALUATION_DEMO) and do not come from a real run.",
        },
        criterionNote: "Rating {{note}}/3",
        pillar: {
          open: "Open {{name}} details",
          version: "Version",
          allEvidence: "All evidence",
          criteriaTitle: "Pillar criteria",
          criteriaDescription:
            "Evaluative ratings of the criteria linked to this pillar. Select a criterion to read its evidence.",
          noCriteria: "No rated criterion is linked to this pillar.",
          questionsDocumented:
            "{{documented}}/{{total}} sub-questions documented",
          ambiguous: "Conflicting evidence",
          concludedHint: "Rating concluded from the linked evidence.",
          nonConcludedHint:
            "Criterion not concluded: fewer than half of the sub-questions are documented.",
          openCriterion: "View in Criteria",
          subQuestions: "Sub-questions",
          noSubQuestions: "No sub-question answers for this run.",
          evidenceCount_one: "{{count}} piece of evidence",
          evidenceCount_other: "{{count}} pieces of evidence",
          noEvidence: "No evidence linked to this criterion.",
          viewCriterionEvidence_one: "View evidence ({{count}})",
          viewCriterionEvidence_other: "View evidence ({{count}})",
          criterionEvidenceTitle: "Evidence · {{name}}",
          documentsTitle: "Documents used",
          documentsDescription_one:
            "{{count}} document provided evidence for this pillar.",
          documentsDescription_other:
            "{{count}} documents provided evidence for this pillar.",
          documentsUsage_one:
            "{{count}} of the {{total}} documents in the analysed corpus provided evidence for this pillar.",
          documentsUsage_other:
            "{{count}} of the {{total}} documents in the analysed corpus provided evidence for this pillar.",
          notReportedHint:
            "No textual evidence found: the variable is neither present nor absent, it is undocumented.",
          noDocuments: "No document used for this pillar.",
          usages_one: "{{count}} piece of evidence",
          usages_other: "{{count}} pieces of evidence",
          alertsTitle: "Pillar alerts",
          noAlerts: "No consistency alert on this pillar.",
          seeAlerts: "View alerts",
          variablesDescription:
            "What the engine found in the corpus for each variable. The pillar score is the average value of the documented variables, weighted by their weight.",
          variableWeight: "Weight {{weight}}%",
          variableRules: {
            present:
              "value 1: a passage closely matching the variable appears in at least 2 distinct documents.",
            partiel:
              "value 0.5: the variable is found, without that convergence of 2 sources.",
            non_renseigne:
              "no passage found: the variable is left out of the score and does not lower it.",
          },
          notFound: "Pillar not assessed",
          notFoundDescription: "This pillar has no score in the latest run.",
        },
        brief: {
          title: "Framework brief",
          description:
            "Review the approach selected for this evaluation: framework, cycle, instrument, complexity, nature, methods and applied criteria.",
          version: "Version {{version}}",
          status: {
            proposed: "Proposed",
            modified: "Modified",
            confirmed: "Confirmed",
          },
          confirmedAt: "Approach confirmed on {{date}}",
          updatedAt: "Last updated on {{date}}",
          approachTitle: "Selected approach",
          criteriaTitle: "Applied criteria",
          empty: "No approach selected yet",
          emptyDescription:
            "The brief will appear once the evaluation approach is confirmed for this workspace.",
          configure: "Define the approach",
        },
        framework: {
          title: "Framework pillars",
          methodsBanner: {
            title: "Pillars derived from the recommended methods",
            meta: "Approach v{{version}} · {{cycle}}",
            link: "View the approach",
          },
          description:
            "Review the evaluation structure, observable variables and weight of each pillar.",
          templateNotice:
            "The tailored generation is not available yet. The cycle-specific reference framework is shown as a fallback template.",
          pillarName: "Pillar name",
          referential: "Reference",
          new: "New",
          notTranslated: "Not translated",
          notTranslatedHelp:
            "This pillar has no translation in this language: it is shown in the language it was written or edited in.",
          variables: "Observable variables",
          otherCriteria: "+ {{count}} more",
          weight: "Weight",
          decreaseWeight: "Decrease weight",
          increaseWeight: "Increase weight",
          remove: "Remove pillar",
          totalWeight: "Total weight",
          balanceWeights: "Balance to 100%",
          add: "Add pillar",
          addTitle: "Add a pillar manually",
          addDescription:
            "Define the pillar content before adding it to the evaluation framework.",
          pillarDescription: "Description",
          weightPercent: "Weight (%)",
          weightHint:
            "After adding it, adjust the weights to reach a total of 100%.",
          criteria: "Related criteria",
          criteriaHint: "Select at least one criterion.",
          variablesPlaceholder:
            "One variable per line\nE.g. Effective access to services",
          variablesHint: "Add at least one variable, one per line.",
          cancel: "Cancel",
          addAction: "Add to framework",
          validate: "Validate framework",
          validated: "The evaluation framework was validated.",
          validationError: "Unable to validate the framework.",
        },
        criteria: {
          title: "Criteria and questions",
          description:
            "Review the applicable criteria and sub-questions selected for this evaluation.",
          addQuestion: "Add question",
          empty: "No question grid generated",
          emptyDescription:
            "Criteria and sub-questions will appear after the framework is generated and validated.",
          noExpectedEvidence: "Expected evidence not specified",
          summary:
            "{{criteria}} criteria · {{questions}} selected sub-questions",
          weight: "Weight",
          question: "Sub-question",
          expectedEvidence: "Expected evidence",
          noActiveQuestions: "No sub-question selected for this criterion.",
          inactive: "Not selected ({{count}})",
          noneInactive: "No disabled questions.",
          confirm: "Confirm criteria",
        },
        applicability: {
          obligatoire: "Required",
          optionnel: "Optional",
          prospectif: "Prospective",
          non_applicable: "Not applicable",
        },
        analysis: {
          title: "Overall comparison",
          description:
            "Consolidated view of objective scores, evaluative findings, alerts and evidence from the latest run.",
          noRun: "No analysis available",
          noRunDescription:
            "A run can start once the framework is validated and the corpus reaches the minimum mass.",
          launch: "Start analysis",
          running: "Analysis in progress",
          runningDescription:
            "Processing continues in the background. You may leave this screen.",
          averageScore: "Average A score",
          scoreDescription: "Objective score out of 100",
          concludedCriteria: "Concluded B criteria",
          criteriaDescription: "Criteria supported by sufficient evidence",
          pendingAlerts: "Alerts to review",
          alertsDescription: "Contradictions still requiring review",
          traceability: "Evidence traceability",
          traceabilityDescription: "Outputs linked to source excerpts",
          runReference: "Run {{id}} · {{date}}",
          notScored: "Not evaluated yet",
          notComputed: "Not computed: no variable reported",
          pillarDescription: "Pillar description",
          pillarsDescription:
            "Objective score out of 100 per pillar. Open a card to read its details.",
          priorities: {
            title: "Pillars to prioritise",
            description: "The three pillars with the lowest objective score.",
            criteria: "Criteria: {{criteria}}",
          },
          coverage: {
            title: "Criteria coverage",
            description: "Cross-pillar view of evaluative ratings.",
          },
          layout: {
            label: "Pillar display",
            vertical: "Cards",
            horizontal: "Horizontal",
          },
          steps: {
            classification: "Segment classification",
            variables: "Intermediate variable calculation",
            layerA: "Objective scores",
            layerB: "Evaluative findings",
            layerC: "Consistency alerts",
            reporting: "Reporting and audit logging",
          },
        },
        launch: {
          demo: "Demo mode: the results shown are fictitious.",
          checkError: "The launch conditions could not be checked. Try again.",
          blockers: {
            FRAMEWORK_NOT_VALIDATED:
              "Validate the analysis framework to start an analysis.",
            CRITERIA_NOT_CONFIRMED:
              "Confirm the approach and the criteria before starting an analysis.",
            CRITERIA_NOT_CONFIRMED_detail:
              "Each mandatory criterion needs at least 3 active sub-questions: {{detail}}.",
            RUN_ALREADY_ACTIVE: "An analysis is already running.",
            INSUFFICIENT_CORPUS:
              "Insufficient corpus: {{count}} compliant document(s), at least {{minimum}} required.",
            CORPUS_NOT_READY:
              "{{detail}} corpus document(s) still being indexed: wait before starting the analysis.",
          },
        },
        run: {
          launched: "Analysis started. You can leave this screen.",
          launchError: "The analysis could not be started. Try again.",
          relaunch: "Run the analysis again",
          completedToast: "The analysis is complete.",
          failedToast: "The analysis failed.",
          open: "See the results",
          failedTitle: "The last analysis failed",
          failedDescription: "The computation did not complete.",
          previousResults:
            "The results shown are from the last successful analysis.",
          outdated: {
            corpus: "The corpus has changed since the last analysis.",
            parameters: "The settings have changed since the last analysis.",
            both: "The corpus and the settings have changed since the last analysis.",
            description:
              "The results shown do not reflect this: run the analysis again to update them.",
          },
          exploratoryTitle: "Exploratory level",
          comingSoon: "Available in a future version",
          layerBComingSoon:
            "Evaluative assessments (layer B) will be computed in a future version of the engine.",
          layerCComingSoon:
            "Consistency alerts (layer C) were not computed for this run: run the analysis again to get them.",
          waitingClassification:
            "Waiting for the corpus to be classified with the validated framework.",
          stepNotAvailable: "Not available in this engine version",
          stepNotReached: "Step not reached",
          stepStatus: {
            pending: "Pending",
            running: "Running",
            completed: "Done",
            failed: "Failed",
            skipped: "—",
          },
        },
        validation: {
          action: "Validate the run",
          title: "Validate this run?",
          description:
            "You confirm that you have reviewed these results. Validation is final, logged and stated in exports; any correction will require a new analysis.",
          exploratoryWarning:
            "This run is based on an exploratory corpus: its results remain indicative, even once validated.",
          pendingAlerts_one:
            "{{count}} consistency alert is still to be reviewed. You can validate anyway, but it is better to review it first.",
          pendingAlerts_other:
            "{{count}} consistency alerts are still to be reviewed. You can validate anyway, but it is better to review them first.",
          cancel: "Cancel",
          confirm: "Validate",
          saved: "Run validated.",
          saveError: "The validation could not be saved. Try again.",
          staleHint:
            "The corpus has changed since this computation: run the analysis again before validating.",
          validatedBy: "Validated by {{name}} on {{date}}",
          unknownMember: "a workspace member",
          refused: {
            RUN_NOT_COMPLETED: "This run is not complete.",
            RUN_ALREADY_VALIDATED: "This run has already been validated.",
            RUN_SUPERSEDED:
              "A more recent analysis is available: that is the one to validate.",
            RUN_CORPUS_CHANGED:
              "The corpus has changed since this computation: run the analysis again before validating.",
          },
        },
        layerA: {
          title: "Pillars",
          description: "Factual scores by pillar and observable variables.",
          bannerTitle: "Objective analysis",
          bannerDescription:
            "What factually changed, measured through observable elements. No judgement.",
          objectiveScore: "Objective score",
          variables: "Observable variables",
          noVariables: "No variables were calculated for this pillar.",
          listTitle: "Assessed pillars",
          summary_one: "{{count}} pillar scored by the latest run.",
          summary_other: "{{count}} pillars scored by the latest run.",
        },
        variableState: {
          present: "Present",
          partiel: "Partial",
          absent: "Absent",
          non_renseigne: "Not documented",
        },
        layerB: {
          title: "Criteria",
          description:
            "Criterion-based ratings and documentary coverage of sub-questions.",
          bannerTitle: "Evaluative analysis",
          bannerDescription:
            "Assessment framed by criteria and sub-questions. Never an unrestricted opinion.",
          documented: "documented",
          ambiguous: "Conflicting evidence — open to review both sides",
          empty: "No evaluative rating is available for this run.",
          listTitle: "Assessed criteria",
          summary_one: "{{count}} criterion · {{concluded}} concluded",
          summary_other: "{{count}} criteria · {{concluded}} concluded",
          note: "Evaluative rating",
          subQuestionsCoverage: "Documented sub-questions",
          pillars: "Pillars:",
          filtered: "Showing criterion: {{name}}",
          showAll: "Show all criteria",
        },
        answerStatus: {
          documentee: "Documented",
          non_documentee: "Not documented",
        },
        alerts: {
          title: "Consistency alerts",
          description:
            "Gaps detected between factual findings and evaluative assessments.",
          bannerTitle: "Consistency check",
          bannerDescription:
            "Alerts flag contradictions for review. They never alter scores.",
          comment: "Review comment",
          markInstructed: "Mark reviewed",
          saved: "The alert was reviewed and commented.",
          saveError: "Unable to save the review.",
          empty: "No consistency alerts for this run.",
          emptyNothingCompared:
            "No alerts, but no criterion was concluded: layers A and B could not be compared. The absence of alerts says nothing about their consistency.",
          emptyConsistent_one:
            "No gap between layers A and B on the concluded criterion.",
          emptyConsistent_other:
            "No gap between layers A and B on the {{count}} concluded criteria.",
          emptyInfirmed_one:
            "No alerts: one gap detected by the rules was dismissed by AI after reviewing the evidence.",
          emptyInfirmed_other:
            "No alerts: {{count}} gaps detected by the rules were dismissed by AI after reviewing the evidence.",
          pendingTitle: "To review ({{count}})",
          pendingDescription:
            "Major alerts first. Review each alert with a comment.",
          nonePending: "All alerts have been reviewed.",
          instructedTitle: "Reviewed ({{count}})",
          filtered: "Alerts for pillar {{name}}",
          showAll: "Show all alerts",
          unqualified: "Not qualified by AI",
          unqualifiedHint:
            "Gap detected by the rules, not qualified by AI: default severity and message.",
        },
        restitution: {
          origin: {
            pillar: "Pillar",
            criterion: "Criterion",
            alert: "Alert",
          },
          limitsTitle: "Corpus limits",
          limits_one:
            "{{count}} criterion out of {{criteria}} not concluded, average corpus confidence {{confidence}}%: read these results as provisional.",
          limits_other:
            "{{count}} criteria out of {{criteria}} not concluded, average corpus confidence {{confidence}}%: read these results as provisional.",
          notComputed:
            "The synthesis and action plan were not computed for this run: run the analysis again to get them.",
        },
        synthesis: {
          title: "Synthesis",
          description:
            "Three progress points, three weaknesses, three areas to verify and a cautious conclusion, drawn from the latest run.",
          bannerTitle: "One-page synthesis",
          bannerDescription:
            "Every finding links to its evidence. The synthesis is frozen with the run: it is never recomputed on display.",
          empty: "Run an analysis to get the synthesis and action plan.",
          notice: {
            not_needed:
              "No progress, weakness or area to verify was retained for this run: there was nothing for AI to write.",
            disabled:
              "AI was disabled during the computation: findings are factual labels, with no conclusion or action plan.",
            failed:
              "AI writing failed during the computation: findings are factual labels, with no conclusion or action plan. Run the analysis again to retry.",
          },
          sections: {
            progres: "Main progress",
            faiblesse: "Main weaknesses",
            a_verifier: "Areas to verify",
          },
          none: {
            progres: "No pillar strengthened since the previous version.",
            faiblesse: "No weakness retained.",
            a_verifier: "No consistency alert to verify.",
          },
          conclusionTitle: "Conclusion",
          noConclusion: {
            completed: "AI wrote no conclusion for this run.",
            not_needed: "No conclusion: no finding was retained for this run.",
            disabled: "No conclusion written: AI was disabled.",
            failed: "No conclusion written: AI writing failed.",
          },
        },
        actionPlan: {
          title: "Action plan",
          description:
            "Recommended actions based on the weaknesses and alerts of the latest run, worded for your reading role.",
          bannerTitle: "{{persona}} view",
          register: {
            decideur: "Trade-offs: reallocate, require, decide.",
            pmu: "Operational actions: complete a mechanism, document a process.",
            analyste:
              "Review work: document a variable, check a contradiction.",
          },
          listTitle: "Actions ({{count}})",
          listDescription:
            "The same actions for all three roles, reworded for each: switching roles recomputes nothing.",
          because: "Recommended because {{reason}}.",
          empty: {
            completed:
              "No action: AI proposed no supported action for this run.",
            not_needed:
              "No action: no weakness, alert or unconcluded criterion was retained.",
            disabled:
              "Action plan not generated: AI was disabled during the computation.",
            failed:
              "Action plan not generated: AI writing failed during the computation.",
          },
        },
        severity: { mineure: "Minor", majeure: "Major" },
        alertStatus: {
          a_instruire: "To review",
          instruite: "Reviewed",
        },
        evidence: {
          title: "Evidence",
          position: "Evidence {{current}}/{{total}}",
          unavailable: "Evidence unavailable",
          page: "Page",
          criterion: "Criterion",
          pillar: "Pillar",
          question: "Question",
          answer: "Answer",
          variable: "Evaluated variable",
          confidence: "Corpus confidence",
          interpretation: "What the source says",
          previous: "Previous",
          next: "Next",
          openDocument: "Open in document",
          viewer: {
            notHighlighted:
              "Passage not found on the page (scan or table): document opened at the cited page",
            error: "Unable to display the document.",
            loading: "Loading the document…",
            original: "Open the original file",
            notPdf: "Inline preview is available for PDFs only.",
          },
          showForPillar: "View evidence for {{name}}",
          pillarSummary_one:
            "{{count}} piece of evidence · score {{score}}/100 · confidence {{confidence}}%",
          pillarSummary_other:
            "{{count}} pieces of evidence · score {{score}}/100 · confidence {{confidence}}%",
          noneForScore: "No evidence linked to this score.",
          loadError: "Unable to load evidence.",
        },
        citations: {
          source: "Source {{number}}",
          unavailable: "Source unavailable",
        },
        interpretation: {
          pillar: "Pillar interpretation",
          unavailable: "Interpretation unavailable",
        },
      },
      billing: {
        firstWorkspace: {
          title: "Your subscription is active",
          description:
            "Create your first workspace to start your first evaluation.",
          action: "Create my first workspace",
        },
        eyebrow: "Organization",
        title: "Billing",
        description:
          "Your organization's plan, evaluations used this period, invoices and billing details.",
        banner: {
          checkoutPending: "Payment received: activating your subscription…",
          checkoutSlow:
            "Stripe has recorded the payment; the subscription will appear here within a few minutes.",
          checkoutCanceled: "Checkout cancelled: no payment was taken.",
          pastDue:
            "The last payment failed. Update your payment method to keep access.",
          endsSoon: "Subscription cancelled: it stays active until {{date}}.",
          activated: "Subscription activated.",
        },
        plan: {
          title: "Current plan",
          none: "No active subscription.",
          period: "From {{start}} to {{end}}",
          price: "{{amount}} excl. VAT",
          renewal: "renews automatically",
          noRenewal: "does not renew",
          manage: "Manage payment",
        },
        status: {
          trialing: "Pilot",
          active: "Active",
          past_due: "Payment overdue",
          canceled: "Cancelled",
        },
        source: {
          manual: "Contract",
          stripe: "Online",
        },
        quota: {
          title: "Evaluations",
          usage: "{{used}} of {{included}}",
          unlimited: "{{used}} · no volume cap",
          hint: "An evaluation is a workspace created during the subscription period.",
        },
        plans: {
          title: "Choose a plan",
          perYear: "{{amount}} excl. VAT / year",
          onQuote: "On quote",
          evaluations_one: "{{count}} evaluation per year",
          evaluations_other: "{{count}} evaluations per year",
          unlimited: "No cap on evaluations",
          subscribe: "Subscribe",
          redirecting: "Redirecting…",
          bespoke: "Volume, support and terms tailored to your organization.",
          contact: "Contact us",
          contactSubject: "{{plan}} plan",
          taxNote:
            "Prices exclude VAT and are billed yearly. Pay by card or SEPA Direct Debit via Stripe; VAT depends on your country and VAT number.",
        },
        invoices: {
          title: "Invoices",
          empty: "No invoices issued yet.",
          number: "Number",
          label: "Description",
          issuedOn: "Date",
          amount: "Net",
          tax: "VAT",
          total: "Total",
          status: "Status",
          download: "Download",
          downloadNumber: "Download invoice {{number}}",
          overdue: "Overdue",
          statuses: {
            issued: "Due",
            paid: "Paid",
            void: "Void",
          },
        },
        contact: {
          title: "Billing details",
          email: "Billing email",
          address: "Address",
          vat: "EU VAT number",
          managedByStripe: "These details are edited from “Manage payment”.",
          managedByTeam: "To change these details, contact the Themiros team.",
        },
        errors: {
          default: "Something went wrong. Please try again shortly.",
          ORGANIZATION_ADMIN_REQUIRED:
            "Billing is restricted to organization administrators.",
          MANUAL_CONTRACT_ACTIVE:
            "Your current contract is managed with the Themiros team.",
          ALREADY_SUBSCRIBED:
            "A subscription is already active: manage it from “Manage payment”.",
          PLAN_NOT_SELF_SERVE: "This plan is available on quote.",
          BILLING_NOT_CONFIGURED: "Online subscription is not available yet.",
          BILLING_CUSTOMER_MISSING:
            "No online payment is linked to your organization.",
          BILLING_EMAIL_INVALID: "The billing email address is invalid.",
          INVOICE_NOT_FOUND: "Invoice not found.",
          INVOICE_PDF_UNAVAILABLE: "This invoice PDF is not available yet.",
          STRIPE_UNAVAILABLE: "Stripe is temporarily unreachable.",
          STRIPE_PRICE_MISSING:
            "This plan's price is not configured. Please contact us.",
          STRIPE_REQUEST_FAILED: "Stripe declined the request. Please retry.",
        },
      },
      usage: {
        eyebrow: "Workspace",
        title: "AI usage",
        description:
          "Tokens billed by OpenAI for this workspace and their cost.",
        descriptionSince:
          "Tokens billed by OpenAI for this workspace and their cost, since {{date}}.",
        loadError: "Unable to load AI usage.",
        empty: "No AI usage recorded for this workspace.",
        total: {
          cost: "Total cost",
          calls_one: "{{count}} model call",
          calls_other: "{{count}} model calls",
          completion: "Generation tokens",
          completionHint: "Framework generation, ratings, alerts, synthesis",
          embedding: "Embedding tokens",
          embeddingHint: "Documents, framework and excerpt search",
        },
        unpriced:
          "Costs are 0: OpenAI prices are not set in the API configuration (OPENAI_*_COST_EUR_PER_MILLION). Token counts are exact.",
        bySource: "By source",
        byRun: "By analysis",
        partialSplit:
          "“—” as output: input / output split unknown for generations made before tracking; the Input column then shows the total.",
        note: "Tokens as billed by OpenAI. Cost uses the prices configured at the time of each call. Embeddings are only counted since this tracking was introduced.",
        columns: {
          source: "Source",
          model: "Model",
          calls: "Calls",
          input: "Input",
          output: "Output",
          cost: "Cost",
          run: "Analysis of",
          status: "Status",
          completion: "Generation",
          embedding: "Embeddings",
        },
        sources: {
          pillar_generation: "Framework generation",
          ingestion: "Document import",
          classification: "Corpus classification",
          layer_b_search: "Excerpt search (layer B)",
          reading: "Document reading (interpretations)",
          layer_b: "Evaluative ratings (layer B)",
          layer_c: "Alert qualification (layer C)",
          restitution: "Synthesis and action plan",
        },
      },
      exports: {
        title: "Exports",
        description:
          "The latest completed run, as a PDF report, an editable Word document or a table. Corpus limits are always included.",
        empty: "Run an analysis to be able to export it.",
        loadError: "Unable to load the latest run.",
        retry: "Retry",
        demo: "Demonstration data: exporting is disabled.",
        run: {
          title: "Exported run",
          date: "Run date",
          corpus: "Corpus",
          documents_one: "{{count}} document",
          documents_other: "{{count}} documents",
          validation: "Human validation",
          notValidated: "Not validated: the export says so.",
        },
        formatsTitle: "Formats",
        formatsDescription:
          "The action plan is written for your reading role: {{persona}}.",
        formats: {
          pdf: {
            name: "PDF",
            description:
              "Formatted report, ready to share. Evidence appears as numbered notes.",
          },
          docx: {
            name: "Word",
            description:
              "The same report as an editable document, to fit into your deliverables.",
          },
          xlsx: {
            name: "Excel",
            description:
              "One sheet per screen: comparison, variables, criteria, alerts, synthesis, action plan, evidence.",
          },
          csv: {
            name: "CSV",
            description:
              "A single table, one row per item, with the layer (A, B, C) in the first column.",
          },
        },
        action: "Download",
        exporting: "Exporting…",
        done: "{{format}} export downloaded.",
        error: "The export failed.",
        failed: "Export failed. Try again.",
        contents: {
          title: "What the export contains",
          sections: {
            overview: "Overall comparison",
            pillars:
              "Pillars: objective scores (layer A), with their variables",
            criteria:
              "Criteria: evaluative ratings (layer B), concluded or not",
            alerts: "Consistency alerts (layer C) and their review",
            synthesis: "Synthesis and conclusion",
            actions: "Action plan for your reading role",
            notes:
              "Notes: document and page of each piece of evidence, with the run date and engine version",
          },
          limits:
            "Corpus limits and unconcluded sections always open the report. An exploratory run carries the warning banner on the first page.",
          audit:
            "Every export is recorded in the audit log: format, run, author and timestamp.",
        },
      },
      audit: {
        title: "Audit log",
        description:
          "The workspace's memory: every significant operation, by a person or the engine, with its before and after values. Failures are logged just like successes.",
        appendOnly:
          "Append-only log: no event can be edited or deleted. A correction is a new event.",
        export: "Export the log",
        exporting: "Exporting…",
        exportDone_one: "{{count}} event exported.",
        exportDone_other: "{{count}} events exported.",
        exportError: "The log export failed.",
        loadError: "Unable to load the audit log.",
        retry: "Try again",
        empty: "No events have been recorded for this workspace yet.",
        emptyFiltered: "No events match these filters.",
        count_one: "{{count}} event shown",
        count_other: "{{count}} events shown",
        loadMore: "Show more",
        details: "Details",
        failed: "Failure",
        succeeded: "Success",
        engine: "Engine",
        deletedUser: "Deleted account",
        run: "Run",
        engineVersion: "engine {{version}}",
        field: "Field",
        before: "Before",
        after: "After",
        metadata: "Metadata",
        filters: {
          type: "Event type",
          allTypes: "All types",
          actor: "Actor",
          allActors: "All actors",
          from: "From",
          to: "To",
          failuresOnly: "Failures only",
          reset: "Clear filters",
        },
        categories: {
          framework: "Framework",
          corpus: "Corpus",
          run: "Analysis",
          alert: "Alerts",
          ai: "AI call",
          export: "Export",
        },
        objects: {
          document: "Document",
          run: "Run",
          layer_c_alert: "Alert",
          framework: "Framework",
          prompt: "Prompt",
          approach: "Approach",
          pillar: "Pillar",
          ingestion_settings: "Ingestion settings",
          critical_mass_settings: "Critical mass settings",
          audit_log: "Audit log",
        },
        operations: {
          approach_created: "Approach proposed",
          approach_modified: "Approach modified",
          approach_confirmed: "Approach confirmed",
          approach_status_changed: "Approach status changed",
          criterion_added: "Criterion added to the approach",
          criterion_modified: "Approach criterion modified",
          criterion_removed: "Criterion removed from the approach",
          framework_created: "Framework created",
          framework_validated: "Framework validated",
          framework_status_changed: "Framework status changed",
          pillar_added: "Pillar added",
          pillar_modified: "Pillar modified",
          pillar_removed: "Pillar removed",
          run_created: "Analysis launched",
          run_completed: "Analysis completed",
          run_failed: "Analysis failed",
          run_validated: "Run validated by a person",
          rag_query: "Evidence search",
          corpus_classified: "Corpus classified by pillar",
          ingestion_settings_updated: "Ingestion settings changed",
          critical_mass_settings_updated: "Critical mass settings changed",
          alert_instructed: "Alert reviewed",
          prompt_call: "Model call",
          audit_log_exported: "Audit log exported",
          report_exported: "Run report exported",
          report_export_failed: "Run report export failed",
        },
        csv: {
          createdAt: "Timestamp",
          category: "Type",
          operationCode: "Operation code",
          operation: "Operation",
          outcome: "Outcome",
          actorType: "Actor type",
          actor: "Actor",
          objectType: "Object type",
          objectId: "Object ID",
          runId: "Run",
          engineVersion: "Engine version",
          eventId: "Event ID",
        },
      },
      team: {
        invite: {
          button: "Invite a collaborator",
          title: "Invite a collaborator",
          description:
            "They will receive a sign-in link by email. They will get access to every workspace of the organization, current and future; their role decides what they see.",
          email: "Email address",
          emailPlaceholder: "first.last@organization.org",
          fullName: "Full name (optional)",
          role: "Role",
          adminDescription:
            "Full detail, plus managing workspaces, the team and billing.",
          cancel: "Cancel",
          submit: "Send invitation",
          sent: "Invitation sent to {{email}}",
          attached: "{{email}} was added to the organization",
          errors: {
            INVITATION_ALREADY_EXISTS:
              "An invitation is already pending for this address.",
            USER_ALREADY_IN_ORGANIZATION:
              "This person is already part of the organization.",
            USER_IN_OTHER_ORGANIZATION:
              "This address belongs to another organization.",
            DATABASE_ACCESS_DENIED:
              "Only an organization administrator can invite.",
            INVITATION_EMAIL_FAILED:
              "The email could not be sent. Try again in a moment.",
            INVITATION_NOT_CONFIGURED:
              "Sending invitations is not configured yet.",
            generic: "The invitation could not be sent.",
          },
        },
        screen: {
          eyebrow: "Organization",
          title: "Team",
          description:
            "The organization's collaborators and pending invitations. The role decides what each person sees across all workspaces.",
          adminOnly: "Reserved to organization administrators.",
          members: "Members ({{count}})",
          invitations: "Pending invitations ({{count}})",
          noInvitations: "No pending invitation.",
          you: "You",
          columns: {
            member: "Member",
            email: "Address",
            role: "Role",
            status: "Status",
            lastSignIn: "Last sign-in",
            workspaces: "Workspaces",
            sentAt: "Sent on",
            invitedBy: "Invited by",
            actions: "Actions",
          },
          status: {
            active: "Active",
            blocked: "Blocked",
            neverSignedIn: "Never signed in",
            pending: "Pending",
            expired: "Expired",
          },
          actions: {
            block: "Block access",
            unblock: "Unblock",
            delete: "Delete account",
            resend: "Resend invitation",
            revoke: "Cancel invitation",
          },
          confirm: {
            block: {
              title: "Block access?",
              description:
                "{{name}} will no longer be able to sign in. Nothing is erased: you can unblock them at any time.",
              confirm: "Block",
            },
            delete: {
              title: "Delete the account?",
              description:
                "{{name}}'s account will be permanently deleted. If this person already produced data, deletion is refused: block them instead.",
              confirm: "Delete",
            },
            revoke: {
              title: "Cancel the invitation?",
              description:
                "The link sent to {{name}} will stop working. You can invite them again.",
              confirm: "Cancel invitation",
            },
          },
          success: {
            role: "{{name}}'s role updated",
            block: "{{name}} is blocked",
            unblock: "{{name}} is unblocked",
            delete: "{{name}}'s account deleted",
            resend: "New invitation sent to {{name}}",
            revoke: "Invitation for {{name}} cancelled",
          },
          errors: {
            CANNOT_MANAGE_SELF: "You cannot change your own account here.",
            CANNOT_MANAGE_SUPERADMIN:
              "This account belongs to the Themiros team: it is managed from the backoffice.",
            MEMBER_NOT_FOUND:
              "This member is no longer part of the organization.",
            PROFILE_HAS_RECORDS:
              "This member already produced data and cannot be deleted. Block them instead.",
            INVITATION_NOT_FOUND: "This invitation no longer exists.",
            INVITATION_NOT_PENDING: "This invitation is no longer pending.",
            INVITATION_EMAIL_FAILED:
              "The email could not be sent. Try again in a moment.",
            INVITATION_NOT_CONFIGURED:
              "Sending invitations is not configured yet.",
            USER_BAN_FAILED:
              "The block could not be applied. Try again in a moment.",
            generic: "The action could not be completed. Try again.",
          },
        },
        accept: {
          loading: "Opening the invitation…",
          title: "Join {{organization}}",
          byInviter: "{{inviter}} invites you as {{role}}.",
          asRole: "You are invited as {{role}}.",
          fullName: "Full name",
          newPassword: "Choose a password (8 characters min.)",
          confirmPassword: "Confirm the password",
          passwordMismatch: "The two passwords do not match.",
          existingAccount:
            "An account already exists for this address: sign in to accept.",
          otherAccount:
            "You are signed in as {{current}}. This invitation is for {{email}}.",
          signOut: "Sign out",
          submit: "Join the team",
          success: "Welcome to {{organization}}",
          unavailableTitle: "Invitation unavailable",
          errors: {
            INVITATION_NOT_FOUND:
              "This link is invalid or was replaced by a newer invitation.",
            INVITATION_EXPIRED:
              "This link has expired. Ask the administrator to invite you again.",
            INVITATION_REVOKED: "This invitation was cancelled.",
            INVITATION_ALREADY_ACCEPTED:
              "This invitation was already accepted: sign in.",
            INVITATION_EMAIL_MISMATCH:
              "Sign in with the address the invitation was sent to.",
            INVITATION_SIGN_IN_REQUIRED:
              "An account already exists for this address: sign in.",
            USER_IN_OTHER_ORGANIZATION:
              "This address belongs to another organization.",
            WEAK_PASSWORD: "Password too weak.",
            signIn: "Incorrect password.",
            generic: "The invitation could not be accepted. Try again.",
          },
        },
      },
      placeholder: {
        description: "This screen is coming in an upcoming sprint.",
      },
      footer: {
        legalNotice: "Legal notice",
        privacyPolicy: "Privacy policy",
        copyright: "All rights reserved.",
      },
    },
  },
} as const
