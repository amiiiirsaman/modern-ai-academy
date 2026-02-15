# AI Academy - AWS Deployment Guide

This guide walks you through deploying AI Academy to AWS using ECS Fargate.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        AWS Cloud                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                    Public Subnet                      │    │
│  │  ┌─────────────────────────────────────────────┐     │    │
│  │  │        Application Load Balancer            │     │    │
│  │  │              (Port 80/443)                   │     │    │
│  │  └─────────────────┬───────────────────────────┘     │    │
│  └────────────────────┼─────────────────────────────────┘    │
│                       │                                       │
│  ┌────────────────────┼─────────────────────────────────┐    │
│  │                Private Subnet                         │    │
│  │  ┌─────────────────▼───────────────────────┐         │    │
│  │  │           ECS Fargate                    │         │    │
│  │  │     ┌─────────────────────┐              │         │    │
│  │  │     │   AI Academy App    │              │         │    │
│  │  │     │   (Node.js:5000)    │              │         │    │
│  │  │     └─────────────────────┘              │         │    │
│  │  └─────────────────┬───────────────────────┘         │    │
│  │                    │                                  │    │
│  │  ┌─────────────────▼───────────────────────┐         │    │
│  │  │           RDS PostgreSQL                 │         │    │
│  │  │             (db.t3.micro)                │         │    │
│  │  └─────────────────────────────────────────┘         │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │     ECR      │  │   Secrets    │  │  CloudWatch  │       │
│  │  (Images)    │  │   Manager    │  │   (Logs)     │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

## Prerequisites

1. **AWS Account** with admin access
2. **AWS CLI** installed and configured
3. **Docker Desktop** installed and running
4. **Terraform** (optional, but recommended)

### Install AWS CLI
```powershell
# Windows
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi

# Verify
aws --version
```

### Configure AWS CLI
```powershell
aws configure
# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Enter default region: us-west-2
# Enter output format: json
```

### Install Terraform (Optional)
```powershell
# Using Chocolatey
choco install terraform

# Verify
terraform --version
```

---

## Deployment Options

### Option A: Quick Deploy with Scripts

#### Step 1: Build and Push Docker Image
```powershell
cd d:\ai_Academy\modern-ai-academy
.\scripts\deploy-aws.ps1
# Select option 2: Build and push image only
```

#### Step 2: Deploy Infrastructure with Terraform
```powershell
cd infra\terraform

# Copy and edit variables
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your values

# Initialize Terraform
terraform init

# Preview changes
terraform plan

# Deploy
terraform apply
```

#### Step 3: Get Your Application URL
```powershell
terraform output alb_dns_name
# Your app will be available at: http://[ALB_DNS_NAME]
```

---

### Option B: Manual Step-by-Step Deployment

#### Step 1: Create ECR Repository
```powershell
aws ecr create-repository `
    --repository-name ai-academy `
    --region us-west-2 `
    --image-scanning-configuration scanOnPush=true
```

#### Step 2: Build and Push Docker Image
```powershell
# Get AWS Account ID
$AWS_ACCOUNT_ID = aws sts get-caller-identity --query Account --output text
$AWS_REGION = "us-west-2"

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin "$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"

# Build image
cd d:\ai_Academy\modern-ai-academy
docker build -t ai-academy:latest .

# Tag image
docker tag ai-academy:latest "$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/ai-academy:latest"

# Push image
docker push "$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/ai-academy:latest"
```

#### Step 3: Create RDS Database
```powershell
# Create DB subnet group (requires VPC setup first)
aws rds create-db-instance `
    --db-instance-identifier ai-academy-db `
    --db-instance-class db.t3.micro `
    --engine postgres `
    --engine-version 16.1 `
    --allocated-storage 20 `
    --master-username postgres `
    --master-user-password "YOUR_SECURE_PASSWORD" `
    --db-name ai_academy `
    --region us-west-2
```

