using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Application.Responses
{
    public record AuthResponse(
        Guid UserId,
        string Email,
        string Token
    );
}
