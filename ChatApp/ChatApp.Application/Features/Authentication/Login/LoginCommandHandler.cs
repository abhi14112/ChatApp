using ChatApp.Application.Abstractions.Authentication;
using ChatApp.Application.Abstractions.Persistence;
using ChatApp.Application.Responses;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Application.Features.Authentication.Login
{
    public class LoginCommandHandler :IRequestHandler<LoginCommand, AuthResponse>
    {
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;
        private readonly IJwtTokenGenerator _jwtGenerator;

        public LoginCommandHandler(
            IUserRepository userRepository,
            IPasswordHasher passwordHasher,
            IJwtTokenGenerator jwtGenerator)
        {
            _userRepository = userRepository;
            _passwordHasher = passwordHasher;
            _jwtGenerator = jwtGenerator;
        }

        public async Task<AuthResponse> Handle(
            LoginCommand request,
            CancellationToken cancellationToken)
        {
            var user = await _userRepository
                .GetByEmailAsync(request.Email);

            if (user == null)
                throw new Exception("Invalid credentials");

            var isValid = _passwordHasher
                .Verify(request.Password, user.PasswordHash);

            if (!isValid)
                throw new Exception("Invalid credentials");

            var token = _jwtGenerator.GenerateToken(user);
            return new AuthResponse(user.Id, user.Email, token);
        }
    }
}
