import asyncio
import os
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy import text
from dotenv import load_dotenv
from database import engine, Base
from models.tables import Dataset, AnalysisResult  # Ajouter cette ligne


load_dotenv()

target_db_url = os.getenv("DATABASE_URL")

async def test_connection():
    print(f"Target URL: {target_db_url}")
    
    # 1. Try connecting to the target DB directly
    try:
        print("Attempting to connect to target database...")
        engine = create_async_engine(target_db_url)
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        print("Success! Connected to target database.")
        return True
    except Exception as e:
        print(f"Failed to connect to target database: {e}")
    
    # 2. If failed, try connecting to 'postgres' system db
    print("\nAttempting diagnostics (connecting to 'postgres' system db)...")
    try:
        # Replace database name in URL with 'postgres'
        base_url = target_db_url.rsplit('/', 1)[0] + '/postgres'
        if '?' in target_db_url:
             # handle query params if any, usually appended to db name
             # simpler string manipulation for now
             pass 
        
        # simpler hack: assuming standard url format
        # postgresql+asyncpg://user:pass@host:port/dbname
        if "/rcs_analysis_db" in target_db_url:
            base_url = target_db_url.replace("/rcs_analysis_db", "/postgres")
        else:
            print("Could not parse URL to switch to 'postgres' db.")
            return False

        print(f"Diagnostic URL: {base_url}")
        sys_engine = create_async_engine(base_url)
        async with sys_engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
            print("Success! Can connect to 'postgres' database.")
            
            # Check if target db exists
            result = await conn.execute(text("SELECT 1 FROM pg_database WHERE datname = 'rcs_analysis_db'"))
            if result.scalar():
                print("Target database 'rcs_analysis_db' EXISTS. The issue might be permissions or other.")
            else:
                print("Target database 'rcs_analysis_db' DOES NOT EXIST.")
                print("You typically need to create it manually or using a script that connects to 'postgres' first.")
                # We could try to create it here but asyncpg can't do CREATE DATABASE inside transaction block
                # and sqlalchemy async engine is always in transaction.
                # It involves setting isolation level to autocommit.
    except Exception as e:
        print(f"Diagnostic connection failed: {e}")
        print("Please verify: 1. Postgres is running. 2. Host/Port/User/Pass are correct. 3. SSL requirements.")

    return False

from database import engine, Base

async def init_tables():
    print("\nInitializing tables...")
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("Tables initialized successfully!")
    except Exception as e:
        print(f"Error creating tables: {e}")

async def main():
    if await test_connection():
        await init_tables()

if __name__ == "__main__":
    asyncio.run(main())