#### Step 4: Store Secrets
```powershell
# Database URL
aws secretsmanager create-secret `
    --name ai-academy/database-url `
    --secret-string "postgresql://postgres:PASSWORD@RDS_ENDPOINT:5432/ai_academy" `
    --region us-west-2

# JWT Secret
aws secretsmanager create-secret `
    --name ai-academy/jwt-secret `
    --secret-string "your-super-secret-jwt-key-min-32-chars" `
    --region us-west-2
```

#### Step 5: Create ECS Cluster
```powershell
aws ecs create-cluster `
    --cluster-name ai-academy-cluster `
    --capacity-providers FARGATE `
    --region us-west-2
```

#### Step 6: Register Task Definition
```powershell
# Update infra/aws-ecs-task-definition.json with your values
aws ecs register-task-definition `
    --cli-input-json file://infra/aws-ecs-task-definition.json `
    --region us-west-2
```

#### Step 7: Create ECS Service
```powershell
aws ecs create-service `
    --cluster ai-academy-cluster `
    --service-name ai-academy-service `
    --task-definition ai-academy `
    --desired-count 1 `
    --launch-type FARGATE `
    --network-configuration "awsvpcConfiguration={subnets=[SUBNET_ID],securityGroups=[SG_ID],assignPublicIp=ENABLED}" `
    --region us-west-2
```

---

## Post-Deployment Setup

### 1. Run Database Migrations
```powershell
# SSH into ECS task or run locally with production DATABASE_URL
npm run db:push
```

### 2. Configure Custom Domain (Optional)

1. **Register domain** in Route 53 or your DNS provider
2. **Request SSL certificate** in AWS Certificate Manager (ACM)
3. **Create HTTPS listener** on ALB with the certificate
4. **Add DNS record** pointing to ALB

### 3. Set Up Monitoring

CloudWatch Logs are automatically configured. Access logs at:
```
AWS Console → CloudWatch → Log Groups → /ecs/ai-academy
```

### 4. Configure Stripe Webhooks

Once deployed, update your Stripe webhook URL:
```
https://your-domain.com/api/stripe/webhook
```

---

## Estimated Costs (Monthly)

| Service | Configuration | Est. Cost |
|---------|--------------|-----------|
| ECS Fargate | 0.5 vCPU, 1GB RAM | ~$15 |
| RDS PostgreSQL | db.t3.micro | ~$15 |
| ALB | Standard | ~$18 |
| NAT Gateway | Per GB | ~$5 |
| ECR | Storage | ~$1 |
| CloudWatch | Logs | ~$3 |
| **Total** | | **~$57/month** |

*Cost can be reduced by:*
- Using Fargate Spot (~70% cheaper)
- Disabling NAT Gateway (limited outbound access)
- Using smaller RDS instance

---

## Troubleshooting

### Container fails to start
```powershell
# Check CloudWatch logs
aws logs get-log-events `
    --log-group-name /ecs/ai-academy `
    --log-stream-name "ecs/ai-academy-app/TASK_ID" `
    --region us-west-2
```

### Can't connect to database
1. Check security group allows ECS → RDS on port 5432
2. Verify DATABASE_URL secret is correct
3. Ensure RDS is in the same VPC

### Health check failing
```powershell
# Test health endpoint
curl http://ALB_DNS/api/health
```

---

## Updating the Application

### Deploy New Version
```powershell
# Build and push new image
.\scripts\deploy-aws.ps1
# Select option 1: Full deployment

# Or manually:
docker build -t ai-academy:v2 .
docker tag ai-academy:v2 $ECR_REGISTRY/ai-academy:v2
docker push $ECR_REGISTRY/ai-academy:v2

# Update service
aws ecs update-service `
    --cluster ai-academy-cluster `
    --service ai-academy-service `
    --force-new-deployment
```

---

## Cleanup

To delete all resources:
```powershell
cd infra/terraform
terraform destroy
```

Or manually delete:
1. ECS Service
2. ECS Cluster
3. ALB & Target Groups
4. RDS Instance
5. ECR Repository
6. Secrets
7. VPC & Networking
