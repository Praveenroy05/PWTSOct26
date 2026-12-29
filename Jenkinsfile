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
                checkout scm
            }
        }

        stage('Install dependencies and Chromium') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                        sh 'npx playwright install --with-deps chromium'
                    } else {
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Run Playwright tests') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'rm -rf allure-results'
                        sh 'npx playwright test --project=chromium'
                    } else {
                        bat 'if exist allure-results rmdir /s /q allure-results'
                        bat 'npx playwright test --project=chromium'
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    if (isUnix()) {
                        sh 'npx allure generate allure-results --clean --output allure-report'
                    } else {
                        bat 'npx allure generate allure-results --clean --output allure-report'
                    }
                } else {
                    echo 'Allure results were not created; skipping report generation.'
                }
            }

            archiveArtifacts(
                artifacts: 'allure-results/**,allure-report/**,playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}
