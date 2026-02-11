from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime

class DatasetInfo(BaseModel):
    filename: str
    row_count: int
    column_count: int
    uploaded_at: str

class Anomaly(BaseModel):
    id: str
    field: str
    value: Any
    severity: str
    description: str
    fiche_id: Optional[str] = None

class RCSProcessMetrics(BaseModel):
    total_fiches: int
    fiches_with_rcs: int
    rcs_completion_rate: float
    fiches_blocked: int
    avg_process_time: float

class BlockingMessagesMetrics(BaseModel):
    rcs_not_sent_after_2_calls: int
    activity_not_modified: int
    attempts_not_reset: int
    no_callback_after_completion: int
    total_blocking_issues: int

class LatencyMetrics(BaseModel):
    avg_rcs_to_callback: float
    median_rcs_to_callback: float
    min_latency: float
    max_latency: float
    std_deviation: float
    latencies_above_threshold: int

class AnalysisResult(BaseModel):
    dataset_info: DatasetInfo
    rcs_process: RCSProcessMetrics
    blocking_messages: BlockingMessagesMetrics
    latency: LatencyMetrics
    anomalies: List[Anomaly]
    charts_data: Dict[str, Any]
    analyzed_at: str
