
pipeline {
    agent any

    options {
        timestamps()
        skipDefaultCheckout(true)
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading portfolio source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies...'
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                echo 'Building Next.js portfolio...'
                sh 'npm run build'
            }
        }

        stage('Verify Build') {
            steps {
                echo 'Checking production build output...'
                sh 'test -d .next'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Portfolio build completed!'
        }

        failure {
            echo 'FAILED: Check the console output.'
        }

        always {
            echo 'Jenkins pipeline execution finished.'
        }
    }
}
