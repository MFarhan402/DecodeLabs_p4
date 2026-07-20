# DecodeLabs_p4 — Containerization with Docker

[![Docker CI](https://github.com/MFarhan402/DecodeLabs_p4/actions/workflows/docker-ci.yml/badge.svg)](https://github.com/MFarhan402/DecodeLabs_p4/actions/workflows/docker-ci.yml)

> **DecodeLabs Industrial Training Kit | Batch 2026 | Project 4 (Optional Mastery)**

## 🎯 Project Goal

Containerize a simple Node.js application using **Docker** — solving the classic "it works on MY machine" problem by packaging the app, its runtime, and dependencies into a single, portable container image.

---

## 🐳 What is Docker?

| Without Docker | With Docker |
|---|---|
| App depends on the host OS | App runs in an isolated container |
| "It works on my machine!" | Runs identically on any machine |
| Manual dependency management | Dependencies baked into the image |
| Environment inconsistencies | Reproducible environments always |

---

## 📁 Project Structure

```
DecodeLabs_p4/
├── .github/
│   └── workflows/
│       └── docker-ci.yml     # GitHub Actions: test → build image → run container
├── src/
│   └── index.js              # Node.js HTTP server (runs inside Docker)
├── tests/
│   └── app.test.js           # Unit tests (Node.js built-in test runner)
├── Dockerfile                # ⭐ Docker build instructions
├── .dockerignore             # Files excluded from Docker image
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Quick Start — Run with Docker

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Step 1: Clone the repo
```bash
git clone https://github.com/MFarhan402/DecodeLabs_p4.git
cd DecodeLabs_p4
```

### Step 2: Build the Docker image
```bash
docker build -t decodelabs-p4 .
```

### Step 3: Run the container
```bash
docker run -p 3000:3000 decodelabs-p4
```

### Step 4: Visit the app
Open your browser and go to: **http://localhost:3000**

You should see a JSON response like:
```json
{
  "message": "🐳 Hello from inside a Docker Container!",
  "project": "DecodeLabs Project 4 — Containerization with Docker",
  "hostname": "a3f7c1e2b9d0",
  "platform": "linux",
  "nodeVersion": "v20.x.x",
  "port": 3000
}
```

### Health Check Endpoint
```bash
curl http://localhost:3000/health
```

---

## 🔨 Dockerfile Explained (for Beginners)

```dockerfile
FROM node:20-alpine        # Use Node.js 20 on a tiny Alpine Linux base
WORKDIR /app               # Set working directory inside the container
COPY package*.json ./      # Copy package files first (layer caching!)
RUN npm install            # Install dependencies inside the container
COPY src/ ./src/           # Copy our application code
EXPOSE 3000                # Tell Docker the app uses port 3000
HEALTHCHECK ...            # Docker will ping /health to verify liveness
CMD ["node", "src/index.js"] # Start the server when container launches
```

---

## ⚙️ Useful Docker Commands

```bash
# Build the image
docker build -t decodelabs-p4 .

# Run in foreground (see logs)
docker run -p 3000:3000 decodelabs-p4

# Run in background (detached)
docker run -d -p 3000:3000 --name my-app decodelabs-p4

# View running containers
docker ps

# View container logs
docker logs my-app

# Stop the container
docker stop my-app

# Remove the container
docker rm my-app

# Remove the image
docker rmi decodelabs-p4

# Check image size
docker image inspect decodelabs-p4 --format='{{.Size}}'
```

---

## 🤖 CI/CD Pipeline (GitHub Actions)

The pipeline runs automatically on every `push` to `main`:

| Stage | Job | Description |
|-------|-----|-------------|
| 1 | 🧪 **Test** | Run 6 unit tests with Node.js |
| 2 | 🐳 **Build** | Build the Docker image (only if tests pass) |
| 3 | 🚀 **Run** | Start container, hit both endpoints, check health (only if build passes) |

---

## 📚 Key Concepts Learned

- **Docker Image**: A blueprint/snapshot of your app + its environment
- **Docker Container**: A running instance of an image
- **Dockerfile**: A script of instructions to build an image
- **Layer Caching**: Copy `package.json` before source code to speed up rebuilds
- **`.dockerignore`**: Prevents unnecessary files from bloating the image
- **`HEALTHCHECK`**: Docker monitors container health automatically
- **Port Mapping (`-p 3000:3000`)**: Maps host port → container port

---

## 👨‍💻 Author

**Muhammad Farhan** | Intern | Batch 2026
