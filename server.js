const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'BAJAJ REST API is running!',
    endpoints: {
      'POST /bfhl': 'Process array data and return categorized results'
    },
    version: '1.0.0'
  });
});

// Main API endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    // Validate input
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: 'Invalid input: data must be an array'
      });
    }

    // Process the array
    const result = processArrayData(data);

    res.status(200).json(result);

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: 'Internal server error'
    });
  }
});

// Array processing function
function processArrayData(data) {
  const evenNumbers = [];
  const oddNumbers = [];
  const alphabets = [];
  const specialCharacters = [];
  let sum = 0;
  let allAlphabets = '';

  // Process each element in the array
  data.forEach(item => {
    const str = String(item).trim();
    
    // Check if it's a number
    if (!isNaN(str) && str !== '') {
      const num = parseInt(str);
      if (num % 2 === 0) {
        evenNumbers.push(str);
      } else {
        oddNumbers.push(str);
      }
      sum += num;
    }
    // Check if it's an alphabet (single character or word)
    else if (/^[a-zA-Z]+$/.test(str)) {
      alphabets.push(str.toUpperCase());
      allAlphabets += str;
    }
    // Check if it's a special character
    else if (/^[^a-zA-Z0-9\s]+$/.test(str)) {
      specialCharacters.push(str);
    }
  });

  // Generate concatenated string with alternating caps in reverse order
  const concatString = generateAlternatingCapsString(allAlphabets);

  // Generate user_id with current date
  const currentDate = new Date();
  const day = String(currentDate.getDate()).padStart(2, '0');
  const month = String(currentDate.getMonth() + 1).padStart(2, '0');
  const year = currentDate.getFullYear();
  const user_id = `pavan_${day}${month}${year}`;

  return {
    is_success: true,
    user_id: user_id,
    email: "pavanshivagolla5@gmail.com",
    roll_number: "22BCE3217",
    odd_numbers: oddNumbers,
    even_numbers: evenNumbers,
    alphabets: alphabets,
    special_characters: specialCharacters,
    sum: String(sum),
    concat_string: concatString
  };
}

// Function to generate alternating caps string in reverse order
function generateAlternatingCapsString(str) {
  if (!str) return '';
  
  const reversed = str.split('').reverse().join('');
  let result = '';
  
  for (let i = 0; i < reversed.length; i++) {
    if (i % 2 === 0) {
      result += reversed[i].toUpperCase();
    } else {
      result += reversed[i].toLowerCase();
    }
  }
  
  return result;
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    is_success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    is_success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 BAJAJ REST API server is running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/`);
  console.log(`🔗 Main endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
