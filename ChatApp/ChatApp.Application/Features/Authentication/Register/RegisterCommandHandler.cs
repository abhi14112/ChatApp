using ChatApp.Application.Abstractions.Authentication;
using ChatApp.Application.Abstractions.Persistence;
using ChatApp.Application.Responses;
using ChatApp.Domain.Entities;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Application.Features.Authentication.Register
{
    public class RegisterCommandHandler:IRequestHandler<RegisterCommand, AuthResponse>
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;
        private readonly IJwtTokenGenerator _jwtTokenGenerator;
        public RegisterCommandHandler(
            IUnitOfWork unitOfWork,
            IUserRepository userRepository,
            IPasswordHasher passwordHasher,
            IJwtTokenGenerator jwtTokenGenerator
            )
        {
            _userRepository = userRepository;
            _unitOfWork = unitOfWork;
            _passwordHasher = passwordHasher;
            _jwtTokenGenerator = jwtTokenGenerator;
        }
        public async Task<AuthResponse> Handle(
            RegisterCommand request,
            CancellationToken cancellationToken)
        {
            var existingUser = await _userRepository.GetByEmailAsync(request.Email, cancellationToken);

            if(existingUser != null)
            {
                throw new Exception("User already exists");
            }

            var hashedPassword = _passwordHasher.Hash(request.Password);

            var user = new User(
                    request.Name,
                    request.Email,
                    hashedPassword
                );
            await _userRepository.AddAsync(user,cancellationToken);

            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var token = _jwtTokenGenerator.GenerateToken(user);

            return new AuthResponse(user.Id, user.Email, token);
        }
    }
}
