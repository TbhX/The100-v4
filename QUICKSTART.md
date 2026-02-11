# ⚡ Quick Start - CENTxt sur Vercel

## 🚀 EN 3 MINUTES!

### Option A: Déploiement Ultra-Rapide

```bash
# 1. Aller dans le dossier
cd vercel-deploy

# 2. Installer
npm install

# 3. Déployer!
npx vercel

# ✅ DONE! Votre site est LIVE!
```

### Option B: Tester d'abord localement

```bash
# 1. Installer
npm install

# 2. Lancer
npm run dev

# 3. Ouvrir
# http://localhost:3000

# 4. Déployer quand prêt
npx vercel --prod
```

---

## 📋 CHECKLIST RAPIDE

Avant de déployer, vérifier:

- [ ] Node.js installé? (`node -v`)
- [ ] Dans le bon dossier? (`cd vercel-deploy`)
- [ ] Compte Vercel? (gratuit sur vercel.com)

C'est tout! ✅

---

## 🎯 COMMANDES ESSENTIELLES

```bash
# Développement local
npm run dev

# Build de test
npm run build

# Déploiement preview
npx vercel

# Déploiement production
npx vercel --prod

# Voir les logs
npx vercel logs
```

---

## 💡 FIRST DEPLOY

La **première fois** que vous faites `npx vercel`, il va demander:

```
? Set up and deploy "vercel-deploy"? [Y/n]
👉 Y

? Which scope? 
👉 [Votre compte]

? Link to existing project? [y/N]
👉 N

? What's your project's name?
👉 centxt-platform

? In which directory is your code located?
👉 ./
```

Ensuite: ✅ **AUTOMATIQUE!**

---

## 🌐 APRÈS DÉPLOIEMENT

Vous recevrez:
```
✅ Production: https://centxt-platform.vercel.app
✅ Preview: https://centxt-platform-xxx.vercel.app
```

Ouvrez le lien → **ENJOY!** 🎉

---

## 🐛 SI ÇA MARCHE PAS

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build

# Redéployer
npx vercel --prod --force
```

---

## 📱 TEST SUR MOBILE

Après déploiement, scanner ce QR code depuis votre téléphone:
(Généré automatiquement par Vercel)

Ou simplement ouvrir l'URL Vercel sur mobile! 📲

---

## ✨ C'EST TOUT!

**Vraiment.** Pas de config complexe, pas de serveur, pas de DevOps.

Juste:
1. `npm install`
2. `npx vercel`
3. ✅ **LIVE!**

---

**🎊 ENJOY YOUR CENTXT PLATFORM! 🎊**

*Questions? Check DEPLOY_GUIDE.md pour le guide complet*
