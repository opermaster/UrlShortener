using System.Text;

namespace URLShortenerBackEnd.Models
{
    public static class UrlEncoder
    {
        public static string GenerateShortUrlBase62(int num_id) {
            if (num_id == 0) return "0";
            const string chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
            StringBuilder sb = new StringBuilder();
            while (num_id > 0) {
                sb.Insert(0, chars[num_id % 62]);
                num_id /= 62;
            }
            return sb.ToString();
        }
    }
}
