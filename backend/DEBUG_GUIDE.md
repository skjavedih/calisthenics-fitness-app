# 🔍 Backend Debugging Guide

This guide will help you debug issues with the Gemini API integration.

## Quick Debug Steps

### 1. Check API Key Configuration

First, verify that your `.env` file exists and contains the API key:

```bash
cd backend
ls -la .env  # Check if file exists
cat .env     # View contents (make sure GEMINI_API_KEY is set)
```

**Important:** The `.env` file should be in the `backend/` directory, not the root directory.

### 2. Use the Debug Endpoint

The backend now includes a debug endpoint. Start your server and visit:

```
http://localhost:8000/api/debug
```

This will show you:
- Whether the `.env` file exists
- API key status (configured/not configured)
- Model initialization status
- A live API test to verify connectivity

### 3. Check Server Logs

When you start the backend server, you should see detailed logs:

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

Look for these log messages:
- ✅ `Gemini AI configured successfully` - API is working
- ⚠️  `GEMINI_API_KEY not found` - API key is missing
- ❌ `Failed to configure Gemini AI` - There's an error with the API key

### 4. Verify API Key Format

Your `.env` file should look exactly like this (no quotes, no spaces):

```
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**Common mistakes:**
- ❌ `GEMINI_API_KEY="AIzaSy..."` (quotes not needed)
- ❌ `GEMINI_API_KEY = AIzaSy...` (spaces around =)
- ❌ `GEMINI_API_KEY= AIzaSy...` (space after =)
- ✅ `GEMINI_API_KEY=AIzaSy...` (correct format)

### 5. Test API Key Directly

You can test your API key using curl:

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=YOUR_API_KEY" \
  -H 'Content-Type: application/json' \
  -X POST \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Say hello"
      }]
    }]
  }'
```

Replace `YOUR_API_KEY` with your actual key. If this works, the API key is valid.

### 6. Check Python Environment

Make sure you're using the correct virtual environment:

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
which python  # Should point to venv/bin/python
pip list | grep google-generativeai  # Should show the package
```

### 7. Verify Model Name

The code uses `gemini-1.5-flash` by default. If you need to use a different model, you can modify `main.py`:

```python
model_name = "gemini-1.5-pro"  # or "gemini-1.5-flash"
```

Available models:
- `gemini-1.5-flash` - Fast and efficient (recommended)
- `gemini-1.5-pro` - More capable but slower
- `gemini-pro` - Legacy model (may be deprecated)

## Common Issues and Solutions

### Issue: "GEMINI_API_KEY not found"

**Solution:**
1. Create a `.env` file in the `backend/` directory
2. Add: `GEMINI_API_KEY=your_actual_key_here`
3. Restart the server

### Issue: "Failed to configure Gemini AI"

**Possible causes:**
1. **Invalid API key** - Get a new key from https://makersuite.google.com/app/apikey
2. **API key expired** - Generate a new key
3. **Network issues** - Check your internet connection
4. **API quota exceeded** - Check your Google Cloud Console

**Solution:**
- Verify the API key is correct
- Check the server logs for the specific error message
- Try generating a new API key

### Issue: API returns empty responses

**Solution:**
- Check the debug endpoint: `http://localhost:8000/api/debug`
- Look at server logs for error messages
- The code will fall back to mock responses if AI fails

### Issue: Server not starting

**Solution:**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt  # Reinstall dependencies
uvicorn main:app --reload --port 8000
```

## Debugging Tools

### 1. Debug Endpoint
Visit `http://localhost:8000/api/debug` to see:
- Environment file status
- API key status
- Model status
- Live API test

### 2. Server Logs
All API calls and errors are logged. Watch the terminal where you run `uvicorn` for:
- 🤖 AI generation attempts
- ✅ Success messages
- ❌ Error messages with full stack traces
- ⚠️  Warnings

### 3. Test API Endpoint

Test the assessment endpoint directly:

```bash
curl -X POST http://localhost:8000/api/assess \
  -H "Content-Type: application/json" \
  -d '{
    "answers": {
      "1": "Test User",
      "2": 25,
      "3": 70
    }
  }'
```

## Getting Help

If you're still having issues:

1. Check the debug endpoint output
2. Copy the error messages from server logs
3. Verify your API key is valid using the curl test above
4. Check Google's API status: https://status.cloud.google.com/

## Environment Variables

The application looks for `.env` in the `backend/` directory. You can also set environment variables directly:

```bash
export GEMINI_API_KEY=your_key_here
uvicorn main:app --reload --port 8000
```

