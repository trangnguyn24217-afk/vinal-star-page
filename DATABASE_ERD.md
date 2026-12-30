# VINALSTAR BRAND HUB — DATABASE ERD & SCHEMA DESIGN

## 1. Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : categorizes
    PRODUCTS }o--o{ TECHNOLOGIES : utilizes
    PRODUCTS ||--o{ VEHICLE_FITMENTS : fits_verified
    PRODUCTS ||--o{ ARTICLES : referenced_by
    CAMPAIGNS }o--o{ PRODUCTS : highlights
    ADMIN_USERS ||--o{ INQUIRIES : manages_status
    DEALERS {
        string id PK
        string name
        string type "hq | online | authorized_dealer | garage"
        string province
        string address
        string phone
        string hours
        float lat
        float lng
        string mapUrl
        json services
        boolean verified
        boolean active
    }
    CATEGORIES {
        string slug PK
        string name
        string englishName
        string summary
        string coverImage
        int sortOrder
    }
    PRODUCTS {
        string slug PK
        string sku UK
        string categorySlug FK
        string name
        string lineName
        string shortTagline
        string summary
        string techSummary
        string compatibilityNote
        json specs
        json safetyLimits
        json documents
        json faqs
    }
    TECHNOLOGIES {
        string id PK
        string slug UK
        string code
        string name
        string shortName
        string diagramType
        string principle
        json keyFacts
        json relatedProductSlugs
        json verificationEvidence
        json safetyLimitations
        json technicalDocuments
    }
    VEHICLE_FITMENTS {
        string id PK
        string make
        string model
        string yearRange
        string version
        int wiperDriverInch
        int wiperPassengerInch
        string wiperConnector
        string recommendedWiperSku
        string cabinFilterSku
        string cabinFilterDimensionMm
        string glassCareNote
        boolean verified
    }
    ARTICLES {
        string slug PK
        string type "knowledge | news"
        string categoryKey
        string categoryLabel
        string title
        string summary
        date publishedDate
        string productSlug FK
        json contentBlocks
    }
    MEDIA_ASSETS {
        string id PK
        string title
        string category "logo | studio | datasheet | packaging"
        string format "WEBP | PNG | PDF"
        string dimensions
        string url
        string description
    }
    CAMPAIGNS {
        string slug PK
        string badge
        string title
        string subtitle
        string heroImage
        boolean active
        json checklist
        json featuredProductSlugs
        string primaryCtaPath
    }
    SEO_OVERRIDES {
        string routePath PK
        string title
        string description
        string robots
        datetime updatedAt
    }
    INQUIRIES {
        string id PK
        string formType "contact | technical | warranty | dealer"
        string fullName
        string phone
        string province
        string message
        string companyName
        string businessModel
        string expectedVolume
        string status "new | in_progress | resolved | archived"
        string internalNote
        datetime createdAt
        datetime updatedAt
    }
    ANALYTICS_EVENTS {
        string id PK
        string eventName
        string path
        json payload
        datetime createdAt
    }
    ADMIN_USERS {
        string id PK
        string email UK
        string fullName
        string role "super_admin | content_editor | dealer_manager | analyst"
        string passwordHash
        boolean active
        datetime createdAt
    }
```

---

## 2. Persistence Mapping

| Runtime Tier | Implementation | Storage File / Engine |
|---|---|---|
| **Active Brand Hub Runtime** | `src/server/brandHubDb.ts` (atomic temp-file + `renameSync` writes) | `data/brand-hub-db.json` (auto-seeded from verified TypeScript catalogs on first run) |
| **Enterprise Relational Upgrade Path** | PostgreSQL 16 + SQLAlchemy 2.0 (FastAPI) or Drizzle ORM (Node) | Direct 1:1 mapping from the 12 entities above (`snake_case` tables with `JSONB` for structured spec rows and content blocks, `B-Tree` indexes on `make/model/year_range`, `province`, `form_type`, `status`, and `email`). |

---

## 3. Data Governance & Integrity Rules

1. **No Fabricated Pricing or Certifications:** `PRODUCTS` intentionally omits unverified `price` / `offers` fields; `TECHNOLOGIES.verificationEvidence` stores only documented material/engineering evidence.
2. **Verified Vehicle Fitments Only:** `VEHICLE_FITMENTS` requires `verified = true` and sizes strictly bounded within VINALSTAR's stocked `14"–26"` wiper range and `VN-LGDH` / `VN-LGDH-V` filter specifications.
3. **Credential Hygiene:** `ADMIN_USERS.passwordHash` stores salted `scrypt` hex digests (`salt:derivedKey`) and is stripped before returning user lists via `/api/admin/users`.
