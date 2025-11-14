# SP-API: Serverless Product Specifications API

A serverless REST API built with AWS CDK for managing product specifications with flexible JSON schema support.

## 🚀 Overview

This project implements a scalable serverless API using AWS services to store and retrieve product specifications. The API supports flexible JSON schemas for different product types and provides RESTful endpoints for data access.

## 🏗️ Architecture

- **API Gateway**: RESTful API endpoints with CORS support
- **AWS Lambda**: Serverless compute for business logic
- **DynamoDB**: NoSQL database for product specifications
- **AWS CDK**: Infrastructure as Code with TypeScript

## 📋 Features

- ✅ Flexible JSON schema for product specifications
- ✅ RESTful API endpoints for product management
- ✅ Serverless architecture with auto-scaling
- ✅ Comprehensive error handling and validation
- ✅ CORS support for web applications
- ✅ Sample data with diverse product categories

## 🔗 API Endpoints

### Base URL
```
https://3o4wrci331.execute-api.us-east-1.amazonaws.com/prod/
```

### Available Endpoints

#### GET /products
Retrieve all product specifications
```bash
curl https://3o4wrci331.execute-api.us-east-1.amazonaws.com/prod/products
```

#### GET /products/{id}
Retrieve specific product by ID
```bash
curl https://3o4wrci331.execute-api.us-east-1.amazonaws.com/prod/products/PHONE001
```

## 📊 Sample Data

The API includes 5 sample products across different categories:

1. **PHONE001** - Smartphone Pro Max (Electronics)
2. **SHIRT001** - Premium Cotton T-Shirt (Clothing)
3. **BLENDER001** - High-Speed Kitchen Blender (Home & Garden)
4. **BALL001** - Professional Soccer Ball (Sports)
5. **BOOK001** - AWS Cloud Architecture Guide (Books)

## 🛠️ Technology Stack

- **Runtime**: Node.js 22.x
- **Framework**: AWS CDK (TypeScript)
- **Database**: Amazon DynamoDB
- **API**: Amazon API Gateway
- **Compute**: AWS Lambda
- **SDK**: AWS SDK v3

## 📁 Project Structure

```
sp-API-20251114-100656/
├── src/
│   └── lambda/
│       ├── getProducts.ts          # Get all products endpoint
│       ├── getProductById.ts       # Get product by ID endpoint
│       └── sampleData.ts           # Sample data definitions
├── cdk-app/
│   ├── app.ts                      # CDK app entry point
│   └── stack.ts                    # Infrastructure stack definition
├── specs/
│   ├── requirements.md             # Project requirements
│   ├── design.md                   # Technical design
│   └── tasks.md                    # Implementation tasks
├── generated-diagrams/
│   ├── sp-api-architecture.png     # Architecture diagram
│   └── architecture-summary.md     # Architecture documentation
├── pricing/
│   └── detailed-cost-analysis.md   # Cost analysis
├── tests/                          # Test files
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── cdk.json                        # CDK configuration
└── PROJECT_SUMMARY.md              # Project completion summary
```

## 🚀 Deployment

The project is deployed using AWS CDK:

```bash
# Install dependencies
npm install

# Deploy the stack
cdk deploy
```

**Stack Name**: `SpApiStack20251114100656`

## 🔧 Configuration

### DynamoDB Table
- **Name**: `ProductSpecifications20251114100656`
- **Primary Key**: `productId` (String)
- **Billing Mode**: Provisioned with auto-scaling
- **Encryption**: Enabled at rest

### Lambda Functions
- **Runtime**: Node.js 22.x
- **Memory**: 128 MB
- **Timeout**: 30 seconds
- **Environment**: Production-ready configuration

### API Gateway
- **Type**: REST API
- **CORS**: Enabled for all origins
- **Stage**: `prod`
- **Throttling**: Default AWS limits

## 📈 Performance & Scaling

- **Auto-scaling**: DynamoDB read/write capacity scales automatically
- **Serverless**: Lambda functions scale based on demand
- **Caching**: API Gateway caching available (not enabled by default)
- **Monitoring**: CloudWatch logs and metrics enabled

## 🔒 Security

- **IAM Roles**: Least-privilege access for Lambda functions
- **Encryption**: DynamoDB encryption at rest
- **HTTPS**: All API endpoints use HTTPS
- **CORS**: Configured for secure cross-origin requests

## 🧪 Testing

The API has been thoroughly tested:

- ✅ All endpoints return correct responses
- ✅ Error handling for invalid requests
- ✅ Sample data validation
- ✅ CORS functionality verified

## 📝 API Response Format

### Success Response
```json
{
  "productId": "PHONE001",
  "name": "Smartphone Pro Max",
  "category": "Electronics",
  "specifications": {
    "display": "6.7-inch Super Retina XDR",
    "processor": "A17 Pro chip",
    "storage": "256GB",
    "camera": "48MP main camera system"
  },
  "price": 999.99,
  "availability": "In Stock"
}
```

### Error Response
```json
{
  "error": "Product not found",
  "productId": "INVALID001"
}
```

## 🤝 Contributing

This project follows AWS best practices and CDK patterns. When contributing:

1. Follow TypeScript coding standards
2. Update tests for new functionality
3. Document API changes
4. Follow semantic versioning

## 📄 License

This project is part of the Echo Architect system and follows standard AWS deployment practices.

## 🔗 Related Documentation

- [Requirements Specification](specs/requirements.md)
- [Technical Design](specs/design.md)
- [Implementation Tasks](specs/tasks.md)
- [Architecture Summary](generated-diagrams/architecture-summary.md)
- [Cost Analysis](pricing/detailed-cost-analysis.md)
- [Project Summary](PROJECT_SUMMARY.md)

---

**Deployment Date**: November 14, 2025  
**Version**: 1.0.0  
**Status**: Production Ready ✅
