# Node.js Monitoring with Kubernetes, Prometheus & Grafana

This project sets up real-time monitoring for a Node.js application using Prometheus (metrics collection), Grafana (visualization dashboards), and Kubernetes (deployment and orchestration).

## Features
- Collects CPU, memory, and application metrics
- Custom metrics from Node.js application
- Pre-configured Grafana dashboards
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

1. Clone this repository
git clone git@github.com:Ravindra3609/NodeJs_Monitoring_Kubernetes.git
cd NodeJs_Monitoring_Kubernetes

2. Deploy Prometheus, Grafana, and the Node.js App
kubectl apply -f k8s-manifests/

3. Access Grafana Service
kubectl get svc -n monitoring

4. Open Grafana in Browser
http://<NODE-IP>:<GRAFANA-NODEPORT>

Default Login:
Username: admin
Password: admin

5. Configure Prometheus Datasource in Grafana
Go to: Configuration → Data Sources → Add Data Source → Prometheus

Prometheus URL:
http://prometheus-server.monitoring.svc.cluster.local

Set Access: Server
Click Save & Test

## Example Grafana Dashboards
- CPU Usage
- Memory Usage
- Node.js Custom Metrics (requests, latency, event loop lag)
