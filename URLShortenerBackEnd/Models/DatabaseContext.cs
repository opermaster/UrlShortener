using Microsoft.EntityFrameworkCore;

namespace URLShortenerBackEnd.Models
{
    public class DatabaseContext : DbContext
    {
        public DbSet<User> Users { get; set; } = null!;
        public DbSet<ShortUrl> ShortUrls { get; set; } = null!;

        public DatabaseContext(DbContextOptions<DatabaseContext> options)
        : base(options) {
            Database.EnsureCreated();
        }
    }
}
