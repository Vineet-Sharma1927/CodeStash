from pydantic import BaseModel
from typing import Optional

# This is a Pydantic Model.
class SnippetBase(BaseModel):
    title: str
    language: str
    code: str
    is_public: bool = True # A default value

# This model is for CREATING a snippet. It's what the user sends us.
class SnippetCreate(SnippetBase):
    pass # It has all the same fields as the base

# This model is for READING a snippet. It's what we send back.
# It includes the 'id' which the database creates.
class Snippet(SnippetBase):
    id: int

    # This special class tells Pydantic it's okay to read
    # data from an object (like a database model), not just a dict.
    class Config:
        orm_mode = True