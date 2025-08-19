
namespace URLShortenerBackEnd.Models
{
    public class ShortUrl
    {
        public int Id { get; set; }
        public required string Url { get; set; }
        public required string OriginalUrl { get; set; }
        public DateTime CreatedDate { get; set; }

        public int UserId { get; set; }
        public User User { get; set; } = null!; 

    }
}
