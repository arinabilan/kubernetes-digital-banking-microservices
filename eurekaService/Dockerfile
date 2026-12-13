FROM eclipse-temurin:17-jre
ARG JAR_FILE=target/eurekaService.jar
COPY ${JAR_FILE} eurekaService.jar
ENTRYPOINT ["java","-jar","/eurekaService.jar"]