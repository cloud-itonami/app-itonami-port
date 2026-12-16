<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-port — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-port-v1`
- **Display Name**: Itonami Port Infrastructure
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `portInfraP0rt7890ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `portInfraP0rt7890ToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PortInfrastructure` (PK: `entityId`) — Represents the provisioned cloud infrastructure backing the Itonami port application, including Wrangler workers, KV namespaces, and networking.
- `ClojureScriptBuild` (PK: `entityId`) — Tracks a compiled ClojureScript artifact produced by shadow-cljs for the port frontend.
- `DeploymentEnvironment` (PK: `entityId`) — Represents a target environment (dev, staging, production) where the port application is deployed.
- `XrpcProxyService` (PK: `entityId`) — Represents the XRPC proxy layer that mediates AT Protocol calls from the port frontend.
- `KotobaSpec` (PK: `entityId`) — Encapsulates the Kotoba S-form ontology specification (OaC) governing domain governance artifacts.
- `OperatorRunbook` (PK: `entityId`) — Documents the approved operational procedures for managing the port infrastructure lifecycle.
