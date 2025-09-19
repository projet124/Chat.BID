# Mon IA Business - Version site complet

## Démarrage rapide

1. Backend (API marketplace)
   - Node 18+
   - Installer et lancer:
     ```bash
     cd backend-node
     npm install
     npm run start
     ```
   - L'API écoute sur `http://localhost:3001` et expose:
     - `GET /api/health`
     - `GET /api/vendors`
     - `GET /api/search?q=...&vendor=aliexpress|taobao|alibaba|digital&type=digital|physique`

2. Frontend (pages statiques)
   - Ouvrir `frontend/index.html` dans votre navigateur
   - La page Marketplace est accessible via `🛒 Marketplace`

## Intégrations fournisseurs (Taobao, AliExpress, Alibaba, etc.)

Actuellement, les connecteurs sont simulés (mock) pour démonstration. Pour passer en production:

- Ajouter de vrais connecteurs dans `backend-node/index.js` avec authentification/API officielles ou un bridge scraping.
- Unifier le schéma de sortie: `{ id, title, price, currency, thumbnail, vendor, url, type }`.
- Gérer la conversion devises côté backend selon votre marché cible.

## Sécurité & limites

- Ajoutez des limites de taux (rate limiting) et des clés API.
- Validez soigneusement les entrées (q, vendor, type) et journalisez les erreurs.
- Respectez les CGU des fournisseurs lors de l'appel à leurs API.
