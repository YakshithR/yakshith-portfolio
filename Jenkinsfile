
pipeline {
    agent any

    options {
        timestamps()
        skipDefaultCheckout(true)
    }

    environment {
        IMAGE_NAME = 'yakshith-portfolio'
        CONTAINER_NAME = 'yakshith-portfolio'
        APP_PORT = '3000'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Next.js Docker image'
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} .'
            }
        }

        stage('Deploy Container') {
            steps {
                echo 'Deploying new portfolio container'

                sh '''
                    docker rm -f "$CONTAINER_NAME" || true

                    docker run -d \
                      --name "$CONTAINER_NAME" \
                      --restart unless-stopped \
                      -p "$APP_PORT:3000" \
                      "$IMAGE_NAME:$BUILD_NUMBER"
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    for i in $(seq 1 15); do
                        if curl -fsS http://localhost:3000/ > /dev/null; then
                            echo "Portfolio is responding successfully"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "Deployment health check failed"
                    docker logs "$CONTAINER_NAME"
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD SUCCESS: Portfolio deployed!'
        }

        failure {
            echo 'CI/CD FAILED: Check Jenkins console output.'
        }
    }
}
