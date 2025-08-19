using Microsoft.AspNetCore.Authentication.OAuth;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using URLShortenerBackEnd.Models;
namespace URLShortenerBackEnd.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController: ControllerBase
    {
        public readonly DatabaseContext _ctx;
        public AuthController(DatabaseContext ctx) {
            _ctx = ctx;
        }
        [HttpHead]
        public ActionResult HHead() {
            return Ok();
        }
        [HttpPost("create")]
        public ActionResult<User> CreateUser(UserDto _user) {
            if (!_ctx.Users.Any(user => user.Login == _user.Login)) {
                User user = UserDto.DtoToUser(_user);
                _ctx.Users.Add(user);
                _ctx.SaveChanges();
                return Created(nameof(CreateUser), new { id = user.Id });
            }
            else {
                return Conflict("User with this Username already exists");
            }
        }
        [HttpPost("login")]
        public ActionResult LoginUser(UserDto _user) {
            User? u = _ctx.Users.FirstOrDefault(user => user.Login == _user.Login);

            if (u is null) return Unauthorized("Invalid Login");

            if (!UserDto.VerifyPassword(_user.Password, u.PasswordHash)) return Unauthorized("Invalid pawssword");

            var claims = new List<Claim> {
                new Claim(ClaimTypes.NameIdentifier, u.Id.ToString()),
                new Claim(ClaimTypes.Name, u.Login),
                new Claim(ClaimTypes.Role, u.Admin ? "Admin" : "User")

            };
            var jwt = new JwtSecurityToken(
                    issuer: AuthOptions.ISSUER,
                    audience: AuthOptions.AUDIENCE,
                    claims: claims,
                    expires: DateTime.UtcNow.Add(TimeSpan.FromMinutes(30)),
                    signingCredentials: new SigningCredentials(AuthOptions.GetSymmetricSecurityKey(), SecurityAlgorithms.HmacSha256));
            string token = new JwtSecurityTokenHandler().WriteToken(jwt);
            return Ok(new { Token = token });
        }
    }
}
