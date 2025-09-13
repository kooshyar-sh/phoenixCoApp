export interface Toast {
  title?: string;             
  message: string;               
  type: 'success' | 'error' | 'info' | 'warning';  
  duration?: number;             
  showProgressBar?: boolean;     
  clickToClose?: boolean;        
}