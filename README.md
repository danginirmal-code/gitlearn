# 🚀 Node.js Application Deployment to Ubuntu Server

![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-blue?logo=githubactions)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Ubuntu](https://img.shields.io/badge/Ubuntu-Server-E95420?logo=ubuntu&logoColor=white)

## 📖 Overview

This project automatically deploys a **Node.js application** to an **Ubuntu Server** using **GitHub Actions**, **SSH**, and **Docker Compose** whenever code is pushed to the `master` branch.

---

# 🏗️ Architecture

```mermaid
flowchart LR
    A[Developer] -->|git push| B[GitHub Repository]
    B --> C[GitHub Actions]
    C -->|SSH| D[Ubuntu Server]
    D --> E[Git Pull]
    E --> F[Docker Compose Build]
    F --> G[Running Containers]
```

---

# 🔄 Deployment Flow

```mermaid
sequenceDiagram
    participant Dev
    participant GitHub
    participant Action
    participant Ubuntu
    participant Docker

    Dev->>GitHub: Push to master
    GitHub->>Action: Trigger Workflow
    Action->>Ubuntu: SSH Login
    Ubuntu->>Ubuntu: git pull origin master
    Ubuntu->>Docker: docker compose down
    Ubuntu->>Docker: docker compose up -d --build
    Docker-->>Ubuntu: Application Running
```

---

# 📁 Project Structure

```text
.
├── .github
│   └── workflows
│       └── deploy.yml
├── Dockerfile
├── docker-compose.yml
├── package.json
├── src/
└── README.md
```

---

# 🔑 GitHub Secrets

| Secret | Description |
|---------|-------------|
| SSH_HOST | Ubuntu Server IP |
| SSH_USERNAME | SSH Username |
| SSH_KEY | Private SSH Key |

---

# 🖥️ Server Setup

Clone the repository:

```bash
mkdir -p /home/kali/gitlearn
cd /home/kali/gitlearn
git clone https://github.com/<username>/<repo>.git .
```

---

# 🚀 Deployment

Every push to **master** will execute:

```bash
git fetch origin
git reset --hard origin/master
docker compose down
docker compose up -d --build
docker image prune -f
```

---

# 🐳 Useful Docker Commands

Start:

```bash
docker compose up -d
```

Stop:

```bash
docker compose down
```

Logs:

```bash
docker compose logs -f
```

Containers:

```bash
docker ps
```

---

# ✅ Deployment Workflow

```mermaid
graph TD
    A[Push Code] --> B[GitHub Actions]
    B --> C[Checkout Repository]
    C --> D[SSH to Ubuntu]
    D --> E[Git Pull]
    E --> F[Docker Compose Build]
    F --> G[Restart Containers]
    G --> H[Deployment Successful]
```

---

# 📜 License

MIT License
