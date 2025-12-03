#!/usr/bin/env node

/**
 * Test Email Submission Script
 * Tests the contact form API locally
 */

const testFormData = {
  fullName: "Test User",
  phone: "9876543210",
  email: "test@example.com",
  city: "Mumbai, Maharashtra",
  location: "Mumbai",
  intent: "buy",
  budget: "20to100",
  message: "This is a test submission from localhost",
  consent: true
};

async function testFormSubmission() {
  console.log('🧪 Testing form submission to http://localhost:5000/api/contact');
  console.log('📝 Sending test data:', JSON.stringify(testFormData, null, 2));
  console.log('\n---\n');

  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testFormData)
    });

    const result = await response.json();

    console.log('📤 Response Status:', response.status);
    console.log('📥 Response Data:', JSON.stringify(result, null, 2));

    if (result.success) {
      console.log('\n✅ Form submission successful!');
      console.log('📧 Emails should be sent shortly.');
      console.log('Check your inbox at:');
      console.log(`  - ${testFormData.email} (Customer confirmation)`);
      console.log(`  - Admin emails (check your dashboard)`);
    } else {
      console.log('\n❌ Form submission failed!');
      console.log('Error:', result.message);
    }
  } catch (error) {
    console.log('\n❌ Error during test:');
    console.log(error.message);
    console.log('\nMake sure:');
    console.log('1. Backend server is running on http://localhost:5000');
    console.log('2. npm run dev command is active');
  }
}

testFormSubmission();
