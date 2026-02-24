using ChatApp.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Domain.Entities
{
    public class User:BaseAuditableEntity
    {
        private readonly List<ConversationParticipant> _conversations = new();
        public string Name { get; private set; }
        public string Email { get; private set; }
        public string PasswordHash { get; private set; }

        public IReadOnlyCollection<ConversationParticipant> Conversations
            => _conversations.AsReadOnly();
        public User(string name, string email, string passwordHash)
        {
            if (string.IsNullOrWhiteSpace(name))
                throw new ArgumentException("Name is required");

            if (string.IsNullOrWhiteSpace(email))
                throw new ArgumentException("Email is required");

            Name = name;
            Email = email;
            PasswordHash = passwordHash;
        }
        public void ChangeName(string newName)
        {
            if (string.IsNullOrWhiteSpace(newName))
                throw new ArgumentException("Name cannot be empty");

            Name = newName;
            MarkUpdated();
        }
    }
}
