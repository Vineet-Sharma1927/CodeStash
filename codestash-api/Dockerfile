# ==========================================
# Stage 1: Builder
# ==========================================
FROM python:3.10-slim as builder

# Set work directory
WORKDIR /app

# Install build dependencies (gcc is often needed for python packages)
RUN apt-get update && apt-get install -y gcc

# Create a virtual environment
RUN python -m venv /app/venv
# Activate venv for the following commands
ENV PATH="/app/venv/bin:$PATH"

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# ==========================================
# Stage 2: Final Runtime
# ==========================================
FROM python:3.10-slim

WORKDIR /app

# Copy the virtual environment from the builder stage
COPY --from=builder /app/venv /app/venv

# Copy the application code
COPY . .

# Enable the virtual environment
ENV PATH="/app/venv/bin:$PATH"

# Expose the port FastAPI runs on
EXPOSE 8000

# Command to run the app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]