/**
 * Formats a 24h time string (HH:mm or HH:mm:ss) to AM/PM format
 * @param {string} timeStr - Time string from database (e.g., "06:00:00" or "18:30")
 * @returns {string} Formatted time (e.g., "6:00 AM")
 */
export const formatTimeAMPM = (timeStr) => {
  if (!timeStr) return ''
  
  // Handle cases where time might be "06:00:00"
  const [hours, minutes] = timeStr.split(':')
  let h = parseInt(hours, 10)
  const ampm = h >= 12 ? 'PM' : 'AM'
  
  h = h % 12
  h = h ? h : 12 // the hour '0' should be '12'
  
  return `${h}:${minutes} ${ampm}`
}

/**
 * Formats a currency amount to Indian Rupee format
 * @param {number} amount 
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}
