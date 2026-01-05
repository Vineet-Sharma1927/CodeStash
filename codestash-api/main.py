from fastapi import FastAPI, HTTPException
import schemas  # Import the Pydantic models from your schemas.py file
from typing import List

# 1. Create the FastAPI app instance
app = FastAPI(
    title="CodeStash API",
    description="A production-ready API for managing code snippets.",
    version="1.0.0"
)

# 2. A simple in-memory "database"
# This is a Python list that will store our snippets.
# A dictionary is used to simulate a database table with unique IDs.
db: dict[int, schemas.Snippet] = {}
current_id = 0

# 3. Create the "Create Snippet" endpoint
@app.post(
    "/snippets/",
    response_model=schemas.Snippet,  # The data we send back
    status_code=201,  # Set the HTTP status for "Created"
    tags=["Snippets"] # Group this endpoint in the docs
)
async def create_snippet(snippet: schemas.SnippetCreate):
    """
    Create a new code snippet.
    
    FastAPI and Pydantic will automatically:
    1. Read the JSON from the request body.
    2. Validate the data against the `SnippetCreate` model.
    3. Return a 422 error if the data is invalid.
    4. Pass the validated data as the `snippet` argument.
    """
    global current_id
    current_id += 1
    
    # Create the full Snippet object, including the new ID
    new_snippet = schemas.Snippet(
        id=current_id,
        **snippet.dict()  # Unpack the data from the Pydantic model
    )
    
    # Save to our in-memory database
    db[current_id] = new_snippet
    
    # Return the newly created object
    return new_snippet

# 4. Create the "Read Snippets" endpoint
@app.get(
    "/snippets/",
    response_model=List[schemas.Snippet], # The response is a list of Snippets
    tags=["Snippets"]
)
async def read_snippets():
    """
    Retrieve all code snippets.
    """
    # Return all values from our dictionary database
    return list(db.values())

# 5. Add a simple root endpoint for health checks
@app.get("/", tags=["General"])
async def read_root():
    return {"message": "Welcome to the CodeStash API!"}