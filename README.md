# PrestaBanco — Cloud-Native Digital Banking & Mortgage Loan Microservices Platform

![Java](https://img.shields.io/badge/Java-11%20%2F%2017-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.5.4%20%2F%203.1.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2020.0.3%20%2F%202022.0.4-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![Netflix Eureka](https://img.shields.io/badge/Netflix%20Eureka-Service%20Discovery-4B8BBE?style=for-the-badge)
![API Gateway](https://img.shields.io/badge/Spring%20Cloud-Gateway-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0F2942)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Material UI](https://img.shields.io/badge/Material%20UI-6.1-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containers-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestration-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![Minikube](https://img.shields.io/badge/Minikube-Local%20Cluster-FFA500?style=for-the-badge&logo=kubernetes&logoColor=white)
![Docker Hub](https://img.shields.io/badge/Docker%20Hub-aribakan-2496ED?style=for-the-badge&logo=dockerhub&logoColor=white)

## Executive Summary

**PrestaBanco** is a personal, production-style digital banking platform focused on the end-to-end mortgage lending journey. It combines a modern customer-facing web application with an independently deployable microservices backend running on Kubernetes.

The platform supports the complete business flow:

- **Customer onboarding** — registration, authentication, and a reusable financial profile.
- **Mortgage simulation** — monthly payment estimation based on loan type, amount, rate, and term.
- **Loan applications** — structured solicitudes with amount, deadline, loan type, and calculated conditions.
- **Document management** — required-document catalog, per-client document tracking, and file upload/download.
- **Executive evaluation** — an automated credit-eligibility engine applied by banking executives.
- **Loan tracking** — approval workflow, loan-cost breakdown, and customer-visible application status.

Architecturally, PrestaBanco applies the core patterns of cloud-native systems: **API gateway routing**, **service discovery**, **centralized external configuration**, **database-per-service isolation**, **containerized deployment**, and **persistent storage on Kubernetes**. The full environment runs locally on Minikube with **14 pods** — 9 application/platform pods and 5 dedicated MySQL pods.

---

## System Architecture & Microservices

### High-level architecture

```text
                              ┌───────────────────────────────────────────────┐
                              │        React SPA · Nginx · port 80            │
                              │  Customers · Executives · Responsive UI       │
                              └───────────────────────┬───────────────────────┘
                                                      │  HTTP → localhost:8090
                                                      ▼
                              ┌───────────────────────────────────────────────┐
                              │        API Gateway · Spring Cloud · :8090     │
                              │  Path routing · CORS · lb:// service discovery│
                              └───┬───────────┬────────────┬───────────┬──────┘
                                  │           │            │           │
             ┌────────────────────┘           │            │           └───────────────────┐
             ▼                                ▼            ▼                               ▼
   ┌──────────────────┐          ┌──────────────────┐  ┌──────────────────┐    ┌──────────────────┐
   │ simulate :8092   │          │ register :8096   │  │ solicitude :8093 │    │ loanEvaluation   │
   │ Mortgage quotes  │          │ Customers        │  │ Applications     │    │ Executive risk   │
   └────────┬─────────┘          └────────┬─────────┘  └────────┬─────────┘    └────────┬─────────┘
            │                             │                     │                       │
            ▼                             ▼                     ▼                       ▼
      MySQL :3306                   MySQL :3306           MySQL :3306             MySQL :3306
   bankservice-simulate        bankservice-register   bankservice-solicitude  bankservice-loanevaluation

                                          ┌──────────────────┐
                                          │ tracking :8094   │
                                          │ Loans & status   │
                                          └────────┬─────────┘
                                                   ▼
                                             MySQL :3306
                                          bankservice-tracking

  ┌─────────────────────────────────────────────────────────────────────────────────────────────┐
  │ configService :8082  ── serves ──▶  configData/*.yaml  (Git-backed external configuration)   │
  │ eurekaService :8761  ◀── register/heartbeat ── all business services + gateway               │
  └─────────────────────────────────────────────────────────────────────────────────────────────┘
       ▲ All Spring services bootstrap from http://configservice.default.svc.cluster.local:8082
```

### Service catalog

| Component | Business / technical responsibility | Stack | Port & exposure | Database / schema |
|---|---|---|---|---|
| `Frontend_Microservicios` | Customer and executive SPA: onboarding, profile, simulator, applications, documents, evaluation, tracking | React 18.3, Vite 5.4, Material UI 6.1, React Router 6.27, Axios 1.7, Nginx | `80` (container) · `LoadBalancer` service; reached through Minikube IP + assigned NodePort | — |
| `gateway-service` | Single entry point, path-based routing, global CORS, Eureka-aware load balancing (`lb://`) | Spring Boot 2.5.4, Spring Cloud 2020.0.3, Spring Cloud Gateway, Eureka Client, Java 11 | `8090` · `LoadBalancer`; local access via `kubectl port-forward` | — |
| `eurekaService` | Service registry and discovery server | Spring Boot 3.1.2, Spring Cloud 2022.0.4, Netflix Eureka Server, Java 17 | `8761` · `NodePort 30000` | — |
| `configService` | Centralized configuration server; serves service YAML files from the Git-backed `configData/` directory | Spring Boot 3.1.2, Spring Cloud Config Server, Java 17 | `8082` · `ClusterIP` | — (Git repository `configData/`) |
| `register` | Customer registration/login, financial profile (`client_dates`), savings capacity | Spring Boot 2.5.4, Spring Data JPA, MySQL, Java 11 | `8096` (declared container port; `SERVER_PORT=0` lets Spring register a free runtime port in Eureka) | `bankservice-register` — `clients`, `client_dates`, `savings_capacity` |
| `simulate` | Mortgage monthly-payment simulation using the annuity formula | Spring Boot 2.5.4, Spring Data JPA, MySQL, Java 11 | `8092` (declared; runtime port registered in Eureka) | `bankservice-simulate` — `simulate_entity` |
| `solicitude` | Loan applications, loan types, requirements, document catalog, client document metadata, file upload/download | Spring Boot 2.5.4, Spring Data JPA, MySQL, Java 11 | `8093` (declared; runtime port registered in Eureka) | `bankservice-solicitude` — `solicitudes`, `typeloan`, `requirements`, `documents`, `client_documents`, `requirement_documents` |
| `loanEvaluation` | Executive authentication and automated credit evaluation across documents, income, DICOM, employment, debt, and age | Spring Boot 2.5.4, Spring Data JPA, RestTemplate, MySQL, Java 11 | `8095` (declared; runtime port registered in Eureka) | `bankservice-loanevaluation` — `executives` |
| `tracking` | Loan creation, cost calculation, solicitude status changes, customer tracking views | Spring Boot 2.5.4, Spring Data JPA, RestTemplate, MySQL, Java 11 | `8094` (declared; runtime port registered in Eureka) | `bankservice-tracking` — `loans` |
| MySQL × 5 | One isolated database per business microservice, backed by its own PV/PVC | Official `mysql` image, ConfigMap + Secret, 1 Gi PVC per service | `3306` · `ClusterIP` per database service | Five schemas listed above |

**Gateway routes:** `/simulate/**`, `/register/**`, `/solicitude/**`, `/loanEvaluation/**`, `/tracking/**`.

### Architecture decisions worth highlighting

- **Database-per-service:** each domain owns its schema and credentials, preventing cross-service database coupling. MySQL pods use `strategy: Recreate` and dedicated persistent volumes at `/data/<service>-db-data`.
- **Centralized configuration:** `configService` reads `configData/*.yaml` from the repository and every Spring service bootstraps against `http://configservice.default.svc.cluster.local:8082`.
- **Discovery-first communication:** business services register with Eureka using `preferIpAddress: true`; the gateway and synchronous service-to-service calls resolve logical service names.
- **Externalized runtime settings:** database host, port, name, and credentials are injected through `mysql-config-map` and `mysql-secret`, not hardcoded into deployments.
- **Domain-driven evaluation engine:** `loanEvaluation` rejects or pre-approves applications based on required documents, payment-to-income ratio (≤ 35%), DICOM status, employment profile, debt-to-income ratio (≤ 50%), and age plus loan term (≤ 70 years).
- **Traceable application lifecycle:** `tracking` generates the loan from an approved solicitude, calculates monthly fee, commission (1%), insurance, monthly cost, and total cost, and exposes status transitions to the customer.

---

## Repository Structure

```text
minikube_proyecto/
├── Frontend_Microservicios/          # React + Vite + Material UI SPA
│   ├── src/
│   │   ├── components/               # Landing, login, registration, profile,
│   │   │                             # simulator, applications, documents,
│   │   │                             # executive dashboard, evaluation, tracking
│   │   ├── services/                 # Axios clients per business domain
│   │   ├── components/common/        # Shared layouts, headings, cards, badges
│   │   ├── http-common.js            # Axios base URL from VITE_* variables
│   │   └── theme.js                  # Navy/cyan banking design system
│   ├── Dockerfile                    # Nginx image serving the Vite build
│   ├── package.json                  # React 18, MUI 6, Vite 5, Axios, Router
│   └── .env                          # Gateway host/port for local builds
│
├── configService/                    # Spring Cloud Config Server (:8082)
├── configData/                       # Git-backed YAML configuration per service
├── eurekaService/                    # Netflix Eureka registry (:8761)
├── gateway-service/                  # Spring Cloud Gateway (:8090)
│
├── register/                         # Customer, financial profile, savings
├── simulate/                         # Mortgage payment simulator
├── solicitude/                       # Applications, requirements, documents
├── loanEvaluation/                   # Executive authentication and risk engine
├── tracking/                         # Loan creation, costs, status tracking
│
├── mysql-config-map.yml              # DB host/name/port per microservice
├── mysql-secret.yml                  # Base64-encoded MySQL credentials
├── configService.yml                 # Config Server Deployment + ClusterIP
├── eurekaService.yml                 # Eureka Deployment + NodePort 30000
├── gateway-service.yml               # Gateway Deployment + LoadBalancer
├── frontend-deployment.yml           # Frontend Deployment + LoadBalancer
├── <service>-db-deployment.yml       # PV + PVC + MySQL Deployment + Service (×5)
├── <service>-deployment.yml          # Business service Deployment (×5)
├── init-<service>.sql                # Schema creation + seed data (×5)
├── restart.bat                       # Rolling restart helper for daily use
└── *.txt                             # Step-by-step operational runbooks
```

---

## Prerequisites

### Operating system & virtualization

| Requirement | Details |
|---|---|
| OS | **Windows 10/11 Pro or Enterprise** |
| Virtualization | **Hyper-V enabled** (or another Docker-supported virtualization driver) |
| Terminal | PowerShell or CMD launched **as Administrator** |
| Minikube memory | **8192 MB (8 GB)** assigned to Minikube to run all **14 pods** comfortably |
| Host memory | **16 GB RAM or more recommended**; the reference environment used 24 GB |

### Containers & orchestration

- **Docker Desktop** installed and running with Linux containers.
- **kubectl** configured against the Minikube cluster.
- **minikube** installed locally.

### Build toolchain (only if rebuilding images from source)

- **JDK 17** and the **Maven Wrapper** included in every backend module (`./mvnw` on Linux/macOS, `.\mvnw.cmd` on Windows PowerShell/CMD).
- **Node.js 18+** and **npm** for `Frontend_Microservicios` (Vite 5 requirement).

### Prebuilt Docker Hub images

All application images are publicly available under **`aribakan/*:latest`**, so the cluster can be deployed **without compiling anything locally**:

```text
aribakan/configservice:latest
aribakan/eurekaservice:latest
aribakan/gateway-service:latest
aribakan/frontend-microservicios:latest
aribakan/register:latest
aribakan/simulate:latest
aribakan/solicitude:latest
aribakan/loanevaluation:latest
aribakan/tracking:latest
```

> The Kubernetes manifests reference these image names directly. If you publish your own builds, replace `aribakan` with your Docker Hub username in both the build/push commands and the manifests.

---

## Step-by-Step Execution Guide

The repository includes focused runbooks as `.txt` files. Use the roadmap below to choose the right guide for your situation, in the correct order.

### Step 1 — Build and publish Docker images (optional)

**Guide:** `Generación de imagenes en Docker.txt`

**Use this when:** you changed source code or want images under your own Docker Hub account. Skip it when deploying the public `aribakan/*:latest` images.

What the guide covers:

1. For each backend module (`configService`, `eurekaService`, `gateway-service`, `loanEvaluation`, `register`, `simulate`, `solicitude`, `tracking`):
   - Run Maven **`clean`** to remove the previous `target/` directory.
   - Run Maven **`package`** to generate the executable JAR used by the Dockerfile.
2. For the frontend:
   - Remove the previous `dist/` build (`Remove-Item -Recurse -Force .\dist` on Windows).
   - Run **`npm run build`** to produce the Vite bundle consumed by the Nginx image.
3. Build and push each image with Docker:
   ```bash
   docker build -t <docker-user>/<service>:latest .
   docker push <docker-user>/<service>:latest
   ```
4. Repeat for all nine images, including `frontend-microservicios`.

> The Dockerfiles copy prebuilt artifacts — `target/<service>.jar` for Spring services and `dist/` for the frontend — so Maven/npm must run **before** `docker build`.

---

### Step 2 — First deployment and database initialization

**Guide:** `Ejecucion por primera vez.txt`

**Use this when:** Minikube has never run the project, or after `minikube delete` / a full clean slate.

What the guide covers:

1. Delete any previous cluster with `minikube delete`.
2. Assign memory permanently:
   ```bash
   minikube config set memory 8192
   ```
3. Start Minikube with Hyper-V:
   ```bash
   minikube start --driver=hyperv
   ```
4. Apply the shared MySQL configuration and credentials:
   ```bash
   kubectl apply -f mysql-config-map.yml
   kubectl apply -f mysql-secret.yml
   ```
5. Deploy the platform layer in order: `configService.yml` → `eurekaService.yml` → `gateway-service.yml`.
6. For each business service — **simulate → register → solicitude → loanevaluation → tracking**:
   - Apply its database deployment (`<service>-db-deployment.yml`) and wait for the MySQL pod to be `Running`.
   - Copy the initialization script into the pod:
     ```bash
     kubectl cp init-<service>.sql <mysql-pod>:init-<service>.sql
     ```
   - Open a shell in the pod and load the script as root:
     ```bash
     kubectl exec -it <mysql-pod> -- /bin/bash
     mysql -u root -p < /init-<service>.sql
     ```
   - Apply the business deployment (`<service>-deployment.yml`).
7. Deploy the frontend last with `kubectl apply -f frontend-deployment.yml`.
8. Continue with **Step 4** to open the tunnel and access the application.

**Initial credentials created by the scripts:**

| Context | User / e-mail | Password |
|---|---|---|
| Executive login (seeded in `bankservice-loanevaluation.executives`) | `andres.lagos@usach.cl` | `123` |
| MySQL application user (all databases) | `arina` | `1234` |
| MySQL root user (when prompted during `init-*.sql`) | `root` | `1234` |

After this process, `kubectl get pods` should show **14 running pods**: 9 application/platform pods and 5 MySQL pods.

---

### Step 3 — Redeploy when persistent volumes already exist

**Guide:** `Desplegar archivos al minikube.txt`

**Use this when:** deployments, services, pods, ConfigMaps, and Secrets were removed, but the **PVCs and data survive**.

What the guide covers:

1. Confirm that the five persistent volume claims still exist:
   ```bash
   kubectl get pvc
   ```
2. If PVCs are present, **do not reload** the `init-*.sql` scripts. Apply manifests in this exact order:
   - `mysql-config-map.yml`
   - `mysql-secret.yml`
   - `configService.yml`
   - `eurekaService.yml`
   - `gateway-service.yml`
   - For each service: `<service>-db-deployment.yml`, then `<service>-deployment.yml`
   - `frontend-deployment.yml`
3. If the PVCs were also deleted, return to **Step 2** for a full first-time initialization.

Because the MySQL deployments use `strategy: Recreate`, the existing database volume is reattached safely instead of being mounted by two pods at once. Existing customers, applications, documents, executives, and loans are preserved.

---

### Step 4 — Daily execution, gateway tunnel, and web access

**Guides:** `Instrucciones para ejecutar proyecto.txt` + `restart.bat`

**Use this when:** the cluster and databases already exist and you simply want to run the platform.

What the guides cover:

1. Verify the cluster:
   ```bash
   minikube status
   ```
   Expected state: `host: Running`, `kubelet: Running`, `apiserver: Running`, `kubeconfig: Configured`. If not, start it with `minikube start --driver=hyperv`.
2. From an Administrator terminal in the repository directory, run:
   ```bash
   .\restart.bat
   ```
   The script performs rolling restarts of `configservice`, `eurekaservice`, `gateway-service`, every MySQL deployment, every business service, and the frontend. It pauses after Config Server and Eureka so their logs can be checked before continuing.
3. Find the gateway pod and keep a local tunnel open on port `8090`:
   ```bash
   kubectl get pods
   kubectl port-forward <gateway-pod-name> 8090:8090
   ```
   This tunnel is required because the frontend bundle is built to call the gateway at `localhost:8090`.
4. Obtain the frontend endpoint:
   ```bash
   kubectl get services
   minikube ip
   ```
   Open:
   ```text
   http://<minikube-ip>:<frontend-port>/
   ```
   Alternatively, let Minikube print the URL:
   ```bash
   minikube service frontend --url
   ```
5. Sign in as a customer or use the seeded executive account to validate the full flow.

---

### Quick-reference guides

| File | What it contains |
|---|---|
| `Base de datos de Microservicios.txt` | How to enter any MySQL pod, authenticate as `arina`, list schemas/tables, and inspect data (example: `executives` in `bankservice-loanevaluation`). Confirms that every service uses its own schema and the shared `arina` / `1234` credentials. |
| `Algunos comandos de minikube.txt` | Diagnostic and cleanup cheat sheet: `minikube ip`, `minikube ssh`, `minikube status`, pod/deployment/service/node listings, ConfigMap/Secret/PVC queries, resource deletion commands, and a Base64 reference for Secret values. |

---

## UI/UX and Responsive Design

PrestaBanco ships with a modern digital-banking interface designed for trust, clarity, and fast task completion.

- **Visual system:** deep navy (`#0F2942`) and cyan (`#0284C7`) brand palette, soft slate backgrounds, restrained borders, rounded cards, and a typography scale built on **Plus Jakarta Sans** and **Inter**.
- **Responsive by design:** layouts adapt across desktop, tablet, and mobile using Material UI breakpoints. Sidebars collapse into horizontally scrollable navigation, multi-column forms stack, primary actions become full width, tables scroll safely, and headings use fluid `clamp()` sizing.
- **Accessible interactions:** minimum 44 px touch targets, visible focus states, semantic form controls, status chips, and clear error alerts.
- **End-to-end journeys:** landing page with customer/executive access, client registration, profile dashboard, mortgage simulator, three-step loan application, document upload, executive review queue, application evaluation, and loan-detail/approval screens.

### Screenshots

> Drop real captures into a `docs/screenshots/` folder and replace the placeholders below.

| Desktop (≥ 1200 px) | Tablet (768–1199 px) | Mobile (< 768 px) |
|---|---|---|
| _Landing / dashboard screenshot_ | _Tablet layout screenshot_ | _Mobile layout screenshot_ |
| _Mortgage simulator screenshot_ | _Application form screenshot_ | _Executive panel screenshot_ |
| _Executive evaluation screenshot_ | _Document upload screenshot_ | _Loan tracking screenshot_ |

---

## Operational Notes

- **Cluster footprint:** 1 frontend + 1 gateway + 1 Eureka + 1 Config Server + 5 business services + 5 MySQL pods = **14 pods**.
- **Persistence:** each database owns a 1 Gi PersistentVolume/PersistentVolumeClaim; application deployments can be restarted without losing domain data.
- **Configuration flow:** `configData/` (Git) → `configService` → each service's `bootstrap.yaml`.
- **Routing flow:** browser → gateway `:8090` → Eureka-resolved service instance → service-owned MySQL schema.
- **Runtime flexibility:** business deployments set `SERVER_PORT=0`, allowing Spring Boot to choose a free port and advertise it to Eureka; the declared container ports document the intended service ports (`8092`–`8096`).
