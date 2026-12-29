# Build React frontend
FROM node:22-bookworm-slim AS frontend
WORKDIR /app/src/frontend

COPY src/frontend/package*.json ./
RUN npm ci

COPY src/frontend/ ./
RUN VITE_API_BASE_URL=/ npm run build -- --emptyOutDir

# Build Spring Boot
FROM maven:3.9-eclipse-temurin-21 AS backend
WORKDIR /app

COPY pom.xml ./
COPY src/ ./src/
COPY --from=frontend /app/src/main/resources/public/ ./src/main/resources/public/

RUN mvn clean package -DskipTests

# Run application
FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=backend /app/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "exec java -jar app.jar --server.port=${PORT:-8081}"]