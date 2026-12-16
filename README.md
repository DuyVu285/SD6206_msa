# SD6206 MSA todo application

This repository contains the shared React, Express, and MongoDB todo application used by the AWS and Azure delivery demonstrations. Jenkins builds the application for ECR and EKS, while Azure Pipelines builds the same source for ACR and AKS. Both release paths tag the frontend and backend images with the full application Git commit SHA.

## Repository layout

```text
src/                         application source and local Compose stack
src/*/Dockerfile.release     tested production image builds
Jenkinsfile                  AWS build and ECR publish pipeline
ci/publish-ecr.sh            authenticated ECR publishing
azure-pipelines.yml          Azure build, ACR publish, and AKS deployment pipeline
```

The cloud deployment manifests and operator instructions live in separate repositories:

- [AWS infrastructure and Jenkins/Argo CD runbook](https://github.com/DuyVu285/SD6206_aws_infrastructure)
- [Azure infrastructure and Azure Pipelines runbook](https://github.com/DuyVu285/SD6206_azure_infrastructure)

## Run locally

Install Docker with the Compose plugin, then run these commands from the repository root.

```bash
docker build -t backend src/backend
docker build -t frontend src/frontend
docker compose -f src/compose.yaml up -d
docker compose -f src/compose.yaml ps
```

Open `http://localhost:3000`, create a todo, and reload the page. Inspect failures with `docker compose -f src/compose.yaml logs`. Stop the stack with:

```bash
docker compose -f src/compose.yaml down
```

The development stack stores MongoDB data under `src/data`. Do not commit local database data or credentials.

## AWS delivery

The [`Jenkinsfile`](Jenkinsfile) checks out the triggering revision and builds both release Dockerfiles. The frontend image build runs the React test suite, and the backend image build checks the JavaScript syntax. [`ci/publish-ecr.sh`](ci/publish-ecr.sh) publishes both images to private ECR repositories with the same immutable commit tag.

Provision EKS and Jenkins, configure credentials, create the application Secret, and deploy the selected release by following the [AWS runbook](https://github.com/DuyVu285/SD6206_aws_infrastructure#readme).

## Azure delivery

[`azure-pipelines.yml`](azure-pipelines.yml) performs two stages:

1. **Build:** build and test both release images, then publish them to ACR with `Build.SourceVersion` as the tag.
2. **Deploy:** check out the Azure infrastructure repository, install `kubectl` and `kubelogin`, obtain an AKS exec-format kubeconfig through the Azure Resource Manager service connection, apply the manifests, wait for each rollout, and run an HTTP smoke test.

Before creating the pipeline, follow the [Azure runbook](https://github.com/DuyVu285/SD6206_azure_infrastructure#readme) to provision the resources and configure:

- the `github.com_DuyVu285` GitHub service connection;
- the `sd6206-azure-arm` Azure Resource Manager service connection;
- the authorized `sd6206-azure` variable group with `AZURE_RESOURCE_GROUP`, `ACR_NAME`, and `AKS_NAME`;
- the `sd6206-aks` environment with its exclusive deployment lock; and
- the `msa-azure` namespace and `todo-mongo` Secret.

Create the pipeline from this repository's existing `azure-pipelines.yml` on `master`. Pushes that change `src/**` or the pipeline YAML trigger a run. The pipeline uses Microsoft Entra authentication; no kubeconfig or long-lived Azure credential belongs in this repository.

## Release evidence

For each cloud demonstration, retain the pipeline run, matching frontend and backend image tags, deployed image references, healthy workloads, bound MongoDB volume, working application, and monitoring dashboards. Never commit pipeline tokens, kubeconfig files, `.env` files, Terraform state, or generated Kubernetes Secrets.
