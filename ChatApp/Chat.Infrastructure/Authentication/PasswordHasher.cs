using ChatApp.Application.Abstractions.Authentication;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Infrastructure.Authentication
{
    public class PasswordHasher:IPasswordHasher
    {
        private readonly PasswordHasher<object> _hasher = new();
        
        public string Hash(string Password)
        {
            return _hasher.HashPassword(null!, Password);
        }
        public bool Verify(string password, string hash)
        {
            var result = _hasher.VerifyHashedPassword(null!, hash, password);
            return result == PasswordVerificationResult.Success;
        }
    }
}
