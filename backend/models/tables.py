from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    file_type = Column(String)
    row_count = Column(Integer)
    column_count = Column(Integer)
    status = Column(String, default="uploaded")
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    file_path = Column(String, nullable=True)  # Path to saved file
    file_hash = Column(String, index=True)  # SHA256 hash of file content
    
    analysis_results = relationship("AnalysisResult", back_populates="dataset", cascade="all, delete-orphan")

class AnalysisResult(Base):
    __tablename__ = "analysis_results"

    id = Column(Integer, primary_key=True, index=True)
    dataset_id = Column(Integer, ForeignKey("datasets.id"))
    
    # Store JSON data for the metrics which can vary in structure
    metrics = Column(JSON) 
    charts_data = Column(JSON)
    anomalies = Column(JSON)
    correlations = Column(JSON)
    success_rate = Column(Float)
    analyzed_at = Column(DateTime, default=datetime.utcnow)

    dataset = relationship("Dataset", back_populates="analysis_results")
