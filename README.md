# BAJAJ REST API

A Node.js REST API that processes arrays and categorizes data into different types with various operations.

## 🚀 Features

- **Array Processing**: Categorizes input data into even numbers, odd numbers, alphabets, and special characters
- **Data Analysis**: Calculates sum of numbers and generates concatenated strings with alternating caps
- **User Management**: Generates user IDs with date formatting
- **Security**: Built with security best practices including rate limiting and CORS
- **Error Handling**: Comprehensive error handling and validation

## 📋 API Endpoints

### POST /bfhl
Processes an array and returns categorized results.

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /
Health check endpoint that returns API information.

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd BAJAJ
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Start the production server**
   ```bash
   npm start
   ```

The API will be available at `http://localhost:3000`

## 🧪 Testing Examples

### Example 1: Mixed Data
**Request:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Expected Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Example 2: Numbers and Special Characters
**Request:**
```json
{
  "data": ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
}
```

**Expected Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["5"],
  "even_numbers": ["2", "4", "92"],
  "alphabets": ["A", "Y", "B"],
  "special_characters": ["&", "-", "*"],
  "sum": "103",
  "concat_string": "ByA"
}
```

### Example 3: Alphabets Only
**Request:**
```json
{
  "data": ["A", "ABcD", "DOE"]
}
```

**Expected Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": [],
  "even_numbers": [],
  "alphabets": ["A", "ABCD", "DOE"],
  "special_characters": [],
  "sum": "0",
  "concat_string": "EoDdCbAa"
}
```

## 🔧 API Logic

### User ID Format
- Format: `{full_name_ddmmyyyy}`
- Example: `john_doe_17091999`
- Full name is always in lowercase
- Date is current date in DDMMYYYY format

### Data Processing Rules
1. **Numbers**: Converted to strings, categorized as even/odd
2. **Alphabets**: Converted to uppercase
3. **Special Characters**: Any non-alphanumeric characters
4. **Sum**: Sum of all numeric values (returned as string)
5. **Concatenation**: All alphabets concatenated in reverse order with alternating caps

### Response Fields
- `is_success`: Boolean indicating operation status
- `user_id`: User identifier with date format
- `email`: User email (hardcoded for demo)
- `roll_number`: College roll number (hardcoded for demo)
- `odd_numbers`: Array of odd numbers as strings
- `even_numbers`: Array of even numbers as strings
- `alphabets`: Array of alphabets in uppercase
- `special_characters`: Array of special characters
- `sum`: Sum of all numbers as string
- `concat_string`: Concatenated alphabets in reverse with alternating caps

## 🚀 Deployment

### Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`

### Railway Deployment
1. Connect your GitHub repository to Railway
2. Railway will automatically detect Node.js and deploy

### Render Deployment
1. Connect your GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `npm start`

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Graceful error responses

## 📝 Environment Variables

- `PORT`: Server port (default: 3000)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.
