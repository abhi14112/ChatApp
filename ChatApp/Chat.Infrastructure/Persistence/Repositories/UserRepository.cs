using Chat.Infrastructure.Persistence;
using ChatApp.Application.Abstractions.Persistence;
using ChatApp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Infrastructure.Persistence.Repositories
{
    public class UserRepository:IUserRepository
    {
        private readonly ApplicationDbContext _context;
        public UserRepository(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task<User?> GetByEmailAsync(
            string email,
            CancellationToken cancellationToken = default
            )
        {
            return await _context.Users
                .FirstOrDefaultAsync(
                    u => u.Email == email,
                    cancellationToken);
        }
        public async Task<User?> GetByIdAsync(
            Guid id,
            CancellationToken cancellationToken = default
            )
        {
            return await _context.Users
                .FirstOrDefaultAsync(u => u.Id == id);
        }
        public async Task AddAsync(
            User user,
            CancellationToken cancellationToken = default)
        {
            await _context.Users.AddAsync(user);
        }
        public void Update(User user)
        {
            _context.Users.Update(user);
        }
    }
}
