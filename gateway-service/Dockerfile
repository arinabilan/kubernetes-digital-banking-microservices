FROM eclipse-temurin:17-jre
ARG JAR_FILE=target/gateway-service.jar
COPY ${JAR_FILE} gateway-service.jar
ENTRYPOINT ["java","-jar","/gateway-service.jar"]