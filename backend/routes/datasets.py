from fastapi import Depends, APIRouter, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from services.dataset_service import get_all_datasets, create_dataset_from_file

router = APIRouter(prefix="/api/datasets", tags=["datasets"])

@router.get("")
async def get_datasets(db: AsyncSession = Depends(get_db)):
    """Get all datasets ordered by upload date"""
    return await get_all_datasets(db)

@router.post("")
async def create_dataset(file: UploadFile = File(...), db: AsyncSession = Depends(get_db)):
    """Upload file, save to disk, then create dataset record"""
    dataset = await create_dataset_from_file(file, db)
    return {
        "dataset_id": dataset.id,
        "filename": dataset.filename,
        "status": dataset.status,
        "message": "File saved and dataset created successfully"
    }
