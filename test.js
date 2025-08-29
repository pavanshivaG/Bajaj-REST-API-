const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test cases based on the provided examples
const testCases = [
  {
    name: 'Example A - Mixed Data',
    data: ["a", "1", "334", "4", "R", "$"],
    expected: {
      odd_numbers: ["1"],
      even_numbers: ["334", "4"],
      alphabets: ["A", "R"],
      special_characters: ["$"],
      sum: "339",
      concat_string: "Ra"
    }
  },
  {
    name: 'Example B - Numbers and Special Characters',
    data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
    expected: {
      odd_numbers: ["5"],
      even_numbers: ["2", "4", "92"],
      alphabets: ["A", "Y", "B"],
      special_characters: ["&", "-", "*"],
      sum: "103",
      concat_string: "ByA"
    }
  },
  {
    name: 'Example C - Alphabets Only',
    data: ["A", "ABcD", "DOE"],
    expected: {
      odd_numbers: [],
      even_numbers: [],
      alphabets: ["A", "ABCD", "DOE"],
      special_characters: [],
      sum: "0",
      concat_string: "EoDdCbAa"
    }
  }
];

async function runTests() {
  console.log('🧪 Starting API Tests...\n');

  for (const testCase of testCases) {
    try {
      console.log(`📋 Testing: ${testCase.name}`);
      console.log(`📤 Request: ${JSON.stringify({ data: testCase.data })}`);

      const response = await axios.post(`${BASE_URL}/bfhl`, {
        data: testCase.data
      });

      console.log(`📥 Response: ${JSON.stringify(response.data, null, 2)}`);

      // Validate response structure
      const requiredFields = [
        'is_success', 'user_id', 'email', 'roll_number',
        'odd_numbers', 'even_numbers', 'alphabets', 'special_characters',
        'sum', 'concat_string'
      ];

      const missingFields = requiredFields.filter(field => !(field in response.data));
      if (missingFields.length > 0) {
        console.log(`❌ Missing fields: ${missingFields.join(', ')}`);
        continue;
      }

      // Validate expected values
      let allPassed = true;
      for (const [key, expectedValue] of Object.entries(testCase.expected)) {
        const actualValue = response.data[key];
        if (JSON.stringify(actualValue) !== JSON.stringify(expectedValue)) {
          console.log(`❌ ${key}: Expected ${JSON.stringify(expectedValue)}, Got ${JSON.stringify(actualValue)}`);
          allPassed = false;
        }
      }

      if (allPassed) {
        console.log('✅ All validations passed!\n');
      } else {
        console.log('❌ Some validations failed!\n');
      }

    } catch (error) {
      console.log(`❌ Test failed: ${error.message}\n`);
    }
  }

  // Test error handling
  console.log('🔍 Testing Error Handling...');
  
  try {
    const response = await axios.post(`${BASE_URL}/bfhl`, {
      invalid_field: "test"
    });
    console.log('❌ Should have returned error for invalid input');
  } catch (error) {
    if (error.response && error.response.status === 400) {
      console.log('✅ Error handling working correctly for invalid input');
    } else {
      console.log(`❌ Unexpected error: ${error.message}`);
    }
  }

  console.log('\n🎉 Test suite completed!');
}

// Health check
async function healthCheck() {
  try {
    const response = await axios.get(BASE_URL);
    console.log('🏥 Health Check:', response.data);
    return true;
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    return false;
  }
}

// Run tests
async function main() {
  console.log('🚀 BAJAJ REST API Test Suite\n');
  
  const isHealthy = await healthCheck();
  if (!isHealthy) {
    console.log('❌ API is not running. Please start the server first with: npm start');
    return;
  }

  await runTests();
}

// Run if this file is executed directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { runTests, healthCheck };
