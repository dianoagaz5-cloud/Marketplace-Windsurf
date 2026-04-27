# Marketplace Bénin - Plateforme Multi-Vendeurs

Une marketplace moderne et scalable pour le marché béninois avec support des paiements mobiles (MTN MoMo, Moov Money, Celtiis Cash).

## 🚀 Déploiement Rapide sur Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option 1: Déploiement via Interface Web (Recommandé)

1. **Téléchargez ce dossier** en ZIP et extrayez-le
2. **Allez sur [Vercel](https://vercel.com)** et connectez-vous (gratuit avec GitHub)
3. **Cliquez sur "Add New Project"**
4. **Importez le dossier** que vous avez extrait
5. **Configurez les variables d'environnement** (voir section ci-dessous)
6. **Cliquez sur Deploy**

### Option 2: Déploiement via GitHub

1. Installez [Git](https://git-scm.com/download/win) si ce n'est pas déjà fait
2. Ouvrez un terminal dans ce dossier
3. Exécutez ces commandes:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/dianoagaz5-cloud/Marketplace-Windsurf.git
git branch -M main
git push -u origin main
```

## 📋 Configuration des Variables d'Environnement

Dans les paramètres du projet Vercel, ajoutez:

```env
NEXTAUTH_SECRET=votre-secret-aleatoire
NEXTAUTH_URL=https://votre-domaine.vercel.app

# Optionnel - pour la base de données:
DATABASE_URL=postgresql://...

# Optionnel - pour le stockage d'images:
CLOUDINARY_CLOUD_NAME=votre-cloud-name
CLOUDINARY_API_KEY=votre-api-key
CLOUDINARY_API_SECRET=votre-api-secret
```

## 🎯 Fonctionnalités Disponibles

### ✅ Implémenté
- **Page d'accueil complète** avec:
  - Hero section avec animations
  - Ventes flash avec compte à rebours
  - Catégories visuelles
  - Produits populaires
  - Services populaires
  - Ebooks recommandés
  - Vendeurs populaires
  - Navigation responsive
  - Design moderne et professionnel

### 🔧 En Cours de Développement
- Système d'authentification
- Dashboard vendeur
- Gestion des produits/services
- Chat temps réel
- Système de paiement
- Assistant IA

## 🛠️ Architecture Technique

- **Frontend**: Next.js 15 + TypeScript + TailwindCSS
- **Backend**: Next.js API Routes + Prisma ORM
- **Base de données**: PostgreSQL (prête)
- **Authentification**: NextAuth.js (configuré)
- **UI Components**: shadcn/ui + Framer Motion

## 💰 Monétisation

- Commission sur les ventes (configurable)
- Paiements: MTN MoMo, Moov Money, Celtiis Cash
- Système de retrait avec seuil minimum

## 📱 Design

- **Mobile-first** - Optimisé pour connexions africaines
- **Devise**: FCFA
- **Couleurs**: Palette africaine moderne
- **Animations**: GSAP + Framer Motion

## 🌍 Localisation

- Bénin (Cotonou, Abomey-Calavi, Porto-Novo)
- Numéros locaux (+229)
- Paiements mobiles locaux

## 🚀 Commandes de Développement

```bash
npm install          # Installer les dépendances
npm run dev          # Lancer le serveur de développement
npm run build        # Créer le build de production
npm run db:push      # Migrer la base de données
```

## 📁 Structure du Projet

```
/
  /src
    /app              # App Router Next.js (pages)
    /components       # Composants réutilisables
    /lib              # Utilitaires et configurations
  /prisma            # Schéma base de données
  /public            # Assets statiques
```

---

**Note**: Le site est fonctionnel en mode démo. Pour la production, configurez les variables d'environnement et la base de données.
