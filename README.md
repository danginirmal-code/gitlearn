<div align="center">

# 🚀 Node.js CI/CD Deployment
### *Deploying a Node.js Application to an Ubuntu Server using GitHub Actions, Docker & SSH*

<p align="center">

<img src="https://img.shields.io/badge/Node.js-Deployment-000000?style=for-the-badge&labelColor=FACC15&color=000000&logo=node.js&logoColor=FACC15"/>

<img src="https://img.shields.io/badge/GitHub-Actions-000000?style=for-the-badge&labelColor=FACC15&color=000000&logo=githubactions&logoColor=FACC15"/>

<img src="https://img.shields.io/badge/Docker-000000?style=for-the-badge&labelColor=FACC15&color=000000&logo=docker&logoColor=FACC15"/>

<img src="https://img.shields.io/badge/Ubuntu-000000?style=for-the-badge&labelColor=FACC15&color=000000&logo=ubuntu&logoColor=FACC15"/>

<img src="https://img.shields.io/badge/License-MIT-000000?style=for-the-badge&labelColor=FACC15&color=000000"/>

</p>

### 💛 Fully Automated CI/CD Pipeline with GitHub Actions

---

</div>

# 📖 About

This repository demonstrates a complete **CI/CD pipeline** for deploying a **Node.js** application to an **Ubuntu Server** using **GitHub Actions**, **Docker Compose**, and **SSH**.

Every push to the **master** branch automatically:

- 📥 Pulls the latest code
- 🐳 Rebuilds Docker containers
- 🚀 Deploys the latest version
- 🧹 Removes unused Docker images

---

# ✨ Features

- 🚀 Automatic Deployment
- 🐳 Docker Compose
- 🔐 Secure SSH Authentication
- ⚡ GitHub Actions CI/CD
- 📦 Automatic Image Rebuild
- ♻️ Container Restart
- 🧹 Docker Cleanup
- 🖥 Ubuntu Server Hosting

---

# 🏗 Architecture

```mermaid
%%{init:{
"theme":"base",
"themeVariables":{
"background":"#000000",
"primaryColor":"#FACC15",
"secondaryColor":"#FDE68A",
"tertiaryColor":"#FEF9C3",
"primaryBorderColor":"#EAB308",
"lineColor":"#FACC15",
"textColor":"#000000",
"primaryTextColor":"#000000",
"clusterBkg":"#111111",
"clusterBorder":"#FACC15"
}}}%%

flowchart LR

A["👨‍💻 Developer"]
-->
B["📁 GitHub Repository"]
-->
C["⚡ GitHub Actions"]
-->
D["🔐 SSH"]
-->
E["🖥 Ubuntu Server"]
-->
F["📥 Git Pull"]
-->
G["🐳 Docker Compose"]
-->
H["🚀 Live Application"]
```

---

# 🔄 Deployment Flow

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

Docker-->>Ubuntu: Application Running 🚀
```

---

# 📁 Project Structure

```text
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
├── src/
├── public/
└── README.md
```

---

# 🛠 Prerequisites

Install these packages on Ubuntu.

## Install Git

```bash
sudo apt update
sudo apt install git -y
```

## Install Docker

```bash
sudo apt install docker.io -y
```

Enable Docker

```bash
sudo systemctl enable docker

sudo systemctl start docker
```

Install Docker Compose

```bash
sudo apt install docker-compose-plugin -y
```

Verify

```bash
docker --version

docker compose version
```

---

# 📥 Clone Repository

```bash
mkdir -p /home/kali/gitlearn

cd /home/kali/gitlearn

git clone https://github.com/USERNAME/REPOSITORY.git .
```

---

# 🔑 GitHub Secrets

Open

```text
Repository

↓

Settings

↓

Secrets and Variables

↓

Actions
```

Create

| Secret | Description |
|----------|-------------|
| SSH_HOST | Ubuntu Server IP |
| SSH_USERNAME | Ubuntu Username |
| SSH_KEY | Private SSH Key |

Example

```text
SSH_HOST=192.168.1.100

SSH_USERNAME=kali

SSH_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
...
-----END OPENSSH PRIVATE KEY-----
```

---

# ⚙ GitHub Workflow

Save the workflow as

```text
.github/workflows/deploy.yml
```

Workflow Steps

```text
✔ Checkout Repository

✔ SSH Login

✔ Pull Latest Code

✔ Stop Existing Containers

✔ Build Docker Image

✔ Start Containers

✔ Remove Old Images
```

---

# 🚀 CI/CD Pipeline

```mermaid
%%{init:{
"theme":"base",
"themeVariables":{
"background":"#000000",
"primaryColor":"#FACC15",
"secondaryColor":"#FDE68A",
"tertiaryColor":"#FEF9C3",
"primaryBorderColor":"#EAB308",
"lineColor":"#FACC15",
"textColor":"#000000",
"primaryTextColor":"#000000",
"clusterBkg":"#111111",
"clusterBorder":"#FACC15"
}}}%%

graph TD

A["Push Code"]
-->
B["GitHub Repository"]
-->
C["GitHub Actions"]
-->
D["SSH"]
-->
E["Ubuntu Server"]
-->
F["Git Pull"]
-->
G["Docker Compose Build"]
-->
H["Restart Containers"]
-->
I["Deployment Successful 🎉"]
```

---

# 🐳 Docker Commands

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

View Logs

```bash
docker compose logs -f
```

Running Containers

```bash
docker ps
```

Docker Images

```bash
docker images
```

Cleanup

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

## SSH Permission Denied

```bash
chmod 600 ~/.ssh/id_rsa
```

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

## Check Docker

```bash
sudo systemctl status docker
```

---

## Check SSH

```bash
ssh kali@YOUR_SERVER_IP
```

---

## Deployment Logs

```bash
docker compose logs -f
```

---

# 📊 Deployment Overview

```text
            👨‍💻 Developer
                  │
            git push master
                  │
                  ▼
       📁 GitHub Repository
                  │
                  ▼
       ⚡ GitHub Actions
                  │
             SSH Login
                  │
                  ▼
        🖥 Ubuntu Server
                  │
             git pull
                  │
                  ▼
         🐳 Docker Compose
                  │
                  ▼
      🚀 Application Live
```

---

# 📌 Technologies

| Technology | Purpose |
|------------|---------|
| Node.js | Backend Application |
| Docker | Containerization |
| Docker Compose | Multi-container Management |
| GitHub Actions | CI/CD |
| Ubuntu Server | Hosting |
| Git | Version Control |
| SSH | Secure Deployment |

---

# 🤝 Contributing

Contributions are welcome!

1. Fork this repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push your branch

```bash
git push origin feature-name
```

5. Create a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

## 💛 Made with Node.js • Docker • GitHub Actions • Ubuntu

⭐ **If you found this project useful, consider giving it a star!** ⭐

</div>
