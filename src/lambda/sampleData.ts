import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'PHONE001',
    productName: 'Smartphone Pro Max',
    category: 'Electronics',
    brand: 'TechCorp',
    description: 'Latest flagship smartphone with advanced features',
    specifications: {
      weight: '200g',
      dimensions: '160 x 78 x 8mm',
      color: 'Space Gray',
      storage: '256GB',
      display: '6.7 inch OLED'
    },
    price: 999.99,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'SHIRT001',
    productName: 'Cotton T-Shirt',
    category: 'Clothing',
    brand: 'FashionBrand',
    description: 'Comfortable cotton t-shirt for everyday wear',
    specifications: {
      material: '100% Cotton',
      sizes: ['S', 'M', 'L', 'XL'],
      color: 'Navy Blue',
      care: 'Machine washable'
    },
    price: 29.99,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'BLENDER001',
    productName: 'High-Speed Blender',
    category: 'Home & Garden',
    brand: 'KitchenMaster',
    description: 'Professional-grade blender for smoothies and food prep',
    specifications: {
      power: '1500W',
      capacity: '2L',
      material: 'BPA-free plastic',
      speeds: '10 variable speeds'
    },
    price: 199.99,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'BALL001',
    productName: 'Professional Soccer Ball',
    category: 'Sports',
    brand: 'SportsPro',
    description: 'FIFA-approved soccer ball for professional matches',
    specifications: {
      size: 'Size 5',
      material: 'Synthetic leather',
      weight: '410-450g',
      circumference: '68-70cm'
    },
    price: 49.99,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'BOOK001',
    productName: 'AWS Cloud Architecture Guide',
    category: 'Books',
    brand: 'TechPublishing',
    description: 'Comprehensive guide to AWS cloud architecture patterns',
    specifications: {
      pages: '450',
      format: 'Paperback',
      language: 'English',
      isbn: '978-1234567890'
    },
    price: 59.99,
    availability: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const handler = async (event: any) => {
  console.log('Event:', JSON.stringify(event, null, 2));
  
  if (event.RequestType === 'Create') {
    try {
      for (const product of sampleProducts) {
        const command = new PutCommand({
          TableName: process.env.TABLE_NAME,
          Item: product
        });
        
        await docClient.send(command);
        console.log(`Inserted product: ${product.productId}`);
      }
      
      return {
        Status: 'SUCCESS',
        PhysicalResourceId: 'sample-data-resource',
        Data: { Message: 'Sample data inserted successfully' }
      };
    } catch (error) {
      console.error('Error inserting sample data:', error);
      return {
        Status: 'FAILED',
        PhysicalResourceId: 'sample-data-resource',
        Reason: `Error: ${error}`
      };
    }
  }
  
  return {
    Status: 'SUCCESS',
    PhysicalResourceId: 'sample-data-resource'
  };
};
