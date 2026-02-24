using ChatApp.Application.Responses;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Application.Features.Authentication.Register
{
    public record RegisterCommand(
        string Name,
        string Email,
        string Password
    ) : IRequest<AuthResponse>;
}
