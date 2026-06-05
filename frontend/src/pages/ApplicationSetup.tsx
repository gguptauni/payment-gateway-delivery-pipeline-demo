from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import application, entity, rule, workflow, api_contract, ir

app = FastAPI()

# CORS middleware to allow cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this as needed for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers for different modules
app.include_router(application.router, prefix="/applications", tags=["applications"])
app.include_router(entity.router, prefix="/entities", tags=["entities"])
app.include_router(rule.router, prefix="/rules", tags=["rules"])
app.include_router(workflow.router, prefix="/workflows", tags=["workflows"])
app.include_router(api_contract.router, prefix="/api-contracts", tags=["api_contracts"])
app.include_router(ir.router, prefix="/ir", tags=["ir"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Business Application Designer API"}