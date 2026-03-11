# 🎂 Page d'Anniversaire Maman - Guide d'utilisation

Félicitations ! Votre page d'anniversaire pour les 50 ans de maman est prête ! Voici comment l'utiliser et la personnaliser.

## 📁 Structure du projet

```
maman-50/
├── app/
│   ├── page.tsx          # ← Votre page d'anniversaire (contient tout le code)
│   ├── layout.tsx        # Configuration de la page
│   └── globals.css       # Styles généraux
├── public/               # Dossier pour les images et audio
│   ├── photo1.jpg        # À ajouter : photo famille
│   ├── photo2.jpg        # À ajouter : photo famille
│   ├── photo3.jpg        # À ajouter : photo famille
│   ├── photo4.jpg        # À ajouter : photo famille
│   ├── photo5.jpg        # À ajouter : photo famille
│   └── audio/
│       └── petite-fille.mp3  # À ajouter : enregistrement audio
└── package.json
```

## 🎯 Ce qui a été créé

### ✨ Section Header Hero
- Titre "Joyeux 50ème Anniversaire Maman"
- Bouton cœur flottant rouge en bas à droite
- Au clic : joue l'audio + déclenche confetti/emojis ❤️

### 📝 Section Quiz Familial
- 5 questions familiales
- Confetti doré quand la bonne réponse est sélectionnée
- Score final avec message spécial
- Bouton pour relancer le quiz

### 🖼️ Section "Tes Qualités"
- 5 cartes avec effet flip (retournement)
- Photos de : moi, ma femme, ma sœur, mon père, ma fille
- Qualités : Rayonnante, Courageuse, Généreuse, Aimante, Sage
- Design pastel avec gradients beige/rosé/doré

### 👶 Section "Mamie Chérie"
- Dédiée à la petite-fille (2.5 ans)
- 4 photos avec emojis
- Bouton "Envoyer un bisou 💋" avec animation
- Sections : Ma Princesse, Sourires, Cuddles, Jeux

### 💌 Section Messages
- Messages d'anniversaire de 4 personnes
- Style cartes/lettres élégantes
- De : Papa, Ma Femme, Ma Sœur, Vous-même

### 🎨 Autres features
- Design mobile-first (optimisé smartphone)
- Animations framer-motion au scroll
- Couleurs pastels : ambre, rose, or
- Icons lucide-react
- Responsive grid (1 col mobile, 2-3 cols desktop)

## 🚀 Démarrer le développement

```bash
npm run dev
```

Ouvrez http://localhost:3000 dans votre navigateur.

## 📸 Ajouter vos photos

1. **Préparez vos photos** (recommandé : 400x400px, JPG ou PNG)
   - photo1.jpg : Vous
   - photo2.jpg : Votre femme
   - photo3.jpg : Votre sœur
   - photo4.jpg : Votre père
   - photo5.jpg : Vos fille/petite-fille

2. **Placez-les dans le dossier `/public`**
   ```
   public/
   ├── photo1.jpg
   ├── photo2.jpg
   ├── photo3.jpg
   ├── photo4.jpg
   └── photo5.jpg
   ```

3. **Elles seront automatiquement utilisées dans la galerie**

## 🎵 Ajouter l'enregistrement audio

1. **Enregistrez ou préparez votre audio**
   - Format recommandé : MP3
   - Durée : quelques secondes (pour un message "Je t'aime maman")
   - Exemple : enregistrement de la voix de votre petite-fille

2. **Créez le dossier `/public/audio`** (s'il n'existe pas)

3. **Placez le fichier `petite-fille.mp3`** dans `/public/audio/`
   ```
   public/
   └── audio/
       └── petite-fille.mp3
   ```

4. **L'audio se jouera au clic sur le cœur flottant** 💕

## ✏️ Personnaliser le contenu

### Modifier les questions du quiz
Ouvrez [app/page.tsx](app/page.tsx) et cherchez `quizQuestions` (ligne ~116).

Exemple :
```typescript
const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Votre question ici ?',
    options: ['Réponse 1', 'Réponse 2', 'Réponse 3', 'Réponse 4'],
    correctAnswer: 0,  // Index de la bonne réponse (0, 1, 2 ou 3)
  },
  // ... autres questions
]
```

### Modifier les messages
Cherchez `const messages` (ligne ~430) et mettez à jour :
- `author` : Nom de la personne
- `relation` : Son lien avec maman
- `content` : Le message
- `emoji` : L'emoji correspondant

### Modifier les qualités
Cherchez `const qualities` (ligne ~251) et changez :
- `quality` : La qualité/caractéristique
- `label` : La description courte

## 📱 Test sur mobile

### Avec un smartphone connecté au même réseau :
```bash
# Trouvez votre IP locale
ipconfig

# Accédez via : http://VOTRE_IP:3000
# Exemple : http://192.168.1.100:3000
```

## 🌐 Déployer (en ligne)

### Option 1 : Vercel (recommandé, gratuit)
1. Créez un compte sur [vercel.com](https://vercel.com)
2. Connectez votre GitHub/GitLab
3. Deploy en un clic
4. Partagez le lien avec la famille

```bash
npm run build
npm run start
```

### Option 2 : GitHub Pages
1. Créez un repo GitHub
2. Push votre code
3. Activez GitHub Pages dans les paramètres
4. Votre site sera sur `username.github.io/maman-50`

### Option 3 : Hébergement classique (serveur web)
```bash
npm run build
# Uploadez le dossier `.next` et `public` sur votre serveur
```

## 🎨 Personnaliser les couleurs

Tous les styles utilisent **Tailwind CSS**. Pour changer les couleurs :

- **Ambre (beige)** : Remplacez `amber` par `yellow`, `orange`, `slate`
- **Rose (rose)** : Remplacez `rose` par `pink`, `red`, `purple`
- **Classes exemple** : `bg-amber-50`, `text-rose-600`, `from-amber-900`

## 🐛 Dépannage

### L'audio ne joue pas ?
- Vérifiez que le fichier est dans `/public/audio/petite-fille.mp3`
- Formats supportés : MP3, WAV, OGG, M4A

### Les photos ne s'affichent pas ?
- Assurez-vous que les fichiers sont dans `/public/`
- Noms corrects : `photo1.jpg`, `photo2.jpg`, etc.
- Formats : JPG, PNG

### Le quiz ne remise pas les bonnes réponses ?
- Vérifiez l'index dans `correctAnswer` (0-3)
- Index 0 = première option, 1 = deuxième, etc.

## 📦 Dépendances installées

- **framer-motion** : Animations
- **lucide-react** : Icons
- **canvas-confetti** : Effet confetti/emojis
- **next 16** : Framework React
- **tailwindcss 4** : Styling
- **typescript** : Typage

## 💡 Conseils

1. **Mobile First** : Testez sur téléphone avant de partager
2. **Temps de chargement** : Compressez les photos (ImageOptim, TinyPNG)
3. **Audio** : Gardez court (5-10 secondes max)
4. **Partage** : Utilisez un QR code pour faciliter l'accès mobile

## 🚨 Points importants

- ⚠️ L'audio ne fonctionne que si vous avez un fichier `.mp3` dans `/public/audio/`
- ⚠️ Les photos serveur de placeholders emoji (📷) jusqu'à ce que vous les ajoutiez
- ✅ Tout est responsive et mobile-optimisé
- ✅ Les animations se chargent au scroll
- ✅ Le quiz gère les états correctement

---

**Bon anniversaire à maman ! 🎉👑💕**

Pour toute question : consultez le code commenté dans `app/page.tsx`.
