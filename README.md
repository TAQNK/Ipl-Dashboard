# 🏏 IPL Dashboard

An interactive IPL analytics dashboard built with Spring Boot and React. Explore IPL teams, historical matches, season-wise results, and team performance through a modern, responsive interface.

## ✨ Features

- 🏆 Explore IPL teams and their statistics
- 📊 View team performance and win records
- 📅 Browse matches by season
- 🔍 Explore historical match details
- 🌗 Light and dark themes
- ⚡ Responsive React interface
- 🔄 Automated CSV data import using Spring Batch

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend language |
| Spring Boot | Backend framework |
| Spring Data JPA | Database access |
| Spring Batch | CSV data processing |
| HSQLDB | Database |
| React | Frontend |
| Vite | Frontend build tool |
| Tailwind CSS | Styling |
| Maven | Backend build tool |
| Docker | Containerization |

## 📁 Project Structure

```text
ipl-dashboard/
├── src/
│   ├── frontend/          # React application
│   └── main/
│       ├── java/          # Spring Boot backend
│       └── resources/
│           ├── public/    # Built frontend
│           ├── match-data.csv
│           └── application.properties
├── pom.xml
├── Dockerfile
└── .dockerignore
```

## 🚀 Getting Started

### Prerequisites

- Java 21
- Node.js 22
- Maven or Maven Wrapper
- Docker (optional)

### Clone the repository

```bash
git clone <your-repository-url>
cd ipl-dashboard
```

### Build the frontend

```bash
cd src/frontend
npm ci
npm run build
cd ../..
```

### Start the backend

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On Linux/macOS:

```bash
./mvnw spring-boot:run
```

Open your browser at:

**http://localhost:8081**

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/team` | Get all IPL teams |
| GET | `/team/{teamName}` | Get a team's details |
| GET | `/team/{teamName}/matches?year=2024` | Get team matches for a season |

## 🐳 Docker

Build the Docker image:

```bash
docker build -t ipl-dashboard .
```

Run the container:

```bash
docker run --rm -p 8081:8081 ipl-dashboard
```

Visit **http://localhost:8081**.

## ☁️ Deployment

The application can be deployed on Render using Docker.

1. Push the project to GitHub.
2. Create a new Web Service on Render.
3. Connect the GitHub repository.
4. Select Docker as the runtime.
5. Deploy the service.

The Dockerfile builds the React frontend and Spring Boot backend into a single application.

## 📊 Data Processing

The application uses Spring Batch to process `match-data.csv` and populate the HSQLDB database.

Team statistics are calculated from historical match records.

## 🏗️ Architecture

```text
       Browser
          │
          ▼
    React Frontend
          │
          ▼
   Spring Boot REST API
          │
          ▼
        HSQLDB
          ▲
          │
    Spring Batch
          │
      CSV Dataset
```

## 👨‍💻 Author

[**Tanishq Pal**](https://tanishqpal.com)
Built with Java, Spring Boot and React.