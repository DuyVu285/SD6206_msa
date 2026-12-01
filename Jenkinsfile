pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }

    parameters {
        string(name: 'AWS_REGION', defaultValue: 'ap-southeast-1', description: 'Region used by the AWS Terraform configuration.')
        string(name: 'PROJECT_NAME', defaultValue: 'sd6206-msa', description: 'Terraform project_name used as the ECR repository prefix.')
    }

    environment {
        AWS_REGION = "${params.AWS_REGION}"
        PROJECT_NAME = "${params.PROJECT_NAME}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    env.IMAGE_TAG = sh(script: 'git rev-parse HEAD', returnStdout: true).trim()
                }
            }
        }

        stage('Test and build images') {
            steps {
                sh '''
                    docker build -f src/frontend/Dockerfile.release -t "todo-frontend:$IMAGE_TAG" src/frontend
                    docker build -f src/backend/Dockerfile.release -t "todo-backend:$IMAGE_TAG" src/backend
                '''
            }
        }

        stage('Publish to ECR') {
            steps {
                sh 'bash ci/publish-ecr.sh'
            }
        }
    }
}
