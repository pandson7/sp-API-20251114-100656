# Technical Design Document

## Architecture Overview

The sp-API project implements a serverless REST API using AWS services to provide access to product specifications stored in DynamoDB. The solution uses API Gateway for HTTP endpoints, Lambda functions for business logic, and DynamoDB for data persistence.

## System Components

### 1. API Gateway
- **Purpose**: HTTP endpoint management and request routing
- **Configuration**: REST API with CORS enabled
- **Endpoints**:
  - `GET /products` - Retrieve all products
  - `GET /products/{id}` - Retrieve specific product by ID

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles retrieval of all products
  - `getProductById` - Handles retrieval of specific product
- **Permissions**: DynamoDB read access

### 3. DynamoDB Table
- **Table Name**: `ProductSpecifications`
- **Primary Key**: `productId` (String)
- **Attributes**: Flexible JSON schema supporting:
  - `productId` (String, required)
  - `productName` (String, required)
  - `category` (String, required)
  - `brand` (String, required)
  - Additional flexible attributes as JSON

## Data Model

### Product Specification Schema
```json
{
  "productId": "string",
  "productName": "string",
  "category": "string",
  "brand": "string",
  "description": "string",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string",
    "material": "string"
  },
  "price": "number",
  "availability": "boolean",
  "createdAt": "string",
  "updatedAt": "string"
}
```

## API Specification

### GET /products
- **Description**: Retrieve all product specifications
- **Response**: Array of product objects
- **Status Codes**:
  - 200: Success
  - 500: Internal server error

### GET /products/{id}
- **Description**: Retrieve specific product by ID
- **Parameters**: `id` (path parameter)
- **Response**: Single product object
- **Status Codes**:
  - 200: Success
  - 404: Product not found
  - 400: Invalid request
  - 500: Internal server error

## Sample Data

The system will include 5 sample products covering different categories:

1. **Electronics**: Smartphone with technical specifications
2. **Clothing**: T-shirt with size and material details
3. **Home & Garden**: Kitchen appliance with features
4. **Sports**: Athletic equipment with performance specs
5. **Books**: Technical book with publication details

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: REST API with resource and method definitions
- **Lambda Functions**: Node.js functions with DynamoDB permissions
- **DynamoDB Table**: Table with appropriate read/write capacity
- **IAM Roles**: Lambda execution roles with DynamoDB access

## Security Considerations

- Lambda functions use least-privilege IAM roles
- API Gateway configured with appropriate CORS settings
- DynamoDB table uses encryption at rest
- No authentication required for this prototype

## Performance Considerations

- DynamoDB configured with on-demand billing for variable workloads
- Lambda functions optimized for cold start performance
- API Gateway caching disabled for development simplicity

## Deployment Strategy

- Single CDK stack deployment
- Automated sample data population during stack creation
- Local development support with CDK hotswap for rapid iteration

## Error Handling

- Consistent error response format across all endpoints
- Appropriate HTTP status codes for different error scenarios
- Lambda function error logging to CloudWatch

## Monitoring and Logging

- CloudWatch logs for Lambda function execution
- API Gateway access logging
- DynamoDB metrics monitoring
