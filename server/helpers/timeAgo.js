// buatkan function timeAgo untuk menampilkan waktu relatif
/**
 * jika selisih waktu sekarang dengan waktu yang diberikan kurang dari 1 menit, tampilkan x s ago
 * jika kurang dari 1 jam, tampilkan x m ago
 * jika kurang dari 1 hari, tampilkan x h ago
 * jika kurang dari 7 hari, tampilkan x d ago
 * jika kurang dari 30 hari, tampilkan x w ago
 * selehnya tampilkan tanggal dalam format dd/mm/yyyy
 */
export function timeAgo(timestamp) {
  const now = new Date();
  const past = new Date(timestamp);
  const diffInSeconds = Math.floor((now - past) / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInWeeks = Math.floor(diffInDays / 7);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} s ago`;
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} m ago`;
  } else if (diffInHours < 24) {
    return `${diffInHours} h ago`;
  } else if (diffInDays < 7) {
    return `${diffInDays} d ago`;
  } else if (diffInDays < 30) {
    return `${diffInWeeks} w ago`;
  } else {
    const day = past.getDate().toString().padStart(2, "0");
    const month = (past.getMonth() + 1).toString().padStart(2, "0");
    const year = past.getFullYear();
    return `${day}/${month}/${year}`;
  }
}
