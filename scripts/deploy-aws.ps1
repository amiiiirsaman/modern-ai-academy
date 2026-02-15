# ===========================================
# AI Academy - AWS Deployment Script (Windows)
# ===========================================
# This script deploys the application to AWS ECS
# Run with: .\deploy-aws.ps1

param(
    [string]$Region = "us-west-2",
    [string]$ImageTag = "latest"
)

$ErrorActionPreference = "Stop"

Write-Host "===========================================" -ForegroundColor Green
Write-Host "AI Academy - AWS Deployment" -ForegroundColor Green
Write-Host "===========================================" -ForegroundColor Green

# Configuration
$AppName = "ai-academy"
$AwsRegion = $Region

# Check prerequisites
function Test-Prerequisites {
    Write-Host "`nChecking prerequisites..." -ForegroundColor Yellow
    
    # Check AWS CLI
    if (-not (Get-Command aws -ErrorAction SilentlyContinue)) {
        Write-Host "AWS CLI is not installed. Please install it first." -ForegroundColor Red
        Write-Host "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
        exit 1
    }
    
    # Check Docker
    if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
        Write-Host "Docker is not installed. Please install it first." -ForegroundColor Red
        exit 1
    }
    
    # Check if Docker is running
    try {
        docker info | Out-Null
    } catch {
        Write-Host "Docker is not running. Please start Docker Desktop." -ForegroundColor Red
        exit 1
    }
    
    Write-Host "Prerequisites check passed!" -ForegroundColor Green
}

# Get AWS account info
function Get-AWSInfo {
    Write-Host "`nGetting AWS account information..." -ForegroundColor Yellow
    
    $script:AwsAccountId = aws sts get-caller-identity --query Account --output text
    $script:EcrRegistry = "$AwsAccountId.dkr.ecr.$AwsRegion.amazonaws.com"
    
    Write-Host "AWS Account ID: $AwsAccountId"
    Write-Host "AWS Region: $AwsRegion"
    Write-Host "ECR Registry: $EcrRegistry"
}

# Create ECR repository
function New-ECRRepository {
    Write-Host "`nCreating ECR repository..." -ForegroundColor Yellow
    
    $existingRepo = aws ecr describe-repositories --repository-names $AppName --region $AwsRegion 2>&1
    if ($LASTEXITCODE -ne 0) {
        aws ecr create-repository `
            --repository-name $AppName `
            --region $AwsRegion `
            --image-scanning-configuration scanOnPush=true
    }
    
    Write-Host "ECR repository ready!" -ForegroundColor Green
}

# Login to ECR
function Connect-ECR {
    Write-Host "`nLogging into ECR..." -ForegroundColor Yellow
    
    aws ecr get-login-password --region $AwsRegion | docker login --username AWS --password-stdin $EcrRegistry
    
    Write-Host "ECR login successful!" -ForegroundColor Green
}

# Build Docker image
function Build-DockerImage {
    Write-Host "`nBuilding Docker image..." -ForegroundColor Yellow
    
    $projectRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
    Push-Location $projectRoot
    
    try {
        docker build -t "${AppName}:${ImageTag}" .
        docker tag "${AppName}:${ImageTag}" "${EcrRegistry}/${AppName}:${ImageTag}"
    } finally {
        Pop-Location
    }
    
    Write-Host "Docker image built successfully!" -ForegroundColor Green
}

# Push image to ECR
function Push-DockerImage {
    Write-Host "`nPushing image to ECR..." -ForegroundColor Yellow
    
    docker push "${EcrRegistry}/${AppName}:${ImageTag}"
    
    Write-Host "Image pushed to ECR!" -ForegroundColor Green
}

# Update ECS service
function Update-ECSService {
    Write-Host "`nUpdating ECS service..." -ForegroundColor Yellow
    
    aws ecs update-service `
        --cluster "${AppName}-cluster" `
        --service "${AppName}-service" `
        --force-new-deployment `
        --region $AwsRegion
    
    Write-Host "ECS service update triggered!" -ForegroundColor Green
    Write-Host "Waiting for deployment to stabilize..."
    
    aws ecs wait services-stable `
        --cluster "${AppName}-cluster" `
        --services "${AppName}-service" `
        --region $AwsRegion
    
    Write-Host "Deployment complete!" -ForegroundColor Green
}

# Show deployment status
function Show-DeploymentStatus {
    Write-Host "`nDeployment Status:" -ForegroundColor Yellow
    
    $service = aws ecs describe-services `
        --cluster "${AppName}-cluster" `
        --services "${AppName}-service" `
        --region $AwsRegion `
        --query 'services[0]' `
        --output json | ConvertFrom-Json
    
    Write-Host "Running Tasks: $($service.runningCount)"
    Write-Host "Desired Tasks: $($service.desiredCount)"
    Write-Host "Status: $($service.status)"
}

# Main menu
function Show-Menu {
    Write-Host "`nWhat would you like to do?" -ForegroundColor Yellow
    Write-Host "1. Full deployment (build, push, update service)"
    Write-Host "2. Build and push image only"
    Write-Host "3. Update existing ECS service"
    Write-Host "4. Show deployment status"
    Write-Host "5. Exit"
    
    $choice = Read-Host "Enter choice"
    
    switch ($choice) {
        "1" {
            New-ECRRepository
            Connect-ECR
            Build-DockerImage
            Push-DockerImage
            Update-ECSService
        }
        "2" {
            New-ECRRepository
            Connect-ECR
            Build-DockerImage
            Push-DockerImage
        }
        "3" {
            Update-ECSService
        }
        "4" {
            Show-DeploymentStatus
        }
        "5" {
            Write-Host "Exiting..."
            exit 0
        }
        default {
            Write-Host "Invalid choice" -ForegroundColor Red
            exit 1
        }
    }
}

# Run
Test-Prerequisites
Get-AWSInfo
Show-Menu
