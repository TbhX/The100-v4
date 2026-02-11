# 🚀 Guide de Déploiement Vercel - CENTxt

## 📋 PRÉREQUIS

- ✅ Compte GitHub
- ✅ Compte Vercel (gratuit)
- ✅ Git installé
- ✅ Node.js 18+ installé

---

## 🎯 MÉTHODE 1: DÉPLOIEMENT DIRECT (RECOMMANDÉ)

### Étape 1: Préparer le projet

```bash
# Aller dans le dossier du projet
cd vercel-deploy

# Vérifier que tous les fichiers sont présents
ls -la
# Vous devriez voir:
# - package.json
# - next.config.js
# - app/
# - tailwind.config.js
# etc.
```

### Étape 2: Installer Vercel CLI

```bash
npm install -g vercel
```

### Étape 3: Login Vercel

```bash
vercel login
```

Choisissez votre méthode de connexion:
- GitHub
- GitLab
- Bitbucket
- Email

### Étape 4: Déployer

```bash
# Déploiement de test
vercel

# Répondez aux questions:
? Set up and deploy "~/vercel-deploy"? [Y/n] Y
? Which scope do you want to deploy to? [Votre compte]
? Link to existing project? [N/y] N
? What's your project's name? centxt-platform
? In which directory is your code located? ./
```

✅ **Votre site est maintenant en ligne!**

URL de preview: `https://centxt-platform-xxx.vercel.app`

### Étape 5: Déploiement Production

```bash
vercel --prod
```

✅ **Site en production!**

URL finale: `https://centxt-platform.vercel.app`

---

## 🎯 MÉTHODE 2: DÉPLOIEMENT VIA GITHUB

### Étape 1: Créer un repo GitHub

```bash
# Initialiser git
git init

# Ajouter tous les fichiers
git add .

# Commit
git commit -m "Initial commit - CENTxt Platform"

# Créer un repo sur GitHub
# Puis lier:
git remote add origin https://github.com/VOTRE-USERNAME/centxt-platform.git

# Push
git push -u origin main
```

### Étape 2: Connecter Vercel à GitHub

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer "Add New Project"
3. Choisir "Import Git Repository"
4. Sélectionner votre repo `centxt-platform`
5. Cliquer "Import"

### Étape 3: Configuration Auto

Vercel détecte automatiquement:
- ✅ Framework: Next.js
- ✅ Build Command: `next build`
- ✅ Output Directory: `.next`
- ✅ Install Command: `npm install`

### Étape 4: Deploy

Cliquer "Deploy" 🚀

✅ **Déploiement automatique à chaque push!**

---

## 🛠️ CONFIGURATION AVANCÉE

### Variables d'environnement

Si vous avez besoin de variables d'environnement:

**Via CLI:**
```bash
vercel env add NEXT_PUBLIC_API_URL
```

**Via Dashboard:**
1. Projet → Settings → Environment Variables
2. Ajouter vos variables
3. Redéployer

### Domaine personnalisé

1. Projet → Settings → Domains
2. Ajouter votre domaine
3. Configurer DNS:
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

### Analytics

Activer Vercel Analytics:
1. Projet → Analytics
2. Enable Analytics
3. Gratuit jusqu'à 100K events/mois

---

## 🐛 TROUBLESHOOTING

### Erreur: Module not found

```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
npm install
vercel --prod
```

### Erreur: Build failed

```bash
# Tester le build localement
npm run build

# Si ça marche localement, force redeploy
vercel --force --prod
```

### Page blanche après déploiement

Vérifier:
1. Console navigateur (F12)
2. Logs Vercel (Dashboard → Deployments → View Function Logs)
3. `"use client"` est bien au début de `app/page.js`

### Images ne chargent pas

Vérifier `next.config.js`:
```javascript
images: {
  domains: ['picsum.photos'],
  unoptimized: true
}
```

---

## 📊 VÉRIFICATIONS POST-DÉPLOIEMENT

### ✅ Checklist

- [ ] Site accessible via URL Vercel
- [ ] Swipe gauche/droite fonctionne
- [ ] Zoom sur floor fonctionne
- [ ] Modal sign in s'ouvre
- [ ] Contenu promotionnel visible
- [ ] Stats visibles après connexion
- [ ] Pas d'erreurs console
- [ ] Mobile responsive
- [ ] Performance >90 (Lighthouse)

### 🔍 Tests

```bash
# Test local avant deploy
npm run build
npm start

# Ouvrir http://localhost:3000
# Tester toutes les fonctionnalités
```

### 📈 Performance

Vérifier sur [PageSpeed Insights](https://pagespeed.web.dev/):
- Score Performance: >90
- First Contentful Paint: <1.8s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.8s

---

## 🔄 UPDATES & REDÉPLOIEMENT

### Méthode CLI

```bash
# Modifier le code
# Puis:
vercel --prod
```

### Méthode GitHub

```bash
git add .
git commit -m "Update: nouvelle feature"
git push
# Vercel redéploie automatiquement!
```

### Rollback

```bash
# Via CLI
vercel rollback

# Via Dashboard
# Deployments → Previous deployment → Promote to Production
```

---

## 🎉 SUCCÈS!

Votre CENTxt Platform est maintenant en ligne! 🚀

**URLs:**
- Preview: `https://centxt-platform-xxx.vercel.app`
- Production: `https://centxt-platform.vercel.app`
- Custom: `https://votre-domaine.com` (optionnel)

**Fonctionnalités actives:**
✅ 5 tours navigables
✅ 7 types de contenu
✅ Swipe ultra-smooth
✅ Stats pour connectés
✅ Location de floors
✅ Mobile-optimized
✅ 60fps garanti

---

## 📞 SUPPORT

**Problème?**
1. Check [Vercel Docs](https://vercel.com/docs)
2. Check [Next.js Docs](https://nextjs.org/docs)
3. Check logs: `vercel logs`

**Besoin d'aide?**
- Vercel Support: support@vercel.com
- Community: [Discord Vercel](https://vercel.com/discord)

---

**🎊 FÉLICITATIONS! Votre plateforme est LIVE!** 🎊
