# API Agence Immobilière

API REST simple pour gérer un catalogue de biens immobiliers avec estimation de crédit.

## Installation

```bash
npm install
```

## Démarrage

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le serveur démarre par défaut sur `http://localhost:3000`

## Initialisation de la base de données

```bash
# Créer et peupler la base de données
npm run db:seed

# Réinitialiser la base de données (vide)
npm run db:reset
```

## 📚 Documentation Swagger

Une documentation interactive est disponible à `http://localhost:3000/api-docs`

Elle affiche:
- La liste complète des endpoints
- Les paramètres acceptés
- Les formats de réponse
- La possibilité de tester directement les requêtes

## Endpoints

### 1. Lister les biens

```
GET /api/properties
```

**Query Parameters:**
- `page` (default: 1) - Numéro de page
- `limit` (default: 10) - Nombre de résultats par page
- `type` - Type de bien (house|apartment)
- `status` - Statut (for_sale|for_rent)
- `city` - Ville (recherche partielle)
- `search` - Recherche par nom
- `priceMin` - Prix minimum
- `priceMax` - Prix maximum
- `roomsMin` - Nombre minimum de pièces
- `roomsMax` - Nombre maximum de pièces
- `surfaceMin` - Surface minimum en m²
- `surfaceMax` - Surface maximum en m²
- `dpe` - Lettre DPE (A|B|C|D|E|F|G)

**Exemples:**

```bash
# Toutes les maisons à vendre
GET /api/properties?status=for_sale&type=house

# Appartements à louer à Paris
GET /api/properties?city=Paris&status=for_rent&type=apartment

# Biens entre 300k et 500k €
GET /api/properties?priceMin=300000&priceMax=500000

# Avec pagination
GET /api/properties?page=2&limit=5
```

**Response (liste - résumé):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Villa Méditerranée",
      "city": "Cannes",
      "type": "house",
      "status": "for_sale",
      "price": 750000,
      "coverImage": "https://example.com/images/villa.jpg"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

### 2. Détail d'un bien

```
GET /api/properties/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Villa Méditerranée",
    "city": "Cannes",
    "type": "house",
    "status": "for_sale",
    "price": 750000,
    "rooms": 5,
    "surface": 250,
    "dpe": "B",
    "description": "...",
    "coverImage": "...",
    "images": ["..."],
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

### 3. Estimation de crédit

```
POST /api/properties/estimate/loan
```

**Body:**
```json
{
  "propertyId": 1,
  "downPayment": 150000,
  "interestRate": 3.5,
  "loanDuration": 25
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "property": {
      "id": 1,
      "name": "Villa Méditerranée",
      "price": 750000
    },
    "estimate": {
      "propertyPrice": 750000,
      "downPayment": 150000,
      "loanAmount": 600000,
      "notaryFees": 56250,
      "agencyFees": 37500,
      "interestRate": 3.5,
      "loanDuration": 25,
      "monthlyPayment": 2791.61,
      "totalInterests": 238483,
      "totalRepaid": 838483,
      "totalWithAllFees": 843750
    }
  }
}
```

## Barème des frais

### Frais de notaire
- **7,5%** du prix du bien

### Frais d'agence
- < 50 000 €: **6%**
- 50 000 - 200 000 €: **5.5%**
- 200 000 - 500 000 €: **5%**
- \> 500 000 €: **4.5%**

## Structure du bien immobilier

| Champ | Type | Requis | Description |
|-------|------|--------|-------------|
| `id` | Integer | Auto | Identifiant unique |
| `name` | String | ✓ | Nom du bien |
| `city` | String | ✓ | Ville |
| `type` | Enum | ✓ | house \| apartment |
| `status` | Enum | ✓ | for_sale \| for_rent |
| `price` | Decimal | ✓ | Prix ou loyer (€) |
| `rooms` | Integer | ✓ | Nombre de pièces |
| `surface` | Decimal | ✓ | Surface en m² |
| `dpe` | Enum | ✓ | A \| B \| C \| D \| E \| F \| G |
| `description` | Text | | Description détaillée |
| `coverImage` | String | | URL image de couverture |
| `images` | JSON Array | | Tableau d'URLs pour slider |
| `createdAt` | DateTime | Auto | Date de création |
| `updatedAt` | DateTime | Auto | Date de modification |

## Technologie

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Sequelize** - ORM
- **SQLite** - Base de données
- **CORS** - Cross-Origin Resource Sharing
