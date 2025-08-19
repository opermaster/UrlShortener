namespace URLShortenerBackEnd.Models
{
    public class User
    {
        public int Id { get; set; }
        public required string Login { get; set; }
        public required string PasswordHash { get; set; }
        public bool Admin { get; set; } = false;

        public List<ShortUrl> ShortUrls = new();
    }
}
