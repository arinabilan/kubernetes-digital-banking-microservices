FROM eclipse-temurin:11-jre
ARG JAR_FILE=target/loanEvaluation.jar
COPY ${JAR_FILE} loanEvaluation.jar
ENTRYPOINT ["java","-jar","/loanEvaluation.jar"]