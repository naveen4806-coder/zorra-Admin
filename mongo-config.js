/* Browser-safe shared API URL. No database credentials belong in this file. */
window.JORA_API_CONFIG = { url: localStorage.getItem('jora_api_url') || 'http://127.0.0.1:4000/api' };
