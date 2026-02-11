import asyncio
from sqlalchemy import text
from database import engine

async def add_column():
    print("Adding file_hash column to datasets table...")
    try:
        async with engine.begin() as conn:
            # Add column if not exists
            await conn.execute(text("ALTER TABLE datasets ADD COLUMN IF NOT EXISTS file_hash VARCHAR;"))
            # Create index
            await conn.execute(text("CREATE INDEX IF NOT EXISTS ix_datasets_file_hash ON datasets (file_hash);"))
            print("Column added successfully!")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(add_column())
