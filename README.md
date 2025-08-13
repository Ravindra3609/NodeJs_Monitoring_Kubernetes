# Node.js Monitoring with Kubernetes, Prometheus & Grafana

This project sets up real-time monitoring for a Node.js application using Prometheus (metrics collection), Grafana (visualization dashboards), and Kubernetes (deployment and orchestration).

## Features
- Collects CPU, memory, and application metrics
- Custom metrics from Node.js app
- Pre-configured Grafana dashboard
- Kubernetes deployment with Prometheus and Grafana

## Project Structure
nodejs_monitoring/
│── k8s-manifests/          # Kubernetes YAML files
│── app/                    # Node.js application
│── Dockerfile              # Node.js app container
│── README.md               # Project documentation

## Prerequisites
- Docker
- Kubernetes
- kubectl
- Prometheus Operator
- Grafana

## Deployment Steps
1. Clone this repo
   ```bash
   git clone git@github.com:Ravindra3609/NodeJs_Monitoring_Kubernetes.git
   cd NodeJs_Monitoring_Kubernetes

2. Deploy Prometheus and grafana

   kubectl apply -f k8s-manifests/

3. Access Grafana

   kubectl get svc -n monitoring

4. Open

http://<NODE-IP>:<GRAFANA-NODEPORT> browser.

Default Grafana login: admin / admin

in

4. Configure Prometheus Datasource in Grafana

URL:

     http://prometheus-server.monitoring.svc.cluster.local

Access: Server

** Example Grafana Dashboard

CPU Usage

Memory Usage

Node.js custom metrics
