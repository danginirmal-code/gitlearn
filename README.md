# 🚀 Node.js Deployment using GitHub Actions & Docker

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Deployment-7C3AED?style=for-the-badge&labelColor=FFFFFF&color=7C3AED" />
  <img src="https://img.shields.io/badge/GitHub-Actions-FFFFFF?style=for-the-badge&logo=githubactions&logoColor=7C3AED&color=7C3AED" />
  <img src="https://img.shields.io/badge/Docker-FFFFFF?style=for-the-badge&logo=docker&logoColor=7C3AED&color=7C3AED" />
  <img src="https://img.shields.io/badge/Ubuntu-FFFFFF?style=for-the-badge&logo=ubuntu&logoColor=7C3AED&color=7C3AED" />
</p>

<p align="center">
Automatic deployment of a <strong>Node.js</strong> application to an <strong>Ubuntu Server</strong> using <strong>GitHub Actions</strong>, <strong>SSH</strong>, and <strong>Docker Compose</strong>.
</p>

---

# 📖 Table of Contents

- Features
- Architecture
- Deployment Flow
- Prerequisites
- Project Structure
- Server Setup
- GitHub Secrets
- GitHub Workflow
- Docker Commands
- Troubleshooting
- License

---

# ✨ Features

- 🚀 Automatic deployment on every push to `master`
- 🔐 Secure SSH authentication
- 🐳 Docker Compose deployment
- ♻️ Automatic container rebuild
- 🧹 Docker image cleanup
- ⚡ Fast CI/CD pipeline
- 🖥️ Ubuntu Server hosting

---

# 🏗️ Architecture

```mermaid
%%{init:{
"theme":"base",
"themeVariables":{
"primaryColor":"#7C3AED",
"primaryTextColor":"#FFFFFF",
"primaryBorderColor":"#7C3AED",
"lineColor":"#7C3AED",
"secondaryColor":"#FFFFFF",
"tertiaryColor":"#F5F3FF",
"background":"#FFFFFF"
}}}%%

flowchart LR

A[👨‍💻 Developer]
--> B[GitHub Repository]

B --> C[GitHub Actions]

C -->|SSH| D[Ubuntu Server]

D --> E[Git Pull]

E --> F[Docker Compose Build]

F --> G[🚀 Running Application]
```

---

# 🔄 Deployment Workflow

```mermaid
sequenceDiagram

participant Developer
participant GitHub
participant Actions
participant Ubuntu
participant Docker

Developer->>GitHub: Push Code

GitHub->>Actions: Trigger Workflow

Actions->>Ubuntu: SSH Login

Ubuntu->>Ubuntu: git pull origin master

Ubuntu->>Docker: docker compose down

Ubuntu->>Docker: docker compose up -d --build

Docker-->>Ubuntu: Application Running
```

---

# 📁 Project Structure

```
project
│
├── .github
│   └── workflows
│       └── deploy.yml
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── src
├── public
└── README.md
```

---

# 🛠 Prerequisites

Install the following on the Ubuntu server:

- Git
- Docker
- Docker Compose Plugin
- OpenSSH Server

Verify installation

```bash
git --version
docker --version
docker compose version
```

---

# 🖥 Server Setup

Clone the project

```bash
mkdir -p /home/kali/gitlearn

cd /home/kali/gitlearn

git clone https://github.com/<username>/<repository>.git .
```

Install Docker

```bash
sudo apt update

sudo apt install docker.io docker-compose-plugin -y
```

Allow Docker without sudo

```bash
sudo usermod -aG docker $USER

newgrp docker
```

---

# 🔑 GitHub Secrets

Go to

```
Repository

↓

Settings

↓

Secrets and Variables

↓

Actions
```

Create these secrets

| Secret | Description |
|----------|-------------|
| SSH_HOST | Ubuntu Server IP Address |
| SSH_USERNAME | Ubuntu Username |
| SSH_KEY | Private SSH Key |

Example

```
SSH_HOST=192.168.1.10

SSH_USERNAME=kali

SSH_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
...
-----END OPENSSH PRIVATE KEY-----
```

---

# ⚙ GitHub Workflow

Save this file as

```
.github/workflows/deploy.yml
```

The workflow performs:

1. Checkout Repository
2. Connect via SSH
3. Pull Latest Code
4. Stop Existing Containers
5. Rebuild Docker Image
6. Start Containers
7. Remove Old Images

---

# 🚀 Deployment Pipeline

```mermaid
%%{init:{
"theme":"base",
"themeVariables":{
"primaryColor":"#7C3AED",
"primaryTextColor":"white",
"background":"white",
"lineColor":"#7C3AED",
"primaryBorderColor":"#7C3AED"
}}}%%

graph TD

A[Push Code]

-->B[GitHub]

B-->C[GitHub Actions]

C-->D[SSH Login]

D-->E[Git Pull]

E-->F[Docker Compose]

F-->G[Restart Containers]

G-->H[Deployment Complete 🎉]
```

---

# 🐳 Useful Docker Commands

Start

```bash
docker compose up -d
```

Stop

```bash
docker compose down
```

Restart

```bash
docker compose restart
```

Logs

```bash
docker compose logs -f
```

Running Containers

```bash
docker ps
```

Images

```bash
docker images
```

Remove Unused Images

```bash
docker image prune -f
```

---

# 📂 Manual Deployment

```bash
cd /home/kali/gitlearn

git fetch origin

git reset --hard origin/master

docker compose down

docker compose up -d --build
```

---

# 🛠 Troubleshooting

## Permission denied (publickey)

Ensure your public key exists in

```bash
~/.ssh/authorized_keys
```

---

## Docker Permission Denied

```bash
sudo usermod -aG docker $USER

newgrp docker
```

---

## Check SSH Connection

```bash
ssh kali@YOUR_SERVER_IP
```

---

## Check Docker Status

```bash
sudo systemctl status docker
```

---

## View Deployment Logs

```bash
docker compose logs -f
```

---

# 📊 Complete CI/CD Flow

```text
Developer
     │
     │ git push
     ▼
GitHub Repository
     │
     ▼
GitHub Actions
     │
 SSH Authentication
     │
     ▼
Ubuntu Server
     │
     ▼
git pull
     │
     ▼
Docker Compose Build
     │
     ▼
Restart Containers
     │
     ▼
Application Live 🚀
```

---

# 🧑‍💻 Author

**Your Name**

GitHub: https://github.com/your-username

---

# 📄 License

Licensed under the MIT License.

---

<p align="center">

Made with ❤️ using

GitHub Actions • Docker • Ubuntu • Node.js

</p>
