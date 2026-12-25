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
    }

    post {
        success {
            echo "Image hello-front:${env.BUILD_NUMBER} créée"
        }
        failure {
            echo 'Échec : regarde les lignes ci-dessus pour trouver l\'erreur'
        }
    }
}
