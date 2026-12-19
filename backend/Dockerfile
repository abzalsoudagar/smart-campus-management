FROM python:3.11-slim

WORKDIR /app

# Install system dependencies (needed by psycopg2)
RUN apt-get update && apt-get install -y gcc && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create uploads directory
RUN mkdir -p uploads

# Render injects $PORT; fall back to 8000 locally
ENV PORT=8000
EXPOSE 8000

# Run the application (shell form so $PORT expands)
CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT}
