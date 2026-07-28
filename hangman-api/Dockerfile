#STAGE 1
FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /build

#We will copy all the backend files 
COPY . .

#Permissions granted
RUN chmod +x mvnw

#Compile the code and package the .jar file
RUN ./mvnw clean package

#STAGE 2
FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app

# this copies only the compiled .jar from the builder stage
COPY --from=builder /build/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java","-jar","app.jar"]