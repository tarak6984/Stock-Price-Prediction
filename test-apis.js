#!/usr/bin/env node

const https = require('https');
const fs = require('fs');

// Load environment variables
require('dotenv').config();

const colors = {
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

const log = (message, color = colors.reset) => console.log(`${color}${message}${colors.reset}`);

async function testFinnhubAPI() {
    log('\n🏦 Testing Finnhub API...', colors.blue);
    
    const apiKey = process.env.NEXT_PUBLIC_FINNHUB_API_KEY;
    if (!apiKey || apiKey === 'YOUR_FINNHUB_API_KEY_HERE') {
        log('❌ FINNHUB_API_KEY not configured', colors.red);
        return false;
    }

    try {
        const response = await fetch(`https://finnhub.io/api/v1/quote?symbol=AAPL&token=${apiKey}`);
        const data = await response.json();
        
        if (response.ok && data.c) {
            log(`✅ Finnhub API working! AAPL price: $${data.c}`, colors.green);
            return true;
        } else {
            log(`❌ Finnhub API error: ${JSON.stringify(data)}`, colors.red);
            return false;
        }
    } catch (error) {
        log(`❌ Finnhub API error: ${error.message}`, colors.red);
        return false;
    }
}

async function testMongoDBConnection() {
    log('\n🍃 Testing MongoDB connection...', colors.blue);
    
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri || mongoUri === 'YOUR_MONGODB_CONNECTION_STRING_HERE') {
        log('❌ MONGODB_URI not configured', colors.red);
        return false;
    }

    try {
        const { MongoClient } = require('mongodb');
        const client = new MongoClient(mongoUri);
        
        await client.connect();
        await client.db().admin().ping();
        await client.close();
        
        log('✅ MongoDB connection successful!', colors.green);
        return true;
    } catch (error) {
        log(`❌ MongoDB connection error: ${error.message}`, colors.red);
        return false;
    }
}

async function testGeminiAPI() {
    log('\n🤖 Testing Google Gemini AI...', colors.blue);
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        log('❌ GEMINI_API_KEY not configured', colors.red);
        return false;
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();
        
        if (response.ok && data.models) {
            log(`✅ Gemini AI API working! Available models: ${data.models.length}`, colors.green);
            return true;
        } else {
            log(`❌ Gemini AI error: ${JSON.stringify(data)}`, colors.red);
            return false;
        }
    } catch (error) {
        log(`❌ Gemini AI error: ${error.message}`, colors.red);
        return false;
    }
}

async function testEmailService() {
    log('\n📧 Testing Email Service...', colors.blue);
    
    const email = process.env.NODEMAILER_EMAIL;
    const password = process.env.NODEMAILER_PASSWORD;
    
    if (!email || email === 'your-email@gmail.com' || !password || password === 'YOUR_16_CHAR_APP_PASSWORD') {
        log('❌ Email credentials not configured', colors.red);
        return false;
    }

    try {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransporter({
            service: 'gmail',
            auth: { user: email, pass: password }
        });
        
        await transporter.verify();
        log('✅ Email service configuration valid!', colors.green);
        return true;
    } catch (error) {
        log(`❌ Email service error: ${error.message}`, colors.red);
        return false;
    }
}

async function runAllTests() {
    log('🔄 Starting API Integration Tests...', colors.yellow);
    
    const results = {
        finnhub: await testFinnhubAPI(),
        mongodb: await testMongoDBConnection(),
        gemini: await testGeminiAPI(),
        email: await testEmailService()
    };

    log('\n📊 Test Results Summary:', colors.yellow);
    log('='.repeat(50));
    
    Object.entries(results).forEach(([service, passed]) => {
        const status = passed ? '✅ PASS' : '❌ FAIL';
        const color = passed ? colors.green : colors.red;
        log(`${service.toUpperCase()}: ${status}`, color);
    });

    const passedCount = Object.values(results).filter(Boolean).length;
    const totalCount = Object.keys(results).length;
    
    log(`\nOverall: ${passedCount}/${totalCount} services configured correctly`, 
          passedCount === totalCount ? colors.green : colors.yellow);

    if (passedCount === totalCount) {
        log('\n🎉 All APIs are ready! You can now run: npm run dev', colors.green);
    } else {
        log('\n⚠️  Please configure the failing APIs before running the app', colors.yellow);
    }
}

// Run if called directly
if (require.main === module) {
    runAllTests().catch(console.error);
}

module.exports = { runAllTests };