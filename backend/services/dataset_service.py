from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from fastapi import UploadFile, HTTPException
from pathlib import Path
from datetime import datetime
import pandas as pd
import io
import hashlib
import os

from models.tables import Dataset

async def get_all_datasets(db: AsyncSession):
    """
    Get all datasets ordered by upload date
    """
    result = await db.execute(select(Dataset).order_by(desc(Dataset.uploaded_at)))
    datasets = result.scalars().all()
    return datasets

async def create_dataset_from_file(file: UploadFile, db: AsyncSession):
    """
    Create dataset from shared file:
    1. Calculate Hash & Check Duplicates
    2. Save file to Disk
    3. Create DB Entry
    """
    if not file.filename.endswith(('.csv', '.json')):
        raise HTTPException(status_code=400, detail="Only CSV and JSON files are supported")

    # 1. Read content & Calculate Hash
    try:
        content = await file.read()
        file_hash = hashlib.sha256(content).hexdigest()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to read file: {str(e)}")

    # 2. Check for Duplicates in DB
    stmt = select(Dataset).where(Dataset.file_hash == file_hash)
    result = await db.execute(stmt)
    existing_dataset = result.scalars().first()
    
    if existing_dataset:
        raise HTTPException(
            status_code=409, 
            detail=f"File already uploaded (Dataset ID: {existing_dataset.id})"
        )

    # 3. Prepare File Path & Save to Disk
    files_dir = Path("files")
    files_dir.mkdir(exist_ok=True)
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    # We don't have an ID yet, so we use timestamp + hash prefix for uniqueness
    safe_filename = f"{timestamp}_{file_hash[:8]}_{file.filename}"
    file_path = files_dir / safe_filename
    
    try:
        with open(file_path, "wb") as f:
            f.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file to disk: {str(e)}")

    # 4. Parse content for metadata (Row/Col count)
    try:
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(content), sep=None, engine='python', encoding='windows-1252')
        else:
            df = pd.read_json(io.BytesIO(content))
        
        row_count = len(df)
        column_count = len(df.columns)
    except Exception as e:
        # Cleanup file if parsing fails? Optional, but good practice.
        # os.remove(file_path) 
        # For now we keep it or maybe log warning. 
        # Let's clean it up to avoid junk files.
        try:
            os.remove(file_path)
        except:
            pass
        raise HTTPException(status_code=400, detail=f"Failed to parse file content: {str(e)}")

    # 5. Create DB Record
    try:
        new_dataset = Dataset(
            filename=file.filename,
            file_type='csv' if file.filename.endswith('.csv') else 'json',
            row_count=row_count,
            column_count=column_count,
            uploaded_at=datetime.utcnow(),
            status="uploaded",
            file_path=str(file_path),
            file_hash=file_hash
        )
        db.add(new_dataset)
        await db.commit()
        await db.refresh(new_dataset)
        
        return new_dataset
        
    except Exception as e:
        await db.rollback()
        # Cleanup file on DB error
        try:
            os.remove(file_path)
        except:
            pass
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
