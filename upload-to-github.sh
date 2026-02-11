#!/bin/bash

# 🚀 Script d'upload automatique vers GitHub
# Usage: bash upload-to-github.sh [nom-du-repo]

set -e  # Arrêter en cas d'erreur

# Couleurs pour le terminal
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction pour afficher des messages
info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

success() {
    echo -e "${GREEN}✅ $1${NC}"
}

warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

error() {
    echo -e "${RED}❌ $1${NC}"
}

# Bannière
echo -e "${BLUE}"
echo "╔══════════════════════════════════════════╗"
echo "║   📱 GitHub Upload - Mobile Friendly    ║"
echo "╚══════════════════════════════════════════╝"
echo -e "${NC}"

# Vérifier qu'on est dans le bon dossier
if [ ! -f "package.json" ]; then
    error "Erreur: package.json non trouvé!"
    info "Assure-toi d'être dans le dossier the100-complete"
    exit 1
fi

# Nom du repo (par défaut ou depuis argument)
REPO_NAME="${1:-the100-centxt}"
info "Nom du repo: $REPO_NAME"

# Vérifier que git est installé
if ! command -v git &> /dev/null; then
    error "Git n'est pas installé!"
    info "Installe-le avec: pkg install git"
    exit 1
fi

# Vérifier que gh est installé
if ! command -v gh &> /dev/null; then
    error "GitHub CLI n'est pas installé!"
    info "Installe-le avec: pkg install gh"
    exit 1
fi

# Vérifier l'authentification GitHub
info "Vérification de l'authentification GitHub..."
if ! gh auth status &> /dev/null; then
    warning "Tu n'es pas connecté à GitHub!"
    info "Lancement de l'authentification..."
    gh auth login
fi

success "Authentification GitHub OK!"

# Initialiser le repo git si pas déjà fait
if [ ! -d ".git" ]; then
    info "Initialisation du repo git..."
    git init
    success "Git initialisé!"
else
    info "Repo git déjà initialisé"
fi

# Configurer git user si pas déjà fait
if [ -z "$(git config user.name)" ]; then
    info "Configuration de git user..."
    read -p "Ton nom (pour les commits): " git_name
    read -p "Ton email (pour les commits): " git_email
    git config user.name "$git_name"
    git config user.email "$git_email"
    success "Git configuré!"
fi

# Ajouter tous les fichiers
info "Ajout des fichiers..."
git add .
success "Fichiers ajoutés!"

# Afficher le statut
info "Fichiers à commiter:"
git status --short

# Créer le commit
info "Création du commit..."
git commit -m "🎮 Initial commit - CENTxt Platform

✨ Features:
- Next.js 14 application
- Revolutionary tower-based pricing system
- Micro-payment interactions (1-25¢)
- Cosmic money aesthetic with glassmorphism
- Complete UI/UX implementation
- Twitter/X + TikTok hybrid experience

🛠️ Tech Stack:
- Next.js 14
- React 18
- Tailwind CSS
- Lucide Icons
- TypeScript support

📱 Mobile-first responsive design
🚀 Production-ready architecture
💰 Creator monetization system"

success "Commit créé!"

# Demander si public ou privé
echo ""
read -p "Repo public ou privé? (public/private) [public]: " visibility
visibility=${visibility:-public}

if [ "$visibility" = "private" ]; then
    VISIBILITY_FLAG="--private"
else
    VISIBILITY_FLAG="--public"
fi

# Créer le repo sur GitHub et pusher
info "Création du repo sur GitHub et push..."
if gh repo create "$REPO_NAME" $VISIBILITY_FLAG --source=. --push; then
    success "Repo créé et code pushé avec succès! 🎉"
    
    # Récupérer l'URL du repo
    REPO_URL=$(gh repo view --json url -q .url)
    
    echo ""
    echo -e "${GREEN}╔══════════════════════════════════════════╗"
    echo -e "║            🎉 SUCCÈS ! 🎉               ║"
    echo -e "╚══════════════════════════════════════════╝${NC}"
    echo ""
    success "Repo URL: $REPO_URL"
    echo ""
    
    # Proposer d'ouvrir le repo
    read -p "Ouvrir le repo dans le navigateur? (y/n) [y]: " open_browser
    open_browser=${open_browser:-y}
    
    if [ "$open_browser" = "y" ]; then
        gh repo view --web
    fi
    
    # Prochaines étapes
    echo ""
    info "📋 Prochaines étapes:"
    echo "  1. Configure les secrets GitHub si nécessaire:"
    echo "     gh secret set NOM_DU_SECRET"
    echo ""
    echo "  2. Pour déployer sur Vercel:"
    echo "     - Connecte ton repo GitHub sur vercel.com"
    echo "     - Ou utilise: vercel --prod"
    echo ""
    echo "  3. Pour travailler en Codespaces:"
    echo "     gh codespace create -r $(gh repo view --json nameWithOwner -q .nameWithOwner)"
    echo ""
    
else
    error "Erreur lors de la création du repo!"
    info "Le repo existe peut-être déjà. Essaie:"
    echo "  gh repo delete $REPO_NAME"
    echo "  puis relance ce script"
    exit 1
fi
