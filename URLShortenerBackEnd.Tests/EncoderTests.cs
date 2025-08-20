
using URLShortenerBackEnd.Models;
namespace URLShortenerBackEnd.Tests
{
    public class Tests
    {

        [Test]
        public void Encode_Returns_Correct_Single_Symbol() {
            string res = UrlEncoder.GenerateShortUrlBase62(1);
            Assert.That(res, Is.EqualTo("1"));
        }

        [Test]
        public void Encode_Returns_Correct_Two_Symbols() {
            string res = UrlEncoder.GenerateShortUrlBase62(62);
            Assert.That(res, Is.EqualTo("10"));
        }
        [Test]
        public void Encode_Returns_Correct_Zero() {
            string res = UrlEncoder.GenerateShortUrlBase62(0);
            Assert.That(res, Is.EqualTo("0"));
        }
        [Test]
        public void Encode_Returns_Correct_a() {
            string res = UrlEncoder.GenerateShortUrlBase62(10);
            Assert.That(res, Is.EqualTo("a"));
        }
        [Test]
        public void Encode_Returns_Correct_z() {
            string res = UrlEncoder.GenerateShortUrlBase62(35);
            Assert.That(res, Is.EqualTo("z"));
        }
        [Test]
        public void Encode_Returns_Correct_ZZ() {
            string res = UrlEncoder.GenerateShortUrlBase62(3843);
            Assert.That(res, Is.EqualTo("ZZ"));
        }
    }
}