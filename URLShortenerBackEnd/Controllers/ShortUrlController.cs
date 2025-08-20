using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Security.Claims;
using System.Text;
using URLShortenerBackEnd.Models;
namespace URLShortenerBackEnd.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ShortUrlController: ControllerBase
    {
        public readonly DatabaseContext _ctx;
        public ShortUrlController(DatabaseContext ctx) {
            _ctx = ctx;
        }
        [HttpGet]
        public ActionResult<IEnumerable<ShortUrl>> GetUrls() {
            return Ok(_ctx.ShortUrls.Include(u =>u.User).ToList());
        }
        [HttpPost("create")]
        [Authorize]
        public ActionResult<ShortUrl> CreateShortUrl(ShortUrlDto _url) {
            if (_ctx.ShortUrls.Any(url => url.OriginalUrl == _url.OriginalUrl)) return Conflict("URL already exists");

            var userid = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            ShortUrl shortUrl = new ShortUrl() {
                OriginalUrl = _url.OriginalUrl,
                Url = "Temp value",                         //Setting here temp value and change it after getting id
                CreatedDate = DateTime.UtcNow,
                UserId  = userid,
            };

            _ctx.ShortUrls.Add(shortUrl);
            _ctx.SaveChanges();

            shortUrl.Url = UrlEncoder.GenerateShortUrlBase62(shortUrl.Id);   // Setting new Encoded url
            _ctx.SaveChanges();

            return CreatedAtAction(nameof(CreateShortUrl), new { id = shortUrl.Id}, shortUrl);
        }
        [HttpDelete("{_id}")]
        [Authorize]
        public ActionResult DeleteShortUrl(int _id) {
            ShortUrl? sUrl = _ctx.ShortUrls.FirstOrDefault(item => item.Id == _id);

            var userid = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var userrole = User.FindFirst(ClaimTypes.Role)!.Value;

            if (sUrl is not null) {
                if (sUrl.UserId == userid || userrole == "Admin") {
                    _ctx.ShortUrls.Remove(sUrl);
                    _ctx.SaveChanges();
                    return NoContent();
                }
                else return Forbid();

            } else return NotFound("Can`t find Short Url with this id");
        }
        [HttpGet("get_info/{id}")]
        [Authorize]
        public ActionResult<ShortUrl> GetShortUrl(int id) {
            ShortUrl? url = _ctx.ShortUrls
                  .Include(u => u.User) 
                  .FirstOrDefault(u => u.Id == id);

            if (url == null) return NotFound();

            return Ok(url);
        }
    }
}
