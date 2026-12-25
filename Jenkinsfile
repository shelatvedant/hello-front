pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    triggers {
        // Regarde toutes les 2 minutes environ s'il y a un nouveau commit
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Compilation') {
            steps {
                // S'arrête à l'étape "build" du Dockerfile
                sh 'docker build --target build .'
            }
        }

        stage('Image Docker') {
            steps {
                sh 'docker build -t hello-front:$BUILD_NUMBER -t hello-front:latest .'
            }
        }

        stage('Déploiement') {
            steps {
                // --no-deps : ne touche ni au back, ni à la base
                // --wait : échoue si le conteneur ne devient pas "healthy"
                sh '''
                    cd "$APP_DIR"
                    docker compose -f docker-compose.yml -f docker-compose.app.yml \\
                        up -d --no-build --no-deps --wait --wait-timeout 120 front
                '''
            }
        }
    }

    post {
        success {
            echo "Image hello-front:${env.BUILD_NUMBER} déployée"
        }
        failure {
            echo 'Échec : regarde les lignes ci-dessus pour trouver l\'erreur'
        }
    }
}
