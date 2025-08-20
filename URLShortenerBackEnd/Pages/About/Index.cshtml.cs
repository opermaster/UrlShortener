using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;
using System.Text;
using URLShortenerBackEnd.Models;

namespace URLShortenerBackEnd.Pages.About
{
    public class AboutModel: PageModel
    {
        private const string FilePath = "about.txt";

        [BindProperty]
        public string EditDescription { get; set; }

        public string DisplayDescription { get; set; }


        public bool IsAdmin { get; set; } = false;

        public void OnGet() {
            DisplayDescription = LoadDescription();

            if (User.Identity != null && User.Identity.IsAuthenticated) {
                var role = User.FindFirst(ClaimTypes.Role)?.Value;
                IsAdmin = role == "Admin";
            }
        }

        public IActionResult OnPost() {
            if (!User.Identity?.IsAuthenticated ?? true)
                return Forbid();
            
            var role = User.FindFirst(ClaimTypes.Role)?.Value;
            if (role != "Admin")
                return Forbid();
            
            SaveDescription(EditDescription);
            return RedirectToPage();
        }

        private static void SaveDescription(string text) {
            System.IO.File.WriteAllText(FilePath, text, Encoding.UTF8);
        }

        private static string LoadDescription() {
            if (System.IO.File.Exists(FilePath))
                return System.IO.File.ReadAllText(FilePath, Encoding.UTF8);

            return "This URL shortener uses unique short codes for every URL.";
        }
    }
}
