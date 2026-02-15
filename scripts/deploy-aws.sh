#!/bin/bash
# ===========================================
# AI Academy - AWS Deployment Script
# ===========================================
# This script deploys the application to AWS ECS

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}===========================================
AI Academy - AWS Deployment
===========================================${NC}"

# Check prerequisites
check_prerequisites() {
    echo -e "\n${YELLOW}Checking prerequisites...${NC}"
    
    # Check AWS CLI
    if ! command -v aws &> /dev/null; then
        echo -e "${RED}AWS CLI is not installed. Please install it first.${NC}"
        echo "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
        exit 1
    fi
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}Docker is not installed. Please install it first.${NC}"
        exit 1
    fi
    
    # Check Terraform (optional)
    if ! command -v terraform &> /dev/null; then
        echo -e "${YELLOW}Terraform is not installed. Using AWS CLI instead.${NC}"
        USE_TERRAFORM=false
    else
        USE_TERRAFORM=true
    fi
    
    echo -e "${GREEN}Prerequisites check passed!${NC}"
}

# Get AWS account info
get_aws_info() {
    echo -e "\n${YELLOW}Getting AWS account information...${NC}"
    
    AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
    AWS_REGION=${AWS_REGION:-us-west-2}
    ECR_REPOSITORY="ai-academy"
    ECR_REGISTRY="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
    IMAGE_TAG=${IMAGE_TAG:-latest}
    
    echo "AWS Account ID: ${AWS_ACCOUNT_ID}"
    echo "AWS Region: ${AWS_REGION}"
    echo "ECR Registry: ${ECR_REGISTRY}"
}

# Create ECR repository if it doesn't exist
create_ecr_repository() {
    echo -e "\n${YELLOW}Creating ECR repository...${NC}"
    
    aws ecr describe-repositories --repository-names ${ECR_REPOSITORY} --region ${AWS_REGION} 2>/dev/null || \
    aws ecr create-repository --repository-name ${ECR_REPOSITORY} --region ${AWS_REGION} \
        --image-scanning-configuration scanOnPush=true
    
    echo -e "${GREEN}ECR repository ready!${NC}"
}

# Login to ECR
ecr_login() {
    echo -e "\n${YELLOW}Logging into ECR...${NC}"
    aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin ${ECR_REGISTRY}
    echo -e "${GREEN}ECR login successful!${NC}"
}

# Build Docker image
build_image() {
    echo -e "\n${YELLOW}Building Docker image...${NC}"
    
    cd "$(dirname "$0")/../.."
    docker build -t ${ECR_REPOSITORY}:${IMAGE_TAG} .
    docker tag ${ECR_REPOSITORY}:${IMAGE_TAG} ${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG}
    
    echo -e "${GREEN}Docker image built successfully!${NC}"
}

# Push image to ECR
push_image() {
    echo -e "\n${YELLOW}Pushing image to ECR...${NC}"
    
    docker push ${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG}
    
    echo -e "${GREEN}Image pushed to ECR!${NC}"
}

# Deploy with Terraform
deploy_terraform() {
    echo -e "\n${YELLOW}Deploying with Terraform...${NC}"
    
    cd "$(dirname "$0")/terraform"
    
    # Initialize Terraform
    terraform init
    
    # Plan deployment
    terraform plan -out=tfplan
    
    # Apply (with confirmation)
    echo -e "\n${YELLOW}Review the plan above. Do you want to apply? (yes/no)${NC}"
    read -r CONFIRM
    
    if [ "$CONFIRM" = "yes" ]; then
        terraform apply tfplan
        
        # Get outputs
        echo -e "\n${GREEN}===========================================
Deployment Complete!
===========================================${NC}"
        echo -e "ALB DNS: $(terraform output -raw alb_dns_name)"
        echo -e "ECR Repository: $(terraform output -raw ecr_repository_url)"
    else
        echo -e "${RED}Deployment cancelled.${NC}"
    fi
}

# Update ECS service (for subsequent deployments)
update_service() {
    echo -e "\n${YELLOW}Updating ECS service...${NC}"
    
    aws ecs update-service \
        --cluster ai-academy-cluster \
        --service ai-academy-service \
        --force-new-deployment \
        --region ${AWS_REGION}
    
    echo -e "${GREEN}ECS service update triggered!${NC}"
    echo "Waiting for deployment to stabilize..."
    
    aws ecs wait services-stable \
        --cluster ai-academy-cluster \
        --services ai-academy-service \
        --region ${AWS_REGION}
    
    echo -e "${GREEN}Deployment complete!${NC}"
}

# Main menu
main() {
    check_prerequisites
    get_aws_info
    
    echo -e "\n${YELLOW}What would you like to do?${NC}"
    echo "1. Full deployment (build, push, deploy infrastructure)"
    echo "2. Build and push image only"
    echo "3. Update existing ECS service"
    echo "4. Exit"
    
    read -r CHOICE
    
    case $CHOICE in
        1)
            create_ecr_repository
            ecr_login
            build_image
            push_image
            if [ "$USE_TERRAFORM" = true ]; then
                deploy_terraform
            else
                echo -e "${YELLOW}Please install Terraform and run 'terraform apply' in infra/terraform/${NC}"
            fi
            ;;
        2)
            create_ecr_repository
            ecr_login
            build_image
            push_image
            ;;
        3)
            update_service
            ;;
        4)
            echo "Exiting..."
            exit 0
            ;;
        *)
            echo -e "${RED}Invalid choice${NC}"
            exit 1
            ;;
    esac
}

main
