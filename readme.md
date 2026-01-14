## Full-Stack Kubernetes Deployment (Kind)

Welcome! This project demonstrates how to orchestrate a classic two-tier application (Flask Backend + Node.js Frontend) within a Kind (Kubernetes in Docker) cluster.

The core of this setup is connectivity. In a Kubernetes environment, "localhost" doesn't work between containers. We use Kubernetes DNS to allow the Frontend to talk to the Backend seamlessly using the service name: http://backend-service:8000.

### Architecture Overview
1. Frontend: A Node.js/Express server that serves a simple HTML interface and proxies data requests.

2. Backend: A Flask API that reads from a details.json file and returns user information.

3. Orchestration: Kubernetes (via Kind) manages the scaling, networking, and lifecycle of these services.

### Prerequisites
Before you begin, ensure you have the following tools installed:

        Docker

        Kind

        kubectl

### Getting Started: Step-by-Step

1. Initialize the Cluster
First, let's bring our local Kubernetes environment to life:

`kind create cluster --name dev-cluster`

2. Build the Container Images
We need to turn our code into "shipable" images. Run these commands from the root of your project:



### Build the Backend (Flask)

`docker build -t flask-backend:v1 ./backend`

### Build the Frontend (Node.js)

`docker build -t node-frontend:v1 ./frontend`

3. Load Images into Kind
Since we are working locally, we must manually "push" our images into the Kind nodes so the cluster doesn't try to download them from the internet:

`kind load docker-image flask-backend:v1 --name dev-cluster`
`kind load docker-image node-frontend:v1 --name dev-cluster`

4. Deploy to Kubernetes
Now, we tell Kubernetes to create our Pods and Services using the YAML manifests:



### Deploy Backend first
`kubectl apply -f backend.yaml`

### Deploy Frontend
`kubectl apply -f frontend.yaml`

Verification & Access:-

Check the Status
Wait a few seconds for the containers to start, then check their status:
`kubectl get pods`
You should see both pods with a status of Running.

Access the Application:-

To see the app in your browser, we will bridge the gap between the cluster and your local machine:


`kubectl port-forward service/frontend-service 3000:3000`
Now, open your browser and go to: http://localhost:3000

### Tips for Troubleshooting
Networking: If the "Load Data" button fails, ensure the BACKEND_URL in your app.js is set to http://backend-service:8000/people.

Logs: If a service isn't working, peek inside the container logs:
`kubectl logs -l app=backend`

Clean Up: To delete everything and save resources when you're done:
`kind delete cluster --name dev-cluster`
