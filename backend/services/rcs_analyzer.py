import pandas as pd
import numpy as np
from typing import Dict, Any, List
from datetime import datetime, timedelta

class RCSAnalyzer:
    """Analyzer for RCS call center data"""
    
    def __init__(self, latency_threshold_hours: float = 24.0):
        self.latency_threshold = latency_threshold_hours
    
    def analyze(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Main analysis method"""
        
        # Validate required columns
        self._validate_columns(df)
        
        # Perform analyses
        rcs_process = self._analyze_rcs_process(df)
        blocking_messages = self._analyze_blocking_messages(df)
        latency = self._analyze_latency(df)
        anomalies = self._detect_anomalies(df)
        charts_data = self._generate_charts_data(df)
        
        return {
            'rcs_process': rcs_process,
            'blocking_messages': blocking_messages,
            'latency': latency,
            'anomalies': anomalies,
            'charts_data': charts_data,
            'analyzed_at': datetime.now().isoformat()
        }
    
    def _validate_columns(self, df: pd.DataFrame):
        """Validate that required columns exist"""
        # This will be adapted based on actual CSV structure
        # For now, we'll work with flexible column detection
        pass
    
    def _analyze_rcs_process(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Analyze RCS process compliance"""
        total_fiches = len(df)
        
        # Detect fiches with RCS sent
        fiches_with_rcs = 0
        fiches_blocked = 0
        process_times = []
        
        # These calculations will be refined based on actual data structure
        if 'rcs_sent' in df.columns:
            fiches_with_rcs = df['rcs_sent'].sum() if df['rcs_sent'].dtype == bool else len(df[df['rcs_sent'].notna()])
        
        if 'process_duration' in df.columns:
            process_times = df['process_duration'].dropna().tolist()
        
        avg_process_time = np.mean(process_times) if process_times else 0.0
        rcs_completion_rate = (fiches_with_rcs / total_fiches * 100) if total_fiches > 0 else 0.0
        
        return {
            'total_fiches': total_fiches,
            'fiches_with_rcs': fiches_with_rcs,
            'rcs_completion_rate': round(rcs_completion_rate, 2),
            'fiches_blocked': fiches_blocked,
            'avg_process_time': round(avg_process_time, 2)
        }
    
    def _analyze_blocking_messages(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Analyze blocking messages and process issues"""
        
        rcs_not_sent = 0
        activity_not_modified = 0
        attempts_not_reset = 0
        no_callback = 0
        
        # Check for RCS not sent after 2 consecutive answering machine calls
        if 'nb_tentatives' in df.columns and 'rcs_sent' in df.columns:
            rcs_not_sent = len(df[(df['nb_tentatives'] >= 2) & (df['rcs_sent'] == False)])
        
        # Check for activity not modified after RCS
        if 'activite_modifiee' in df.columns and 'rcs_sent' in df.columns:
            activity_not_modified = len(df[(df['rcs_sent'] == True) & (df['activite_modifiee'] == False)])
        
        # Check for attempts not reset after RCS
        if 'nb_tentatives' in df.columns and 'rcs_sent' in df.columns:
            attempts_not_reset = len(df[(df['rcs_sent'] == True) & (df['nb_tentatives'] != 0)])
        
        # Check for no callback after RCS completion
        if 'rcs_complete' in df.columns and 'rappel_effectue' in df.columns:
            no_callback = len(df[(df['rcs_complete'] == True) & (df['rappel_effectue'] == False)])
        
        total_blocking = rcs_not_sent + activity_not_modified + attempts_not_reset + no_callback
        
        return {
            'rcs_not_sent_after_2_calls': rcs_not_sent,
            'activity_not_modified': activity_not_modified,
            'attempts_not_reset': attempts_not_reset,
            'no_callback_after_completion': no_callback,
            'total_blocking_issues': total_blocking
        }
    
    def _analyze_latency(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Analyze callback latency"""
        
        latencies = []
        
        # Calculate latency between RCS sent and callback
        if 'date_rcs' in df.columns and 'date_rappel' in df.columns:
            df_with_dates = df.dropna(subset=['date_rcs', 'date_rappel'])
            
            for _, row in df_with_dates.iterrows():
                try:
                    date_rcs = pd.to_datetime(row['date_rcs'])
                    date_rappel = pd.to_datetime(row['date_rappel'])
                    latency_hours = (date_rappel - date_rcs).total_seconds() / 3600
                    if latency_hours >= 0:  # Only positive latencies
                        latencies.append(latency_hours)
                except:
                    continue
        
        if latencies:
            avg_latency = np.mean(latencies)
            median_latency = np.median(latencies)
            min_latency = np.min(latencies)
            max_latency = np.max(latencies)
            std_dev = np.std(latencies)
            above_threshold = sum(1 for l in latencies if l > self.latency_threshold)
        else:
            avg_latency = median_latency = min_latency = max_latency = std_dev = 0.0
            above_threshold = 0
        
        return {
            'avg_rcs_to_callback': round(avg_latency, 2),
            'median_rcs_to_callback': round(median_latency, 2),
            'min_latency': round(min_latency, 2),
            'max_latency': round(max_latency, 2),
            'std_deviation': round(std_dev, 2),
            'latencies_above_threshold': above_threshold
        }
    
    def _detect_anomalies(self, df: pd.DataFrame) -> List[Dict[str, Any]]:
        """Detect anomalies in RCS process"""
        anomalies = []
        
        # Anomaly 1: High number of attempts without RCS
        if 'nb_tentatives' in df.columns and 'rcs_sent' in df.columns:
            high_attempts = df[(df['nb_tentatives'] > 2) & (df['rcs_sent'] == False)]
            for idx, row in high_attempts.iterrows():
                anomalies.append({
                    'id': f'anomaly-{idx}',
                    'field': 'nb_tentatives',
                    'value': int(row['nb_tentatives']),
                    'severity': 'high',
                    'description': f"Fiche avec {row['nb_tentatives']} tentatives sans RCS envoyé",
                    'fiche_id': str(row.get('id_fiche', idx))
                })
        
        # Anomaly 2: Very high latency
        if 'date_rcs' in df.columns and 'date_rappel' in df.columns:
            df_latency = df.dropna(subset=['date_rcs', 'date_rappel'])
            for idx, row in df_latency.iterrows():
                try:
                    date_rcs = pd.to_datetime(row['date_rcs'])
                    date_rappel = pd.to_datetime(row['date_rappel'])
                    latency_hours = (date_rappel - date_rcs).total_seconds() / 3600
                    
                    if latency_hours > self.latency_threshold * 2:
                        anomalies.append({
                            'id': f'anomaly-latency-{idx}',
                            'field': 'latency',
                            'value': round(latency_hours, 2),
                            'severity': 'high' if latency_hours > self.latency_threshold * 3 else 'medium',
                            'description': f"Latence de rappel très élevée: {latency_hours:.1f}h",
                            'fiche_id': str(row.get('id_fiche', idx))
                        })
                except:
                    continue
        
        return anomalies[:50]  # Limit to 50 anomalies
    
    def _generate_charts_data(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Generate data for charts"""
        
        charts = {
            'process_timeline': [],
            'latency_distribution': [],
            'blocking_issues': [],
            'daily_stats': []
        }
        
        # Process timeline
        if 'date_appel' in df.columns:
            df['date'] = pd.to_datetime(df['date_appel'], errors='coerce')
            daily_counts = df.groupby(df['date'].dt.date).size()
            charts['process_timeline'] = [
                {'date': str(date), 'count': int(count)}
                for date, count in daily_counts.items()
            ]
        
        # Latency distribution
        if 'date_rcs' in df.columns and 'date_rappel' in df.columns:
            latencies = []
            df_with_dates = df.dropna(subset=['date_rcs', 'date_rappel'])
            
            for _, row in df_with_dates.iterrows():
                try:
                    date_rcs = pd.to_datetime(row['date_rcs'])
                    date_rappel = pd.to_datetime(row['date_rappel'])
                    latency_hours = (date_rappel - date_rcs).total_seconds() / 3600
                    if latency_hours >= 0:
                        latencies.append(latency_hours)
                except:
                    continue
            
            # Create histogram bins
            if latencies:
                bins = [0, 6, 12, 24, 48, 72, float('inf')]
                labels = ['0-6h', '6-12h', '12-24h', '24-48h', '48-72h', '>72h']
                hist, _ = np.histogram(latencies, bins=bins)
                
                charts['latency_distribution'] = [
                    {'range': label, 'count': int(count)}
                    for label, count in zip(labels, hist)
                ]
        
        return charts
